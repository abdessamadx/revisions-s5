/* ===== EXAMEN FINAL : 1 QUESTION CONNUE + 5 AXES ===== */
const QF_DATE = "2027-01-05";
const QF = [
{n:1, short:"Bactériologie et MALDI-TOF (question connue)", t:"Présenter, sous forme d'un schéma général, la démarche diagnostique en bactériologie médicale. Développer la technique MALDI-TOF utilisée dans l'identification bactérienne : signification de l'acronyme, principe, avantages et limites.",
 attend:["Question donnée mot pour mot : c'est la seule où tu peux viser la perfection","Un vrai SCHÉMA (cases et flèches), celui de la feuille de la prof, pas un texte","Pour MALDI-TOF : les 4 parties demandées, dans l'ordre (acronyme, principe, avantages, limites)","Le bonus : une ligne « à quoi sert » sous chaque case du schéma, et le lien MALDI-TOF ↔ étape « identification »"],
 plan:["Schéma : Prélèvement (± analyse moléculaire, recherche d'antigènes) → 2 branches","Analyse cytologique : quantitative (numération des éléments figurés) + qualitative (coloration MGG)","Analyse bactériologique : examen direct (Gram ou autre coloration) + mise en culture","Culture : isolement sur gélose + enrichissement en bouillon → cultures pures → identification, antibiogramme, conservation","MALDI-TOF : Matrix-Assisted Laser Desorption/Ionization – Time Of Flight ; spectrométrie de masse","Principe : colonie + matrice → laser → désorption/ionisation des protéines ribosomales → temps de vol selon m/z → spectre comparé à une base","Avantages : rapide (minutes), peu coûteux par test, fiable à l'espèce, large spectre, automatisé ; limites : appareil cher, culture pure, base de données, espèces proches, pas d'antibiogramme"],
 memo:"Schéma : « Prélever → regarder (cyto + Gram) → cultiver (gélose + bouillon) → purifier → Identifier, Antibiogramme, Conserver ». MALDI-TOF : « Matrice + Laser → les ions s'envolent → le plus léger arrive en premier → empreinte comparée ».",
 model:`<h4>1. Schéma général de la démarche diagnostique en bactériologie</h4>
 <figure class="svgbox"><svg viewBox="0 0 760 470" role="img" aria-label="Schéma de la démarche diagnostique en bactériologie" style="width:100%;height:auto;font-family:inherit;font-size:13px">
 <defs><marker id="qfa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="currentColor"/></marker></defs>
 <g fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#qfa)">
  <path d="M330,52 L170,95"/><path d="M430,52 L560,95"/><path d="M170,128 L170,160"/><path d="M520,128 L420,240"/><path d="M600,128 L640,240"/>
  <path d="M640,275 L560,330"/><path d="M680,275 L690,330"/><path d="M560,362 L470,400"/><path d="M690,378 L545,408"/><path d="M400,432 L180,452"/><path d="M450,438 L450,452"/><path d="M500,432 L680,452"/><path d="M470,32 L560,32"/>
 </g>
 <g fill="currentColor" text-anchor="middle">
  <rect x="300" y="14" width="170" height="38" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><text x="385" y="38" font-weight="700" font-size="16">PRÉLÈVEMENT</text>
  <text x="575" y="28" text-anchor="start">Analyse moléculaire ?</text><text x="575" y="46" text-anchor="start">Recherche d'antigènes ?</text>
  <text x="170" y="118" font-weight="700">Analyse cytologique</text>
  <text x="170" y="182">Examen quantitatif</text><text x="170" y="199" font-size="11.5">(numération des éléments figurés)</text>
  <text x="170" y="224">Examen qualitatif</text><text x="170" y="241" font-size="11.5">(coloration MGG)</text>
  <text x="580" y="118" font-weight="700">Analyse bactériologique</text>
  <text x="400" y="260">Examen direct</text><text x="400" y="277" font-size="11.5">(coloration de Gram ou autre)</text>
  <text x="650" y="265" font-weight="700">Mise en culture</text>
  <text x="550" y="352">Isolement sur gélose</text>
  <text x="690" y="352">Enrichissement</text><text x="690" y="368" font-size="11.5">en bouillon</text>
  <text x="450" y="428" font-weight="700" font-size="15">CULTURES PURES</text>
  <text x="150" y="466">Identification bactérienne</text><text x="450" y="466">Antibiogramme</text><text x="690" y="466">Conservation</text>
 </g></svg></figure>
 <p class="small">À quoi sert chaque case (à écrire en une ligne sous le schéma) :</p>
 <ul class="small"><li><b>Cytologie</b> : montre la réaction de l'organisme (leucocytes = infection) ; MGG = type de cellules.</li>
 <li><b>Examen direct (Gram)</b> : forme et Gram en quelques minutes → oriente l'antibiothérapie probabiliste.</li>
 <li><b>Isolement sur gélose</b> : colonies séparées ; <b>bouillon d'enrichissement</b> : fait pousser les bactéries peu nombreuses.</li>
 <li><b>Culture pure</b> (une seule espèce) : indispensable pour identifier et tester les antibiotiques.</li>
 <li><b>Identification</b> (galeries biochimiques, MALDI-TOF), <b>antibiogramme</b> (sensibilité aux antibiotiques), <b>conservation</b> (souchothèque, épidémiologie).</li></ul>
 <h4>2. La technique MALDI-TOF</h4>
 <p><b>Acronyme</b> : <b>M</b>atrix-<b>A</b>ssisted <b>L</b>aser <b>D</b>esorption/<b>I</b>onization – <b>T</b>ime <b>O</b>f <b>F</b>light : désorption-ionisation laser assistée par matrice, couplée à un analyseur à <b>temps de vol</b>. C'est une technique de <b>spectrométrie de masse</b>.</p>
 <p><b>Principe</b> :</p>
 <ol><li>Une <b>colonie</b> (culture pure) est déposée sur une <b>plaque</b> et recouverte d'une <b>matrice</b> (acide organique) qui co-cristallise avec elle.</li>
 <li>Un <b>laser</b> irradie le dépôt : la matrice absorbe l'énergie, ce qui <b>désorbe et ionise</b> les protéines bactériennes, surtout les <b>protéines ribosomales</b> (abondantes et caractéristiques de l'espèce).</li>
 <li>Les ions sont <b>accélérés</b> par un champ électrique dans un <b>tube de vol</b> sous vide ; leur <b>temps de vol</b> dépend du rapport <b>masse/charge (m/z)</b> : les plus légers arrivent les premiers au détecteur.</li>
 <li>On obtient un <b>spectre de masse</b>, véritable <b>empreinte protéique</b>, comparé à une <b>base de données</b> de spectres de référence : identification de l'espèce avec un <b>score de fiabilité</b>.</li></ol>
 <table><tr><th>Avantages</th><th>Limites</th></tr>
 <tr><td><b>Rapidité</b> : identification en quelques minutes (contre 24-48 h pour les galeries biochimiques)</td><td><b>Coût élevé de l'appareil</b> (achat, maintenance)</td></tr>
 <tr><td><b>Faible coût par analyse</b>, très peu de réactifs</td><td>Nécessite une <b>culture pure</b> : un mélange donne un spectre ininterprétable</td></tr>
 <tr><td><b>Fiable et précise</b>, jusqu'à l'espèce</td><td>Dépend de la <b>base de données</b> : une espèce absente n'est pas identifiée</td></tr>
 <tr><td><b>Large spectre</b> : bactéries, levures, mycobactéries (après inactivation), parfois directement sur hémoculture positive</td><td>Certaines <b>espèces proches</b> sont mal distinguées (<i>E. coli</i> / <i>Shigella</i>, <i>S. pneumoniae</i> / <i>S. mitis</i>)</td></tr>
 <tr><td><b>Automatisable</b>, traçable, haut débit</td><td><b>Pas d'antibiogramme</b> en routine : la résistance n'est pas mesurée</td></tr></table>
 <div class="why"><b>Lien avec le schéma</b> : le MALDI-TOF remplace l'étape « identification bactérienne », mais il a toujours besoin de la culture pure et ne remplace pas l'antibiogramme.</div>`,
 plus:"Dessine le schéma en vraies cases et flèches, puis écris sous lui une ligne « à quoi sert » par étape. Pour MALDI-TOF, termine par la phrase de lien avec le schéma : c'est ce qui montre que tu comprends.",
 pieges:["Écrire un texte au lieu d'un schéma : la consigne dit « sous forme d'un schéma général ».","Oublier la branche cytologique (numération + MGG).","Dire que MALDI-TOF donne l'antibiogramme.","Oublier que MALDI-TOF exige une culture pure."],
 bareme:[{crit:"Schéma : prélèvement et deux branches (cytologique, bactériologique)",pts:2,kw:[["prelevement"],["cytolog"],["bacteriolog"]]},{crit:"Cytologie : numération + MGG ; examen direct : Gram",pts:1.5,kw:[["numeration"],["mgg"],["gram"]]},{crit:"Culture : gélose, bouillon, cultures pures → identification, antibiogramme, conservation",pts:2,kw:[["gelose","isolement"],["bouillon","enrichissement"],["culture pure","cultures pures"],["antibiogramme"],["conservation"]]},{crit:"Acronyme MALDI-TOF",pts:1,kw:[["matrix"],["laser"],["time of flight","temps de vol"]]},{crit:"Principe : matrice, laser, ionisation, temps de vol m/z, spectre, base de données",pts:2,kw:[["matrice"],["ionis"],["masse/charge","m/z","masse"],["spectre"],["base de donnees"]]},{crit:"Avantages et limites",pts:1.5,kw:[["rapid","minutes"],["cout","cher"],["culture pure"],["base de donnees","especes proches","antibiogramme"]]}]},

{n:2, short:"Groupes sanguins", t:"Axe « Groupes sanguins » (question probable) : présenter les systèmes ABO et Rhésus (antigènes, anticorps, génétique), les épreuves du groupage et leurs règles de sécurité, puis l'intérêt de la RAI et des tests de Coombs.",
 attend:["La définition dictée par la prof (variations allotypiques…)","ABO : antigènes glucidiques, gène chr 9, Ac naturels réguliers IgM","Rh : antigène D protéique, chr 1, Ac immuns IgG, MHNN","Groupage : Beth-Vincent + Simonin, 2 déterminations, causes de discordance","RAI et Coombs (direct ≠ indirect)"],
 plan:["Définition : variations allotypiques transmises, reconnues par des Ac, sur la membrane du GR ; glycoprotéines ; ISBT","ABO : substance H + glycosyltransférase (gène ABO, 9q) ; A, B, AB, O ; Ac naturels réguliers IgM anti-A/anti-B","Incompatibilité ABO : IgM → complément → hémolyse intravasculaire → CIVD","Rh : RHD et RHCE (chr 1), RhAG ; D le plus immunogène ; Ac immuns IgG ; hémolyse retardée, MHNN, prévention anti-D","Groupage : Beth-Vincent (GR + anti-A, anti-B) + Simonin (sérum + GR A1, B) concordants ; 2 déterminations ; discordances (nouveau-né, âgé, immunodéprimé, cancer, DP)","RAI = Coombs indirect (Ac irréguliers) ; Coombs direct = Ac fixés in vivo (AHAI, MHNN, accident transfusionnel)"],
 memo:"« ABO = sucre, chromosome 9, IgM naturels, hémolyse dans les vaisseaux. Rh = protéine, chromosome 1, IgG immuns, hémolyse retardée et MHNN. » Groupage : « globules + sérum, deux fois ».",
 model:`<p><b>Définition</b> : les antigènes de groupes sanguins érythrocytaires sont des <b>variations allotypiques génétiquement transmises</b>, reconnues par des anticorps spécifiques et exprimées à la <b>surface de la membrane du globule rouge</b>. Ce sont surtout des <b>glycoprotéines</b> (ou glycolipides), dont la spécificité dépend d'une séquence d'<b>oligosaccharides</b> ou d'<b>acides aminés</b> (nomenclature <b>ISBT</b>).</p>
 <table><tr><th></th><th>Système ABO</th><th>Système Rhésus</th></tr>
 <tr><td>Antigène</td><td><b>Glucidique</b> : sucre terminal ajouté sur la substance H par une <b>glycosyltransférase</b></td><td><b>Protéique</b> : protéines transmembranaires RhD et RhCE (Ag D, C/c, E/e)</td></tr>
 <tr><td>Génétique</td><td>Gène <b>ABO</b>, bras long du <b>chromosome 9</b> ; 3 allèles (A, B codominants, O récessif)</td><td>Gènes <b>RHD</b> et <b>RHCE</b> sur le <b>chromosome 1</b> ; glycoprotéine associée RhAG ; Rh− = absence de RHD</td></tr>
 <tr><td>Anticorps</td><td><b>Naturels et réguliers</b>, sans immunisation : <b>IgM</b> anti-A, anti-B (règle de Landsteiner)</td><td><b>Immuns et irréguliers</b>, après transfusion ou grossesse : <b>IgG</b> (anti-D)</td></tr>
 <tr><td>Incompatibilité</td><td>IgM → <b>activation du complément</b> → complexe d'attaque membranaire → <b>hémolyse intravasculaire</b> immédiate → choc, <b>CIVD</b></td><td>Transfusion : <b>hémolyse extravasculaire retardée</b> ; grossesse : IgG qui traversent le placenta → <b>maladie hémolytique du nouveau-né</b> ; prévention par <b>Ig anti-D</b></td></tr></table>
 <h4>Le groupage ABO-RhD</h4>
 <ul><li><b>Épreuve globulaire (Beth-Vincent)</b> : GR du patient + réactifs <b>anti-A, anti-B</b> (± anti-AB) monoclonaux → on cherche les <b>antigènes</b>.</li>
 <li><b>Épreuve sérique (Simonin)</b> : sérum du patient + <b>GR tests A1 et B</b> → on cherche les <b>anticorps naturels</b>.</li>
 <li>Les deux doivent être <b>concordantes</b> ; <b>deux déterminations</b> sur deux prélèvements distincts. Techniques : tube, plaque, <b>gel-filtration</b> (agglutinats retenus en haut, GR libres au fond).</li>
 <li><b>Causes de discordance</b> : nouveau-né (pas encore d'Ac), sujet âgé ou immunodéprimé, cancer, <b>double population</b> après transfusion, sous-groupes faibles, polymorphisme.</li>
 <li>Le RhD est recherché par un <b>anti-D</b> ; le phénotype Rh-Kell complète le groupage.</li></ul>
 <h4>RAI et tests de Coombs (même base : l'antiglobuline)</h4>
 <p>Les IgG (12 nm) se fixent sur les GR sans les agglutiner (le <b>potentiel zêta</b> les tient à distance) : le <b>réactif antiglobuline</b> (anti-IgG ± anti-C3d) fait le pont.</p>
 <ul><li><b>Coombs indirect</b> : sérum du patient + GR tests de phénotype connu, 37 °C, lavage, antiglobuline → <b>Ac libres</b>. C'est la <b>RAI</b> (avant transfusion, pendant la grossesse) et le cross-match.</li>
 <li><b>Coombs direct</b> : GR du patient lavés + antiglobuline → <b>Ac fixés in vivo</b>. Anémie hémolytique auto-immune, <b>MHNN</b>, accident transfusionnel, agglutinines froides (anti-C3d +).</li></ul>`,
 plus:"Fais le tableau ABO / Rh à deux colonnes : en 6 lignes tu donnes antigène, génétique, anticorps et conséquences, et la prof voit que tu as compris la logique (naturel IgM vs immun IgG).",
 pieges:["Dire « hémolyse intravasculaire » pour le Rh : elle est extravasculaire et retardée.","Oublier l'épreuve de Simonin (sérique) : le groupage exige les deux épreuves.","Inverser Coombs direct et indirect.","Dire que les Ac anti-D sont naturels."],
 bareme:[{crit:"Définition des antigènes de groupe",pts:1,kw:[["allotyp","genetiquement"],["membrane","globule rouge","hematie"]]},{crit:"ABO : antigène glucidique, chr 9, IgM naturels",pts:2,kw:[["gluci","sucre","glycosyltransferase"],["chromosome 9","9q"],["igm"],["naturel"]]},{crit:"Rh : D protéique, chr 1, IgG immuns, MHNN",pts:2,kw:[["chromosome 1"],["igg"],["immun"],["mhnn","nouveau-ne","nouveau ne"]]},{crit:"Conséquences : hémolyse intravasculaire / retardée",pts:1.5,kw:[["intravasculaire"],["complement"],["extravasculaire","retardee"]]},{crit:"Groupage : Beth-Vincent + Simonin, 2 déterminations, discordances",pts:2,kw:[["beth"],["simonin"],["deux determinations","2 determinations"],["discordan"]]},{crit:"RAI et Coombs",pts:1.5,kw:[["rai"],["coombs indirect","indirect"],["coombs direct","direct"],["antiglobuline"]]}]},

{n:3, short:"PRI et techniques de dosage", t:"Axe « Protéines de la réaction inflammatoire et techniques de dosage » (question probable) : définir les PRI, préciser leur origine, leurs groupes et leur intérêt (CRP, PCT), puis décrire les techniques de dosage.",
 attend:["Origine moléculaire : PAMP → PRR → NF-κB → IL-6 → foie","Les 5 critères de la PRI idéale et le dosage combiné","Les 4 groupes (amplitude, délai, demi-vie, exemples)","CRP vs PCT","Turbidimétrie et néphélémétrie (+ chimiluminescence pour la PCT), excès d'antigène"],
 plan:["PRI : glycoprotéines hépatiques, variation positive ou négative, quelle que soit l'origine de l'inflammation","Origine : PAMP (lipide A du LPS) → PRR (TLR…) → NF-κB → TNFα, IL-6 → hépatocytes","5 critères de la PRI idéale ; aucune ne les remplit → dosage combiné","4 groupes : 1 CRP, PCT, SAA (×1000, 6-12 h, t½ 1 j) ; 2 haptoglobine, orosomucoïde, α1-antitrypsine, fibrinogène (×2-4, 24 h) ; 3 céruloplasmine, C3 (+50 %, >48 h) ; 4 négatives : albumine, transthyrétine, transferrine","CRP = inflammation aiguë et suivi ; PCT = infection bactérienne, normale dans les viroses","Techniques : turbidimétrie (lumière transmise) et néphélémétrie (lumière diffusée), en excès d'Ac ; latex ; PCT par chimiluminescence ; piège : effet crochet"],
 memo:"« Bactérie → TLR → NF-κB → IL-6 → foie → PRI. » Groupes : « 1 = CRP rapide, 2 = haptoglobine chronique, 3 = céruloplasmine tardive, 4 = albumine qui baisse ». Techniques : « turbidi = transmise, néphélé = diffusée ».",
 model:`<p>Les <b>protéines de la réaction inflammatoire (PRI)</b> sont des <b>glycoprotéines synthétisées essentiellement par le foie</b> sous l'effet des cytokines pro-inflammatoires (<b>TNFα, surtout IL-6</b>). Leur concentration sérique varie à la hausse ou à la baisse lors de <b>tout</b> processus inflammatoire, quelle que soit son origine (infectieuse, tumorale, auto-immune, traumatique).</p>
 <div class="flow">PAMP (ex. <b>lipide A du LPS</b>) → reconnu par les <b>PRR</b> (TLR, NLR, RLR, CLR) des cellules sentinelles → cascade → <b>NF-κB</b> migre dans le noyau → transcription des cytokines → <b>TNFα, IL-6</b> → récepteurs des <b>hépatocytes</b> → synthèse des PRI</div>
 <p><b>La PRI idéale</b> (5 critères) : variation liée à la seule inflammation ; indépendante de l'étiologie et des dysfonctions d'organe ; variation significative (± 25 %) même pour une inflammation modérée ; cinétique rapide avec <b>demi-vie courte</b> ; dosage simple, rapide, peu coûteux. <b>Aucune ne les remplit</b> : on fait un <b>dosage combiné</b>.</p>
 <table><tr><th>Groupe</th><th>Amplitude</th><th>Délai</th><th>Demi-vie</th><th>Protéines</th></tr>
 <tr><td>1</td><td>jusqu'à × 1000</td><td>6-12 h</td><td>≈ 1 jour</td><td><b>CRP, PCT, SAA</b></td></tr>
 <tr><td>2</td><td>× 2 à 4</td><td>≈ 24 h</td><td>2-6 jours</td><td><b>Haptoglobine, orosomucoïde, α1-antitrypsine, α1-antichymotrypsine, fibrinogène</b> (phase chronique)</td></tr>
 <tr><td>3</td><td>≈ + 50 %</td><td>&gt; 48 h</td><td>3-4 jours</td><td><b>Céruloplasmine, C3</b></td></tr>
 <tr><td>4</td><td>baisse</td><td>plusieurs jours</td><td>longue</td><td><b>Albumine, transthyrétine, transferrine</b> (PRI négatives)</td></tr></table>
 <ul><li><b>CRP</b> : recherche et <b>suivi</b> d'une inflammation aiguë ; monte dans les infections (surtout bactériennes) et les maladies non infectieuses ; baisse vite sous traitement efficace.</li>
 <li><b>PCT</b> : suspicion d'<b>infection bactérienne</b> (et fongique ou parasitaire profonde), sepsis ; <b>n'augmente pas</b> dans les viroses ni l'inflammation non infectieuse → aide à décider une antibiothérapie.</li></ul>
 <h4>Techniques de dosage</h4>
 <table><tr><th>Technique</th><th>Principe</th><th>Exemples</th></tr>
 <tr><td><b>Turbidimétrie</b></td><td>Ag (PRI) + Ac en <b>excès</b>, milieu liquide → complexes immuns → trouble ; on mesure la baisse de la <b>lumière transmise</b>, dans l'axe du faisceau ; automates de biochimie</td><td>CRP (souvent sur particules de latex), haptoglobine, orosomucoïde</td></tr>
 <tr><td><b>Néphélémétrie</b></td><td>Même réaction ; on mesure la <b>lumière diffusée</b> à un angle du faisceau ; plus sensible</td><td>CRP ultrasensible, IgG/A/M, C3, C4, transferrine</td></tr>
 <tr><td><b>Immunoanalyse avec traceur</b></td><td>Sandwich avec Ac marqués : <b>chimiluminescence</b> (ECLIA sur Cobas) ou <b>TRACE</b> (Kryptor)</td><td><b>PCT</b>, IL-6</td></tr></table>
 <div class="why"><b>Piège technique</b> : en très fort excès d'antigène, les complexes redeviennent solubles (<b>effet crochet</b>, courbe de Heidelberger) → résultat faussement bas ; les automates le détectent et rediluent. Un sérum <b>lactescent</b> trouble aussi le milieu et fausse le dosage.</div>`,
 plus:"Placer la courbe de Heidelberger (excès d'Ac → équivalence → excès d'Ag) pour expliquer pourquoi on travaille en excès d'Ac en milieu liquide : c'est le « pourquoi » qui relie les deux moitiés de la question.",
 pieges:["Dire que la PCT monte dans les viroses.","Confondre turbidimétrie (transmise) et néphélémétrie (diffusée).","Oublier le groupe 4 (PRI négatives).","Oublier l'origine hépatique sous IL-6."],
 bareme:[{crit:"Définition des PRI (foie, IL-6, toute inflammation)",pts:1.5,kw:[["foie","hepat"],["il-6","il 6","il6"],["glycoprotein"]]},{crit:"Origine : PAMP → PRR → NF-κB",pts:1,kw:[["pamp","lps"],["tlr","prr"],["nf-kb","nfkb","nf kb"]]},{crit:"5 critères + dosage combiné",pts:1.5,kw:[["demi-vie","demi vie"],["25"],["combin"]]},{crit:"4 groupes avec exemples",pts:2.5,kw:[["crp"],["haptoglobine"],["ceruloplasmine"],["albumine"],["1000"]]},{crit:"CRP vs PCT",pts:1.5,kw:[["procalcitonine","pct"],["bacterien"],["vira"]]},{crit:"Techniques : turbidimétrie, néphélémétrie, traceur, excès d'antigène",pts:2,kw:[["turbidimetr"],["nephelemetr"],["transmise"],["diffusee"],["crochet","exces d'antigene","exces d antigene","chimiluminescence"]]}]},

{n:4, short:"Exploration des protéines sériques", t:"Axe « Exploration des protéines sériques » (question probable) : présenter les examens d'exploration des protéines sériques (électrophorèse, immunofixation, dosage pondéral des immunoglobulines), leurs principes et l'interprétation des principaux profils.",
 attend:["Une démarche dans l'ordre : protéines totales → EPP → immunofixation → dosage pondéral","EPP : principe, gel vs capillaire, les 6 fractions et leur contenu","Immunofixation : principe et lecture d'un pic monoclonal","Les profils pathologiques typiques"],
 plan:["Protides totaux 60-83 g/L ; démarche : EPP en 1re intention → immunofixation si pic → dosage pondéral des Ig","EPP : protéines chargées négativement à pH alcalin migrent vers l'anode selon leur charge ; 6 fractions (albumine, α1, α2, β1, β2, γ)","Gel d'agarose (pH 8,6, coloration noir amide, densitométrie) vs capillaire (pH 10, détection UV 200 nm, automatisé)","Contenu : α1 = α1-antitrypsine, orosomucoïde ; α2 = haptoglobine, α2-macroglobuline ; β = transferrine, C3 ; γ = Ig","Immunofixation : électrophorèse + antisérums anti-G, A, M, κ, λ → bande étroite = Ig monoclonale (ex. IgG κ)","Dosage pondéral des IgG, IgA, IgM par néphélémétrie ou turbidimétrie ; profils : inflammation, gammapathie monoclonale, bloc β-γ (cirrhose), syndrome néphrotique, hypogammaglobulinémie"],
 memo:"« Je compte (protides), je sépare (EPP), je type (immunofixation), je dose (Ig). » Fractions : « Albumine, α1, α2, β, γ : du plus rapide (anode) au plus lent ».",
 model:`<p>L'<b>exploration des protéines sériques</b> suit une démarche du plus global au plus précis. Les <b>protides totaux</b> (60-83 g/L) donnent la quantité ; l'<b>électrophorèse</b> la répartition ; l'<b>immunofixation</b> le type d'une immunoglobuline anormale ; le <b>dosage pondéral</b> la quantité de chaque classe d'Ig.</p>
 <h4>1. Électrophorèse des protéines sériques (EPP)</h4>
 <p><b>Principe</b> : à pH alcalin, supérieur au point isoélectrique des protéines, elles sont <b>chargées négativement</b> et migrent dans un <b>champ électrique</b> vers l'<b>anode</b>, séparées selon leur charge nette. On obtient <b>6 fractions</b> : albumine (la plus anodique), α1, α2, β1, β2, γ (la plus cathodique, à cause de l'électroendosmose).</p>
 <table><tr><th>Gel d'agarose</th><th>Électrophorèse capillaire</th></tr>
 <tr><td>Tampon pH 8,6-9,2 ; fixation, coloration au <b>noir amide</b>, <b>densitométrie</b> (570 nm)</td><td>Capillaire de silice, tampon pH 10, voltage élevé ; détection directe en <b>UV à 200 nm</b> (liaisons peptidiques)</td></tr>
 <tr><td>Plus long, moins automatisé</td><td>Rapide, très automatisé (Capillarys, V8)</td></tr></table>
 <table><tr><th>Fraction</th><th>Contenu principal</th></tr>
 <tr><td>Albumine</td><td>Albumine (55-66 %)</td></tr><tr><td>α1</td><td>α1-antitrypsine, orosomucoïde</td></tr><tr><td>α2</td><td>Haptoglobine, α2-macroglobuline</td></tr><tr><td>β</td><td>Transferrine, hémopexine, C3, C4</td></tr><tr><td>γ</td><td><b>Immunoglobulines</b>, CRP</td></tr></table>
 <h4>2. Immunofixation (IF)</h4>
 <p>Le sérum migre sur <b>plusieurs pistes</b> ; on dépose sur chaque piste un antisérum : <b>anti-IgG, anti-IgA, anti-IgM, anti-κ, anti-λ</b>. L'Ig reconnue forme un <b>complexe immun insoluble</b> fixé dans le gel ; le reste est lavé ; révélation par coloration. Une <b>Ig monoclonale</b> donne une <b>bande étroite</b> sur une piste de chaîne lourde <b>et</b> sur une seule piste de chaîne légère (ex. <b>IgG κ</b>). Elle a remplacé l'immunoélectrophorèse (plus rapide, plus sensible).</p>
 <h4>3. Dosage pondéral des immunoglobulines</h4>
 <p>IgG, IgA, IgM dosées par <b>néphélémétrie ou turbidimétrie</b> (Ac anti-classe en excès, complexes immuns, lumière diffusée ou transmise) : déficits immunitaires, suivi des gammapathies.</p>
 <h4>4. Principaux profils</h4>
 <table><tr><th>Profil</th><th>Aspect</th></tr>
 <tr><td>Inflammation aiguë</td><td>α1 et α2 ↑ (PRI), albumine ↓</td></tr>
 <tr><td>Inflammation chronique</td><td>α2 ↑ et γ ↑ polyclonales (dôme large)</td></tr>
 <tr><td><b>Gammapathie monoclonale</b> (myélome, Waldenström, MGUS)</td><td><b>Pic étroit</b> le plus souvent en γ → immunofixation</td></tr>
 <tr><td>Cirrhose</td><td>Albumine ↓, <b>bloc β-γ</b> (fusion par ↑ des IgA)</td></tr>
 <tr><td>Syndrome néphrotique</td><td>Albumine et γ ↓, <b>α2 ↑↑</b> (α2-macroglobuline, retenue car trop grosse)</td></tr>
 <tr><td>Hypogammaglobulinémie</td><td>γ ↓ : déficit immunitaire, myélome à chaînes légères</td></tr></table>`,
 plus:"Explique un « pourquoi » : les γ sont les plus cathodiques alors qu'elles sont négatives, à cause de leur faible charge et de l'électroendosmose ; et pourquoi l'α2 monte dans le syndrome néphrotique (l'α2-macroglobuline est trop grosse pour être filtrée).",
 pieges:["Faire une immunofixation sans avoir vu de pic à l'EPP : c'est l'EPP d'abord.","Oublier les chaînes légères (κ, λ) dans l'immunofixation.","Dire que les protéines migrent vers la cathode (elles vont vers l'anode)."],
 bareme:[{crit:"Démarche : protides totaux → EPP → IF → dosage",pts:1,kw:[["protides","proteines totales"],["electrophorese"],["immunofixation"]]},{crit:"Principe de l'EPP (charge, pH alcalin, anode)",pts:2,kw:[["charge"],["8,6","alcalin","ph"],["anode"],["champ electrique"]]},{crit:"Gel vs capillaire",pts:1.5,kw:[["agarose","gel"],["capillaire"],["200 nm","uv"],["noir amide","densitom"]]},{crit:"6 fractions et contenu",pts:2,kw:[["albumine"],["alpha 1","α1","a1"],["haptoglobine"],["transferrine"],["immunoglobulines"]]},{crit:"Immunofixation : antisérums, bande monoclonale",pts:2,kw:[["anti-igg","igg"],["kappa","κ"],["lambda","λ"],["monoclonal"]]},{crit:"Profils pathologiques",pts:1.5,kw:[["pic"],["inflammation"],["cirrhose","bloc"],["nephrotique","hypogamma"]]}]},

{n:5, short:"Technologie TRACE", t:"Axe « Technologie TRACE » (question probable) : signification de l'acronyme, principe, avantages et applications de la technologie TRACE ; la situer parmi les dosages fluoro-immunologiques.",
 attend:["Acronyme exact : Time Resolved Amplified Cryptate Emission","Les 3 idées : lanthanide (cryptate d'europium), temps résolu, transfert d'énergie (TR-FRET)","Homogène = pas de lavage : savoir POURQUOI","Comparaison DELFIA / TRFIA / FPIA / TRACE","Automate Kryptor et applications"],
 plan:["TRACE = Time Resolved Amplified Cryptate Emission ; application commerciale du TR-FRET ; automate Kryptor","Cryptate d'europium : excitation 337 nm, émission 620 nm, durée ≈ 1 ms (contre ns), écart de Stokes ≈ 280 nm","Principe : Ac1 + donneur (cryptate Eu), Ac2 + accepteur ; l'antigène les rapproche → transfert d'énergie → l'accepteur émet ; lecture différée","Homogène : le signal n'existe que si les deux Ac sont proches → pas besoin de séparer lié et libre → pas de lavage","Avantages : sensibilité, bruit de fond quasi nul, rapidité, petites et grosses molécules, automatisé ; comparaison avec DELFIA (hétérogène)","Applications : PCT, marqueurs cardiaques, hormones, dépistage prénatal (PAPP-A, β-hCG libre)"],
 memo:"« TRACE = Temps Résolu + Amplifié + Cryptate + Émission. » Image : deux anticorps qui se tiennent la main sur l'antigène ; seuls ensemble, ils s'allument. Lecture tardive : le bruit est déjà éteint.",
 model:`<p><b>TRACE</b> = <b>T</b>ime <b>R</b>esolved <b>A</b>mplified <b>C</b>ryptate <b>E</b>mission : émission amplifiée de cryptate, résolue dans le temps. C'est une <b>application commerciale optimisée</b> (automate <b>Kryptor</b>) du principe <b>TR-FRET</b> (<i>Time-Resolved Fluorescence Resonance Energy Transfer</i>) : un <b>dosage fluoro-immunologique homogène</b>, sans lavage.</p>
 <h4>Les trois idées du principe</h4>
 <ol><li><b>Un lanthanide comme marqueur</b> : le <b>cryptate d'europium</b> (europium piégé dans une cage moléculaire). Excitation à <b>337 nm</b>, émission à <b>620 nm</b>, <b>écart de Stokes ≈ 280 nm</b> et surtout une émission très <b>longue</b> (≈ 1 ms, contre 3-5 ns pour la fluorescéine, soit 200 000 fois plus).</li>
 <li><b>Une lecture résolue dans le temps</b> : on mesure après un <b>délai</b> ; la fluorescence parasite du sérum et du plastique (quelques ns) est déjà éteinte, il ne reste que le signal du lanthanide → <b>bruit de fond quasi nul</b>.</li>
 <li><b>Un transfert d'énergie (FRET)</b> : sandwich avec <b>deux anticorps</b>, l'un marqué par le <b>donneur</b> (cryptate d'europium), l'autre par un <b>accepteur</b> fluorescent. Sans antigène, les deux sont éloignés : pas de transfert. Quand l'antigène les <b>rapproche</b>, l'énergie du donneur excité est <b>transférée</b> à l'accepteur, qui émet à sa propre longueur d'onde (≈ 665 nm) : c'est le <b>signal</b>, proportionnel à la concentration.</li></ol>
 <div class="why"><b>Pourquoi pas de lavage ?</b> Le signal n'existe que si donneur et accepteur sont <b>proches</b>, c'est-à-dire liés au même antigène. Les anticorps libres ne donnent pas de signal : inutile de séparer le lié du libre. La technique est <b>homogène</b>, tout se passe en phase liquide.</div>
 <h4>Avantages</h4>
 <ul><li><b>Très haute sensibilité</b>, faible bruit de fond (temps résolu + grand écart de Stokes).</li>
 <li><b>Rapide et simple</b> : pas de lavage, pas de phase solide, automatisé (Kryptor).</li>
 <li>Dose aussi bien les <b>petites que les grosses molécules</b>.</li>
 <li>Mesure en continu (cinétique) ; le rapport des deux émissions corrige les interférences du milieu (complément).</li></ul>
 <h4>Place parmi les dosages fluoro-immunologiques</h4>
 <table><tr><th>Technique</th><th>Phase</th><th>Principe</th><th>Applications</th></tr>
 <tr><td>DELFIA</td><td>Hétérogène (lavages)</td><td>Chélates de lanthanides + dissociation qui amplifie le signal</td><td>Cytokines, hormones, marqueurs tumoraux</td></tr>
 <tr><td>TRFIA</td><td>Hétérogène</td><td>Fluorescence retardée des lanthanides</td><td>Faibles concentrations</td></tr>
 <tr><td>FPIA</td><td>Homogène</td><td>Polarisation de fluorescence (fluorescéine)</td><td>Médicaments, toxiques</td></tr>
 <tr><td><b>TRACE</b></td><td><b>Homogène</b></td><td>Cryptates de lanthanides, émission retardée, TR-FRET</td><td><b>PCT</b>, marqueurs cardiaques, hormones, <b>dépistage prénatal</b> (PAPP-A, β-hCG libre)</td></tr></table>
 <p class="small muted">Le nom de l'accepteur (XL665) et la longueur d'onde de 665 nm sont des compléments au polycopié.</p>`,
 plus:"Explique en une phrase pourquoi homogène = pas de lavage (le signal n'existe que si les deux Ac sont proches) et pourquoi temps résolu = pas de bruit (le bruit s'éteint en nanosecondes, le cryptate dure une milliseconde). Ce sont exactement les « pourquoi » qu'elle attend.",
 pieges:["Écrire « Trace » comme un mot ordinaire sans l'acronyme.","Dire que TRACE est hétérogène : c'est DELFIA qui l'est.","Confondre la fluorescéine (ns) et le cryptate (ms)."],
 bareme:[{crit:"Acronyme exact et lien TR-FRET, Kryptor",pts:2,kw:[["time resolved"],["cryptate"],["emission"],["kryptor","fret"]]},{crit:"Cryptate d'europium : durée, écart de Stokes",pts:1.5,kw:[["europium"],["stokes"],["ms","milliseconde","longue"]]},{crit:"Temps résolu : bruit de fond éliminé",pts:1.5,kw:[["temps resolu","differee","delai"],["bruit de fond"]]},{crit:"Transfert d'énergie donneur → accepteur, sandwich",pts:2,kw:[["donneur"],["accepteur"],["transfert"],["rapproch","proche"]]},{crit:"Homogène, pas de lavage : pourquoi",pts:1.5,kw:[["homogene"],["lavage"]]},{crit:"Avantages, comparaison, applications",pts:1.5,kw:[["sensib"],["delfia","fpia"],["pct","procalcitonine","prenatal","cardiaque"]]}]},

{n:6, short:"Hémogramme et automates", t:"Axe « Hémogramme et automates d'hématologie » (question probable) : définir l'hémogramme et ses paramètres, puis décrire les principes de mesure des automates d'hématologie et les étapes du prélèvement au compte rendu.",
 attend:["Définition de la NFS, tube EDTA, et les paramètres des 3 lignées","Les principes : impédance, diffraction (FSC/SSC), conductivité, cytochimie peroxydase, fluorescence, Hb à 540 nm","La focalisation hydrodynamique (pourquoi les cellules passent une par une)","Les étapes et les deux validations (CIQ 3 niveaux)"],
 plan:["NFS : exploration de base, sang total sur EDTA (violet) ; lignée rouge, blanche, plaquettes","Paramètres : GR, Hb, Ht, VGM, TCMH, CCMH, IDR ; GB + formule ; plaquettes, VPM ; alarmes","Focalisation hydrodynamique : liquide de gaine → cellules une par une → pas de coïncidence","Impédance (Coulter) : nombre et volume ; diffraction laser : taille (FSC) et granularité (SSC) ; conductivité HF : noyau ; Hb : lyse + 540 nm","Autres : cytochimie (peroxydase, ADVIA), fluorocytométrie (réticulocytes, Sysmex) ; DxH 900 = VCS","Étapes : prélèvement → tri → automate → déchets (DASRI) → validation analytique (CIQ 3 niveaux) → validation biologique → compte rendu"],
 memo:"« Impédance = combien et quel volume ; FSC = taille ; SSC = granules ; conductivité = noyau ; 540 nm = hémoglobine. » Et : « une cellule à la fois, sinon deux petites = une grosse ».",
 model:`<p>L'<b>hémogramme</b> (numération formule sanguine, <b>NFS</b>) est l'exploration hématologique de base : étude quantitative et qualitative des trois lignées du sang. Il se fait sur <b>sang total prélevé sur EDTA</b> (bouchon violet), qui chélate le calcium sans déformer les cellules.</p>
 <table><tr><th>Lignée</th><th>Paramètres</th></tr>
 <tr><td>Rouge</td><td>GR, <b>hémoglobine</b>, hématocrite, <b>VGM</b>, <b>TCMH</b>, <b>CCMH</b>, IDR, réticulocytes</td></tr>
 <tr><td>Blanche</td><td>GB et <b>formule leucocytaire</b> (neutrophiles, éosinophiles, basophiles, lymphocytes, monocytes), en % et en valeur absolue</td></tr>
 <tr><td>Plaquettaire</td><td>Plaquettes, VPM, IDP</td></tr>
 <tr><td>+</td><td><b>Alarmes</b> : cellules anormales, agrégats, blastes</td></tr></table>
 <h4>Principes de mesure des automates</h4>
 <p><b>Focalisation hydrodynamique</b> : un liquide de gaine, plus rapide, entoure et étire l'échantillon ; les cellules passent <b>une par une</b> devant le détecteur. Sans elle, deux cellules passant ensemble seraient comptées comme une seule grosse (coïncidence : numération sous-estimée, volume surestimé). C'est la base de la <b>cytométrie en flux</b>.</p>
 <table><tr><th>Principe</th><th>Comment</th><th>Information</th></tr>
 <tr><td><b>Impédance</b> (principe de Coulter)</td><td>Chaque cellule qui traverse l'orifice entre deux électrodes fait varier la résistance : une impulsion</td><td><b>Nombre</b> (impulsions) et <b>volume</b> (hauteur) : GR, GB, plaquettes, VGM, IDR, VPM</td></tr>
 <tr><td><b>Diffraction laser</b></td><td>Petits angles (<b>FSC</b>) / grands angles à 90° (<b>SSC</b>)</td><td><b>Taille</b> / <b>granularité</b>, contenu</td></tr>
 <tr><td><b>Conductivité haute fréquence</b></td><td>Onde électromagnétique qui traverse la membrane</td><td>Densité du <b>noyau</b>, composition interne</td></tr>
 <tr><td><b>Cytochimie</b></td><td>Activité <b>peroxydase</b> des GB mesurée en spectrophotométrie (ADVIA)</td><td>Formule</td></tr>
 <tr><td><b>Fluorescence</b></td><td>Fluorochrome fixé sur l'ARN/ADN, excité par un laser (Sysmex)</td><td><b>Réticulocytes</b>, érythroblastes, formule</td></tr>
 <tr><td><b>Colorimétrie à ≈ 540 nm</b></td><td>Lyse des GR, Hb transformée en dérivé stable, absorbance (Beer-Lambert)</td><td><b>Hémoglobine</b> → TCMH, CCMH</td></tr></table>
 <p>Le <b>Beckman Coulter DxH 900</b> combine <b>V</b>olume (impédance), <b>C</b>onductivité et diffraction (<b>S</b>catter) : l'analyse <b>tridimensionnelle</b> sépare les 5 populations de la formule.</p>
 <h4>Du prélèvement au compte rendu</h4>
 <ol><li>Prélèvement sur EDTA, identification, homogénéisation.</li>
 <li>Réception, <b>tri</b>, passage sur l'automate (traitement chimique : lyse des GR, marquage des GB selon le canal).</li>
 <li><b>Déchets</b> : effluents liquides décontaminés par l'automate ; solides en <b>DASRI</b>.</li>
 <li><b>Validation analytique</b> : <b>CIQ à 3 niveaux</b> (bas, normal, haut), matin et soir, conformes ; pas d'alarme.</li>
 <li><b>Validation biologique</b> par le biologiste (cohérence clinique, antériorités ; frottis au MGG si alarme).</li>
 <li>Transmission et <b>compte rendu</b>.</li></ol>`,
 plus:"Explique la coïncidence (deux petites cellules lues comme une grosse) : c'est le « pourquoi » de la focalisation hydrodynamique, et la prof l'aime. Mentionne le frottis au MGG quand l'automate donne une alarme.",
 pieges:["Confondre FSC (taille) et SSC (granularité).","Dire que l'impédance est optique : elle est électrique.","Oublier l'hémoglobine (méthode colorimétrique à 540 nm).","Oublier la validation biologique."],
 bareme:[{crit:"Définition de la NFS, tube EDTA",pts:1,kw:[["numeration formule","nfs"],["edta"]]},{crit:"Paramètres des 3 lignées",pts:2,kw:[["vgm"],["tcmh","ccmh"],["formule"],["plaquettes"]]},{crit:"Focalisation hydrodynamique : une par une, coïncidence",pts:1.5,kw:[["focalisation","hydrodynamique","gaine"],["une par une"],["coincidence"]]},{crit:"Impédance, diffraction (FSC/SSC), conductivité",pts:2.5,kw:[["impedance","coulter"],["fsc","taille"],["ssc","granular"],["conductiv"]]},{crit:"Cytochimie, fluorescence, Hb 540 nm",pts:1.5,kw:[["peroxydase"],["fluoresc","reticulocyt"],["540","hemoglobine"]]},{crit:"Étapes et validations (CIQ 3 niveaux)",pts:1.5,kw:[["validation analytique"],["validation biologique"],["ciq","3 niveaux","trois niveaux"]]}]}
];

