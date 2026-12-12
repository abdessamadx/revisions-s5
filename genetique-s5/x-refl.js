/* ===== QCM de réflexion « Et si… ? » + contrôles de TP de cytogénétique en version QCM ===== */
(function(){
if(typeof QCM==="undefined") return;
const SR="QCM de réflexion « Et si… ? » (rédigés d'après le cours, non officiels)";
const ST_="Contrôles de TP de cytogénétique 2016-2019 transformés en QCM (non officiels)";
/* [c, question, options, bonnes, justification par proposition, règle, piège] */
const R=[
/* ---- Génétique humaine ---- */
["hum","Maladie autosomique récessive rare. Et si les parents sont cousins germains au lieu d'être non apparentés ?",
 ["Le risque d'avoir un enfant atteint augmente","La fréquence de l'allèle dans la population augmente","La probabilité que l'enfant soit homozygote augmente","L'effet est d'autant plus fort que la maladie est rare","Le risque d'une maladie dominante augmente autant"],[0,2,3],
 ["Ils ont pu hériter du même allèle d'un ancêtre commun.","La consanguinité ne change pas p et q, seulement la répartition des génotypes.","Homozygotie par ascendance commune (coefficient f).","Si q est petit, q² est minuscule alors que fq reste notable.","Un dominant s'exprime avec un seul allèle : la consanguinité ne l'augmente pratiquement pas."],
 "Consanguinité : + homozygotes, p et q inchangés ; effet maximal pour les récessifs rares.","Croire que la consanguinité crée des allèles mutés."],
["hum","Maladie autosomique dominante à pénétrance 80 %. Un homme sain a un père atteint et un fils atteint. Et si on calcule le risque pour son prochain enfant ?",
 ["Il est forcément porteur de l'allèle","On observe un saut de génération apparent","Ce saut prouve que la maladie est récessive","Le risque pour l'enfant suivant est 1/2 × 0,8 = 0,4","Le risque pour l'enfant suivant est 1/2"],[0,1,3],
 ["Il l'a transmis à son fils atteint (mère non atteinte).","Porteur non pénétrant.","La pénétrance incomplète explique le saut dans un mode dominant.","Transmettre (1/2) puis exprimer (0,8).","1/2 est le risque de recevoir l'allèle, pas d'être malade."],
 "Pénétrance incomplète : risque = P(transmettre) × pénétrance.","Conclure au récessif sur un seul saut de génération."],
["hum","Récessif lié à l'X. Et si le père est atteint et la mère non conductrice ?",
 ["Tous les fils sont sains","Toutes les filles sont conductrices","Un fils d'une de ces filles a un risque de 1/2","Des filles peuvent être atteintes","Les fils de cet homme transmettront la maladie"],[0,1,2],
 ["Les fils reçoivent le Y du père.","Elles reçoivent toutes son Xᵃ.","Conductrice obligatoire × homme sain : 1/2 des garçons.","Il faudrait un Xᵃ de la mère aussi.","Ils ont un X normal de leur mère."],
 "Homme atteint : fils sains, filles toutes conductrices ; jamais de transmission père → fils.","Donner un risque aux fils d'un homme atteint."],
["hum","Maladie AR à 1/2500. Et si le conjoint vient d'une population où elle est à 1/10 000 ?",
 ["Sa probabilité d'être porteur passe d'environ 1/25 à 1/50","Le risque pour l'enfant est divisé par 2","Le risque pour l'enfant est divisé par 4","q passe de 1/50 à 1/100","Pour une maladie rare, 2pq ≈ 2q"],[0,1,3,4],
 ["2q = 2/100.","Le risque est proportionnel à sa probabilité de porteur.","La racine : maladie ÷ 4 → q ÷ 2 → porteurs ÷ 2.","√(1/10 000).","p ≈ 1."],
 "Fréquence des malades ÷ 4 → q ÷ 2 → porteurs ÷ 2.","Diviser le risque par 4 comme la fréquence des malades."],
["hum","Couple sain avec un premier enfant atteint d'une maladie AR. Et si on demande le risque pour le deuxième enfant ?",
 ["Il est de 1/4","Il diminue car « le malheur est déjà arrivé »","Chaque grossesse est indépendante","Les deux parents sont hétérozygotes obligatoires","Il vaut 2/3 × 2/3 × 1/4"],[0,2,3],
 ["Aa × Aa.","Le hasard n'a pas de mémoire.","Même probabilité à chaque conception.","Un enfant aa reçoit un a de chacun.","2/3 sert pour un frère ou une sœur SAIN(E) d'atteint, pas pour les parents."],
 "Parents d'un atteint AR : Aa certains → 1/4 à chaque grossesse.","Mettre 2/3 aux parents."],
["hum","Hémophilie. Et si une femme conductrice épouse un homme hémophile ?",
 ["La moitié des filles sont atteintes","La moitié des fils sont atteints","Toutes les filles sont au moins conductrices","Aucun fils n'est atteint","Le risque pour un enfant, quel que soit son sexe, est 1/2"],[0,1,2,4],
 ["XᴴXʰ × XʰY : filles XʰXʰ une fois sur deux.","Ils reçoivent Xʰ de la mère une fois sur deux.","Elles reçoivent toutes Xʰ du père.","1/2 des fils.","1/2 dans chaque sexe."],
 "Écrire l'échiquier X par X avant de lire les propositions.","Oublier qu'une fille peut être atteinte quand le père l'est."],
/* ---- Populations ---- */
["pop","Population à l'équilibre de H-W. Et si de nombreux migrants ayant une autre fréquence allélique arrivent ?",
 ["Les fréquences alléliques changent","Après une génération de panmixie, les proportions génotypiques redeviennent celles de H-W (gène autosomique)","Le changement dépend de l'écart qₘ − q₀","La migration crée un excès durable d'hétérozygotes","La migration tend à homogénéiser les populations"],[0,1,2,4],
 ["q₁ = q₀ + m(qₘ − q₀).","Une génération de panmixie suffit si les sexes ont la même fréquence.","Si qₘ = q₀, rien ne change.","Rien de durable : la panmixie rétablit p², 2pq, q².","Flux de gènes."],
 "Migration : Δq = m(qₘ − q₀) ; elle rapproche les populations.","Croire qu'un afflux de migrants empêche définitivement l'équilibre."],
["pop","Et si une population pratique beaucoup de mariages consanguins ?",
 ["p et q ne changent pas","La fréquence des hétérozygotes diminue","La fréquence des homozygotes augmente","Les maladies récessives deviennent plus fréquentes","La population reste conforme aux proportions de H-W"],[0,1,2,3],
 ["La consanguinité redistribue les génotypes sans changer les allèles.","Déficit en hétérozygotes.","AA et aa augmentent.","q² + fpq > q².","La panmixie n'est plus respectée."],
 "Consanguinité : déficit en hétérozygotes, p et q constants.","Dire que q augmente."],
["pop","Et si on élimine tous les individus aa à chaque génération ?",
 ["q diminue vite tant que q est grand","q diminue très lentement quand l'allèle est rare","L'allèle disparaît en une génération","q(n+1) = q/(1 + q)","Les hétérozygotes « cachent » l'allèle à la sélection"],[0,1,3,4],
 ["Beaucoup de a sont alors chez des aa.","Presque tous les a sont chez des Aa sains.","Il persiste chez les hétérozygotes.","Formule de la sélection totale contre un récessif.","C'est pourquoi la diminution est lente."],
 "Sélection contre un récessif rare : x = 1/qₓ − 1/q₀ générations.","Croire qu'on élimine l'allèle en éliminant les malades."],
["pop","Drépanocytose en zone de paludisme : l'hétérozygote AS est plus apte que AA et SS. Et si ?",
 ["Les deux allèles sont maintenus (polymorphisme équilibré)","L'allèle S finit par disparaître","La fréquence d'équilibre dépend des coefficients de sélection des deux homozygotes","Si le paludisme disparaît, la fréquence de S va diminuer","C'est une sélection directionnelle"],[0,2,3],
 ["Avantage de l'hétérozygote (superdominance).","Il est protégé par l'avantage des AS.","q̂ = s/(s + t).","Plus d'avantage pour AS : seule reste la sélection contre SS.","Sélection équilibrante, pas directionnelle."],
 "Avantage de l'hétérozygote → équilibre stable avec les deux allèles.","Penser qu'un allèle létal à l'état homozygote disparaît toujours."],
["pop","Et si la population est petite et isolée (dérive génétique) ?",
 ["Les fréquences fluctuent au hasard","Un allèle neutre peut se fixer","L'hétérozygotie diminue au fil des générations","L'effet est plus fort si l'effectif est grand","L'effet fondateur est une forme de dérive"],[0,1,2,4],
 ["Échantillonnage des gamètes.","Fixation ou perte par hasard.","Les allèles se fixent.","Plus fort si l'effectif est petit.","Peu de fondateurs : échantillon non représentatif."],
 "Dérive ∝ 1/N : hasard, perte de diversité, fixation.","Croire que la dérive favorise les allèles avantageux."],
["pop","Caractère récessif lié à l'X : 1 homme sur 10 est atteint (H-W). Et si on calcule pour les femmes ?",
 ["q = 0,1","Fréquence des femmes atteintes = 0,01","Il y a 10 fois plus d'hommes atteints que de femmes","Fréquence des conductrices = 0,18","q = √0,1"],[0,1,2,3],
 ["Chez l'homme hémizygote, fréquence des atteints = q.","q².","q / q² = 1/q = 10.","2pq = 2 × 0,9 × 0,1.","La racine ne sert que chez les femmes (q²)."],
 "Lié à l'X : hommes atteints = q ; femmes atteintes = q².","Prendre une racine sur la fréquence des hommes."],
/* ---- Quantitative ---- */
["quanti","Et si on cultive une lignée pure P1 dans un milieu beaucoup plus hétérogène ?",
 ["V_P1 augmente","V_P1 reste une estimation de V_E","V_G de P1 augmente","H² de la F2 cultivée dans ce milieu diminue","La valeur génétique de P1 change forcément"],[0,1,3],
 ["Plus de variation due au milieu.","Lignée pure : toute sa variance est environnementale.","P1 est homozygote : V_G = 0.","V_E augmente, V_G non : H² = V_G/V_P baisse.","Le génotype ne change pas."],
 "L'héritabilité dépend du milieu : elle n'est valable que pour une population et un environnement.","Croire que H² est une constante du caractère."],
["quanti","Et si h² = 0 pour un caractère ?",
 ["La sélection n'aura aucun effet (R = 0)","La variance phénotypique est nulle","La variance additive est nulle","Le caractère peut quand même avoir une part génétique (dominance, épistasie)","La F3 aura la même moyenne que la F2"],[0,2,3,4],
 ["R = h²S = 0.","Il peut rester V_E et V_D.","h² = V_A/V_P.","H² peut être > 0 même si h² = 0.","R = 0."],
 "h² = V_A/V_P ; seule V_A répond à la sélection.","Confondre h² = 0 et « aucun gène »."],
["quanti","Et si on ne garde que 5 % des meilleurs au lieu de 10 % ?",
 ["i passe de 1,755 à 2,06","S augmente","R augmente si h² > 0","h² augmente","La F3 s'éloigne davantage de la F2"],[0,1,2,4],
 ["Valeurs de la table.","S = i σ_P.","R = h²S.","h² ne dépend pas de l'intensité de sélection.","F3 = F2 ± R."],
 "Sélection plus intense → i et S augmentent ; h² ne bouge pas.","Croire que sélectionner plus fort augmente l'héritabilité."],
["quanti","Et si le nombre de gènes à effets additifs égaux augmente (écart parental fixé) ?",
 ["Le nombre de classes en F2 augmente (2n + 1)","La proportion de F2 identique à un parent diminue ((1/4)ⁿ)","La distribution paraît plus continue","La variance de la F1 augmente","La contribution de chaque allèle additif augmente"],[0,1,2],
 ["2n allèles → 2n + 1 classes.","(1/4)ⁿ devient vite minuscule.","Classes nombreuses + effet du milieu.","F1 homogène : V_F1 = V_E.","Contribution = écart/(2n) : elle diminue."],
 "Plus de gènes → plus de classes, extrêmes plus rares, effet de chaque allèle plus petit.","Croire que la F1 devient variable."],
["quanti","P1, P2 et F1 ont la même variance, la F2 a une variance bien plus grande. Et si on interprète ?",
 ["L'excès de variance en F2 est génétique (ségrégation)","V_G = V_F2 − V_E","Le caractère n'est pas héritable","H² > 0","La F1 est génétiquement homogène"],[0,1,3,4],
 ["Seule la F2 ségrège.","V_E estimée par P1, P2, F1.","Au contraire.","V_G > 0.","Tous AaBb… : V_F1 = V_E."],
 "V_E = variance des générations homogènes ; V_G = V_F2 − V_E.","Croire que la F1 porte de la variance génétique."],
["quanti","Et si on sélectionne vers le bas (garder les grains les plus légers) ?",
 ["S est négatif","F3 = F2 − R (en valeur absolue)","R = h² × |S| en valeur absolue","La F3 sera plus lourde que la F2","i reste 1,755 si on garde 10 %"],[0,1,2,4],
 ["Moyenne sélectionnée < moyenne F2.","La réponse va dans le sens de la sélection.","Même formule, signe négatif.","Plus légère.","i dépend seulement de la proportion gardée."],
 "Sélection vers le bas : même calcul, signe moins.","Ajouter R au lieu de le soustraire."],
/* ---- Mutations ---- */
["mecas","Mutant obtenu par la proflavine. Et si on le traite au 5-BU ?",
 ["Pas de réversion","Réversion fréquente","La proflavine provoque l'insertion ou la délétion d'une paire de bases","Le 5-BU provoque des transitions","Une réversion pourrait venir d'un second décalage proche (proflavine)"],[0,2,3,4],
 ["Une substitution ne rétablit pas le cadre.","Impossible par substitution.","Agent intercalant.","Analogue de base.","Suppression intragénique d'un décalage par un décalage inverse."],
 "Mutation décalante : réversible seulement par un agent décalant.","Penser que n'importe quel mutagène reverse n'importe quelle mutation."],
["mecas","Et si une substitution touche la 3ᵉ base d'un codon ?",
 ["Elle est souvent silencieuse","Elle crée toujours un codon stop","Elle peut être faux-sens","Elle décale le cadre de lecture","Ce phénomène s'explique par la dégénérescence du code"],[0,2,4],
 ["Base « flottante » (wobble).","« Toujours » est faux.","Parfois l'acide aminé change.","Une substitution ne décale rien.","Plusieurs codons pour un acide aminé."],
 "3ᵉ position → souvent silencieuse, pas toujours.","Mettre « toujours » ou « jamais »."],
["mecas","Et si 3 nucléotides s'insèrent au milieu d'un gène ?",
 ["Le cadre de lecture n'est pas décalé","Un acide aminé est ajouté","Tous les acides aminés en aval changent","Un codon stop peut apparaître si l'insertion en crée un","L'effet est souvent moins grave qu'une insertion d'un seul nucléotide"],[0,1,3,4],
 ["Multiple de 3.","Un codon en plus.","Le cadre est conservé.","Selon la séquence insérée.","Pas de décalage."],
 "Insertion/délétion multiple de 3 = pas de décalage.","Assimiler toute insertion à un décalage."],
["mecas","Mutant non-sens UAG. Et si une mutation de l'anticodon d'un ARNt lui permet de lire UAG ?",
 ["C'est une suppression intergénique","C'est une réversion vraie","Le phénotype sauvage est restauré, au moins en partie","Un croisement avec le sauvage peut redonner des auxotrophes","La séquence du gène muté redevient sauvage"],[0,2,3],
 ["La 2ᵉ mutation est dans un autre gène.","Le site muté n'est pas corrigé.","Un acide aminé est inséré au codon stop.","Recombinaison entre mutation et suppresseur.","Le gène reste muté."],
 "Suppresseur : 2ᵉ mutation ailleurs ; des recombinants auxotrophes réapparaissent au croisement.","Confondre suppression et réversion vraie."],
["mecas","L'hydroxylamine ne provoque que des transitions G-C → A-T. Et si on l'utilise ?",
 ["Elle peut créer des codons non-sens dans une souche sauvage (ex. CAA → UAA)","Elle peut reverser des codons non-sens","Elle ne provoque que des transitions","Elle ne reverse pas une mutation décalante","Si elle reverse un mutant, la mutation d'origine était une transition A-T → G-C"],[0,2,3,4],
 ["C → U en 1ʳᵉ position (CAG → UAG, CGA → UGA, CAA → UAA).","UAG → UAA et UGA → UAA restent des stops.","Spécificité de l'agent.","Pas de rétablissement du cadre.","Elle fait l'inverse : elle annule une A-T → G-C."],
 "Un mutagène reverse la mutation inverse de celle qu'il provoque.","Dire que HA ne peut créer aucun stop."],
["mecas","Et si une mutation est silencieuse ?",
 ["La séquence de la protéine ne change pas","Elle est détectable par séquençage de l'ADN","Elle se trouve souvent en 3ᵉ position du codon","Elle ne modifie pas l'ADN","C'est une mutation faux-sens"],[0,1,2],
 ["Même acide aminé.","L'ADN est bien modifié.","Dégénérescence.","Elle modifie une base.","Faux-sens = acide aminé changé."],
 "Silencieuse = ADN changé, protéine identique.","Croire qu'une mutation silencieuse ne change pas l'ADN."],
/* ---- Réparation ---- */
["repar","Et si on supprime la méthylase Dam ?",
 ["MutH ne distingue plus le brin parental","Le taux de mutation augmente","Les dimères de thymine ne sont plus réparés","La réparation des mésappariements devient inefficace","La réplication s'arrête"],[0,1,3],
 ["Pas de GATC hémiméthylé.","Erreurs de réplication non corrigées.","C'est la NER qui répare les dimères.","Le système Mut ne sait plus quel brin couper.","La réplication continue."],
 "Dam marque le brin parental pour MutS/MutL/MutH.","Associer Dam aux dimères UV."],
["repar","Et si on irradie aux UV un mutant uvrA⁻ ?",
 ["L'excision de nucléotides ne fonctionne pas","Le système SOS est induit plus souvent","Il y a plus de mutations que chez le sauvage","Il n'y a aucune différence avec le sauvage","Il est plus sensible aux UV"],[0,1,2,4],
 ["UvrA reconnaît la lésion.","Les lésions persistent.","SOS est infidèle (40 000 contre 400).","Survie 10 % contre 100 %.","Survie plus faible."],
 "uvr⁻ : plus de SOS, donc plus de mutations ; recA⁻ : pas de SOS, peu de mutations.","Croire que uvrA⁻ fait moins de mutations."],
["repar","Et si on combine uvrA⁻ et recA⁻ ?",
 ["Le double mutant est extrêmement sensible aux UV","Cela montre deux voies de réparation distinctes","Il a la même sensibilité que uvrA⁻","Le système SOS est induit","La survie est très faible"],[0,1,4],
 ["Effet bien plus que additif.","Excision et recombinaison/SOS.","Bien plus sensible.","RecA est nécessaire pour induire SOS.","Aucune voie ne marche."],
 "Deux mutants de la même voie : peu d'effet ajouté ; de deux voies : effet majeur.","Croire qu'un double mutant uvr⁻ uvr⁻ est très sensible."],
["repar","Et si LexA est muté et ne peut plus être clivé ?",
 ["Le système SOS n'est plus inductible","Les UV induisent moins de mutations","La bactérie est plus sensible aux UV","Le système SOS devient constitutif","RecA activée ne peut plus lever la répression"],[0,1,2,4],
 ["Le répresseur reste fixé.","Pas de polymérases infidèles.","Moins de survie.","C'est le contraire (ce serait lexA⁻ inactif).","Le clivage est bloqué."],
 "LexA non clivable = SOS bloqué ; LexA inactif = SOS permanent.","Inverser les deux mutants."],
["repar","Et si on irradie aux UV puis on garde les bactéries à l'obscurité ?",
 ["La photolyase ne fonctionne pas","L'excision de nucléotides fonctionne encore","Tous les dimères restent","La survie est plus faible qu'à la lumière","La photolyase répare par excision"],[0,1,3],
 ["Elle a besoin de lumière visible.","Elle ne dépend pas de la lumière.","Les autres voies agissent.","Une voie de moins.","Réversion directe, sans excision."],
 "Photoréactivation = réparation directe dépendante de la lumière.","Croire que sans lumière aucune réparation n'a lieu."],
["repar","Et si on expose aux UV des cellules de xeroderma pigmentosum ?",
 ["Elles forment autant de dimères que des cellules saines","Elles ne les éliminent pas","Le risque de cancer cutané est élevé","Le défaut porte sur l'excision de nucléotides","Le défaut porte sur la réparation des mésappariements"],[0,1,2,3],
 ["Même dose, même lésion.","Taux constant dans le temps.","Mutations accumulées.","Gènes XP.","C'est le syndrome de Lynch (HNPCC)."],
 "XP : même lésion, réparation absente.","Croire que les cellules XP font plus de dimères."],
/* ---- Cytogénétique ---- */
["cyto","Et si on oublie la colchicine pendant la réalisation du caryotype ?",
 ["On obtient très peu de métaphases","Les cellules ne se divisent pas","Le caryotype ne peut pas être établi correctement","Les chromosomes éclatent","Les chromosomes ne peuvent pas être colorés"],[0,2],
 ["Elle bloque les cellules en métaphase.","C'est la PHA qui stimule la division.","Pas assez de mitoses analysables.","Rien à voir.","La coloration reste possible."],
 "PHA = stimuler ; colchicine = bloquer en métaphase ; hypotonique = gonfler/étaler.","Confondre les rôles des réactifs."],
["cyto","Et si on oublie le choc hypotonique (KCl) ?",
 ["Les chromosomes restent groupés et se chevauchent","L'étalement est mauvais","Il n'y a aucune métaphase","Les cellules ne gonflent pas","La coloration devient impossible"],[0,1,3],
 ["Pas de dispersion.","Comptage difficile.","Les métaphases existent, mal étalées.","Le KCl fait entrer l'eau.","Elle reste possible."],
 "Choc hypotonique → gonflement → chromosomes bien séparés.","Lui attribuer le blocage en métaphase."],
["cyto","Et si on oublie la phytohémagglutinine (PHA) dans une culture de sang ?",
 ["Les lymphocytes ne se divisent pas","Pas de métaphases","La culture de fibroblastes a aussi besoin de PHA","La colchicine suffit à obtenir des mitoses","Pas de caryotype sur sang"],[0,1,4],
 ["Lymphocytes T quiescents.","Rien à bloquer.","Les fibroblastes se divisent spontanément.","Elle bloque, elle ne stimule pas.","Conséquence directe."],
 "PHA = mitogène des lymphocytes.","Croire que tous les tissus en ont besoin."],
["cyto","Et si on remplace la trypsine (bandes G) par une dénaturation thermique ?",
 ["On obtient des bandes R","Le profil est inversé","Une bande sombre en G devient claire en R","On obtient des bandes C","Le même chromosome se lit différemment"],[0,1,2,4],
 ["Dénaturation thermique + Giemsa.","R = « reverse ».","Inversion.","Bandes C = hétérochromatine constitutive (BaOH).","Il faut connaître les deux profils."],
 "G : trypsine ; R : chaleur ; profils inversés.","Confondre R et C."],
["cyto","Porteur d'une translocation réciproque équilibrée. Et s'il veut des enfants ?",
 ["Il a un phénotype normal","Le couple peut avoir des fausses couches répétées","Des enfants déséquilibrés sont possibles","Tous ses enfants seront anormaux","Des enfants porteurs équilibrés sont possibles"],[0,1,2,4],
 ["Pas de perte ni de gain.","Gamètes déséquilibrés.","Trisomie/monosomie partielles.","Des enfants normaux ou équilibrés sont possibles.","Ségrégation alterne."],
 "Équilibré chez le porteur, risque chez la descendance.","Écrire « tous anormaux »."],
["cyto","Et si la non-disjonction a lieu lors d'une mitose après la fécondation ?",
 ["On obtient une mosaïque","Toutes les cellules sont anormales","Le phénotype est souvent moins sévère","Le caryotype montre deux lignées cellulaires","47,XX,+21[60]/46,XX[40] en est un exemple"],[0,2,3,4],
 ["Deux populations de cellules.","Seulement une partie.","Il reste des cellules normales.","Notation avec [n].","60 % trisomiques, 40 % normales."],
 "Accident post-zygotique → mosaïque.","Confondre avec un accident méiotique (homogène)."],
["cyto","Et si on n'analyse que 5 mitoses au lieu de 20 ou plus ?",
 ["On risque de rater une mosaïque faible","Une anomalie homogène reste visible","Le comptage devient impossible","Le nombre de mitoses n'a pas d'importance","Il faut analyser plus de mitoses pour exclure une mosaïque"],[0,1,4],
 ["Une lignée à 10 % peut échapper.","Elle est dans toutes les cellules.","On peut compter 5 mitoses.","Il en a pour les mosaïques.","D'où les 20 à 30 mitoses."],
 "Nombre de mitoses analysées ↔ détection des mosaïques.","Croire qu'une seule mitose suffit toujours."],
["cyto","Mère porteuse rob(14;21). Et si on prévoit sa descendance ?",
 ["Elle a 45 chromosomes","Elle est équilibrée","Elle peut avoir un enfant trisomique 21 par translocation","Si c'était rob(21;21), tous ses enfants viables seraient trisomiques","Tous ses enfants auront 45 chromosomes"],[0,1,2,3],
 ["Deux acrocentriques fusionnés.","Seuls des bras courts (satellites) sont perdus.","Enfant 46,der(14;21),+21.","Gamètes : 21;21 ou rien.","Normaux (46) ou porteurs (45) ou trisomiques (46)."],
 "Robertsonienne : porteur 45 équilibré ; enfant trisomique 46.","Croire qu'une trisomie a forcément 47 chromosomes."],
/* ---- Évolutive ---- */
["evo","Et si l'environnement change (pollution industrielle et phalène du bouleau) ?",
 ["La sélection favorise la forme la mieux camouflée","Les mutations apparaissent pour répondre au besoin","La fréquence de l'allèle avantageux augmente","Si la pollution cesse, la tendance peut s'inverser","La variation existait avant le changement"],[0,2,3,4],
 ["Prédation par les oiseaux.","Les mutations sont aléatoires (pas dirigées).","Sélection naturelle.","Observé après les lois anti-pollution.","La sélection trie l'existant."],
 "Mutation au hasard, puis sélection par le milieu.","Raisonnement lamarckien (« pour s'adapter »)."],
["evo","Et si une population est brutalement réduite (goulot d'étranglement) ?",
 ["Elle perd de la diversité génétique","Les fréquences changent au hasard","Sa diversité augmente","Des allèles rares peuvent disparaître","Les effets persistent même si l'effectif remonte"],[0,1,3,4],
 ["Peu de survivants.","Dérive.","C'est l'inverse.","Non échantillonnés.","La diversité perdue ne revient que par mutation ou migration."],
 "Goulot = dérive forte ponctuelle.","Croire que la population retrouve sa diversité en grandissant."],
["evo","Et si on découvre une transcriptase inverse (rétrovirus) ?",
 ["Le flux ARN → ADN est possible","Cela contredit l'interdit de Crick (protéine → acide nucléique)","On la trouve chez les rétrovirus","Le dogme doit être nuancé (sens de l'information)","Cela prouve que les protéines codent l'ADN"],[0,2,3],
 ["Synthèse d'ADN sur matrice ARN.","Crick interdisait protéine → acide nucléique ; ARN → ADN ne le contredit pas.","VIH par exemple.","Flux ADN ⇄ ARN.","Aucun transfert protéine → ADN connu."],
 "Le dogme interdit la sortie de l'information depuis la protéine.","Dire que la transcriptase inverse « détruit » le dogme."],
["evo","Et si deux populations restent isolées très longtemps ?",
 ["Elles divergent par dérive et sélection","Cela peut mener à la spéciation","Une migration entre elles les rapprocherait","Leurs fréquences alléliques restent identiques","Un isolement reproductif peut apparaître"],[0,1,2,4],
 ["Pas de flux de gènes.","Spéciation allopatrique.","Homogénéisation.","Elles divergent.","Barrière reproductive."],
 "Isolement + temps → divergence → spéciation possible.","Croire que l'isolement seul ne change rien."],
["evo","Et si une mutation est neutre ?",
 ["Sa fréquence évolue par dérive","La sélection n'agit pas sur elle","Elle peut se fixer","Elle disparaît forcément","Elle ne change pas la valeur sélective"],[0,1,2,4],
 ["Seul le hasard agit.","Même aptitude.","Par hasard.","« Forcément » est faux.","Définition."],
 "Neutre = soumise à la dérive seulement.","Confondre neutre et désavantageuse."],
/* ---- Bioinformatique ---- */
["bioinfo","Et si on baisse trop la température d'hybridation en PCR ?",
 ["Les amorces s'hybrident de façon non spécifique","Des bandes parasites apparaissent sur le gel","La spécificité augmente","Des produits non spécifiques sont amplifiés","Cela n'a aucun effet"],[0,1,3],
 ["Mésappariements tolérés.","Produits de tailles inattendues.","Elle diminue.","Conséquence.","Effet net."],
 "Hybridation trop basse = non spécifique ; trop haute = pas d'hybridation.","Croire que plus froid = plus efficace."],
["bioinfo","Et si on utilise une ADN polymérase non thermostable en PCR ?",
 ["Elle est dénaturée à 94 °C","Il faudrait en rajouter à chaque cycle","L'amplification s'arrête après le premier cycle","Aucun effet","La PCR marche mieux"],[0,1,2],
 ["Dénaturation thermique.","Méthode d'avant la Taq.","Plus d'enzyme active.","Effet majeur.","Non."],
 "Taq = polymérase thermostable.","Oublier l'étape de dénaturation à haute température."],
["bioinfo","Et si une enzyme coupe 2 fois un plasmide circulaire ?",
 ["On obtient 2 fragments","On obtient 3 fragments","La somme des fragments = taille du plasmide","Une molécule linéaire coupée 2 fois donne 3 fragments","Un plasmide coupé 1 fois donne 1 fragment linéaire"],[0,2,3,4],
 ["Circulaire : n coupures = n fragments.","Ce serait linéaire.","Conservation de la longueur.","Linéaire : n + 1.","Il est simplement ouvert."],
 "Circulaire : n fragments ; linéaire : n + 1.","Appliquer n + 1 au plasmide."],
["bioinfo","Et si on augmente le pourcentage d'agarose du gel ?",
 ["Les petits fragments sont mieux séparés","La migration est plus lente","Les grands fragments migrent plus vite","L'ADN migre vers l'anode (+)","L'ADN migre vers la cathode (−)"],[0,1,3],
 ["Mailles plus serrées.","Plus de résistance.","Ils sont plus freinés.","Phosphates chargés négativement.","Vers le +."],
 "ADN → anode ; gel concentré → petits fragments.","Mettre l'ADN vers la cathode."],
["bioinfo","Et si on cherche aussi les ORF sur le brin complémentaire ?",
 ["Il y a 3 cadres de plus","6 cadres au total","On lit le brin complémentaire de 5' vers 3'","Il faut prendre le complément inverse","Les cadres sont identiques à ceux du brin affiché"],[0,1,2,3],
 ["3 par brin.","3 + 3.","Toute lecture se fait 5' → 3'.","Complément puis inversion.","Séquences différentes."],
 "6 cadres : 3 par brin, toujours lus 5' → 3'.","Lire le complément sans l'inverser."]
];
R.forEach((p,i)=>QCM.push({id:"rf"+(i+1),c:p[0],l:3,refl:1,q:p[1],o:p[2],a:p[3],x:p[4],r:p[5],p:p[6],n:"Réflexion « Et si… ? »",src:SR,e:p[5]+" Piège : "+p[6]}));

/* ---- Contrôles de TP de cytogénétique (parties rédigées) en version QCM ---- */
const T=[
["Signification de 46,X,i(Xq) (contrôle 2016/2017) :",["Individu de sexe féminin","Isochromosome du bras long de l'X","Monosomie partielle Xp et trisomie partielle Xq","Anomalie déséquilibrée","47 chromosomes"],[0,1,2,3],["Un X normal + un i(Xq), pas de Y.","Deux bras q identiques.","Perte de Xp, gain de Xq.","Gain et perte de matériel.","46."]],
["Signification de 47,XY,+21[60]/46,XY[40] (contrôle 2016/2017) :",["Mosaïque","60 % des mitoses analysées sont trisomiques 21","Le plus souvent, accident après la fécondation","Trisomie 21 homogène","Sexe masculin"],[0,1,2,4],["Deux lignées.","Les [ ] donnent le nombre de mitoses.","Non-disjonction mitotique (ou perte d'un 21 dans un zygote trisomique).","Homogène = une seule lignée.","XY."]],
["Signification de 46,XX,t(14;21),+21 (formule écrite sur la copie 2016/2017 ; notation actuelle 46,XX,der(14;21),+21) :",["Fille","Trisomie 21 par translocation robertsonienne","46 chromosomes au total","Translocation équilibrée","Le caryotype des parents est indiqué"],[0,1,2,4],["XX.","Trois exemplaires du 21q dont un fusionné au 14.","Le dérivé compte pour un chromosome.","Trois 21q : déséquilibrée.","Un parent peut être porteur équilibré (45 chromosomes)."]],
["Signification de 45,X (contrôle 2016/2017) :",["Syndrome de Turner","Monosomie","Viable, mais la plupart des conceptions 45,X sont perdues in utero","Sexe masculin","Phénotype féminin"],[0,1,2,4],["Monosomie X.","Un seul X.","Grande létalité embryonnaire.","Pas de Y.","Femme."]],
["Signification de 46,X,del(Xq) (contrôle 2016/2017) :",["Individu de sexe féminin","Délétion du bras long d'un X","Anomalie déséquilibrée","46 chromosomes","Anomalie équilibrée"],[0,1,2,3],["Deux X dont un délété.","del(Xq).","Perte de matériel.","46.","Perte = déséquilibre."]],
["Indications du caryotype en diagnostic constitutionnel (postnatal) :",["Infertilité ou fausses couches répétées","Ambiguïté sexuelle","Retard mental ou malformations","Leucémie (cancérologie)","Aménorrhée primaire, retard pubertaire"],[0,1,2,4],["Recherche d'un remaniement équilibré.","Formule des gonosomes.","Anomalie chromosomique possible.","Caryotype ACQUIS (somatique) sur moelle ou tumeur : pas constitutionnel. La copie 2016/2017 l'avait écrit, ne le coche pas dans un QCM.","Turner par exemple."]],
["Indications d'un caryotype prénatal :",["Âge maternel ≥ 28 ans","Marqueurs sériques maternels à risque","Signes d'appel échographiques","Antécédent d'enfant porteur d'une anomalie chromosomique","Parent porteur d'un remaniement équilibré"],[1,2,3,4],["Seuil : > 36 ans (TP) / ≥ 38 ans (cours) ; 28 est le piège du contrôle 2018/2019.","Dépistage.","Malformations, clarté nucale.","Risque de récurrence.","Risque de déséquilibre chez le fœtus."]],
["Bandes G et bandes R :",["Bandes G : trypsine puis Giemsa","Bandes R : dénaturation thermique puis Giemsa","Les deux profils sont inversés","Les bandes G sombres sont riches en A-T","Les bandes R sombres sont riches en A-T"],[0,1,2,3],["Digestion enzymatique.","Chaleur.","R = reverse.","Hétérochromatine pauvre en gènes.","Elles sont riches en G-C."]],
["Étapes du caryotype :",["La colchicine est ajoutée avant le choc hypotonique","La fixation se fait par le liquide de Carnoy (méthanol + acide acétique)","Le choc hypotonique fait gonfler les cellules","La colchicine fait éclater la membrane cytoplasmique","Culture du sang : environ 72 h"],[0,1,2,4],["Bloquer, puis gonfler.","Fixateur 3:1.","Dispersion des chromosomes.","Faux (piège du contrôle 2018/2019) : elle bloque le fuseau.","Après stimulation par la PHA."]],
["Pour placer un chromosome non classé dans un caryotype inachevé, on utilise :",["Sa taille","La position du centromère (indice centromérique)","Le profil de bandes","Sa couleur","La présence de satellites (acrocentriques D et G)"],[0,1,2,4],["Critère 1.","Métacentrique, submétacentrique, acrocentrique.","Critère décisif.","Tous ont la même coloration.","Groupes D (13-15) et G (21-22, Y sans satellites)."]],
["Un chromosome acrocentrique de taille moyenne, avec satellites :",["Appartient au groupe D (13 à 15)","Appartient au groupe G","Le 14 est un candidat","Est métacentrique","Peut participer à une translocation robertsonienne"],[0,2,4],["Taille moyenne + acrocentrique.","G = petits acrocentriques.","13, 14 ou 15 : on tranche par les bandes.","Acrocentrique.","13, 14, 15, 21, 22."]],
["Un couple consulte pour avortements spontanés précoces ; le caryotype est réalisé chez les deux. On peut trouver :",["Une translocation équilibrée chez l'un d'eux","Une inversion chez l'un d'eux","Deux caryotypes normaux","Une trisomie 21 libre chez l'un des partenaires","Une mosaïque gonosomique"],[0,1,2,4],["Cause classique.","Gamètes recombinants déséquilibrés.","Cas le plus fréquent.","Elle serait visible cliniquement.","Ex. 45,X/46,XX."]]
];
const tq=T.map((p,i)=>({id:"tpq"+(i+1),c:"cyto",l:2,q:p[0],o:p[1],a:p[2],x:p[3],n:"TP cyto en QCM",r:"Les questions rédigées des contrôles de TP reviennent en QCM : juge chaque proposition.",p:"Les pièges des copies : 28 ans, colchicine « qui éclate », cancérologie en constitutionnel.",src:ST_}));
tq.forEach(q=>{ q.e=q.r+" Piège : "+q.p; QCM.push(q); if(typeof TPD!=="undefined"&&TPD.qcm&&TPD.qcm.cyto) TPD.qcm.cyto.push(q); });

/* ---- Bloc dans l'onglet Pièges ---- */
const PV=VIEWS.pieges; if(!PV) return;
VIEWS.pieges=(app,sub)=>{ PV(app,sub);
  const RF=QCM.filter(q=>q.refl), TQ=QCM.filter(q=>/^tpq/.test(q.id));
  const AN=QCM.filter(q=>/^(an25|ra24|anx|tx|ex15|tpn|tp\d)/.test(q.id||""));
  const p=document.createElement("div"); p.className="panel stack";
  p.innerHTML=`<h3 style="margin:0">Questions de réflexion et sujet complet</h3>
  <p class="small muted" style="margin:0">« Et si… ? » : ${RF.length} QCM qui changent une condition (on oublie un réactif, on supprime une enzyme, on augmente la sélection…). TP cyto : ${TQ.length} QCM tirés des questions rédigées des contrôles 2016-2019.</p>
  <div class="row"><button class="btn primary" id="rf20">20 QCM « Et si… ? »</button><button class="btn" id="tpq">Contrôles de TP cyto en QCM (${TQ.length})</button><button class="btn" id="full">Sujet type : 40 QCM (annales + pièges + réflexion)</button></div><div id="rfbox"></div>`;
  const pn=app.querySelectorAll(".panel"); (pn[1]||pn[0]||app.firstElementChild).after(p);
  const box=$("#rfbox",p);
  const run=L=>{ const pv=app.querySelector("#pgs"); /* réutilise la série de l'onglet */ seriesR(box,L); };
  $("#rf20",p).onclick=()=>run(shuffle(RF).slice(0,20));
  $("#tpq",p).onclick=()=>run(shuffle(TQ));
  $("#full",p).onclick=()=>{ const parts=["hum","pop","quanti","types|mecas|adn","repar","cyto","evo","bioinfo"]; let L=[];
    parts.forEach(k=>{ const ks=k.split("|"); const f=q=>ks.includes(q.c);
      L.push(...shuffle(AN.filter(f)).slice(0,1), ...shuffle(QCM.filter(q=>q.trap&&f(q))).slice(0,2), ...shuffle(RF.filter(f)).slice(0,2)); });
    const ids=new Set(L.map(q=>q.id)); L.push(...shuffle(QCM.filter(q=>q.l>=3&&q.a.length>1&&!ids.has(q.id))).slice(0,Math.max(0,40-L.length))); run(shuffle(L).slice(0,40)); };
};
if(/^#pieges/.test(location.hash)&&typeof route==="function") route();
function seriesR(box,list){ let i=0,ok=0; const next=()=>{ if(i>=list.length){ box.innerHTML=`<div class="panel"><h3>${ok}/${list.length} juste(s) (tout ou rien) · note ≈ ${(ok/list.length*20).toFixed(1)}/20</h3><p class="small muted">Les questions ratées reviennent dans « Mes erreurs ».</p></div>`; return; }
  box.innerHTML=`<div class="progress" style="margin:10px 0"><span>${i+1}/${list.length}</span><span class="bar"><i style="width:${i/list.length*100}%"></i></span><span>${ok} juste(s)</span></div>${qcmHTML(list[i],i,list.length)}`;
  mountTrainQ($(".qcard",box),list[i],r=>{ if(r) ok++; i++; next(); }); box.scrollIntoView({behavior:"smooth",block:"start"}); }; next(); }
})();
