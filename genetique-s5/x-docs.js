/* ===== Documents envoyés le 9 décembre 2026 : exercices corrigés de génétique des populations,
   sujet de génétique humaine corrigé, correction du TD de génétique humaine ===== */
(function(){
if(typeof TD==="undefined"||typeof QCM==="undefined") return;
const SRCP="Exercices corrigés de génétique des populations (document fourni)";
const SRCH="Sujet de génétique humaine avec correction (document fourni)";
const warn=t=>`<p class="note"><b>Attention, erreur dans le corrigé fourni :</b> ${t}</p>`;

TD.push({id:"tdpopx",t:"Populations · Exercices corrigés (H-W, χ², mutation, sélection, migration)",c:"pop",qs:[
 {n:"1",m:"popsit",k:"calc",q:"Locus diallélique. Génération n : fréquences génotypiques AA, Aa, aa = 0,1 ; 0,4 ; 0,5 chez les femmes et 0,7 ; 0,2 ; 0,1 chez les hommes.\n1) Fréquences alléliques à la génération n.\n2) Fréquences après deux générations de panmixie (n+2).",
  sol:`<p><b>1)</b> Femmes : p♀ = 0,1 + 0,4/2 = <b>0,3</b> ; q♀ = 0,7. Hommes : p♂ = 0,7 + 0,2/2 = <b>0,8</b> ; q♂ = 0,2.</p>
<p><b>2) n+1</b> : chaque enfant reçoit un gamète de chaque sexe. AA = p♀p♂ = 0,24 ; Aa = p♀q♂ + p♂q♀ = 0,06 + 0,56 = 0,62 ; aa = q♀q♂ = 0,14. D'où p = 0,24 + 0,62/2 = <b>0,55</b> (= moyenne (0,3 + 0,8)/2), la même dans les deux sexes.</p>
<p><b>n+2</b> : p² = 0,3025 ; 2pq = 0,495 ; q² = 0,2025 ; p reste 0,55.</p>
<p><b>À retenir</b> : si les fréquences diffèrent entre les sexes (gène autosomique), il faut <b>deux générations</b> pour atteindre l'équilibre de H-W : une pour égaliser les sexes, une pour les proportions p², 2pq, q².</p>`},
 {n:"2",m:"popsit",k:"calc",q:"Population en équilibre de H-W, deux allèles A et a. Pour quelle fréquence allélique les aa sont-ils deux fois plus nombreux que les Aa ?",
  sol:`<p>q² = 2 × 2pq ⇔ q = 4p = 4(1 − q) ⇔ 5q = 4 ⇔ <b>q = 0,8</b>, p = 0,2.</p><p>Vérification : q² = 0,64 ; 2pq = 0,32 ; 0,64 = 2 × 0,32.</p>`},
 {n:"3",m:"popchi",k:"calc",q:"Volailles : [frisé] = MᴺMᶠ, [crépu] = MᶠMᶠ, [normal] = MᴺMᴺ. Sur 1000 : 800 frisés, 150 normaux, 50 crépus. Population à l'équilibre de H-W ?",
  sol:`<p>f(Mᶠ) = (2×50 + 800)/2000 = <b>0,45</b> ; f(Mᴺ) = 0,55.</p><p>Effectifs théoriques : p²N = 202,5 ; 2pqN = 495 ; q²N = 302,5.</p>
<p>χ² = (50−202,5)²/202,5 + (800−495)²/495 + (150−302,5)²/302,5 = 114,8 + 187,9 + 76,9 ≈ <b>379,6</b>.</p>
<p>ddl = 3 − 1 − 1 = 1 ; χ²<sub>seuil</sub> (5 %) = 3,84. 379,6 ≫ 3,84 → <b>H₀ rejetée</b> : pas d'équilibre. Il y a un énorme excès d'hétérozygotes : les éleveurs choisissent les frisés comme reproducteurs, la panmixie n'est pas respectée.</p>`},
 {n:"4",m:"popsit",k:"calc",q:"Mammifères : 126 individus à iris pigmenté (brun), 46 sans pigment ; un seul couple d'allèles. Évaluer la fréquence de chaque allèle (envisager toutes les possibilités).",
  sol:`<p>N = 172. Les deux phénotypes seuls ne disent pas qui domine : <b>deux cas</b>, avec l'hypothèse de H-W.</p>
<ul><li><b>Brun dominant</b> : les 46 sans pigment sont aa → q² = 46/172 → q = <b>0,517</b> ; p = <b>0,483</b>.</li>
<li><b>Brun récessif</b> : les 126 bruns sont aa → q² = 126/172 → q = <b>0,856</b> ; p = 0,144.</li></ul>`
  +warn("il écrit p = 1 − 0,517 = 0,429 ; la bonne valeur est 0,483.")},
 {n:"5",m:"popsit",k:"calc",q:"Taux de mutation u = 10⁻⁵ par gamète et par génération (A → a, sans retour). Fréquence de A :\na) après 1000 générations, A fixé au départ ;\nb) après 2000 générations, p₀ = 0,5 ;\nc) après 10 000 générations, p₀ = 0,1. Conclusion ?",
  sol:`<p>p<sub>n+1</sub> = p<sub>n</sub>(1 − u) → <b>p<sub>x</sub> = p₀(1 − u)<sup>x</sup></b>.</p>
<ul><li>a) 1 × (1 − 10⁻⁵)¹⁰⁰⁰ ≈ <b>0,990</b></li><li>b) 0,5 × (1 − 10⁻⁵)²⁰⁰⁰ ≈ <b>0,490</b></li><li>c) 0,1 × (1 − 10⁻⁵)¹⁰⁰⁰⁰ ≈ <b>0,090</b></li></ul>
<p><b>Conclusion</b> : la mutation seule change très lentement les fréquences ; il faut des milliers de générations pour un effet mesurable. Elle crée la variabilité, d'autres forces (sélection, dérive) font évoluer les fréquences.</p>`},
 {n:"6",m:"popsit",k:"calc",q:"Locus à deux allèles A1 → A2 avec u = 10⁻⁵ et mutation réverse A2 → A1 avec v = 10⁻⁶. Fréquences d'équilibre ?",
  sol:`<p>p<sub>n+1</sub> = p<sub>n</sub> − u p<sub>n</sub> + v q<sub>n</sub>. À l'équilibre Δp = 0 : u p = v q = v(1 − p) → <b>p̂ = v/(u + v)</b>.</p>
<p>p̂(A1) = 10⁻⁶ / (1,1 × 10⁻⁵) ≈ <b>0,091</b> ; q̂(A2) ≈ <b>0,909</b>. L'équilibre ne dépend pas des fréquences de départ, seulement des taux.</p>`},
 {n:"7",m:"popsel",k:"calc",q:"1) Gène codominant A1/A2. Stade larvaire (100 individus) : 40 A1A1, 50 A1A2, 10 A2A2. Stade adulte (200 individus) : 80, 90, 30. Calculer w et s.\n2) Gène B1/B2 : B1B1 laisse 100 descendants, B1B2 80, B2B2 60. Calculer w et s. Conclusion ?",
  sol:`<p><b>1) Sélection sur la survie</b> : survie relative = adulte/larve = 80/40 = 2 ; 90/50 = 1,8 ; 30/10 = 3. On divise par la plus grande (3) :</p>
<table><tr><th></th><th>A1A1</th><th>A1A2</th><th>A2A2</th></tr><tr><td>w</td><td>0,67</td><td>0,6</td><td>1</td></tr><tr><td>s = 1 − w</td><td>0,33</td><td>0,4</td><td>0</td></tr></table>
<p><b>2) Sélection sur la fécondité</b> : w = 1 ; 0,8 ; 0,6 et s = 0 ; 0,2 ; 0,4.</p>
<p>Génotypes avantagés : <b>A2A2</b> et <b>B1B1</b>. Ici l'hétérozygote A1A2 est le moins favorisé (désavantage de l'hétérozygote).</p>
<p><b>Piège</b> : on divise par la meilleure valeur, pas par le total, pour avoir w = 1 chez le génotype le plus apte.</p>`},
 {n:"8",m:"popsel",k:"calc",q:"Albinisme (autosomique récessif) : 1 albinos sur 20 000. 1) Fréquence de l'allèle. 2) Si les albinos ne se reproduisent pas, montrer que q(n+1) = q(n)/(1 + q(n)). 3) Combien d'années pour réduire de moitié la fréquence de l'albinisme (25 ans par génération) ?",
  sol:`<p><b>1)</b> q = √(1/20 000) ≈ <b>0,0071</b>.</p>
<p><b>2)</b> Les aa ne transmettent rien. Parmi les reproducteurs (p² + 2pq), les allèles a viennent des Aa : q<sub>n+1</sub> = pq/(p² + 2pq) = q/(p + 2q) = <b>q/(1 + q)</b>. Après x générations : q<sub>x</sub> = q₀/(1 + x q₀), soit <b>x = 1/q<sub>x</sub> − 1/q₀</b>.</p>
<p><b>3)</b> Fréquence visée : 1/40 000 → q<sub>x</sub> = 0,005. x = 1/0,005 − 1/0,00707 = 200 − 141,4 ≈ <b>59 générations</b>, soit environ <b>1465 ans</b>.</p>
<p class="note">Le corrigé fourni arrondit q₀ à 0,007 : 200 − 142,85 ≈ 57 générations, soit 1425 ans. Les deux réponses viennent de la même méthode ; seul l'arrondi diffère.</p>
<p><b>Conclusion</b> : sélectionner contre un allèle récessif rare est très lent, car presque tous les allèles a sont cachés chez des hétérozygotes sains.</p>`},
 {n:"9",m:"popsit",k:"calc",q:"Une population reçoit 5 % d'immigrants par génération. q₀ = 0,3 avant immigration ; q chez les immigrants = 0,7. 1) Fréquence après immigration. 2) Si q des immigrants était 0,4, quel taux de migration donnerait la même valeur ?",
  sol:`<p><b>1)</b> q₁ = m q<sub>m</sub> + (1 − m) q₀ = 0,05 × 0,7 + 0,95 × 0,3 = <b>0,32</b>.</p>
<p><b>2)</b> 0,32 = 0,4 m + 0,3 (1 − m) = 0,3 + 0,1 m → m = 0,02/0,1 = <b>0,2</b>, soit 20 % d'immigrants.</p>`},
 {n:"10",m:"popsit",k:"calc",q:"Population 1 : AA 0,49 ; Aa 0,42 ; aa 0,09. Population 2 (beaucoup plus grande) : 0,1 ; 0,4 ; 0,5. Des migrants de 2 colonisent 1 à taux constant ; après 10 générations, la population 1 a 0,25 ; 0,5 ; 0,25. Taux de migration m par génération ?",
  sol:`<p>p₁ (n) = 0,49 + 0,21 = 0,7 ; p₁ (n+10) = 0,25 + 0,25 = 0,5 ; p₂ = 0,1 + 0,2 = 0,3 (constante, grande population).</p>
<p>Relation : <b>(p<sub>x</sub> − p<sub>m</sub>) = (p₀ − p<sub>m</sub>)(1 − m)<sup>x</sup></b> → 0,2 = 0,4 (1 − m)¹⁰ → (1 − m)¹⁰ = 0,5 → 1 − m = 0,5<sup>0,1</sup> = 0,933 → <b>m ≈ 0,067</b>, soit environ 6,7 % par génération.</p>`},
 {n:"11",m:"popsit",k:"calc",q:"États-Unis : fréquence de l'allèle R0 (Rhésus) = 0,028 chez les Blancs, 0,446 chez les Noirs américains ; 0,630 en Afrique. 10 générations depuis l'arrivée aux USA. Taux de migration (flux de gènes des Blancs vers les Noirs) ?",
  sol:`<p>(p<sub>Noirs</sub> − p<sub>Blancs</sub>) = (p<sub>Afrique</sub> − p<sub>Blancs</sub>)(1 − m)¹⁰ → 0,418 = 0,602 (1 − m)¹⁰ → (1 − m)¹⁰ = 0,694.</p>
<p>1 − m = 0,694<sup>0,1</sup> ≈ 0,964 → <b>m ≈ 0,036</b>, soit environ <b>3,6 % par génération</b>.</p>`
  +warn("il mélange log décimal et exponentielle (log(1 − m) = −0,016 puis e<sup>−0,016</sup>) et trouve m = 2 %. Avec le même logarithme des deux côtés : log₁₀(0,694)/10 = −0,0159 → 1 − m = 10<sup>−0,0159</sup> = 0,964 → m ≈ 3,6 %. Même erreur sans conséquence dans l'exercice 10, où le résultat reste correct.")},
 {n:"12",m:"popchi",k:"calc",q:"Phosphatase acide, 3 allèles : 25 A1A1, 106 A2A2, 113 A1A2, 9 A1A3, 15 A2A3 (0 A3A3). 1) Fréquences. 2) Effectifs théoriques. 3) χ². 4) Proportion des mariages A1A2 × A1A3.",
  sol:`<p><b>1)</b> N = 268 ; p(A1) = 172/536 ≈ 0,32 ; q(A2) = 340/536 ≈ 0,63 ; r(A3) = 24/536 ≈ 0,05.</p>
<p><b>2)</b> p²N ≈ 27,4 ; q²N ≈ 106,4 ; r²N ≈ 0,7 ; 2pqN ≈ 108,1 ; 2prN ≈ 8,6 ; 2qrN ≈ 16,9.</p>
<p><b>3)</b> χ² ≈ 1,35. <b>ddl = 6 génotypes − 1 − 2 fréquences estimées = 3</b> ; seuil 7,81 → équilibre accepté.</p>
<p><b>4)</b> f(A1A2) = 2pq ≈ 0,403 ; f(A1A3) = 2pr ≈ 0,032. Mariages A1A2 × A1A3 (homme A1A2 et femme A1A3, ou l'inverse) = 2 × 2pq × 2pr ≈ <b>0,026</b> (2,6 %) ; 1,3 % pour un seul sens.</p>`
  +warn("il calcule p² × 2pr (= A1A1 × A1A3) au lieu de 2pq × 2pr, et annonce 3,2 % alors que p² × 2pr vaut 0,33 %.")}
]});

TD.push({id:"tdghy",t:"Génétique humaine · Sujet d'examen corrigé (risques, Duchenne, Klinefelter)",c:"hum",qs:[
 {n:"I a",m:"pedrisk",k:"calc",q:"Une jeune femme a un frère mort en bas âge d'une maladie héréditaire rare, due à un gène récessif présent à l'état hétérozygote chez environ 1/10 000 de la population (létal seulement à l'état homozygote).\na) Probabilité qu'elle ait un enfant atteint ?",
  sol:`<p>Autosomique récessif ; ses parents sont Aa × Aa (enfant atteint). Elle est saine : P(Aa) = <b>2/3</b> (1 AA : 2 Aa parmi les sains).</p>
<p>Son conjoint (population) : P(Aa) = 2pq = <b>1/10 000</b>.</p><p>Risque = 2/3 × 1/10 000 × 1/4 = <b>1/60 000</b>.</p>
<p><b>Piège</b> : ici 1/10 000 est déjà la fréquence des <b>porteurs</b> (2pq), pas celle des malades : on ne prend pas de racine.</p>`},
 {n:"I b",m:"pedrisk",k:"calc",q:"b) Même femme : probabilité d'un enfant atteint si elle épouse son cousin germain ?",
  sol:`<p>Femme : 2/3. Cousin germain : il descend du même couple de grands-parents par un frère ou une sœur de l'un de ses parents porteurs. Ce frère ou cette sœur est porteur avec 1/2, et le cousin avec 1/2 × 1/2 = <b>1/4</b>.</p>
<p>Risque = 2/3 × 1/4 × 1/4 = <b>1/24</b>, soit 2500 fois plus que 1/60 000 : c'est tout l'effet de la consanguinité.</p>`},
 {n:"II a",m:"pedrisk",k:"calc",q:"Arbre : A × B ont deux fils F et G. E × F ont une fille atteinte de mucoviscidose (fréquence 1/2500). G épouse H. Le frère I et les oncles maternels de H sont atteints de myopathie de Duchenne.\na) Risque pour G et H d'avoir un enfant atteint de mucoviscidose ?",
  sol:`<p>q² = 1/2500 → q = 1/50 → porteurs 2pq ≈ <b>1/25</b>.</p>
<p>E et F ont un enfant atteint : porteurs obligatoires. F est porteur, donc un de ses parents (A ou B) l'est ; G, frère de F, est porteur avec <b>1/2</b> (pas 2/3 : il n'y a pas d'atteint dans sa fratrie).</p>
<p>H vient d'une autre famille : 1/25.</p><p>Risque = 1/2 × 1/25 × 1/4 = <b>1/200</b>.</p>`},
 {n:"II b",m:"pedrisk",k:"calc",q:"b) Risque pour G et H d'avoir un enfant atteint de myopathie de Duchenne ?",
  sol:`<p>Récessive liée à l'X. Le frère I de H est XᵐY ; ses oncles (frères de sa mère D) sont atteints aussi : D est <b>conductrice</b> XᴰXᵈ.</p>
<p>H est conductrice avec <b>1/2</b>. G est un homme sain : il ne joue aucun rôle (il donne Xᴰ ou Y).</p>
<p>Risque = 1/2 (H conductrice) × 1/2 (garçon) × 1/2 (il reçoit Xᵈ) = <b>1/8</b> ; pour un garçon : 1/4 ; pour une fille : 0.</p>`},
 {n:"III",m:"cynd",k:"log",q:"Un garçon a un syndrome de Klinefelter (47,XXY). Il porte l'allèle Xᵐ de son père (père XᵐY, mère XᴹXᴹ) et présente une peau en mosaïque.\na) Quel parent a fourni le gamète anormal ? b) Terminologie de l'accident ? c) Qu'est-ce qui explique le phénotype en mosaïque de la peau ?",
  sol:`<p class="note">L'énoncé exact de la partie III n'est pas dans le document : il est reconstruit d'après la correction.</p>
<p><b>a)</b> Le <b>père</b> : le garçon porte à la fois Xᵐ et Y, qui ne peuvent venir que de lui (la mère n'a que des Xᴹ).</p>
<p><b>b)</b> <b>Non-disjonction des chromosomes X et Y à la 1ʳᵉ division de méiose paternelle</b> : le spermatozoïde XY féconde un ovocyte X → XXY. Une non-disjonction en méiose II donnerait XX ou YY, pas XY.</p>
<p><b>c)</b> L'<b>inactivation aléatoire d'un X</b> (lyonisation) dans chaque cellule de l'embryon : selon les clones, c'est Xᵐ ou Xᴹ qui reste actif, d'où une peau en mosaïque, comme chez une femme hétérozygote.</p>`}
]});

/* rattacher ces TD aux fiches de révision */
if(typeof AUDIT!=="undefined"){
  const a=AUDIT.find(x=>x.c[0]==="pop"); if(a&&a.td&&!a.td.includes("tdpopx")) a.td.push("tdpopx");
  const h=AUDIT.find(x=>x.c[0]==="hum"); if(h&&h.td&&!h.td.includes("tdghy")) h.td.push("tdghy");
}

/* TD 1 génétique humaine, ex. 9 : variante du prof (diapos de correction) */
const g=TD.find(t=>t.id==="tdgh"); const g9=g&&g.qs.find(q=>q.n==="9");
if(g9&&!g9.sol.includes("38/75")) g9.sol+=`<p class="note"><b>Diapos de correction du TD</b> : pour C, le prof donne d'abord 1/2 × 1/25 × 1/4 = <b>1/200</b>, puis le calcul fin. P est porteur ; sa 2ᵉ femme M2 l'est avec 1/25 (alors C sain : 2/3) ou non avec 24/25 (alors 1/2) : P(C Aa) = 1/25 × 2/3 + 24/25 × 1/2 = <b>38/75</b> ; risque = 38/75 × 1/25 × 1/4 ≈ <b>1/197</b>. Les deux valeurs sont admises ; dans un QCM, prends celle qui est proposée.</p>`;

/* TD réparation, ex. 2 : question b) de l'énoncé du TD */
const r=TD.find(t=>t.id==="td3");
if(r&&!r.qs.some(q=>q.n==="2b")){
  const i=r.qs.findIndex(q=>q.n==="2");
  r.qs.splice(i+1,0,{n:"2b",m:"repar",k:"log",q:"Énoncé du TD, question b : supposons que 5 % des dimères de thymine soient éliminés en présence de chloramphénicol et 50 % en son absence (chez le sauvage). Quelle serait votre conclusion ?",
   sol:`<p class="note">Cette question figure dans l'énoncé du TD, mais aucune correction n'a été fournie : raisonnement à partir de la méthode de la question a.</p>
<p>Le chloramphénicol bloque toute synthèse de protéine nouvelle. Ce qui répare <b>avec</b> chloramphénicol (5 %) est l'enzyme <b>déjà présente</b> ; ce qui ne répare que <b>sans</b> chloramphénicol (45 % de plus) a besoin d'être <b>synthétisé</b> après l'irradiation.</p>
<p><b>Conclusion</b> : l'essentiel de la réparation par X est <b>inductible</b> (synthèse déclenchée par les lésions) ; il n'existe qu'un faible niveau basal d'enzyme. C'est l'inverse de la question a (50 % avec chloramphénicol → X non inductible).</p>`});
}

/* QCM tirés de ces documents */
[
 {id:"dx1",c:"pop",l:3,q:"Génération n : AA, Aa, aa = 0,1 ; 0,4 ; 0,5 chez les femmes et 0,7 ; 0,2 ; 0,1 chez les hommes (gène autosomique).",o:["p♀ = 0,3 et p♂ = 0,8","À la génération n+1, f(Aa) = 0,62","À n+1, la population est déjà aux proportions de H-W","À n+2, f(AA) = 0,3025","p reste égal à 0,55 de n+1 à n+2"],a:[0,1,3,4],x:["0,1 + 0,2 et 0,7 + 0,1.","0,3 × 0,2 + 0,8 × 0,7.","n+1 : 0,24 / 0,62 / 0,14, alors que H-W avec p = 0,55 donne 0,3025 / 0,495 / 0,2025.","p = 0,55 ; p² = 0,3025.","La panmixie ne change pas p."],n:"Fréquences différentes selon le sexe",p:"Croire que l'équilibre est atteint en une génération.",r:"Sexes différents : deux générations pour atteindre H-W."},
 {id:"dx2",c:"pop",l:2,q:"Population à l'équilibre de H-W où les aa sont deux fois plus nombreux que les Aa.",o:["q = 0,8","p = 0,2","f(aa) = 0,64","f(Aa) = 0,16","q = 2/3"],a:[0,1,2],x:["q² = 4pq → q = 4p → q = 4/5.","1 − 0,8.","0,8².","2pq = 0,32.","Ce serait q² = 2pq → q = 2p."],n:"Équation H-W",p:"Écrire q² = 2pq au lieu de q² = 2 × 2pq.",r:"Traduire l'énoncé en équation p², 2pq, q², puis remplacer p par 1 − q."},
 {id:"dx3",c:"pop",l:3,q:"Volailles : 800 frisés (MᴺMᶠ), 150 normaux (MᴺMᴺ), 50 crépus (MᶠMᶠ) sur 1000.",o:["f(Mᶠ) = 0,45","Effectif théorique des frisés = 495","χ² ≈ 380, ddl = 1","La population est à l'équilibre","Le déséquilibre vient d'un excès d'hétérozygotes"],a:[0,1,2,4],x:["(100 + 800)/2000.","2 × 0,45 × 0,55 × 1000.","379,6 ; ddl = 3 − 2.","379,6 ≫ 3,84 : rejet.","800 observés pour 495 attendus : les éleveurs choisissent les frisés."],n:"χ² de H-W",p:"Oublier de retirer le paramètre estimé (ddl = 2).",r:"ddl = classes − 1 − nombre de fréquences estimées."},
 {id:"dx4",c:"pop",l:3,q:"126 individus à iris brun et 46 sans pigment ; un couple d'allèles ; H-W supposé.",o:["Si brun est dominant, q = √(46/172) ≈ 0,52","Si brun est dominant, p ≈ 0,48","Si brun est récessif, f(brun) = √(126/172) ≈ 0,86","On peut calculer p par comptage direct","Il faut envisager deux cas car la dominance n'est pas donnée"],a:[0,1,2,4],x:["Les 46 sont aa.","1 − 0,517.","Les 126 sont alors aa.","Impossible : AA et Aa ont le même phénotype.","Les deux hypothèses sont possibles."],n:"Dominance inconnue",p:"Faire 1 − 0,517 = 0,429 (erreur du corrigé fourni).",r:"Dominance : q = √f[récessif] ; si elle est inconnue, traiter les deux cas."},
 {id:"dx5",c:"evo",l:3,q:"Mutation A → a, u = 10⁻⁵ ; mutation réverse v = 10⁻⁶.",o:["Sans mutation réverse, p après x générations = p₀(1 − u)ˣ","Après 1000 générations, un allèle fixé passe à ≈ 0,99","À l'équilibre, p̂(A) = v/(u + v) ≈ 0,09","À l'équilibre, p̂(A) = u/(u + v) ≈ 0,91","La mutation seule change vite les fréquences"],a:[0,1,2],x:["Chaque génération, une fraction u des A disparaît.","(1 − 10⁻⁵)¹⁰⁰⁰ ≈ 0,990.","up = vq → p = v/(u + v).","C'est q̂(a).","Il faut des milliers de générations."],n:"Pression de mutation",p:"Inverser u et v dans la formule d'équilibre.",r:"p̂ = v/(u + v) : l'allèle qui reçoit le flux le plus faible est rare."},
 {id:"dx6",c:"evo",l:3,q:"Survie larve → adulte : A1A1 40 → 80, A1A2 50 → 90, A2A2 10 → 30 (échantillons de 100 puis 200).",o:["w(A2A2) = 1","w(A1A1) ≈ 0,67","s(A1A2) = 0,4","L'hétérozygote est avantagé","On calcule w en divisant par l'effectif total"],a:[0,1,2],x:["Survie 3 : la meilleure.","2/3.","1 − 1,8/3.","Il a la plus faible valeur (0,6).","On divise par la meilleure survie."],n:"Valeur sélective",p:"Diviser par le total au lieu de la meilleure valeur.",r:"w = valeur / meilleure valeur ; s = 1 − w."},
 {id:"dx7",c:"evo",l:3,q:"Albinisme (AR) : 1/20 000. On empêche les albinos de se reproduire (25 ans par génération).",o:["q₀ ≈ 0,007","q(n+1) = q/(1 + q)","Nombre de générations x = 1/qₓ − 1/q₀","Pour diviser l'albinisme par 2, il faut environ 58 à 59 générations","La fréquence de l'allèle diminue vite car les albinos sont éliminés"],a:[0,1,2,3],x:["√(1/20 000).","Seuls les Aa transmettent l'allèle.","Intégration de q/(1 + q).","200 − 141 ≈ 59 (57 avec q₀ arrondi à 0,007).","Presque tous les a sont chez des Aa sains : c'est très lent."],n:"Sélection contre un récessif",p:"Diviser q par 2 au lieu de la fréquence des malades.",r:"Fréquence des malades divisée par 2 → q divisé par √2."},
 {id:"dx8",c:"evo",l:3,q:"Migration : 5 % d'immigrants par génération, q₀ = 0,3, q des immigrants = 0,7.",o:["Après une génération, q = 0,32","Formule : q₁ = m qₘ + (1 − m) q₀","Avec qₘ = 0,4, il faudrait m = 20 % pour obtenir 0,32","Avec qₘ = 0,4, il faudrait m = 2 %","La migration n'agit que si qₘ ≠ q₀"],a:[0,1,2,4],x:["0,035 + 0,285.","Mélange pondéré.","0,3 + 0,1 m = 0,32.","0,02 est Δq, pas m.","Si qₘ = q₀, le mélange ne change rien."],n:"Flux de gènes",p:"Confondre Δq et m.",r:"q₁ = q₀ + m(qₘ − q₀)."},
 {id:"dx9",c:"hum",l:3,q:"Une femme a un frère mort d'une maladie AR rare ; 1/10 000 de la population est hétérozygote.",o:["Elle est porteuse avec une probabilité de 2/3","Le risque d'enfant atteint avec un homme de la population est 1/60 000","Il faut prendre 2pq = 2 × √(1/10 000)","Avec son cousin germain, le risque devient 1/24","Le cousin germain est porteur avec 1/2"],a:[0,1,3],x:["Sœur saine d'un atteint.","2/3 × 1/10 000 × 1/4.","1/10 000 est déjà la fréquence des porteurs.","2/3 × 1/4 × 1/4.","1/4 : son parent (frère ou sœur d'un porteur) a 1/2, et lui 1/2 × 1/2."],n:"Risque et consanguinité",p:"Prendre une racine sur une fréquence de porteurs.",r:"Lire si la fréquence donnée est celle des malades (q²) ou des porteurs (2pq)."},
 {id:"dx10",c:"hum",l:3,q:"G (frère sain de F, F père d'une fille atteinte de mucoviscidose, 1/2500) épouse H, dont le frère et les oncles maternels ont une myopathie de Duchenne.",o:["G est porteur de la mucoviscidose avec 1/2","Risque mucoviscidose = 1/200","H est conductrice de Duchenne avec 1/2","Risque Duchenne pour un enfant = 1/8","Risque Duchenne pour une fille = 1/4"],a:[0,1,2,3],x:["Frère d'un porteur obligatoire, pas d'un atteint.","1/2 × 1/25 × 1/4.","Sa mère est conductrice obligatoire (fils et frères atteints).","1/2 × 1/2 × 1/2.","Le père G est sain : les filles reçoivent Xᴰ, risque 0."],n:"Deux maladies, deux modes",p:"Donner 2/3 à G ; donner un risque aux filles pour un récessif lié à l'X avec père sain.",r:"Frère d'un porteur ≈ 1/2 ; frère d'un atteint = 2/3."},
 {id:"dx11",c:"cyto",l:2,q:"Garçon 47,XXY porteur de l'allèle Xᵐ de son père (père XᵐY, mère XᴹXᴹ), à peau en mosaïque.",o:["Le gamète anormal vient du père","Il s'agit d'une non-disjonction en méiose I paternelle","Une non-disjonction en méiose II paternelle donnerait aussi XY","La mosaïque cutanée s'explique par l'inactivation aléatoire d'un X","Le garçon a forcément un caryotype en mosaïque"],a:[0,1,3],x:["Xᵐ et Y viennent du père.","X et Y non séparés en anaphase I.","En méiose II on obtient XX ou YY.","Lyonisation, comme chez une femme hétérozygote.","La mosaïque est fonctionnelle (inactivation de l'X), pas chromosomique."],n:"Origine d'un Klinefelter",p:"Confondre mosaïque chromosomique et inactivation de l'X.",r:"XY dans un gamète = non-disjonction paternelle de méiose I."},
 {id:"dx12",c:"repar",l:3,q:"Système X de réparation des dimères (sauvage X⁺), chloramphénicol = blocage de la synthèse protéique.",o:["50 % éliminés avec chloramphénicol → X est non inductible","5 % avec et 50 % sans chloramphénicol → X est surtout inductible","0 % chez X⁻ avec chloramphénicol → les autres systèmes sont inductibles","Le chloramphénicol inactive les enzymes déjà présentes","Plus de plages de lyse sur X⁺ que sur X⁻ → X répare l'ADN du phage"],a:[0,1,2,4],x:["L'enzyme était déjà là (corrigé du prof).","La plus grande part exige une synthèse nouvelle.","Ils ne marchent pas sans synthèse protéique.","Il bloque la synthèse, pas les enzymes existantes.","Le phage réparé se multiplie mieux."],n:"Inductible ou non",p:"Croire que le chloramphénicol détruit les enzymes.",r:"Ce qui marche sous chloramphénicol existait avant : constitutif."}
].forEach(q=>{ q.src=q.c==="pop"||q.c==="evo"?SRCP:(q.id==="dx12"?"TD réparation, question b (énoncé)":SRCH); q.e=(q.r||"")+(q.p?" Piège : "+q.p:""); QCM.push(q); });
})();