const QF_PLAN = [
 ["2026-12-14","Q1 bactériologie : apprendre le schéma par cœur (le redessiner 3 fois sans regarder)"],
 ["2026-12-15","Q1 MALDI-TOF : acronyme, principe en 4 étapes, avantages, limites ; rédiger Q1 en entier"],
 ["2026-12-16","Axe groupes sanguins : tableau ABO / Rh, puis groupage et Coombs"],
 ["2026-12-17","Rédiger Q2 ; réciter le plan de Q1"],
 ["2026-12-18","Axe PRI : origine, 5 critères, 4 groupes, CRP/PCT"],
 ["2026-12-19","PRI : techniques (turbidi, néphélé, Heidelberger) ; rédiger Q3"],
 ["2026-12-20","Pause ou relecture légère des mémos"],
 ["2026-12-21","Axe protéines sériques : EPP, fractions, gel vs capillaire"],
 ["2026-12-22","Immunofixation, profils ; rédiger Q4 ; réciter Q2"],
 ["2026-12-23","Axe TRACE : cryptate, temps résolu, FRET ; tableau DELFIA/FPIA/TRACE ; rédiger Q5"],
 ["2026-12-24","Axe hémogramme : paramètres, focalisation, principes ; réciter Q3"],
 ["2026-12-25","Hémogramme : étapes et validations ; rédiger Q6"],
 ["2026-12-26","Tirage n° 1 (3 questions, 45 min) puis correction par Claude"],
 ["2026-12-27","« 3 questions surprises » : cours chapitres 1 à 3 (bases, agglutination) dans l'onglet Cours + QCM"],
 ["2026-12-28","Surprises : chapitres 5 à 8 (ELISA, fluorescence, luminescence, blot) + QCM"],
 ["2026-12-29","Surprises : chapitres 9, 10, 14 (applications, qualité, pré-analytique) + annale de l'an dernier"],
 ["2026-12-30","Réécrire Q1 en entier (schéma + MALDI) ; réciter les 6 plans"],
 ["2026-12-31","Tirage n° 2 (6 questions) en conditions réelles"],
 ["2027-01-01","Repos ; relire seulement les 6 mémos"],
 ["2027-01-02","Retravailler les 2 questions les plus faibles ; oral avec la prof (Claude) sur chacune"],
 ["2027-01-03","Examen blanc complet de l'onglet « Examen blanc » (toutes les parties du cours)"],
 ["2027-01-04","Veille : redessiner le schéma de Q1, relire les 6 plans et les mémos, dormir tôt"]
];
/* ===== VUE ===== */
const qfSt = () => (ST.qf || (ST.qf = {d:{}, m:{}, p:{}, plan:{}, last:{}}));
const QFLV = [["0","À revoir",1],["1","Presque",2],["2","Maîtrisé",4]];
function qfNext(n){ const s=qfSt(), lv=s.m[n], l=s.last[n]; if(lv==null||!l) return 0; const days=QFLV[+lv][2]; return new Date(l).getTime()+days*DAY; }
function qfKwGrade(q,t){ const nt=" "+norm(t)+" "; return q.bareme.map(x=>{ const f=x.kw.filter(gr=>gr.some(k=>{const nk=norm(k);return nk.trim()&&nt.includes(nk);})).length; return {...x, got:Math.min(x.pts, Math.round(x.pts*f/x.kw.length*4)/4)}; }); }
const QFUI = {n:1, mode:"apprendre", oral:[], tirage:null};

VIEWS.qf = (app, sub) => {
  if (sub && /^\d$/.test(sub)) QFUI.n=+sub;
  if (sub==="tirage") QFUI.mode="tirage";
  const s=qfSt(), q=QF.find(x=>x.n===QFUI.n)||QF[0];
  const d=new Date(QF_DATE+"T00:00:00"), now=new Date(); now.setHours(0,0,0,0); const dl=Math.round((d-now)/DAY);
  const due = QF.filter(x=>qfNext(x.n)<=Date.now()).map(x=>x.n);
  const dash = QF.map(x=>{ const lv=s.m[x.n]; const cls=lv==null?"":lv==="2"?"ok":lv==="1"?"mid":"ko"; return `<a class="qfcard ${x.n===q.n&&QFUI.mode!=="tirage"?"cur":""} ${cls}" href="#qf-${x.n}"><span class="mono small">Q${x.n}</span><b>${esc(x.short)}</b><span class="small muted">${lv==null?"Pas encore évaluée":QFLV[+lv][1]}${due.includes(x.n)&&lv!=null?" · à refaire":""}</span></a>`; }).join("");
  const today = new Date().toISOString().slice(0,10);
  app.innerHTML = `<div class="stack">
  <div><span class="eyebrow">Examen final du mardi 5 janvier</span><h2>Examen final : la question connue et les 5 axes</h2><p class="muted" style="max-width:74ch;margin:4px 0 0">Pour chaque question : ce que la prof attend, le plan à retenir, un moyen mnémotechnique, une réponse modèle, les pièges, puis l'entraînement (réciter le plan, rédiger, se faire corriger, passer l'oral). ${dl>0?`<b>J − ${dl}.</b>`:""}</p></div>
  <div class="qfdash">${dash}</div>
  <div class="row"><button class="btn ${QFUI.mode!=="tirage"?"primary":""}" id="mLearn">Travailler une question</button><button class="btn ${QFUI.mode==="tirage"?"primary":""}" id="mTir">Tirage au sort (examen blanc)</button><button class="btn ghost" id="mPlan">Mon planning jusqu'au 5 janvier</button></div>
  <div id="qfbody"></div></div>`;
  $("#mLearn",app).onclick=()=>{ QFUI.mode="apprendre"; VIEWS.qf(app); };
  $("#mTir",app).onclick=()=>{ QFUI.mode="tirage"; VIEWS.qf(app); };
  $("#mPlan",app).onclick=()=>{ QFUI.mode="plan"; VIEWS.qf(app); };
  const body=$("#qfbody",app);
  if (QFUI.mode==="plan") {
    body.innerHTML=`<div class="panel stack"><h3>Planning jusqu'au 5 janvier</h3><p class="small muted" style="margin:0">Une à deux questions par jour, puis des tirages au sort, puis des réécritures. Chaque jour aussi : 10 minutes de flashcards.</p>
    ${QF_PLAN.map(([dt,txt])=>{ const k=dt, D=new Date(dt+"T00:00:00"); const lab=D.toLocaleDateString("fr-FR",{weekday:"short",day:"numeric",month:"short"}); return `<label class="plan-day ${dt===today?"today":""}"><span class="d">${esc(lab)}</span><span class="row" style="gap:8px;align-items:flex-start"><input type="checkbox" data-k="${k}" ${s.plan[k]?"checked":""}><span>${esc(txt)}</span></span></label>`; }).join("")}
    <div class="plan-day"><span class="d">mar. 5 janv.</span><span><b>Examen.</b> Lis chaque consigne deux fois, souligne les verbes et les nombres demandés, fais un plan de 3 lignes avant d'écrire.</span></div></div>`;
    $$("input[data-k]",body).forEach(c=>c.onchange=()=>{ s.plan[c.dataset.k]=c.checked; save(); });
    return;
  }
  if (QFUI.mode==="tirage") { renderTirageF(body); return; }
  const lv=s.m[q.n];
  body.innerHTML=`<div class="panel stack">
   <div class="row" style="justify-content:space-between"><span class="eyebrow">Question ${q.n} sur ${QF.length} · barème sur 10</span><span class="row" style="gap:6px">${q.n>1?`<a class="btn sm ghost" href="#qf-${q.n-1}">← Q${q.n-1}</a>`:""}${q.n<QF.length?`<a class="btn sm ghost" href="#qf-${q.n+1}">Q${q.n+1} →</a>`:""}</span></div>
   <p class="qtext" style="margin:0">${esc(q.t)}</p>
   <div class="grid g2"><div class="fb" style="background:var(--acc-soft)"><b class="v">Ce que la prof attend</b><ul style="margin:0;padding-left:1.1em">${q.attend.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>
   <div class="fb" style="background:var(--stop-soft)"><b class="v">Moyen mnémotechnique</b><p style="margin:0">${esc(q.memo)}</p></div></div>
  </div>
  <div class="panel stack"><div><span class="eyebrow">Étape 1</span><h3 style="margin-top:2px">Apprendre le plan</h3></div>
   <ol class="qfplan">${q.plan.map(p=>`<li>${esc(p)}</li>`).join("")}</ol>
   <details><summary style="cursor:pointer"><b>Lire la réponse modèle complète</b></summary><div class="model" style="margin-top:8px">${q.model}</div></details>
   <div class="fb ok"><b class="v">Le petit plus qui fait la différence</b><p style="margin:0">${esc(q.plus)}</p></div>
   <div class="fb ko"><b class="v">Pièges</b><ul style="margin:0;padding-left:1.1em">${q.pieges.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div></div>
  <div class="panel stack"><div><span class="eyebrow">Étape 2</span><h3 style="margin-top:2px">Réciter le plan de mémoire</h3></div>
   <p class="small muted" style="margin:0">Cache tout, écris les grandes parties de ta réponse, puis révèle et coche ce que tu avais.</p>
   <textarea id="rec" placeholder="Les grandes parties de ta réponse, une par ligne…">${esc(s.p[q.n]||"")}</textarea>
   <div class="row"><button class="btn sm primary" id="recShow">Comparer avec le plan</button></div><div id="recOut"></div></div>
  <div class="panel stack"><div><span class="eyebrow">Étape 3</span><h3 style="margin-top:2px">Rédiger comme à l'examen</h3></div>
   <textarea id="qfans" style="min-height:260px" placeholder="Ta copie : introduction, plan, mots-clés en gras dans ta tête, tableau si la consigne le demande.">${esc(s.d[q.n]||"")}</textarea>
   <div class="row"><span class="small muted mono" id="qfwc"></span></div>
   <div class="row"><button class="btn sm primary" id="qfkw">Correction rapide</button><button class="btn sm claude needs-claude" id="qfcl">Correction détaillée par Claude</button><button class="btn sm" id="qfmd">Voir la réponse modèle</button></div>
   <details><summary class="small" style="cursor:pointer">Barème sur 10</summary><ul class="small" style="margin:6px 0 0;padding-left:1.1em">${q.bareme.map(b=>`<li>${esc(b.crit)} — ${fr(b.pts,1)} pt</li>`).join("")}</ul></details>
   <div id="qfres" class="stack"></div></div>
  <div class="panel stack needs-claude-panel"><div><span class="eyebrow">Étape 4</span><h3 style="margin-top:2px">L'oral : la prof t'interroge</h3></div>
   <p class="small muted" style="margin:0">Claude joue la prof sur cette question : une question à la fois, puis des « pourquoi ? » et des « comment ? ».</p>
   <div id="qfchat" class="stack"></div>
   <div class="row"><button class="btn sm primary needs-claude" id="qfos">${QFUI.oral.length&&QFUI.oralN===q.n?"Recommencer":"Commencer l'oral"}</button></div>
   <div id="qfoin" ${QFUI.oral.length&&QFUI.oralN===q.n?"":"hidden"}><textarea id="qfot" placeholder="Ta réponse orale (écris-la comme tu la dirais)…"></textarea><div class="row" style="margin-top:6px"><button class="btn sm primary" id="qfosend">Répondre</button></div></div></div>
  <div class="panel stack"><div><span class="eyebrow">Étape 5</span><h3 style="margin-top:2px">Où en es-tu sur cette question ?</h3></div>
   <div class="row">${QFLV.map(([k,l,dd])=>`<button class="btn sm ${lv===k?"primary":""}" data-lv="${k}">${l}</button>`).join("")}</div>
   <p class="small muted" style="margin:0">« À revoir » la ramène demain, « Presque » dans 2 jours, « Maîtrisé » dans 4 jours. Le tableau du haut te montre ce qui est à refaire.</p></div>`;
  const rec=$("#rec",body); rec.oninput=()=>{ s.p[q.n]=rec.value; save(); };
  $("#recShow",body).onclick=()=>{ $("#recOut",body).innerHTML=`<div class="stack">${q.plan.map((p,i)=>`<label class="row" style="gap:8px;align-items:flex-start"><input type="checkbox" class="rc"><span class="small">${esc(p)}</span></label>`).join("")}<div class="small mono" id="rcs"></div></div>`;
    const upd=()=>{ const c=$$(".rc",body).filter(x=>x.checked).length; $("#rcs",body).textContent=`${c} / ${q.plan.length} parties retrouvées`; }; $$(".rc",body).forEach(x=>x.onchange=upd); upd(); };
  const ta=$("#qfans",body), wc=()=>{ $("#qfwc",body).textContent=(ta.value.trim()?ta.value.trim().split(/\s+/).length:0)+" mots"; }; wc();
  ta.oninput=()=>{ s.d[q.n]=ta.value; save(); wc(); };
  const res=$("#qfres",body);
  $("#qfkw",body).onclick=()=>{ if(ta.value.trim().length<40){toast("Rédige d'abord ta réponse");return;} const g=qfKwGrade(q,ta.value), tot=g.reduce((a,x)=>a+x.got,0);
    res.innerHTML=`<div><span class="eyebrow">Correction rapide par mots-clés</span><div class="score">${fr(tot,2)} / 10</div><p class="small muted">Elle vérifie la présence des notions du barème, pas la justesse du raisonnement : elle montre surtout ce qui manque.</p></div><div>${g.map(x=>`<div class="crit"><span>${x.got>=x.pts?"✓":x.got>0?"◐":"✗"} ${esc(x.crit)}</span><span class="pts">${fr(x.got,2)}/${fr(x.pts,1)}</span></div>`).join("")}</div>`; };
  $("#qfmd",body).onclick=e=>{ res.insertAdjacentHTML("beforeend",`<div class="model"><span class="eyebrow">Réponse modèle</span><div style="margin-top:6px">${q.model}</div></div>`); e.currentTarget.disabled=true; };
  $("#qfcl",body).onclick=async e=>{ const t=ta.value.trim(); if(t.length<40){toast("Rédige d'abord ta réponse");return;} const b=e.currentTarget; b.disabled=true; await claudeAnnale(res,{pts:10,t:q.t,bareme:q.bareme,model:q.model},t); b.disabled=false; };
  $$("[data-lv]",body).forEach(b=>b.onclick=()=>{ s.m[q.n]=b.dataset.lv; s.last[q.n]=Date.now(); save(); toast("Noté"); VIEWS.qf(app); });
  // oral
  const chat=$("#qfchat",body);
  const drawChat=()=>{ chat.innerHTML=QFUI.oralN===q.n?QFUI.oral.slice(1).map(m=>`<div class="${m.role==="assistant"?"claude-out":"ask"}" style="${m.role==="assistant"?"margin-right:6%":"margin-left:6%"}"><span class="eyebrow">${m.role==="assistant"?"La prof":"Toi"}</span><div style="white-space:pre-wrap;margin-top:4px">${esc(m.content)}</div></div>`).join(""):""; };
  drawChat();
  const turn=async()=>{ if(!SAMPLE) return; const bub=document.createElement("div"); bub.className="claude-out"; bub.style.marginRight="6%"; bub.innerHTML=`<span class="eyebrow">La prof</span><div style="white-space:pre-wrap;margin-top:4px">…</div>`; chat.append(bub); const out=bub.lastChild;
    try{ const r=await SAMPLE(QFUI.oral,{cache:false,onText:({text})=>{out.textContent=text;}}); QFUI.oral.push({role:"assistant",content:r.text}); drawChat(); $("#qfoin",body).hidden=false; }
    catch(err){ out.textContent=claudeErr(err)||""; } };
  $("#qfos",body).onclick=()=>{ QFUI.oralN=q.n; QFUI.oral=[{role:"user",content:`${PROF_STYLE}
Tu fais passer un oral à ton étudiante sur cette question d'examen : « ${q.t} ».
Réponse attendue (ne la donne pas d'un coup) : ${strip(q.model)}
Règles : pose UNE question courte à la fois, en partant de la consigne, puis relance par « pourquoi ? », « comment ? », « donne un exemple », « et si… ? ». Après chaque réponse de l'étudiante : dis en une phrase ce qui est juste, corrige ce qui est faux ou manque, puis pose la question suivante. Après 6 échanges, donne une note sur 10 et les 3 points à retravailler. Réponds en français, sans markdown. Commence par ta première question.`}]; drawChat(); turn(); };
  const send=()=>{ const t=$("#qfot",body).value.trim(); if(!t) return; QFUI.oral.push({role:"user",content:t}); $("#qfot",body).value=""; drawChat(); turn(); };
  $("#qfosend",body).onclick=send;
};

function renderTirageF(body){
  const s=qfSt();
  if(!QFUI.tirage){
    body.innerHTML=`<div class="panel stack"><h3>Tirage au sort</h3><p class="small muted" style="margin:0">Comme le jour de l'examen : des questions tirées au hasard parmi les 6 sujets, à rédiger sans notes, chronomètre en marche. Les questions « À revoir » ont plus de chances de sortir.</p>
    <div class="row"><label class="field" style="flex-direction:row;align-items:center;gap:8px">Nombre de questions <select id="tn"><option>2</option><option selected>3</option><option>4</option><option value="6">6 (tout)</option></select></label><label class="field" style="flex-direction:row;align-items:center;gap:8px">Temps <select id="tt"><option value="30">30 min</option><option value="45" selected>45 min</option><option value="60">60 min</option><option value="90">90 min</option></select></label><button class="btn primary" id="tgo">Tirer les questions</button></div></div>`;
    $("#tgo",body).onclick=()=>{ const n=+$("#tn",body).value, mins=+$("#tt",body).value; const pool=[]; QF.forEach(x=>{ const w=s.m[x.n]==="2"?1:s.m[x.n]==="1"?2:3; for(let i=0;i<w;i++) pool.push(x.n); }); const pick=[]; while(pick.length<n){ const v=pool[Math.floor(Math.random()*pool.length)]; if(!pick.includes(v)) pick.push(v); }
      QFUI.tirage={qs:pick.sort((a,b)=>a-b), end:Date.now()+mins*60000, ans:{}, done:false}; renderTirageF(body); };
    return;
  }
  const T=QFUI.tirage;
  body.innerHTML=`<div class="panel row" style="justify-content:space-between;position:sticky;top:0;z-index:2"><span class="eyebrow">Examen blanc · ${T.qs.length} questions</span><span class="row"><span class="mono" id="tclock"></span><button class="btn sm ${T.done?"":"primary"}" id="tfin" ${T.done?"disabled":""}>Rendre la copie</button><button class="btn sm ghost" id="tnew">Nouveau tirage</button></span></div>
  ${T.qs.map(n=>{ const q=QF.find(x=>x.n===n); return `<div class="panel stack" data-n="${n}"><span class="eyebrow">Question ${n} · sur 10</span><p class="qtext" style="margin:0">${esc(q.t)}</p><textarea style="min-height:220px" ${T.done?"readonly":""} placeholder="Ta réponse…">${esc(T.ans[n]||"")}</textarea><div class="tres stack"></div></div>`; }).join("")}`;
  $$("[data-n] textarea",body).forEach(ta=>ta.oninput=()=>{ T.ans[ta.closest("[data-n]").dataset.n]=ta.value; });
  const clk=$("#tclock",body); const tick=()=>{ if(!document.body.contains(clk)||T.done) return; const r=Math.max(0,Math.round((T.end-Date.now())/1000)); clk.textContent=`${String(Math.floor(r/60)).padStart(2,"0")}:${String(r%60).padStart(2,"0")} restantes`; if(r===0){ toast("Temps écoulé : rends ta copie"); return; } setTimeout(tick,1000); }; tick();
  const correct=()=>{ T.done=true; let tot=0; T.qs.forEach(n=>{ const q=QF.find(x=>x.n===n), box=body.querySelector(`[data-n="${n}"]`), t=T.ans[n]||""; const g=qfKwGrade(q,t), sc=g.reduce((a,x)=>a+x.got,0); tot+=sc; const r=$(".tres",box);
      r.innerHTML=`<div class="row" style="justify-content:space-between"><span class="score" style="font-size:1.4rem">${fr(sc,2)} / 10</span><span class="row"><button class="btn sm claude needs-claude tcl">Correction par Claude</button><button class="btn sm tmd">Réponse modèle</button><a class="btn sm ghost" href="#qf-${n}">Travailler Q${n}</a></span></div><div>${g.map(x=>`<div class="crit"><span>${x.got>=x.pts?"✓":x.got>0?"◐":"✗"} ${esc(x.crit)}</span><span class="pts">${fr(x.got,2)}/${fr(x.pts,1)}</span></div>`).join("")}</div>`;
      $(".tmd",r).onclick=e=>{ r.insertAdjacentHTML("beforeend",`<div class="model">${q.model}</div>`); e.currentTarget.disabled=true; };
      $(".tcl",r).onclick=async e=>{ if(t.trim().length<40){toast("Réponse trop courte");return;} const b=e.currentTarget; b.disabled=true; await claudeAnnale(r,{pts:10,t:q.t,bareme:q.bareme,model:q.model},t); b.disabled=false; }; });
    $$("[data-n] textarea",body).forEach(x=>x.readOnly=true); $("#tfin",body).disabled=true;
    body.insertAdjacentHTML("afterbegin",`<div class="panel"><span class="eyebrow">Correction rapide (mots-clés)</span><div class="score">${fr(tot*20/(10*T.qs.length),1)} / 20</div><p class="small muted" style="margin:0">Estimation par mots-clés. Pour une vraie note, demande la correction par Claude question par question.</p></div>`); };
  $("#tfin",body).onclick=correct;
  $("#tnew",body).onclick=()=>{ QFUI.tirage=null; renderTirageF(body); };
}
/* ===== EXAMEN BLANC 6 + 3 : questions fixes + surprises intelligentes ===== */
const QX_MIN = 120;
/* Questions surprises écrites pour l'examen final (formats variés, style de l'annale) */
const SURP = [
{id:"b1",c:"bases",kind:"Schéma",t:"Schématiser et légender la structure d'une immunoglobuline G. Préciser le rôle des fragments Fab et Fc.",
 model:`<p>Monomère de <b>4 chaînes</b> : 2 <b>lourdes</b> (H) et 2 <b>légères</b> (L, κ ou λ), reliées par des <b>ponts disulfure</b> ; forme en Y avec une <b>région charnière</b> (souplesse).</p><ul><li>Chaque chaîne : un domaine <b>variable</b> (VH, VL) et des domaines <b>constants</b> (CH1-CH3, CL).</li><li><b>Fab</b> (×2) = VH-CH1 + VL-CL : porte le <b>paratope</b>, reconnaît l'épitope → 2 valences.</li><li><b>Fc</b> = CH2-CH3 : fonctions effectrices (fixation du complément, récepteurs Fc des phagocytes, passage placentaire). C'est la cible des anti-IgG (Coombs, conjugués ELISA).</li><li>Papaïne → 2 Fab + Fc ; pepsine → F(ab')2.</li></ul>`,
 bareme:[{crit:"4 chaînes, ponts disulfure, charnière",pts:3,kw:[["lourde"],["legere"],["disulfure"],["charniere"]]},{crit:"Domaines variables et constants",pts:2,kw:[["variable"],["constant"]]},{crit:"Fab : paratope, reconnaissance",pts:2.5,kw:[["fab"],["paratope","epitope"]]},{crit:"Fc : fonctions effectrices",pts:2.5,kw:[["fc"],["complement","effect","placenta"]]}]},
{id:"b2",c:"bases",kind:"Tableau",t:"Comparer, sous forme de tableau, les cinq classes d'immunoglobulines (structure, valence, propriétés, intérêt au laboratoire).",
 model:`<table><tr><th>Classe</th><th>Structure</th><th>Propriétés</th><th>Intérêt au laboratoire</th></tr><tr><td>IgG</td><td>Monomère, 2 sites</td><td>Majoritaire, traverse le placenta, réponse secondaire, 4 sous-classes</td><td>Immunité ancienne, RAI, Coombs</td></tr><tr><td>IgM</td><td>Pentamère (chaîne J), 10 sites</td><td>Première produite (réponse primaire), agglutine et active fortement le complément</td><td>Infection récente ; anti-A/anti-B naturels</td></tr><tr><td>IgA</td><td>Monomère sérique, dimère sécrétoire</td><td>Immunité des muqueuses (larmes, lait, salive)</td><td>Maladie cœliaque (anti-tTG IgA), déficit en IgA</td></tr><tr><td>IgE</td><td>Monomère</td><td>Se fixe sur mastocytes et basophiles</td><td>Allergie, parasitoses</td></tr><tr><td>IgD</td><td>Monomère</td><td>Récepteur des lymphocytes B naïfs</td><td>Peu d'intérêt diagnostique</td></tr></table>`,
 bareme:[{crit:"IgG",pts:2.5,kw:[["igg"],["placenta"],["secondaire"]]},{crit:"IgM",pts:2.5,kw:[["igm"],["pentam"],["primaire","recente"]]},{crit:"IgA",pts:2,kw:[["iga"],["muqueuse","secretoire"]]},{crit:"IgE et IgD",pts:2,kw:[["ige"],["allerg"],["igd"]]},{crit:"Présentation en tableau",pts:1,kw:[["structure","valence"]]}]},
{id:"b3",c:"bases",kind:"Cas",t:"Sérologie : chez un patient, on détecte des IgM spécifiques sans IgG, puis 3 semaines plus tard des IgG en forte hausse. Interpréter en expliquant les réponses primaire et secondaire.",
 model:`<p><b>Réponse primaire</b> (1er contact) : latence de 5 à 10 jours, <b>IgM d'abord</b>, faible quantité, faible affinité. <b>Réponse secondaire</b> (contact suivant) : latence courte, <b>IgG</b> abondantes, de forte <b>affinité</b> (maturation), grâce aux <b>lymphocytes mémoire</b>.</p><p>Interprétation : IgM seules = <b>infection récente</b> (ou faux positif IgM) ; apparition puis hausse des IgG = <b>séroconversion</b>, qui confirme l'infection aiguë. Une hausse du titre d'au moins <b>4 fois</b> (2 dilutions) entre deux sérums testés ensemble est significative. Un test d'<b>avidité des IgG</b> (faible = récente) aide à dater l'infection.</p>`,
 bareme:[{crit:"Réponse primaire : IgM, latence, faible affinité",pts:3,kw:[["primaire"],["igm"],["latence"]]},{crit:"Réponse secondaire : IgG, mémoire, affinité",pts:3,kw:[["secondaire"],["memoire"],["affinite"]]},{crit:"Interprétation : infection récente, séroconversion",pts:3,kw:[["recente"],["seroconversion"]]},{crit:"Titre ×4 ou avidité",pts:1,kw:[["avidite","4 fois","x4","× 4"]]}]},
{id:"b4",c:"bases",kind:"Définir et citer",t:"Définir la réaction antigène-anticorps et citer ses principales caractéristiques (liaisons, spécificité, affinité, avidité, réversibilité, réactions croisées).",
 model:`<p>Liaison <b>spécifique</b> entre l'<b>épitope</b> d'un antigène et le <b>paratope</b> d'un anticorps, par des liaisons <b>non covalentes</b> (hydrogène, ioniques, Van der Waals, hydrophobes) : complémentarité de forme, comme une clé dans une serrure.</p><ul><li><b>Spécificité</b> : un Ac reconnaît un épitope précis.</li><li><b>Affinité</b> : force de liaison d'un paratope avec un épitope.</li><li><b>Avidité</b> : force globale d'un Ac multivalent (IgM) avec un Ag multivalent.</li><li><b>Réversibilité</b> : équilibre (loi d'action de masse), d'où les lavages et l'élution.</li><li><b>Réactions croisées</b> : un Ac reconnaît un épitope semblable sur un autre Ag (source de faux positifs).</li></ul><p>C'est la base de toutes les immunoanalyses, avec ou sans traceur.</p>`,
 bareme:[{crit:"Définition : épitope, paratope, non covalent",pts:3,kw:[["epitope"],["paratope"],["non covalent"]]},{crit:"Spécificité, affinité, avidité",pts:4,kw:[["specificite"],["affinite"],["avidite"]]},{crit:"Réversibilité, réactions croisées",pts:3,kw:[["reversib"],["croisee"]]}]},
{id:"a1",c:"agglu",kind:"Tableau",t:"Présenter sous forme de tableau les différents types de réactions d'agglutination (directe, passive, inhibition, hémagglutination) : principe et exemples.",
 model:`<table><tr><th>Type</th><th>Principe</th><th>Exemples</th></tr><tr><td>Directe (active)</td><td>L'Ag est naturellement à la surface d'une particule (bactérie, hématie) ; Ac + particule → amas</td><td>Groupage ABO, sérotypage des salmonelles (O, H, K), Widal</td></tr><tr><td>Passive</td><td>Un Ag soluble est fixé sur un support (latex, hématies) pour rechercher les Ac (ou l'inverse : Ac fixé = passive inverse)</td><td>TPHA, latex FR, Waaler-Rose, CRP latex</td></tr><tr><td>Inhibition</td><td>L'analyte libre bloque l'agglutination : absence d'amas = positif</td><td>Inhibition d'hémagglutination virale (grippe), ancien test de grossesse</td></tr><tr><td>Hémagglutination</td><td>Les hématies sont la particule</td><td>Groupage, TPHA, Waaler-Rose</td></tr></table><p>Condition commune : Ag <b>particulaire (insoluble)</b>, Ac au moins bivalent ; sans agglutination les hématies sédimentent en bouton.</p>`,
 bareme:[{crit:"Directe avec exemples",pts:2.5,kw:[["directe","active"],["groupage","serotyp"]]},{crit:"Passive avec support et exemples",pts:3,kw:[["passive"],["latex","support"],["tpha","waaler","facteur rhumatoide"]]},{crit:"Inhibition : lecture inversée",pts:2.5,kw:[["inhibition"],["absence"]]},{crit:"Condition : Ag particulaire",pts:2,kw:[["particul","insoluble"]]}]},
{id:"a2",c:"agglu",kind:"Expliquer",t:"Pourquoi les IgM agglutinent-elles les hématies alors que les IgG en sont incapables ? Comment révèle-t-on au laboratoire des IgG fixées sur les hématies ?",
 model:`<p>Les hématies sont chargées <b>négativement</b> (acide sialique) ; entourées d'un nuage de cations, elles se repoussent : c'est le <b>potentiel zêta</b>, qui impose une distance minimale entre elles.</p><ul><li><b>IgM</b> : pentamère de <b>≈ 35 nm</b> à 10 sites : elle franchit cette distance et <b>ponte</b> les hématies → agglutinine <b>complète</b>.</li><li><b>IgG</b> : monomère de <b>≈ 12 nm</b> : elle se fixe sur une hématie sans atteindre la voisine → <b>Ac incomplet</b>, elle sensibilise sans agglutiner.</li></ul><p>Révélation : <b>test à l'antiglobuline (Coombs)</b> : des anti-IgG se fixent sur le Fc des IgG et pontent les hématies (après <b>lavages</b>). Autres moyens : enzymes (papaïne), milieu de basse force ionique, albumine, centrifugation (gel).</p>`,
 bareme:[{crit:"Charge négative, potentiel zêta",pts:3,kw:[["zeta"],["negati","sialique"]]},{crit:"IgM pentamère, pont",pts:2.5,kw:[["igm"],["pentam","35"]]},{crit:"IgG monomère, incomplet",pts:2,kw:[["igg"],["incomplet","12"]]},{crit:"Antiglobuline (Coombs)",pts:2.5,kw:[["coombs","antiglobuline"],["lavage","anti-igg"]]}]},
{id:"a3",c:"agglu",kind:"Calcul",t:"Expliquer le principe du titrage d'un sérum par dilutions en cascade. Un sérum dilué au 1/8 puis de raison 2 reste positif jusqu'au 1/256. Donner le titre et son intérêt.",
 model:`<p><b>Principe</b> : on répartit un même volume de tampon dans une série de puits, on dépose le sérum dans le premier puis on transfère la moitié de puits en puits : chaque dilution est 2 fois plus forte (1/8, 1/16, 1/32, 1/64, 1/128, 1/256…). On ajoute l'Ag (particules) et on lit l'agglutination.</p><p><b>Titre = inverse de la dernière dilution positive</b> = <b>256</b>.</p><p><b>Intérêt</b> : il reflète la <b>quantité d'Ac</b> (semi-quantitatif). Une <b>séroconversion</b> ou une hausse d'au moins <b>4 fois</b> (2 dilutions) entre deux sérums testés le même jour signe une infection évolutive ; pour un auto-Ac (FR), le titre reflète l'intensité de l'auto-immunité.</p>`,
 bareme:[{crit:"Principe des dilutions en cascade",pts:3,kw:[["dilution"],["moitie","raison 2","cascade"]]},{crit:"Titre = 256 (inverse de la dernière positive)",pts:4,kw:[["256"],["inverse","derniere"]]},{crit:"Intérêt : quantité d'Ac, ×4",pts:3,kw:[["quantite","concentration"],["4 fois","x4","2 dilutions","seroconversion"]]}]},
{id:"p1",c:"precip",kind:"Schéma",t:"Tracer et commenter la courbe de Heidelberger. En déduire pourquoi on travaille en excès d'anticorps en néphélémétrie.",
 model:`<p>On ajoute des quantités croissantes d'Ag à une quantité fixe d'Ac et on mesure le précipité : courbe en cloche à <b>3 zones</b>.</p><ol><li><b>Excès d'Ac</b> : le précipité augmente avec l'Ag (zone utile, proportionnelle).</li><li><b>Équivalence</b> : tous les paratopes sont occupés, réseau maximal, <b>précipité maximal</b>.</li><li><b>Excès d'Ag</b> : chaque Ac est saturé par des Ag séparés, complexes <b>solubles</b>, le précipité diminue.</li></ol><p><b>Conséquence</b> : en milieu liquide, on travaille en <b>excès d'Ac</b> pour que le signal augmente avec la concentration. Un échantillon très concentré passe en zone d'excès d'Ag : résultat <b>faussement bas</b> (<b>effet crochet</b>) ; l'automate le détecte et redilue.</p>`,
 bareme:[{crit:"Courbe : 3 zones",pts:4,kw:[["exces d'ac","exces d ac","exces d'anticorps"],["equivalence"],["exces d'ag","exces d ag","exces d'antigene"]]},{crit:"Équivalence = précipité maximal ; complexes solubles",pts:2,kw:[["maximal"],["soluble"]]},{crit:"Excès d'Ac en néphélémétrie, effet crochet",pts:4,kw:[["nephelemetr"],["crochet","faussement bas"],["redilu","dilution"]]}]},
{id:"p2",c:"precip",kind:"Schéma",t:"Présenter le principe de la double diffusion d'Ouchterlony et schématiser les trois types d'arcs obtenus en les interprétant.",
 model:`<p>Dans un gel d'agarose, l'<b>Ag</b> et l'<b>Ac</b> sont déposés dans des puits face à face ; ils <b>diffusent</b> l'un vers l'autre et forment un <b>arc de précipitation</b> là où ils sont à l'<b>équivalence</b>. Technique <b>qualitative</b>, sans traceur.</p><ul><li><b>Arcs qui fusionnent</b> (continu) : <b>identité</b>, les deux Ag sont identiques.</li><li><b>Arcs qui se croisent</b> : <b>non-identité</b>, Ag différents (Ac polyclonal reconnaissant les deux).</li><li><b>Fusion avec un éperon</b> : <b>identité partielle</b>, un Ag porte un épitope que l'autre n'a pas.</li></ul><p>Elle renseigne donc sur les épitopes portés par l'Ag.</p>`,
 bareme:[{crit:"Principe : gel, diffusion, équivalence",pts:3,kw:[["gel","agarose"],["diffus"],["equivalence"]]},{crit:"Identité",pts:2.5,kw:[["identite"],["fusion","continu"]]},{crit:"Non-identité",pts:2,kw:[["non-identite","non identite"],["crois"]]},{crit:"Identité partielle, éperon",pts:2.5,kw:[["partielle"],["eperon"]]}]},
{id:"p3",c:"precip",kind:"Tableau",t:"Comparer sous forme de tableau les techniques d'immunoprécipitation en gel : Ouchterlony, Mancini, Laurell, immunoélectrophorèse.",
 model:`<table><tr><th>Technique</th><th>Principe</th><th>Lecture</th><th>Usage</th></tr><tr><td>Ouchterlony (double diffusion)</td><td>Ag et Ac diffusent l'un vers l'autre</td><td>Arcs (identité, non-identité, partielle)</td><td>Qualitatif</td></tr><tr><td>Mancini (immunodiffusion radiale)</td><td>Ac dans le gel, Ag diffuse depuis un puits</td><td>Anneau dont la surface ∝ concentration</td><td>Quantitatif, 24-48 h</td></tr><tr><td>Laurell (électroimmunodiffusion)</td><td>Ac dans le gel, Ag poussé par un courant</td><td>« Fusée » dont la hauteur ∝ concentration</td><td>Quantitatif, plus rapide</td></tr><tr><td>Immunoélectrophorèse</td><td>Électrophorèse des protéines puis diffusion d'un antisérum dans une rigole</td><td>Arcs pour chaque protéine</td><td>Qualitatif (gammapathies), remplacée par l'immunofixation</td></tr></table>`,
 bareme:[{crit:"Ouchterlony",pts:2.5,kw:[["ouchterlony"],["arc"]]},{crit:"Mancini",pts:2.5,kw:[["mancini"],["anneau"]]},{crit:"Laurell",pts:2.5,kw:[["laurell"],["fusee","rocket"]]},{crit:"Immunoélectrophorèse",pts:2.5,kw:[["immunoelectrophorese","iep"],["electrophorese"]]}]},
{id:"t1",c:"principes",kind:"Tableau",t:"Comparer les immunoanalyses par compétition et immunométriques (sandwich) : principe, relation signal-concentration, analytes concernés.",
 model:`<table><tr><th></th><th>Compétition</th><th>Sandwich (immunométrique)</th></tr><tr><td>Principe</td><td>L'analyte et un analogue <b>marqué</b> se disputent une quantité <b>limitée</b> d'Ac</td><td>L'analyte est pris entre un Ac de <b>capture</b> et un Ac de <b>détection marqué</b>, en excès</td></tr><tr><td>Signal</td><td><b>Inversement</b> proportionnel à la concentration</td><td><b>Proportionnel</b> à la concentration</td></tr><tr><td>Analytes</td><td><b>Petites molécules</b> (haptènes : stéroïdes, T4, médicaments) qui n'ont qu'un épitope</td><td><b>Grosses molécules</b> à au moins 2 épitopes (TSH, troponine, PSA, hCG)</td></tr><tr><td>Limites</td><td>Moins sensible</td><td><b>Effet crochet</b> aux très fortes concentrations</td></tr></table>`,
 bareme:[{crit:"Compétition : principe et signal inverse",pts:3.5,kw:[["competition"],["inverse"],["limite","marque"]]},{crit:"Sandwich : capture et détection, signal proportionnel",pts:3.5,kw:[["sandwich","immunometr"],["capture"],["proportionnel"]]},{crit:"Analytes : petites vs grosses molécules",pts:3,kw:[["petite","hapten"],["grosse","deux epitopes","2 epitopes"]]}]},
{id:"t2",c:"principes",kind:"Définir et comparer",t:"Distinguer les immunoanalyses en phase homogène et en phase hétérogène, avec des exemples.",
 model:`<p><b>Hétérogène</b> : un des partenaires est fixé sur une <b>phase solide</b> (puits, billes) ; il faut <b>séparer le lié du libre</b> par des <b>lavages</b> avant la lecture. Plus sensible, plus long. Exemples : <b>ELISA</b>, DELFIA, chimiluminescence sur microparticules.</p><p><b>Homogène</b> : tout se passe <b>en solution</b>, <b>sans séparation</b> : la liaison Ag-Ac modifie elle-même le signal. Rapide, automatisable. Exemples : <b>FPIA</b> (polarisation), <b>TRACE</b> (transfert d'énergie), EMIT (activité enzymatique modulée), turbidimétrie.</p><div class="why">Ce n'est pas le marqueur qui définit la phase, mais la présence ou l'absence d'une étape de séparation.</div>`,
 bareme:[{crit:"Hétérogène : phase solide, séparation, lavages",pts:4,kw:[["heterogene"],["solide"],["lavage","separation"]]},{crit:"Homogène : en solution, sans séparation",pts:4,kw:[["homogene"],["solution"],["sans"]]},{crit:"Exemples",pts:2,kw:[["elisa","delfia"],["fpia","trace","emit"]]}]},
{id:"e1",c:"elisa",kind:"Étapes",t:"Citer les principales étapes d'un test ELISA indirect et l'utilité de l'étape de saturation dans la fiabilité du résultat.",
 model:`<ol><li><b>Sensibilisation</b> : Ag connu adsorbé dans les puits ; lavage.</li><li><b>Saturation</b> : protéine inerte (albumine, lait) ; lavage.</li><li><b>Sérum du patient</b> dilué : les Ac spécifiques se fixent ; lavage.</li><li><b>Conjugué</b> anti-Ig humaines marqué par une enzyme (peroxydase) ; lavage.</li><li><b>Substrat</b> chromogène (TMB), coloration.</li><li><b>Arrêt</b> (acide) et <b>lecture</b> de l'absorbance ; comparaison au seuil avec témoins.</li></ol><p><b>Saturation</b> : elle bloque les sites du plastique restés libres. Sans elle, les Ig du sérum et le conjugué s'y fixeraient de façon <b>non spécifique</b> → <b>faux positifs</b>.</p>`,
 bareme:[{crit:"Sensibilisation, saturation",pts:2,kw:[["sensibilis","coating"],["saturation"]]},{crit:"Sérum, conjugué, substrat, lecture",pts:4,kw:[["serum"],["conjugue"],["substrat"],["absorbance","lecture"]]},{crit:"Lavages",pts:1,kw:[["lavage"]]},{crit:"Rôle de la saturation",pts:3,kw:[["non specifique"],["faux positif"],["sites"]]}]},
{id:"e2",c:"elisa",kind:"Développer",t:"Développer l'ELISA sandwich : étapes, avantages et limites (dont l'effet crochet).",
 model:`<ol><li>Ac de <b>capture</b> fixé sur la plaque ; saturation.</li><li>Échantillon : l'Ag se fixe ; lavage.</li><li>Ac de <b>détection</b> marqué (enzyme), dirigé contre un <b>autre épitope</b> ; lavage.</li><li>Substrat, arrêt, lecture : signal <b>proportionnel</b> à la quantité d'Ag.</li></ol><p><b>Avantages</b> : très <b>spécifique</b> (deux Ac, souvent monoclonaux, sur deux épitopes) et sensible ; large gamme d'analytes (hormones, Ag viraux comme p24 ou HBs).</p><p><b>Limites</b> : l'Ag doit avoir <b>au moins deux épitopes</b> ; <b>effet crochet</b> : en très fort excès d'Ag, capture et détection sont saturées séparément, le sandwich ne se forme pas → résultat <b>faussement bas</b> (on redilue). Interférences par Ac hétérophiles.</p>`,
 bareme:[{crit:"Ac de capture et de détection, 2 épitopes",pts:3.5,kw:[["capture"],["detection"],["epitope"]]},{crit:"Signal proportionnel",pts:2,kw:[["proportionnel"]]},{crit:"Avantages",pts:2,kw:[["specifi"],["sensib"]]},{crit:"Effet crochet",pts:2.5,kw:[["crochet"],["faussement bas","redilu"]]}]},
{id:"f1",c:"fluo",kind:"Expliquer",t:"Expliquer, à l'aide du diagramme de Jablonski, la différence entre fluorescence et phosphorescence. Définir l'écart de Stokes et le quenching.",
 model:`<p>Une molécule absorbe un photon et passe de l'état fondamental <b>S0</b> à un état excité <b>S1</b> (ou S2), perd un peu d'énergie par relaxation, puis revient à S0 en émettant un photon <b>de plus grande longueur d'onde</b>.</p><ul><li><b>Fluorescence</b> : retour direct S1 → S0, émission <b>très brève</b> (nanosecondes), cesse dès l'arrêt de l'excitation.</li><li><b>Phosphorescence</b> : conversion intersystème vers un état <b>triplet T1</b> (spin inversé) ; le retour est « interdit », donc lent : émission <b>longue</b> (ms à plus), persiste après l'arrêt.</li></ul><p><b>Écart de Stokes</b> = différence entre longueurs d'onde d'émission et d'excitation ; plus il est grand, mieux on sépare le signal du bruit (fluorescéine ≈ 40 nm, cryptate d'europium ≈ 280 nm). <b>Quenching</b> = extinction de la fluorescence par une autre molécule qui capte l'énergie.</p>`,
 bareme:[{crit:"Absorption, état excité, émission",pts:2.5,kw:[["excite"],["s0","fondamental"],["emission"]]},{crit:"Fluorescence : ns, S1→S0",pts:2.5,kw:[["fluorescence"],["nanoseconde","ns","breve"]]},{crit:"Phosphorescence : triplet, longue",pts:2.5,kw:[["phosphorescence"],["triplet"]]},{crit:"Stokes et quenching",pts:2.5,kw:[["stokes"],["quenching","extinction"]]}]},
{id:"f2",c:"fluo",kind:"Comparer",t:"Comparer l'immunofluorescence directe et indirecte, en donnant un exemple d'application pour chacune.",
 model:`<p><b>Directe</b> : l'Ac <b>spécifique</b> de l'Ag recherché est lui-même marqué par un fluorochrome (fluorescéine, FITC) ; une seule étape. Exemple : recherche d'un <b>antigène</b> dans un prélèvement (virus respiratoires, <i>Chlamydia</i>, dépôts d'Ig sur biopsie rénale ou cutanée).</p><p><b>Indirecte</b> : 1) le sérum du patient se fixe sur un substrat portant l'Ag (cellules, coupe) ; 2) un <b>anti-Ig humaines marqué</b> révèle les Ac fixés. Elle recherche des <b>anticorps</b>, avec <b>amplification</b> du signal (plusieurs anti-Ig par Ac). Exemple : <b>anticorps antinucléaires sur cellules HEp-2</b> (auto-immunité), anti-endomysium.</p><p>Lecture au <b>microscope à fluorescence</b> : aspect (homogène, moucheté…) et titre.</p>`,
 bareme:[{crit:"Directe : Ac spécifique marqué, recherche d'Ag",pts:3.5,kw:[["directe"],["marque"],["antigene"]]},{crit:"Indirecte : 2 étapes, anti-Ig marqué, recherche d'Ac",pts:4,kw:[["indirecte"],["anti-ig","anti ig","antiglobuline"],["amplif","anticorps"]]},{crit:"Exemples",pts:2.5,kw:[["hep-2","antinucleaire","aan"],["biopsie","virus","chlamydia"]]}]},
{id:"l1",c:"lumi",kind:"Comparer",t:"Comparer la chimiluminescence et l'électrochimiluminescence utilisées en immunoanalyse automatisée (principe, marqueurs, exemples d'automates).",
 model:`<p><b>Chimiluminescence</b> : une <b>réaction chimique</b> (oxydation) produit une molécule à l'état excité qui émet de la lumière en revenant à l'état fondamental. Marqueurs : <b>luminol</b> (avec peroxydase), <b>ester d'acridinium</b> (émission flash après H₂O₂ en milieu basique), dioxétanes (avec phosphatase alcaline). Exemple : <b>Abbott Architect</b> (CMIA, microparticules paramagnétiques).</p><p><b>Électrochimiluminescence (ECLIA)</b> : l'émission est déclenchée par une <b>réaction électrochimique</b> à la surface d'une <b>électrode</b>. Marqueur : complexe de <b>ruthénium</b> ; co-réactif <b>tripropylamine (TPA)</b> ; immun-complexes captés sur des <b>microparticules streptavidine</b> (Ac biotinylé) retenues par un <b>aimant</b> sur l'électrode ; lumière à ≈ 620 nm. Exemple : <b>Roche Cobas e</b>.</p><p>Communs : pas de source lumineuse d'excitation, donc <b>bruit de fond très faible</b>, grande <b>sensibilité</b> et large gamme de mesure.</p>`,
 bareme:[{crit:"Chimiluminescence : réaction chimique, marqueurs",pts:3.5,kw:[["chimique","oxydation"],["luminol","acridinium","dioxetane"]]},{crit:"ECL : électrode, ruthénium, TPA",pts:4,kw:[["electrode"],["ruthenium"],["tpa","tripropylamine"],["streptavidine","aimant"]]},{crit:"Automates et avantages",pts:2.5,kw:[["cobas","architect"],["sensib","bruit"]]}]},
{id:"w1",c:"blot",kind:"Étapes",t:"Décrire les étapes du Western blot et son intérêt dans le diagnostic de l'infection par le VIH.",
 model:`<ol><li><b>Électrophorèse</b> (SDS-PAGE) des protéines du virus : séparation selon leur <b>masse moléculaire</b>.</li><li><b>Transfert</b> sur une membrane (nitrocellulose).</li><li><b>Saturation</b> de la membrane.</li><li>Incubation avec le <b>sérum du patient</b> : ses Ac se fixent sur les bandes reconnues ; lavage.</li><li><b>Conjugué</b> anti-Ig humaines marqué (enzyme) puis <b>substrat précipitant</b> : bandes colorées.</li></ol><p><b>Intérêt</b> : test de <b>confirmation</b> très <b>spécifique</b> d'un dépistage positif. On voit contre <b>quelles protéines</b> sont dirigés les Ac (env : gp160, gp120, gp41 ; gag : p24, p17 ; pol : p31, p51, p66). Positif selon des critères (au moins 2 bandes env, etc.) ; profil incomplet = indéterminé (séroconversion en cours) → contrôle et charge virale.</p>`,
 bareme:[{crit:"Électrophorèse puis transfert",pts:3,kw:[["electrophorese","sds"],["transfert"],["membrane","nitrocellulose"]]},{crit:"Sérum, conjugué, bandes",pts:3,kw:[["serum"],["conjugue"],["bande"]]},{crit:"Confirmation, spécificité",pts:2,kw:[["confirm"],["specifi"]]},{crit:"Protéines du VIH, interprétation",pts:2,kw:[["gp41","gp120","gp160","p24"],["indetermine","critere"]]}]},
{id:"w2",c:"blot",kind:"Expliquer",t:"Expliquer le principe de l'immunochromatographie (test rapide) et l'intérêt de la ligne de contrôle. Donner deux exemples.",
 model:`<p>Sur une bandelette de <b>nitrocellulose</b>, l'échantillon migre par <b>capillarité</b>. Il réhydrate un <b>conjugué</b> (Ac marqué à l'or colloïdal ou à des particules colorées) qui se lie à l'analyte. Le complexe migre jusqu'à la <b>ligne test</b> où un second Ac le <b>capture</b> (sandwich) : une ligne colorée apparaît si l'analyte est présent.</p><p><b>Ligne de contrôle</b> : un anti-Ig capte le conjugué en excès ; elle doit <b>toujours</b> apparaître et prouve que la migration a eu lieu et que les réactifs fonctionnent. Sans elle, le test est <b>invalide</b>.</p><p>Exemples : test de grossesse <b>β-hCG</b>, <b>TROD VIH</b>, antigène SARS-CoV-2, streptocoque A, paludisme. Avantages : rapide (10-20 min), sans appareil ; limites : qualitatif, moins sensible qu'un test de laboratoire.</p>`,
 bareme:[{crit:"Migration capillaire, conjugué marqué",pts:3,kw:[["capillar"],["conjugue"],["or colloidal","marque"]]},{crit:"Ligne test : capture",pts:2.5,kw:[["ligne test"],["capture","sandwich"]]},{crit:"Ligne contrôle : validité",pts:2.5,kw:[["controle"],["invalide","valid"]]},{crit:"Exemples",pts:2,kw:[["hcg","grossesse"],["trod","vih","covid","sars"]]}]},
{id:"v1",c:"applis",kind:"Démarche",t:"Présenter la stratégie de diagnostic biologique de l'infection par le VIH chez l'adulte, en justifiant le choix des tests.",
 model:`<ol><li><b>Dépistage</b> par un test <b>très sensible</b> : ELISA ou chimiluminescence de <b>4ᵉ génération</b> (combiné : Ac anti-VIH-1 et 2 + <b>Ag p24</b>). L'Ag p24 apparaît avant les Ac : la <b>fenêtre sérologique</b> est réduite à environ 2-3 semaines.</li><li>Tout dépistage positif est <b>confirmé</b> par un test <b>très spécifique</b> sur le même prélèvement : <b>Western blot</b> ou immunoblot (différencie VIH-1 et VIH-2).</li><li><b>Second prélèvement</b> pour éliminer une erreur d'identité.</li><li>Si discordance ou suspicion de primo-infection : <b>charge virale</b> (ARN par RT-PCR), positive avant les Ac.</li></ol><p>Logique : dépister avec le <b>sensible</b> (ne rater personne), confirmer avec le <b>spécifique</b> (pas de faux positif). Suivi : charge virale et <b>CD4</b> (cytométrie en flux).</p>`,
 bareme:[{crit:"Dépistage 4e génération (Ac + p24)",pts:3,kw:[["4e generation","4eme generation","combine","4 e generation"],["p24"]]},{crit:"Confirmation Western blot",pts:2.5,kw:[["western","immunoblot"],["confirm"]]},{crit:"Second prélèvement, charge virale",pts:2.5,kw:[["second prelevement","deuxieme prelevement"],["charge virale","arn"]]},{crit:"Justification sensible/spécifique, fenêtre",pts:2,kw:[["sensib"],["specifi"],["fenetre"]]}]},
{id:"v2",c:"applis",kind:"Cas",t:"Maladie cœliaque : quels examens immunologiques demander et pourquoi doser les IgA totales ?",
 model:`<p>Examen de 1re intention : <b>anticorps anti-transglutaminase tissulaire de classe IgA</b> (anti-tTG IgA), par ELISA ou chimiluminescence, chez un patient qui consomme encore du gluten.</p><p>On dose <b>en même temps les IgA totales</b> : le <b>déficit en IgA</b> est plus fréquent chez les cœliaques ; un patient sans IgA ne peut pas produire d'anti-tTG IgA → <b>faux négatif</b>. En cas de déficit, on recherche des Ac de classe <b>IgG</b> (anti-tTG IgG, anti-peptides de gliadine déamidée IgG).</p><p>Confirmation : <b>anti-endomysium IgA</b> par immunofluorescence indirecte (très spécifiques), puis biopsie duodénale selon le contexte.</p>`,
 bareme:[{crit:"Anti-transglutaminase IgA",pts:3.5,kw:[["transglutaminase","ttg"],["iga"]]},{crit:"IgA totales : déficit, faux négatif",pts:4,kw:[["iga totales"],["deficit"],["faux negatif"]]},{crit:"Alternatives IgG, anti-endomysium",pts:2.5,kw:[["igg"],["endomysium","gliadine"]]}]},
{id:"q1",c:"qualite",kind:"Définir et comparer",t:"Distinguer le contrôle interne de qualité (CIQ) et l'évaluation externe de la qualité (EEQ), puis la validation analytique et la validation biologique.",
 model:`<table><tr><th>CIQ</th><th>EEQ</th></tr><tr><td>Échantillons de valeur connue passés <b>par le laboratoire</b> à chaque série (souvent 2-3 niveaux)</td><td>Échantillons envoyés par un <b>organisme extérieur</b>, valeur inconnue du laboratoire</td></tr><tr><td>Vérifie la <b>fidélité</b> au jour le jour ; règles (Westgard) : résultats bloqués si hors limites</td><td>Vérifie la <b>justesse</b> par comparaison avec les autres laboratoires</td></tr></table><p><b>Validation analytique</b> (technicien) : le résultat est techniquement fiable : CIQ conformes, pas d'alarme, échantillon conforme. <b>Validation biologique</b> (biologiste) : le résultat est cohérent avec le patient (clinique, âge, antériorités, autres résultats, traitements) ; interprétation et commentaire avant diffusion.</p>`,
 bareme:[{crit:"CIQ : interne, chaque série, fidélité",pts:2.5,kw:[["ciq","controle interne"],["serie","quotidien"]]},{crit:"EEQ : externe, comparaison, justesse",pts:2.5,kw:[["eeq","externe"],["comparaison","autres laboratoires"]]},{crit:"Validation analytique",pts:2.5,kw:[["validation analytique"],["alarme","technique"]]},{crit:"Validation biologique",pts:2.5,kw:[["validation biologique"],["biologiste"],["coheren","anteriorite"]]}]},
{id:"s1",c:"synth",kind:"Synthèse",t:"Montrer, à l'aide d'exemples, que les immunoglobulines sont à la fois l'analyte recherché et le réactif de nombreuses techniques d'analyses médicales.",
 model:`<p><b>Ig comme analyte</b> (on les recherche ou les dose chez le patient) : sérologies infectieuses (IgM récente, IgG ancienne), auto-anticorps (AAN, anti-tTG, facteur rhumatoïde), allo-anticorps (RAI, anti-D), dosage pondéral des IgG/A/M, recherche d'une Ig monoclonale (électrophorèse, immunofixation), IgE (allergie).</p><p><b>Ig comme réactif</b> : Ac monoclonaux de groupage (anti-A, anti-B, anti-D) ; antiglobuline (Coombs) ; Ac de capture et de détection des sandwichs (ELISA, chimiluminescence, ECL, TRACE) ; conjugués anti-Ig humaines (ELISA indirect, immunofluorescence indirecte, Western blot) ; Ac marqués en cytométrie (CD4) ; antisérums de l'immunofixation et de la néphélémétrie.</p><p>Le passage des Ac <b>polyclonaux</b> aux <b>monoclonaux</b> (hybridomes) a permis la standardisation et l'automatisation de ces techniques.</p>`,
 bareme:[{crit:"Ig analyte : sérologie, auto-Ac, dosage",pts:4,kw:[["serolog"],["auto-anticorps","auto anticorps","antinucleaire","facteur rhumatoide"],["dosage","monoclonale"]]},{crit:"Ig réactif : groupage, Coombs, sandwich, conjugués",pts:4,kw:[["groupage","anti-a"],["coombs","antiglobuline"],["sandwich","conjugue","capture"]]},{crit:"Monoclonaux, standardisation",pts:2,kw:[["monoclona"],["standard","automat"]]}]}
];

const QX_AXIS = new Set(["ih","inflam","hemo"]);
const QX_AXIS_RX = /électrophorèse des protéines|immunofixation|cryptate|TRACE|hémogramme|procalcitonine|groupe(s)? sanguin|groupage|Coombs|rhésus|PRI\b/i;
const QX_BASEW = {bases:3,agglu:3,precip:3,principes:2.5,elisa:3,fluo:2,lumi:2.5,blot:2.5,applis:2,qualite:1.5,synth:1.5};
const QX_ANNALE = new Set(["bases","elisa","qualite","precip"]);
let QX_BANK = null;
function qxBank(){ if(QX_BANK) return QX_BANK;
  const b=[...SURP.map(q=>({...q,pts:10,src:"Banque examen final"}))];
  try{ (typeof ESSAYS!=="undefined"?ESSAYS:[]).forEach(e=>b.push({id:"es_"+e.id,c:e.c,kind:"Rédaction",t:e.t,model:e.model,bareme:e.bareme,pts:e.pts,src:"Rédactions"})); }catch(e){}
  try{ (typeof PROFQ!=="undefined"?PROFQ:[]).forEach((p,i)=>b.push({id:"pq_"+i,c:p.c,kind:"Question de la prof",t:p.q,model:`<p>${esc(p.a)}</p>`,bareme:null,pts:10,src:p.src||""})); }catch(e){}
  QX_BANK=b.filter(q=>q.c && !QX_AXIS.has(q.c) && !QX_AXIS_RX.test(q.t) && QX_BASEW[q.c]);
  return QX_BANK; }
const qxSt=()=>(ST.qx||(ST.qx={hist:[],cur:null}));
function qxChapterStats(){ const s=qxSt(), m={}; s.hist.forEach((ex,k)=>ex.items.filter(i=>i.surp).forEach(i=>{ const o=(m[i.c]=m[i.c]||{n:0,sum:0,last:-1}); o.n++; o.sum+=i.score; o.last=Math.max(o.last,k); })); return m; }
function qxWeights(){ const st=qxChapterStats(), H=qxSt().hist.length, w={};
  Object.keys(QX_BASEW).forEach(c=>{ let x=QX_BASEW[c];
    if(QX_ANNALE.has(c)) x+=0.5;
    if(qxBank().some(q=>q.c===c && /séance/i.test(q.src))) x+=0.5;
    const o=st[c]; if(o){ const avg=o.sum/o.n; x*= 0.5 + (10-avg)/10*1.5; if(H-1-o.last<2) x*=0.35; } else x*=1.3;
    if(!qxBank().some(q=>q.c===c)) x=0; w[c]=x; }); return w; }
function qxPick(){ const w=qxWeights(), used=new Set(); qxSt().hist.slice(-3).forEach(ex=>ex.items.forEach(i=>used.add(i.id)));
  const chosen=[], kinds=new Set(), chs=new Set();
  for(let k=0;k<3;k++){ const pool=Object.entries(w).filter(([c,x])=>x>0&&!chs.has(c)); const tot=pool.reduce((a,[,x])=>a+x,0); if(!tot) break;
    let r=Math.random()*tot, c=pool[0][0]; for(const [cc,x] of pool){ if((r-=x)<=0){c=cc;break;} }
    chs.add(c); let qs=qxBank().filter(q=>q.c===c&&!used.has(q.id)); if(!qs.length) qs=qxBank().filter(q=>q.c===c);
    const fresh=qs.filter(q=>!kinds.has(q.kind)); const q=(fresh.length?fresh:qs)[Math.floor(Math.random()*(fresh.length?fresh:qs).length)];
    chosen.push(q); kinds.add(q.kind); }
  return chosen; }
function qxQuick(q,t){ const nt=" "+norm(t)+" ";
  if(q.bareme && q.bareme[0] && q.bareme[0].kw){ const g=q.bareme.map(x=>{ const f=x.kw.filter(gr=>gr.some(k=>{const nk=norm(k);return nk.trim()&&nt.includes(nk);})).length; return Math.min(x.pts, x.pts*f/x.kw.length); }); const tot=q.bareme.reduce((a,x)=>a+x.pts,0); return Math.round(g.reduce((a,x)=>a+x,0)/tot*40)/4; }
  const words=[...new Set(norm(strip(q.model)).match(/[a-z0-9-]{7,}/g)||[])].slice(0,14); if(!words.length) return 0; const hit=words.filter(w=>nt.includes(w)).length; return Math.round(Math.min(10,hit/words.length*10*1.3)*4)/4; }
function qxFixedQuick(q,t){ const g=qfKwGrade(q,t); return Math.round(g.reduce((a,x)=>a+x.got,0)*4)/4; }

VIEWS.qx = (app) => {
  const s=qxSt(), C=s.cur;
  const w=qxWeights(), tw=Object.values(w).reduce((a,x)=>a+x,0)||1, st=qxChapterStats();
  const cov=Object.keys(QX_BASEW).filter(c=>w[c]>0).sort((a,b)=>w[b]-w[a]).map(c=>{ const o=st[c]; const p=Math.round(w[c]/tw*100); return `<tr><td><a href="#cours-${c}">${esc((typeof SHORT!=="undefined"&&SHORT[c])||c)}</a></td><td><div style="display:flex;align-items:center;gap:6px"><div style="flex:1;height:8px;background:var(--line);border-radius:4px;min-width:50px"><div style="width:${Math.min(100,p*2.5)}%;height:100%;background:var(--acc);border-radius:4px"></div></div><span class="mono small">${p} %</span></div></td><td class="mono small">${o?o.n:0}</td><td class="mono small">${o?fr(o.sum/o.n,1)+" / 10":"—"}</td></tr>`; }).join("");
  const histRows=s.hist.slice().reverse().map(ex=>`<tr><td>${esc(new Date(ex.d).toLocaleDateString("fr-FR",{day:"numeric",month:"short"}))}</td><td class="mono">${fr(ex.total20,1)} / 20</td><td class="small">${ex.items.filter(i=>i.surp).map(i=>esc((typeof SHORT!=="undefined"&&SHORT[i.c])||i.c)).join(", ")}</td></tr>`).join("");
  if(!C){
    app.innerHTML=`<div class="stack"><div><span class="eyebrow">Examen final du mardi 5 janvier</span><h2>Examen blanc 6 + 3</h2><p class="muted" style="max-width:74ch;margin:4px 0 0">Même structure que le vrai sujet : la question connue (Q1) et les 5 axes, toujours les mêmes, puis <b>3 questions surprises qui changent à chaque examen</b>. Les surprises sont tirées dans une banque de ${qxBank().length} questions corrigées, sur les chapitres hors axes. Le tirage favorise les chapitres les plus probables et ceux où tu as eu de mauvaises notes, évite ceux tombés aux 2 derniers examens et varie les formats (tableau, schéma, cas, définir, comparer).</p></div>
    <div class="panel row" style="justify-content:space-between"><div><b>Durée : ${QX_MIN/60} h</b> · 9 questions notées sur 10, ramenées sur 20<div class="small muted">À faire à la main dans les conditions réelles, puis recopier ou corriger question par question.</div></div><button class="btn primary" id="qxgo">Lancer un examen blanc</button></div>
    <div class="panel stack"><h3 style="margin:0">Probabilité de tirage des chapitres surprises</h3><p class="small muted" style="margin:0">Elle baisse quand tu réussis un chapitre et monte quand tu y perds des points.</p><div class="tbl"><table><tr><th>Chapitre</th><th>Probabilité au prochain tirage</th><th>Déjà tombé</th><th>Ta moyenne</th></tr>${cov}</table></div></div>
    ${histRows?`<div class="panel stack"><h3 style="margin:0">Tes examens blancs</h3><div class="tbl"><table><tr><th>Date</th><th>Note</th><th>Surprises</th></tr>${histRows}</table></div><p class="small muted" style="margin:0">Objectif mention très bien : au moins 17/20 à deux examens blancs de suite.</p></div>`:""}</div>`;
    $("#qxgo",app).onclick=()=>{ const surp=qxPick(); s.cur={start:Date.now(),end:Date.now()+QX_MIN*60000,qs:[...QF.map(q=>({type:"fixe",n:q.n})),...surp.map(q=>({type:"surp",id:q.id}))],ans:{},notes:{},done:false}; save(); VIEWS.qx(app); };
    return; }
  const Q=i=>{ const it=C.qs[i]; return it.type==="fixe"?{...QF.find(q=>q.n===it.n),pts:10,kind:"Question annoncée",c:"axe"}:qxBank().find(q=>q.id===it.id); };
  app.innerHTML=`<div class="stack"><div class="panel row" style="justify-content:space-between;position:sticky;top:0;z-index:3"><span><b>Examen blanc 6 + 3</b> <span class="mono" id="qxclk"></span></span><span class="row"><button class="btn sm ${C.done?"":"primary"}" id="qxfin" ${C.done?"disabled":""}>Rendre la copie</button><button class="btn sm ghost" id="qxquit">${C.done?"Terminer et enregistrer":"Abandonner"}</button></span></div>
   ${C.qs.map((it,i)=>{ const q=Q(i); if(!q) return ""; return `<div class="panel stack" data-i="${i}"><span class="eyebrow">Question ${i+1} · ${it.type==="fixe"?"annoncée":"surprise"} · ${esc(q.kind||"")}${it.type==="surp"?" · "+esc((typeof SHORT!=="undefined"&&SHORT[q.c])||q.c):""}</span><p class="qtext" style="margin:0">${esc(q.t)}</p><textarea style="min-height:200px" ${C.done?"readonly":""} placeholder="Ta réponse (ou le résumé de ta copie papier)…">${esc(C.ans[i]||"")}</textarea><div class="qxres stack"></div></div>`; }).join("")}</div>`;
  $$("[data-i] textarea",app).forEach(ta=>ta.oninput=()=>{ C.ans[ta.closest("[data-i]").dataset.i]=ta.value; save(); });
  const clk=$("#qxclk",app); const tick=()=>{ if(!document.body.contains(clk)||C.done) return; const r=Math.max(0,Math.round((C.end-Date.now())/1000)); clk.textContent=` · ${Math.floor(r/3600)} h ${String(Math.floor(r%3600/60)).padStart(2,"0")} min restantes`; if(r===0) toast("Temps écoulé : rends ta copie"); else setTimeout(tick,1000); }; tick();
  const showRes=()=>{ let tot=0; C.qs.forEach((it,i)=>{ const q=Q(i); if(!q) return; const box=app.querySelector(`[data-i="${i}"] .qxres`), t=C.ans[i]||"";
      const auto=it.type==="fixe"?qxFixedQuick(q,t):qxQuick(q,t); const sc=C.notes[i]!=null&&C.notes[i]!==""?+C.notes[i]:auto; tot+=sc;
      box.innerHTML=`<div class="row" style="justify-content:space-between;align-items:center"><span><span class="score" style="font-size:1.3rem">${fr(sc,2)} / 10</span> <span class="small muted">${C.notes[i]!=null&&C.notes[i]!==""?"ta note après correction":"estimation par mots-clés"}</span></span><span class="row"><button class="btn sm claude needs-claude qxcl">Correction par Claude</button><button class="btn sm qxmd">Corrigé type</button>${it.type==="surp"?`<a class="btn sm ghost" href="#cours-${q.c}">Revoir le chapitre</a>`:`<a class="btn sm ghost" href="#qf-${q.n}">Travailler la fiche</a>`}</span></div><label class="small row" style="align-items:center;gap:6px">Ma note après correction (sur 10) <input type="number" min="0" max="10" step="0.25" value="${C.notes[i]??""}" style="width:80px" class="qxnote"></label>`;
      $(".qxmd",box).onclick=e=>{ box.insertAdjacentHTML("beforeend",`<div class="model">${q.model}</div>`); e.currentTarget.disabled=true; };
      $(".qxcl",box).onclick=async e=>{ if(t.trim().length<30){toast("Réponse trop courte");return;} const b=e.currentTarget; b.disabled=true; await claudeAnnale(box,{pts:10,t:q.t,bareme:(q.bareme&&q.bareme[0]&&q.bareme[0].kw&&q.pts===10)?q.bareme:[{crit:"Exactitude, exhaustivité et vocabulaire par rapport au corrigé",pts:10}],model:q.model},t); b.disabled=false; };
      $(".qxnote",box).onchange=e=>{ C.notes[i]=e.target.value; save(); showRes(); }; });
    let sumBox=app.querySelector("#qxsum"); if(!sumBox){ app.querySelector(".stack").insertAdjacentHTML("afterbegin",'<div class="panel" id="qxsum"></div>'); sumBox=app.querySelector("#qxsum"); }
    const n=C.qs.length; C.total20=Math.round(tot/(n*10)*20*10)/10;
    sumBox.innerHTML=`<span class="eyebrow">Résultat</span><div class="score">${fr(C.total20,1)} / 20</div><p class="small muted" style="margin:0">Corrige chaque question (Claude ou corrigé type), entre ta note, puis clique « Terminer et enregistrer » : tes notes des surprises ajustent le prochain tirage.</p>`; };
  if(C.done) showRes();
  $("#qxfin",app).onclick=()=>{ C.done=true; save(); VIEWS.qx(app); };
  $("#qxquit",app).onclick=()=>{ if(C.done){ const items=C.qs.map((it,i)=>{ const q=Q(i); const t=C.ans[i]||""; const auto=it.type==="fixe"?qxFixedQuick(q,t):qxQuick(q,t); const sc=C.notes[i]!=null&&C.notes[i]!==""?+C.notes[i]:auto; return {id:it.type==="fixe"?"F"+it.n:it.id,c:it.type==="fixe"?"axe":q.c,surp:it.type==="surp",score:sc}; });
      s.hist.push({d:Date.now(),items,total20:Math.round(items.reduce((a,x)=>a+x.score,0)/(items.length*10)*200)/10}); toast("Examen enregistré"); }
    s.cur=null; save(); VIEWS.qx(app); };
};
/* ===== V26 : copie papier corrigée par photo, carnet d'erreurs, relances, schémas à compléter, séance du jour ===== */
let _qxS = null;
async function qxSample(){ if(_qxS) return _qxS; try{ _qxS = await window.claude.use("sample"); }catch(e){ _qxS=null; } return _qxS; }
const errSt = () => (ST.err || (ST.err = []));
function errAdd(qt, list, src){ const E=errSt(); (list||[]).forEach(x=>{ x=String(x||"").trim(); if(!x) return; if(E.some(e=>e.txt===x&&e.q===qt)) return; E.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),q:qt,txt:x,src:src||"",ok:0,next:0,added:Date.now()}); }); save(); }

/* Downscale a photo to JPEG (max 1600 px) */
function qxShrink(file){ return new Promise((res)=>{ const img=new Image(), u=URL.createObjectURL(file); img.onload=()=>{ const k=Math.min(1,1600/Math.max(img.width,img.height)); const c=document.createElement("canvas"); c.width=Math.round(img.width*k); c.height=Math.round(img.height*k); c.getContext("2d").drawImage(img,0,0,c.width,c.height); URL.revokeObjectURL(u); c.toBlob(b=>res(b||file),"image/jpeg",0.85); }; img.onerror=()=>{ URL.revokeObjectURL(u); res(file); }; img.src=u; }); }

/* Grader: text or photo; shows note, criteria, errors, missing, 2 relances; adds errors to the carnet; returns note */
async function qxGrade(box, q, txt, files){
  const S=await qxSample(); if(!S){ toast("La correction par Claude n'est pas disponible ici"); return null; }
  const out=document.createElement("div"); out.className="claude-out"; out.textContent=files&&files.length?"Claude lit ta copie et la corrige…":"Claude corrige ta réponse…"; box.prepend(out);
  const bar=(q.bareme&&q.bareme.length?q.bareme:[{crit:"Exactitude, exhaustivité et vocabulaire par rapport au corrigé",pts:q.pts||10}]);
  const tot=bar.reduce((a,b)=>a+(+b.pts||0),0)||10;
  const prompt=`Tu es Pr H. Salih Alj, enseignante exigeante du module Techniques d'Analyses Médicales (S5, Sciences biomédicales). Tu valorises la compréhension (pourquoi, comment, mécanismes), le vocabulaire exact, les schémas et tableaux légendés, et l'exhaustivité de ce que la consigne demande.
${files&&files.length?"L'étudiante a rédigé sa réponse À LA MAIN : elle est sur la ou les photos jointes. Transcris d'abord fidèlement ce que tu lis (schémas compris, décrits en une ligne), puis corrige. Si un passage est illisible, dis-le et ne compte pas les points correspondants.":""}
QUESTION (sur ${tot}) : ${q.t}
BARÈME :
${bar.map((x,i)=>`${i+1}. ${x.crit} — ${x.pts} pt`).join("\n")}
CORRIGÉ TYPE :
${strip(q.model).replace(/\s+/g," ").slice(0,6000)}
${files&&files.length?"":`RÉPONSE DE L'ÉTUDIANTE :\n${txt}`}

Note avec exigence (quarts de point). Réponds UNIQUEMENT en JSON :
{"transcription": "${files&&files.length?"texte lu sur la copie":""}", "note": nombre, "criteres":[{"critere":"...","obtenu":nombre,"max":nombre,"commentaire":"une phrase"}], "erreurs":["erreur factuelle précise"], "manque":["notion attendue absente, formulée comme un point à retenir"], "presentation":"une phrase sur la forme (structure, schéma, tableau, lisibilité)", "relances":[{"q":"question de relance de la prof (pourquoi / comment / et si)","r":"réponse attendue en 2 phrases"},{"q":"...","r":"..."}], "conseil":"une phrase pour obtenir tous les points"}`;
  try{
    const opts={modelTier:"default"}; if(files&&files.length){ const lim=S.limits?await S.limits():{images:true}; if(!lim||!lim.images){ out.textContent="La lecture de photos n'est pas disponible sur cet appareil."; return null; } opts.images=await Promise.all([...files].slice(0,4).map(qxShrink)); }
    const r=await S.json(prompt,opts); const note=Math.max(0,Math.min(tot,Number(r.note)||0)); const n10=Math.round(note/tot*40)/4;
    out.className="stack"; out.innerHTML=`<div><span class="eyebrow">Correction par Claude${files&&files.length?" (copie manuscrite)":""}</span><div class="score">${fr(note,2)} / ${fr(tot,0)}</div></div>
     ${r.transcription?`<details><summary class="small" style="cursor:pointer">Ce que Claude a lu sur ta copie</summary><p class="small" style="white-space:pre-wrap">${esc(r.transcription)}</p></details>`:""}
     <div>${(r.criteres||[]).map(c=>`<div class="crit"><span><b>${esc(c.critere||"")}</b><br><span class="small muted">${esc(c.commentaire||"")}</span></span><span class="pts">${esc(String(c.obtenu??""))}/${esc(String(c.max??""))}</span></div>`).join("")}</div>
     ${(r.erreurs||[]).length?`<div class="fb ko"><b class="v">Erreurs</b><ul style="margin:0;padding-left:1.1em">${r.erreurs.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`:""}
     ${(r.manque||[]).length?`<div class="fb" style="background:var(--warn-soft,#fff4e0)"><b class="v">Il manque</b><ul style="margin:0;padding-left:1.1em">${r.manque.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><p class="small muted" style="margin:4px 0 0">Ajouté à ton carnet d'erreurs.</p></div>`:""}
     ${r.presentation?`<p class="small"><b>Forme :</b> ${esc(r.presentation)}</p>`:""}
     ${r.conseil?`<p><b>Pour tous les points :</b> ${esc(r.conseil)}</p>`:""}
     ${(r.relances||[]).length?`<div class="stack"><span class="eyebrow">La prof te relance</span>${r.relances.slice(0,2).map(x=>`<div class="ask"><div class="q">${esc(x.q||"")}</div><textarea placeholder="Ta réponse en 2 phrases…"></textarea><div class="row" style="margin-top:6px"><button class="btn sm rl">Voir la réponse attendue</button></div><div class="ans" hidden>${esc(x.r||"")}</div></div>`).join("")}</div>`:""}`;
    $$(".rl",out).forEach(b=>b.onclick=()=>{ b.closest(".ask").querySelector(".ans").hidden=false; b.disabled=true; });
    errAdd(q.t.slice(0,140), [...(r.erreurs||[]).map(x=>"Erreur : "+x), ...(r.manque||[])], q.short||"");
    return n10;
  }catch(e){ out.textContent=(typeof claudeErr==="function"&&claudeErr(e))||"La correction n'a pas abouti, réessaie."; return null; }
}
function photoBtn(label){ return `<label class="btn sm needs-claude" style="cursor:pointer">${label||"Corriger ma copie papier (photo)"}<input type="file" accept="image/*" multiple hidden class="qxph"></label>`; }

/* ===== Copie papier dans la fiche (Q1-Q6) ===== */
const _qfV26 = VIEWS.qf;
VIEWS.qf = (app, sub) => { _qfV26(app, sub); if (QFUI.mode!=="apprendre") return;
  const q=QF.find(x=>x.n===QFUI.n)||QF[0]; const res=$("#qfres",app); if(!res) return;
  const row=$("#qfmd",app)&&$("#qfmd",app).parentElement; if(row) row.insertAdjacentHTML("beforeend",photoBtn());
  const inp=$(".qxph",app); if(inp) inp.onchange=async e=>{ const f=e.target.files; if(!f||!f.length) return; await qxGrade(res,{...q,pts:10},"",f); e.target.value=""; };
  const cl=$("#qfcl",app); if(cl) cl.onclick=async ev=>{ const t=$("#qfans",app).value.trim(); if(t.length<40){toast("Rédige d'abord ta réponse");return;} const b=ev.currentTarget; b.disabled=true; await qxGrade(res,{...q,pts:10},t); b.disabled=false; };
  const tip=$(".qtext",app); if(tip) tip.insertAdjacentHTML("afterend",`<p class="small muted" style="margin:0">Le jour J tu écris à la main : rédige sur papier en 15 min chrono, photographie ta copie, et clique « Corriger ma copie papier ».</p>`);
};

/* ===== Copie papier dans l'examen blanc 6 + 3 ===== */
const _qxV26 = VIEWS.qx;
VIEWS.qx = (app) => { _qxV26(app); const C=qxSt().cur; if(!C||!C.done) return;
  $$("[data-i]",app).forEach(card=>{ const i=+card.dataset.i, box=$(".qxres",card); if(!box) return; const it=C.qs[i];
    const q= it.type==="fixe"?{...QF.find(x=>x.n===it.n),pts:10}:qxBank().find(x=>x.id===it.id); if(!q) return;
    const row=$(".qxmd",box)&&$(".qxmd",box).parentElement; if(row) row.insertAdjacentHTML("afterbegin",photoBtn("Photo de ma copie"));
    const inp=$(".qxph",box); if(inp) inp.onchange=async e=>{ const f=e.target.files; if(!f||!f.length) return; const n=await qxGrade(box,q,"",f); if(n!=null){ C.notes[i]=String(n); save(); const ni=$(".qxnote",box); if(ni) ni.value=n; } e.target.value=""; };
    const cl=$(".qxcl",box); if(cl) cl.onclick=async ev=>{ const t=C.ans[i]||""; if(t.trim().length<30){toast("Réponse trop courte : utilise la photo de ta copie");return;} const b=ev.currentTarget; b.disabled=true; const n=await qxGrade(box,q,t); if(n!=null){ C.notes[i]=String(n); save(); const ni=$(".qxnote",box); if(ni) ni.value=n; } b.disabled=false; }; });
  const top=$("#qxsum",app); if(top) top.insertAdjacentHTML("beforeend",`<p class="small" style="margin:6px 0 0"><b>Copie papier :</b> pour chaque question, « Photo de ma copie » : Claude lit ton écriture, note sur 10, remplit ta note et ajoute ce qui manque à ton carnet d'erreurs.</p>`);
};

/* ===== Carnet d'erreurs ===== */
VIEWS.carnet = (app) => {
  const E=errSt(), now=Date.now(), due=E.filter(e=>e.ok<3&&e.next<=now), learnt=E.filter(e=>e.ok>=3), wait=E.filter(e=>e.ok<3&&e.next>now);
  app.innerHTML=`<div class="stack"><div><span class="eyebrow">Ce qui t'a coûté des points</span><h2>Carnet d'erreurs</h2><p class="muted" style="max-width:72ch;margin:4px 0 0">Chaque erreur ou oubli relevé par Claude dans tes corrections arrive ici. Une erreur revient demain, puis dans 3 jours, puis dans 7 jours ; après 3 réussites, elle est acquise. C'est le moyen le plus rapide de passer de 15 à 17.</p></div>
   <div class="panel row" style="justify-content:space-between"><span><b>${due.length}</b> à revoir aujourd'hui · ${wait.length} en attente · ${learnt.length} acquises</span><span class="row"><input id="eadd" placeholder="Ajouter une erreur à moi…" style="min-width:220px"><button class="btn sm" id="eaddb">Ajouter</button></span></div>
   ${due.length?due.map(e=>`<div class="panel stack" data-e="${e.id}"><span class="eyebrow">${esc(e.q)}</span><p style="margin:0"><b>${esc(e.txt)}</b></p><p class="small muted" style="margin:0">Récite-le ou écris-le de mémoire (pourquoi, comment), puis sois honnête :</p><div class="row"><button class="btn sm primary" data-r="1">Je le sais</button><button class="btn sm" data-r="0">Pas encore</button><button class="btn sm ghost" data-r="x">Supprimer</button></div></div>`).join(""):`<div class="panel"><p style="margin:0">${E.length?"Rien à revoir aujourd'hui. Fais une rédaction ou un examen blanc corrigé par Claude : tes nouveaux oublis viendront ici.":"Ton carnet est vide. Il se remplit tout seul quand Claude corrige une de tes réponses (texte ou photo de copie)."}</p></div>`}
   ${learnt.length?`<details class="panel"><summary style="cursor:pointer"><b>Acquises (${learnt.length})</b></summary><ul class="small">${learnt.map(e=>`<li>${esc(e.txt)}</li>`).join("")}</ul></details>`:""}</div>`;
  $$("[data-e] [data-r]",app).forEach(b=>b.onclick=()=>{ const id=b.closest("[data-e]").dataset.e, e=E.find(x=>x.id===id); if(!e) return; const r=b.dataset.r;
    if(r==="x") E.splice(E.indexOf(e),1); else if(r==="1"){ e.ok++; e.next=Date.now()+[1,3,7][Math.min(2,e.ok-1)]*DAY; } else { e.ok=0; e.next=Date.now()+DAY/2; }
    save(); VIEWS.carnet(app); });
  $("#eaddb",app).onclick=()=>{ const v=$("#eadd",app).value.trim(); if(!v) return; errAdd("Ajout personnel",[v]); VIEWS.carnet(app); };
};

/* ===== Schémas à compléter ===== */
const schN=(x,y,n)=>`<g><circle cx="${x}" cy="${y}" r="11" fill="var(--acc)"/><text x="${x}" y="${y+4}" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">${n}</text></g>`;
const SCH = [
 {id:"bact",t:"Démarche diagnostique en bactériologie (Q1)",vb:"0 0 760 470",
  svg:`<g fill="none" stroke="currentColor" stroke-width="1.4"><path d="M330,52 L180,95"/><path d="M430,52 L560,95"/><path d="M170,128 L170,165"/><path d="M520,128 L420,235"/><path d="M600,128 L640,235"/><path d="M640,275 L560,330"/><path d="M680,275 L690,330"/><path d="M560,362 L470,400"/><path d="M690,378 L545,408"/><path d="M400,432 L180,452"/><path d="M450,438 L450,452"/><path d="M500,432 L680,452"/><rect x="300" y="14" width="170" height="38" rx="5"/></g>`+
   [[385,33,1],[170,112,2],[580,112,3],[120,185,4],[120,230,5],[400,258,6],[650,258,7],[550,348,8],[690,348,9],[450,422,10],[150,462,11],[450,462,12],[690,462,13]].map(a=>schN(...a)).join(""),
  a:[["Prélèvement",["prelevement"]],["Analyse cytologique",["cytolog"]],["Analyse bactériologique",["bacteriolog"]],["Examen quantitatif : numération des éléments figurés",["numeration","quantitatif"]],["Examen qualitatif : coloration MGG",["mgg","qualitatif"]],["Examen direct (coloration de Gram)",["gram","examen direct"]],["Mise en culture",["culture"]],["Isolement sur gélose",["gelose","isolement"]],["Enrichissement en bouillon",["bouillon","enrichissement"]],["Cultures pures",["pure"]],["Identification bactérienne",["identification"]],["Antibiogramme",["antibiogramme"]],["Conservation",["conservation"]]]},
 {id:"igg",t:"Structure d'une IgG",vb:"0 0 520 360",
  svg:`<g fill="none" stroke="currentColor" stroke-width="10" stroke-linecap="round"><path d="M260,330 L260,190 L160,70"/><path d="M270,330 L270,190 L370,70"/></g><g fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" opacity=".55"><path d="M235,185 L140,90"/><path d="M295,185 L390,90"/></g><g stroke="currentColor" stroke-width="2" stroke-dasharray="4 3"><path d="M248,200 L282,200"/><path d="M246,178 L230,170"/></g><rect x="120" y="50" width="70" height="40" fill="none" stroke="currentColor" stroke-dasharray="5 4"/><path d="M110,40 L250,40 L250,190 L110,190 Z" fill="none" stroke="currentColor" stroke-width="1" opacity=".35"/><path d="M230,215 L300,215 L300,335 L230,335 Z" fill="none" stroke="currentColor" stroke-width="1" opacity=".35"/>`+
   [[300,280,1],[110,130,2],[150,35,3],[215,150,4],[265,215,5],[310,190,6],[95,190,7],[325,330,8],[205,70,9]].map(a=>schN(...a)).join(""),
  a:[["Chaîne lourde (H)",["lourde"]],["Chaîne légère (L, κ ou λ)",["legere"]],["Domaines variables (VH, VL)",["variable"]],["Domaines constants",["constant"]],["Ponts disulfure",["disulfure"]],["Région charnière",["charniere"]],["Fragment Fab",["fab"]],["Fragment Fc",["fc"]],["Paratope (site de liaison à l'antigène)",["paratope","site"]]]},
 {id:"heid",t:"Courbe de Heidelberger",vb:"0 0 520 320",
  svg:`<g stroke="currentColor" fill="none" stroke-width="2"><path d="M60,270 L480,270"/><path d="M60,270 L60,30"/><path d="M60,268 C140,250 180,60 240,60 C300,60 360,220 470,255" stroke-width="3"/><path d="M180,270 L180,40" stroke-dasharray="4 4" stroke-width="1"/><path d="M300,270 L300,40" stroke-dasharray="4 4" stroke-width="1"/></g>`+
   [[120,215,1],[240,45,2],[390,200,3],[35,150,4],[270,300,5]].map(a=>schN(...a)).join(""),
  a:[["Zone d'excès d'anticorps",["exces d'anticorps","exces d anticorps","exces d'ac","exces d ac"]],["Zone d'équivalence (précipité maximal)",["equivalence"]],["Zone d'excès d'antigène (complexes solubles)",["exces d'antigene","exces d antigene","exces d'ag","exces d ag"]],["Quantité de précipité",["precipite"]],["Quantité d'antigène ajoutée",["antigene","ag ajoute"]]]},
 {id:"trace",t:"Principe de la technologie TRACE",vb:"0 0 560 320",
  svg:`<g stroke="currentColor" fill="none" stroke-width="5" stroke-linecap="round"><path d="M180,280 L180,200 L140,150"/><path d="M180,200 L220,150"/><path d="M380,280 L380,200 L340,150"/><path d="M380,200 L420,150"/></g><circle cx="280" cy="128" r="44" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="160" cy="290" r="14" fill="none" stroke="currentColor" stroke-width="3"/><rect x="386" y="278" width="26" height="22" fill="none" stroke="currentColor" stroke-width="3"/><g stroke="currentColor" stroke-width="2" fill="none"><path d="M60,250 L145,285" stroke-dasharray="6 4"/><path d="M178,290 L382,290" stroke-dasharray="3 3"/><path d="M415,285 L500,240"/><path d="M150,300 L90,315"/></g>`+
   [[280,90,1],[110,210,2],[450,210,3],[60,235,4],[505,225,5],[80,305,6],[280,305,7]].map(a=>schN(...a)).join(""),
  a:[["Antigène (analyte)",["antigene","analyte"]],["Ac marqué par le donneur : cryptate d'europium",["cryptate","europium","donneur"]],["Ac marqué par l'accepteur",["accepteur"]],["Excitation laser à 337 nm",["337","excitation"]],["Émission de l'accepteur (≈ 665 nm) = signal",["665","signal","accepteur"]],["Émission du donneur (620 nm)",["620","donneur"]],["Transfert d'énergie (proximité, sans lavage)",["transfert","fret"]]]},
 {id:"cyto",t:"Le cytomètre en flux",vb:"0 0 560 320",
  svg:`<g stroke="currentColor" fill="none" stroke-width="2"><path d="M250,20 L250,140 M290,20 L290,140 M250,140 L265,170 M290,140 L275,170"/><path d="M268,30 L268,300" stroke-dasharray="3 5"/><path d="M40,180 L250,180" stroke-width="3"/><path d="M290,180 L500,180" stroke-dasharray="6 4"/><path d="M285,185 L330,290" stroke-dasharray="6 4"/><rect x="500" y="165" width="40" height="30"/><rect x="315" y="290" width="40" height="24"/><rect x="10" y="165" width="30" height="30"/></g><circle cx="268" cy="180" r="7" fill="currentColor"/>`+
   [[270,8,1],[225,70,2],[25,150,3],[520,150,4],[370,302,5],[268,205,6]].map(a=>schN(...a)).join(""),
  a:[["Fluidique : focalisation hydrodynamique (cellules une par une)",["focalisation","hydrodynamique","fluidique"]],["Liquide de gaine",["gaine"]],["Laser",["laser"]],["Détecteur FSC : taille (petits angles)",["fsc","taille"]],["Détecteur SSC : granularité (90°)",["ssc","granular"]],["La cellule (interception du faisceau)",["cellule"]]]},
 {id:"ouch",t:"Arcs de la double diffusion d'Ouchterlony",vb:"0 0 600 220",
  svg:[0,200,400].map(x=>`<g stroke="currentColor" fill="none" stroke-width="2"><circle cx="${x+100}" cy="170" r="14"/><circle cx="${x+50}" cy="60" r="14"/><circle cx="${x+150}" cy="60" r="14"/></g>`).join("")+
   `<g stroke="currentColor" fill="none" stroke-width="3"><path d="M60,105 Q100,85 140,105"/><path d="M260,105 L310,80 M340,105 L290,80"/><path d="M460,105 Q500,85 540,105 L560,90"/></g>`+[[100,30,1],[300,30,2],[500,30,3]].map(a=>schN(...a)).join(""),
  a:[["Arcs fusionnés : identité",["identite"]],["Arcs croisés : non-identité",["non-identite","non identite","differen"]],["Éperon : identité partielle",["partielle","eperon"]]]}
];
VIEWS.schemas = (app, sub) => {
  const S=SCH.find(s=>s.id===sub)||SCH[0], st=(ST.sch||(ST.sch={}));
  app.innerHTML=`<div class="stack"><div><span class="eyebrow">À légender de mémoire</span><h2>Schémas à compléter</h2><p class="muted" style="max-width:72ch;margin:4px 0 0">Un schéma juste et légendé rapporte beaucoup, et la prof les demande (« sous forme d'un schéma »). Écris chaque légende, vérifie, puis redessine-le sur papier. Le schéma de Q1 est à refaire chaque jour.</p></div>
   <div class="row">${SCH.map(s=>`<a class="btn sm ${s.id===S.id?"primary":""}" href="#schemas-${s.id}">${esc(s.t)}${st[s.id]!=null?` · ${st[s.id]}/${s.a.length}`:""}</a>`).join("")}</div>
   <div class="panel stack"><h3 style="margin:0">${esc(S.t)}</h3><figure class="svgbox" style="margin:0"><svg viewBox="${S.vb}" style="width:100%;height:auto;max-height:440px;color:var(--ink)">${S.svg}</svg></figure>
   <div class="grid g2">${S.a.map((x,i)=>`<label class="small" style="display:grid;grid-template-columns:28px 1fr;gap:6px;align-items:center"><b>${i+1}</b><input data-k="${i}" placeholder="Légende ${i+1}"></label>`).join("")}</div>
   <div class="row"><button class="btn primary" id="schk">Vérifier</button><button class="btn" id="shrv">Voir les réponses</button><button class="btn ghost" id="shclr">Recommencer</button></div><div id="shout"></div></div></div>`;
  const ok=(i,v)=>{ const n=norm(v); return n.trim().length>1 && S.a[i][1].some(k=>n.includes(norm(k))); };
  $("#schk",app).onclick=()=>{ let c=0; $$("input[data-k]",app).forEach(inp=>{ const i=+inp.dataset.k, g=ok(i,inp.value); if(g) c++; inp.style.borderColor=g?"var(--good)":"var(--hem)"; inp.style.borderWidth="2px"; });
    st[S.id]=c; save(); $("#shout",app).innerHTML=`<p class="score" style="margin:0">${c} / ${S.a.length}</p>${c===S.a.length?`<p class="small">Parfait. Redessine-le maintenant sur papier, sans regarder.</p>`:`<p class="small">Les cases en rouge sont à revoir : clique « Voir les réponses », puis recommence demain.</p>`}`; };
  $("#shrv",app).onclick=()=>{ $("#shout",app).innerHTML=`<ol class="small">${S.a.map(x=>`<li>${esc(x[0])}</li>`).join("")}</ol>`; };
  $("#shclr",app).onclick=()=>VIEWS.schemas(app,S.id);
};

/* ===== Séance du jour (accueil) ===== */
const _accV26 = VIEWS.accueil;
VIEWS.accueil = (app, sub) => { _accV26(app, sub);
  const today=(()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")})();
  const p=QF_PLAN.find(x=>x[0]>=today); const E=errSt().filter(e=>e.ok<3&&e.next<=Date.now()).length; const H=qxSt().hist; const last=H.length?H[H.length-1].total20:null;
  const nq=QF.map(q=>({q,lv:qfSt().m[q.n]})); const weak=nq.filter(x=>x.lv!=="2").map(x=>"Q"+x.q.n);
  const b=app.querySelector(".qfbanner"); const html=`<div class="panel stack" style="border:2px solid var(--acc)"><span class="eyebrow">Ma séance du jour</span>
   <ol style="margin:0;padding-left:1.2em;display:grid;gap:4px">
    ${p?`<li><b>Plan :</b> ${esc(p[1])} <a href="#qf">→ y aller</a></li>`:""}
    <li><b>Schéma de Q1</b> à légender de mémoire (2 min) <a href="#schemas-bact">→</a></li>
    <li><b>Carnet d'erreurs :</b> ${E?`${E} point(s) à revoir`:"rien à revoir"} <a href="#carnet">→</a></li>
    <li><b>Une réponse à la main</b>, chronométrée, puis « Corriger ma copie papier » ${weak.length?`(à travailler : ${weak.join(", ")})`:""}</li></ol>
   <p class="small muted" style="margin:0">Dernier examen blanc 6 + 3 : ${last!=null?`<b>${fr(last,1)} / 20</b>`:"pas encore fait"} · objectif : 17 / 20 deux fois de suite.</p></div>`;
  if(b) b.insertAdjacentHTML("afterend",html); else app.insertAdjacentHTML("afterbegin",html); };
/* ===== intégration ===== */
(function(){
  const css=`.qfdash{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:8px}
.qfcard{display:flex;flex-direction:column;gap:2px;padding:10px 12px;border:1px solid var(--line);border-radius:10px;background:var(--surface);color:var(--ink);text-decoration:none;border-left:4px solid var(--line)}
.qfcard b{font-size:.92rem;line-height:1.25}.qfcard.cur{outline:2px solid var(--acc);outline-offset:1px}
.qfcard.ok{border-left-color:var(--good)}.qfcard.mid{border-left-color:var(--stop)}.qfcard.ko{border-left-color:var(--hem)}
.qfplan{margin:0;padding-left:1.3em;display:grid;gap:6px}.qfplan li{line-height:1.45}
.qfbanner{border:1px solid var(--acc);background:var(--acc-soft);border-radius:12px;padding:14px 16px;display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin-bottom:16px}`;
  const st=document.createElement("style"); st.textContent=css; document.head.appendChild(st);
})();
const _qfView = VIEWS.qf;
VIEWS.qf = (app, sub) => { _qfView(app, sub);
  if (QFUI.mode!=="apprendre") return;
  const intro = app.querySelector(".stack > div"); if(!intro) return;
  intro.insertAdjacentHTML("afterend", `<div class="panel stack"><h3 style="margin:0">Ce que la prof a annoncé</h3>
  <ul class="small" style="margin:0;padding-left:1.1em"><li><b>1 question donnée mot pour mot</b> : Q1 (schéma de la démarche en bactériologie + MALDI-TOF). Vise la perfection.</li>
  <li><b>5 questions orientées</b> : Q2 à Q6. La formulation exacte n'est pas connue : chaque fiche couvre l'axe entier, pas seulement la question probable.</li>
  <li><b>3 questions surprises</b> sur tout le cours : garde 30 min par jour pour l'onglet Cours et les QCM, et entraîne-toi avec l'<a href="#qx">examen blanc 6 + 3</a>, dont les 3 surprises changent à chaque fois.</li></ul></div>`);
};
const _accQF = VIEWS.accueil;
VIEWS.accueil = (app, sub) => { _accQF(app, sub); app.querySelectorAll(".q8banner").forEach(e=>e.remove());
  const s=qfSt(), m=Object.values(s.m).filter(v=>v==="2").length; const d=new Date(QF_DATE+"T00:00:00"), n=new Date(); n.setHours(0,0,0,0); const dl=Math.round((d-n)/DAY);
  app.insertAdjacentHTML("afterbegin",`<div class="qfbanner"><div><span class="eyebrow">Examen final du mardi 5 janvier${dl>0?` · J − ${dl}`:""}</span><div><b>Question connue + 5 axes</b> : ${m} / ${QF.length} maîtrisés</div></div><span class="row"><a class="btn primary" href="#qf">Question connue + 5 axes</a><a class="btn" href="#qx">Examen blanc 6 + 3</a></span></div>`); };
if (Array.isArray(PLAN_BLOCKS)) { if (PLAN_BLOCKS[0] && PLAN_BLOCKS[0][1]==="q8") PLAN_BLOCKS.shift(); PLAN_BLOCKS.unshift(["Examen final : suis le planning de l'onglet « Examen final » (priorité n° 1)","qf"]); }
try { if (!ST.examDate || ST.examDate < "2026-12-01") { ST.examDate = QF_DATE; save(); } } catch(e) {}
{ const GR=window.__GR; if (GR) { const g=GR.find(x=>x[0]==="Examens")||GR[GR.length-1]; if(!g[2].some(x=>x[0]==="qf")) g[2].unshift(["qf","Question connue + 5 axes"],["qx","Examen blanc 6 + 3"],["schemas","Schémas à compléter"],["carnet","Carnet d'erreurs"]);
  const ai=GR.findIndex(x=>x[0]==="Annales"); if(ai>=0){ const a=GR.splice(ai,1)[0]; a[0]="Archives"; a[1]="Vade-mecum de novembre (examen passé) et annale de l'an dernier"; a[2]=a[2].map(x=>x[0]==="q8"?["q8","Vade-mecum (novembre)"]:x); GR.push(a); }
  { const ex=GR.find(x=>x[0]==="Examens"), ar=GR.find(x=>x[0]==="Archives"); if(ex&&ar){ const k=ex[2].findIndex(x=>x[0]==="final"); if(k>=0){ const it=ex[2].splice(k,1)[0]; ar[2].push(["final","Ancien examen final 2 h"]); } } }
  const ei=GR.findIndex(x=>x[0]==="Examens"); if(ei>1){ const e=GR.splice(ei,1)[0]; GR.splice(1,0,e); }
  $("#tabs").innerHTML = GR.map(g=>`<a href="#${g[2][0]?g[2][0][0]:"accueil"}" data-t="${g[2][0]?g[2][0][0]:"accueil"}">${esc(g[0])}</a>`).join(""); }
  else if (typeof TABS!=="undefined") { TABS.splice(1,0,["qf","Examen final"]); $("#tabs").innerHTML = TABS.map(([k,l])=>`<a href="#${k}" data-t="${k}">${l}</a>`).join(""); } }
route(); if (window.__syncNav) window.__syncNav();
