/* ===== COMPLÉMENTS : SITUATIONS « -TOMIE », TABLEAUX, VRAI/FAUX JUSTIFIÉS (décembre 2026) ===== */
(function(){
const H_SIT = `<p>Le prof aime les questions « que se passe-t-il si… ». Méthode : <b>1)</b> quelle cellule ou quel organe disparaît ; <b>2)</b> quelle hormone ou quelle fonction disparaît avec lui ; <b>3)</b> quel frein (rétrocontrôle) est levé, donc quelle hormone <b>monte</b> en amont ; <b>4)</b> conséquences sur les gamètes, les caractères sexuels et la fertilité ; <b>5)</b> ce qui corrige la situation.</p>
<table><tr><th>Situation chez l'homme</th><th>GnRH, LH, FSH</th><th>Testostérone · inhibine</th><th>Spermatozoïdes</th><th>Autres conséquences</th></tr>
<tr><td><b>Castration bilatérale</b> (orchidectomie) chez l'adulte</td><td>↑ (plus aucun frein)</td><td>≈ 0 · 0</td><td>0 : stérilité</td><td>Baisse de la libido, atrophie de la prostate et des vésicules séminales. Des injections de testostérone corrigent les caractères sexuels et font redescendre la LH, pas la stérilité.</td></tr>
<tr><td><b>Castration avant la puberté</b></td><td>↑ à l'âge de la puberté</td><td>≈ 0</td><td>0</td><td>Pas de puberté : voix aiguë, pilosité réduite, organes génitaux et glandes annexes non développés.</td></tr>
<tr><td><b>Vasectomie</b> (section-ligature des 2 canaux déférents)</td><td>Normales</td><td>Normales</td><td>Produits normalement mais absents du sperme (azoospermie), résorbés dans l'épididyme</td><td>Volume du sperme presque normal (≈ 60 % vésicules + 20 % prostate) ; libido et caractères sexuels normaux.</td></tr>
<tr><td><b>Hypophysectomie</b></td><td>GnRH ↑ ; LH et FSH = 0</td><td>↓↓ (Leydig plus stimulées) · ↓</td><td>Arrêt de la spermatogenèse</td><td>Atrophie des testicules et des glandes annexes. Correction : LH (→ testostérone) + FSH (→ Sertoli).</td></tr>
<tr><td><b>Lésion de l'hypothalamus</b> (plus de GnRH)</td><td>Toutes ↓</td><td>↓ · ↓</td><td>Arrêt</td><td>Comme l'hypophysectomie, mais corrigeable par de la <b>GnRH injectée de façon pulsatile</b>.</td></tr>
<tr><td><b>Destruction des cellules de Leydig</b></td><td>LH ↑ (et FSH ↑)</td><td>↓↓ · normale</td><td>↓ (plus de testostérone liée à l'ABP)</td><td>Caractères sexuels secondaires en régression.</td></tr>
<tr><td><b>Destruction des cellules de Sertoli</b></td><td>FSH ↑</td><td>Normale · 0</td><td>0</td><td>Plus d'ABP, plus de support des cellules germinales.</td></tr>
<tr><td><b>Testostérone injectée</b> (anabolisants)</td><td>↓</td><td>Sanguine ↑ mais intra-testiculaire ↓</td><td>↓</td><td>Atrophie des testicules.</td></tr>
<tr><td><b>Cryptorchidie bilatérale</b></td><td>LH normale, FSH ↑ possible</td><td>Normale</td><td>0 (chaleur)</td><td>Caractères sexuels normaux.</td></tr>
<tr><td><b>Ablation des vésicules séminales</b></td><td>Normales</td><td>Normales</td><td>Présents mais peu mobiles</td><td>Volume ↓ (≈ −60 %), plus de fructose ni de prostaglandines.</td></tr>
<tr><td><b>Prostatectomie</b></td><td>Normales</td><td>Normales</td><td>Mobilité ↓</td><td>Volume ↓ (≈ −20 %), perte des sécrétions alcalines qui neutralisent l'acidité.</td></tr></table>
<p class="small"><b>À retenir :</b> une ablation <b>en aval</b> (déférent, glandes annexes) ne touche jamais les hormones ; une ablation de la <b>glande</b> (testicule) fait monter les hormones <b>en amont</b> ; une ablation <b>en amont</b> (hypothalamus, hypophyse) fait chuter tout ce qui est en aval. GnRH continue au lieu de pulsatile : l'hypophyse se désensibilise, LH et FSH chutent (« castration chimique » ; complément hors polycopié, logique avec la notion de sécrétion pulsatile du cours).</p>`;

const F_SIT = `<p>Même méthode que chez l'homme. Le piège le plus fréquent : distinguer ce qui supprime les <b>hormones ovariennes</b> (ovaires, hypophyse, hypothalamus) de ce qui supprime seulement la <b>fertilité</b> ou les <b>règles</b> (trompes, utérus).</p>
<table><tr><th>Situation chez la femme</th><th>FSH, LH</th><th>Œstrogènes · progestérone</th><th>Cycle, règles</th><th>Fertilité et autres conséquences</th></tr>
<tr><td><b>Ovariectomie bilatérale</b> chez l'adulte</td><td>↑ (frein levé)</td><td>≈ 0 · 0</td><td>Plus de cycle ni de règles ; température plate</td><td>Stérilité ; endomètre atrophique (situation proche de la ménopause). Œstrogènes puis progestérone injectés font repousser l'endomètre ; leur arrêt provoque des règles.</td></tr>
<tr><td><b>Ovariectomie avant la puberté</b></td><td>↑ à l'âge de la puberté</td><td>≈ 0</td><td>Jamais de règles</td><td>Pas de caractères sexuels secondaires.</td></tr>
<tr><td><b>Ovariectomie unilatérale</b></td><td>Normales</td><td>Normales</td><td>Normal</td><td>L'ovaire restant suffit : fertilité conservée.</td></tr>
<tr><td><b>Ovariectomie au début de la grossesse</b></td><td>—</td><td>Progestérone ↓↓ (plus de corps jaune)</td><td>—</td><td><b>Avortement</b> : l'endomètre n'est plus entretenu.</td></tr>
<tr><td><b>Ovariectomie plus tard dans la grossesse</b></td><td>—</td><td>Maintenues par le <b>placenta</b></td><td>—</td><td>La grossesse continue : le placenta a pris le relais (hCG, HPL, œstrogènes, progestérone).</td></tr>
<tr><td><b>Ablation du corps jaune</b> en phase lutéale</td><td>—</td><td>Chute brutale</td><td>Règles précoces, chute de la température</td><td>En début de grossesse : avortement.</td></tr>
<tr><td><b>Hypophysectomie</b></td><td>= 0 (GnRH ↑)</td><td>↓↓</td><td>Plus de croissance folliculaire, plus d'ovulation, aménorrhée</td><td>Stérilité ; atrophie des ovaires. Pendant l'allaitement : plus de prolactine ni d'ocytocine, donc plus de lait.</td></tr>
<tr><td><b>Lésion hypothalamique</b> ou GnRH non pulsatile (ex. hyperprolactinémie)</td><td>↓</td><td>↓</td><td>Aménorrhée, anovulation</td><td>Corrigeable par GnRH pulsatile (ou, si prolactinome, agonistes dopaminergiques).</td></tr>
<tr><td><b>Hystérectomie</b> (ablation de l'utérus), ovaires conservés</td><td><b>Normales</b></td><td><b>Normales</b></td><td><b>Plus de règles</b>, mais les cycles ovariens et l'ovulation continuent (température toujours biphasique)</td><td>Grossesse impossible ; pas de ménopause induite.</td></tr>
<tr><td><b>Ligature des trompes</b> ou salpingectomie bilatérale</td><td>Normales</td><td>Normales</td><td>Normaux, règles normales</td><td>Stérilité : l'ovocyte et les spermatozoïdes ne se rencontrent plus.</td></tr>
<tr><td><b>Injection d'hCG</b> en fin de phase lutéale</td><td>—</td><td>Progestérone maintenue</td><td>Règles retardées, plateau thermique prolongé</td><td>Imite le début de grossesse (hCG lutéotrope).</td></tr>
<tr><td><b>Ménopause</b> (stock folliculaire épuisé)</td><td>↑</td><td>↓↓</td><td>Disparition des cycles</td><td>Comme une ovariectomie physiologique.</td></tr></table>
<p class="small"><b>À retenir :</b> trompes et utérus n'ont aucun rôle endocrine dans le cours : les enlever ne change <b>aucune hormone</b>. Ovaire enlevé = œstrogènes et progestérone effondrés et FSH, LH élevées. Corps jaune indispensable au début de la grossesse, placenta ensuite.</p>`;

CH.axe_h.sections.push({h:"Situations expérimentales et chirurgicales chez l'homme", b:H_SIT, k:["app"], ask:[
 ["Un homme vasectomisé a-t-il une testostérone normale ? Et son sperme ?","Oui : les cellules de Leydig et l'axe ne sont pas touchés, donc testostérone, LH et FSH sont normales. La spermatogenèse continue, mais les spermatozoïdes ne passent plus le canal déférent : ils sont résorbés dans l'épididyme. Le sperme a un volume presque normal (vésicules séminales ≈ 60 %, prostate ≈ 20 %) mais ne contient pas de spermatozoïdes (azoospermie)."],
 ["Après une castration, pourquoi la LH et la FSH augmentent-elles ?","La testostérone (Leydig) et l'inhibine (Sertoli) exercent un rétrocontrôle négatif sur l'hypothalamus et l'hypophyse. Sans testicules, ces freins disparaissent : la GnRH, la LH et la FSH augmentent fortement."],
 ["Après une hypophysectomie, que faut-il injecter pour rétablir la spermatogenèse ?","De la LH (elle stimule Leydig, donc la testostérone qui, liée à l'ABP, a un rôle trophique sur la lignée germinale) et de la FSH (sur Sertoli : déclenche la spermatogenèse et la différenciation des spermatides)."]]});
CH.axe_f.sections.push({h:"Situations expérimentales et chirurgicales chez la femme", b:F_SIT, k:["app"], ask:[
 ["Une femme a eu une hystérectomie mais garde ses ovaires. A-t-elle encore des cycles ?","Oui, des cycles ovariens : FSH, LH, croissance folliculaire, ovulation et corps jaune continuent, avec des œstrogènes et de la progestérone normaux et une température biphasique. Mais elle n'a plus de règles (plus d'endomètre) et ne peut plus être enceinte."],
 ["Pourquoi une ovariectomie au début de la grossesse provoque-t-elle un avortement, mais pas plus tard ?","Au début, la progestérone qui entretient l'endomètre vient du corps jaune, maintenu par l'hCG ; enlever les ovaires supprime cette progestérone et l'endomètre se décolle. Plus tard, le placenta sécrète lui-même la progestérone et les œstrogènes : il a pris le relais, la grossesse continue."],
 ["Ligature des trompes et ovariectomie bilatérale rendent toutes deux stériles. Quelle différence hormonale ?","La ligature des trompes ne touche aucune hormone : cycles, ovulation et règles restent normaux, seule la rencontre des gamètes est empêchée. L'ovariectomie supprime œstrogènes et progestérone : plus de cycle ni de règles, et FSH et LH montent par levée du rétrocontrôle."]]});

QCM.push(
{id:"sx1",c:"axe_h",l:3,q:"Après une vasectomie bilatérale, on observe :",o:["Une testostérone normale","Un sperme sans spermatozoïdes","Un volume de sperme presque normal","Une hausse de la LH et de la FSH"],a:[0,1,2],e:"Aucune glande endocrine n'est touchée ; les spermatozoïdes sont résorbés dans l'épididyme."},
{id:"sx2",c:"axe_h",l:3,q:"Après une hypophysectomie chez l'homme :",o:["La testostérone chute","La spermatogenèse s'arrête","La GnRH augmente","Les cellules de Leydig produisent plus de testostérone"],a:[0,1,2],e:"Sans LH, Leydig n'est plus stimulée ; sans retour de la testostérone, la GnRH n'est plus freinée."},
{id:"sx3",c:"axe_h",l:3,q:"Chez un homme castré, une injection quotidienne de testostérone :",o:["Rétablit la libido et les caractères sexuels","Fait baisser la LH","Rétablit la fertilité","Fait remonter l'inhibine"],a:[0,1],e:"Sans testicule, il n'y a ni spermatogenèse ni inhibine."},
{id:"sx4",c:"axe_h",l:3,q:"Une lésion hypothalamique supprime la GnRH. Le traitement logique pour rétablir l'axe est :",o:["De la GnRH injectée de façon pulsatile","De la GnRH en perfusion continue","De l'inhibine","De la prolactine"],a:[0],e:"La GnRH n'agit que si elle est pulsatile ; en continu, l'hypophyse se désensibilise."},
{id:"sx5",c:"axe_h",l:2,q:"L'ablation des vésicules séminales entraîne :",o:["Une baisse importante du volume du sperme","L'absence de fructose","Une baisse de la mobilité","Une baisse de la testostérone"],a:[0,1,2],e:"≈ 60 % du liquide séminal ; aucun rôle endocrine."},
{id:"sx6",c:"axe_f",l:3,q:"Après une ovariectomie bilatérale chez une femme adulte :",o:["La FSH et la LH augmentent","Les œstrogènes et la progestérone s'effondrent","Les règles disparaissent","La température reste biphasique"],a:[0,1,2],e:"Plus de corps jaune, donc plus de plateau thermique."},
{id:"sx7",c:"axe_f",l:3,q:"Une femme a subi une hystérectomie, ovaires conservés :",o:["Ses ovulations continuent","Sa température reste biphasique","Elle n'a plus de règles","Ses œstrogènes s'effondrent"],a:[0,1,2],e:"L'utérus n'a pas de rôle endocrine : le cycle ovarien continue."},
{id:"sx8",c:"axe_f",l:2,q:"Après une ligature des trompes :",o:["Les cycles et les règles sont normaux","Les hormones ovariennes sont normales","La fécondation est impossible","La FSH augmente"],a:[0,1,2],e:"Seule la rencontre des gamètes est empêchée."},
{id:"sx9",c:"fecond",l:3,q:"Une ovariectomie bilatérale au tout début de la grossesse provoque :",o:["Un avortement","Une chute de la progestérone","Aucune conséquence car le placenta assure tout dès J1","Une hausse de l'hCG qui sauve la grossesse"],a:[0,1],e:"Au début, la progestérone vient du corps jaune ; le placenta ne prend le relais que plus tard."},
{id:"sx10",c:"fecond",l:3,q:"On injecte de l'hCG à une femme en fin de phase lutéale (sans grossesse) :",o:["Le corps jaune est maintenu","Les règles sont retardées","Le plateau thermique se prolonge","Une ovulation se produit immédiatement"],a:[0,1,2],e:"L'hCG est lutéotrope, comme au début d'une grossesse."},
{id:"sx11",c:"naiss",l:3,q:"Une hypophysectomie totale chez une femme qui allaite entraîne :",o:["Un arrêt de la production de lait (plus de prolactine)","Un défaut d'éjection du lait (plus d'ocytocine)","Une hausse de la prolactine","Aucun effet sur la lactation"],a:[0,1],e:"La prolactine vient de l'antéhypophyse, l'ocytocine est libérée par la post-hypophyse."},
{id:"sx12",c:"axe_f",l:2,q:"À la ménopause :",o:["Les œstrogènes baissent","La FSH et la LH augmentent","Les cycles disparaissent","La FSH baisse fortement"],a:[0,1,2],e:"Stock de follicules épuisé : plus de frein ovarien sur l'axe."}
);

VF.push(
{c:"axe_h",s:"Un homme vasectomisé n'éjacule plus de sperme.",v:false,e:"Il éjacule un sperme de volume presque normal (vésicules, prostate), mais sans spermatozoïdes."},
{c:"axe_h",s:"La vasectomie diminue la testostérone.",v:false,e:"Les cellules de Leydig et l'axe ne sont pas touchés."},
{c:"axe_h",s:"Après une castration, la LH augmente.",v:true,e:"Plus de testostérone, donc plus de rétrocontrôle négatif."},
{c:"axe_h",s:"Après une hypophysectomie, la testostérone reste normale car Leydig est intacte.",v:false,e:"Sans LH, Leydig n'est plus stimulée : la testostérone chute."},
{c:"axe_h",s:"Injecter de la testostérone à un homme castré rétablit sa fertilité.",v:false,e:"Il n'a plus de tubes séminifères ; seuls les caractères sexuels sont rétablis."},
{c:"axe_h",s:"Une GnRH injectée en continu stimule durablement la LH.",v:false,e:"Elle doit être pulsatile ; en continu, l'hypophyse se désensibilise et la LH chute."},
{c:"axe_h",s:"La destruction des cellules de Leydig fait monter la LH.",v:true,e:"Plus de testostérone pour freiner l'axe."},
{c:"axe_h",s:"Chez le cryptorchide bilatéral, la LH est très élevée.",v:false,e:"La testostérone est normale, donc la LH aussi ; seule la spermatogenèse échoue."},
{c:"voies",s:"La prostatectomie supprime le fructose du sperme.",v:false,e:"Le fructose vient des vésicules séminales ; la prostate apporte des sécrétions alcalines."},
{c:"axe_f",s:"Après une hystérectomie, ovaires conservés, l'ovulation continue.",v:true,e:"L'utérus n'a pas de rôle endocrine ; seules les règles disparaissent."},
{c:"axe_f",s:"La ligature des trompes supprime les règles.",v:false,e:"Cycles et règles restent normaux ; seule la fécondation est impossible."},
{c:"axe_f",s:"Après une ovariectomie bilatérale, la FSH baisse.",v:false,e:"Elle augmente : œstrogènes et progestérone ne freinent plus l'axe."},
{c:"axe_f",s:"Une femme ovariectomisée garde une température biphasique.",v:false,e:"Sans corps jaune, pas de progestérone, donc pas de plateau thermique."},
{c:"axe_f",s:"L'ablation d'un seul ovaire rend stérile.",v:false,e:"L'ovaire restant suffit."},
{c:"axe_f",s:"Une hypophysectomie bloque la croissance folliculaire.",v:true,e:"Le stade antral dépend de la FSH et de la LH."},
{c:"axe_f",s:"À la ménopause, la FSH et la LH sont élevées.",v:true,e:"Plus de stéroïdes ovariens pour les freiner."},
{c:"axe_f",s:"Le pic de LH est déclenché directement par la progestérone.",v:false,e:"Il survient en fin de phase folliculaire, quand les œstrogènes sont au plus haut ; la progestérone ne monte qu'après."},
{c:"fecond",s:"Enlever les ovaires au début de la grossesse n'a pas de conséquence.",v:false,e:"Au début, la progestérone vient du corps jaune : sa suppression provoque un avortement."},
{c:"fecond",s:"Plus tard dans la grossesse, le placenta peut remplacer les ovaires.",v:true,e:"Il sécrète hCG, HPL, œstrogènes et progestérone."},
{c:"fecond",s:"L'hCG injectée en fin de cycle retarde les règles.",v:true,e:"Lutéotrope, elle maintient le corps jaune."},
{c:"fecond",s:"La fécondation a lieu dans le pavillon de la trompe.",v:false,e:"Dans l'ampoule ; le pavillon capte l'ovocyte."},
{c:"fecond",s:"Le spermatozoïde est capacité dans l'épididyme.",v:false,e:"La capacitation a lieu dans les voies génitales féminines ; l'épididyme assure la maturation."},
{c:"sperma",s:"Une spermatogonie donne quatre spermatozoïdes par méiose directe.",v:false,e:"Elle se multiplie d'abord par mitoses ; c'est le spermatocyte I qui entre en méiose."},
{c:"sperma",s:"La spermatogenèse est continue, l'ovogenèse discontinue.",v:true,e:"L'ovogenèse s'arrête en prophase I puis en métaphase II."},
{c:"ovaire",s:"Chaque ovocyte I donne quatre ovules fonctionnels.",v:false,e:"Un seul ovule ; le reste part dans les globules polaires."},
{c:"ovaire",s:"La thèque interne sécrète des androgènes.",v:true,e:"La granulosa les transforme en œstradiol sous l'effet de la FSH."},
{c:"cycle",s:"La durée de la phase lutéale est plus stable que celle de la phase folliculaire.",v:true,e:"Le corps jaune vit 10 à 14 jours ; ce sont surtout les variations de la phase folliculaire qui allongent ou raccourcissent le cycle."},
{c:"naiss",s:"Le stérilet empêche l'ovulation.",v:false,e:"C'est une méthode contragestive : il empêche la nidation."},
{c:"naiss",s:"La pilule du lendemain est d'autant plus efficace qu'elle est prise tôt.",v:true,e:"Efficacité décroissante de 0–24 h à 48–72 h."},
{c:"naiss",s:"L'ocytocine est sécrétée par l'antéhypophyse.",v:false,e:"Elle est libérée par la post-hypophyse ; la prolactine vient de l'antéhypophyse."}
);

CASES.push(
{id:"c9",t:"La vasectomie de M. Bennani",tags:["voies","axe_h"],diff:2,
 intro:"M. Bennani, 42 ans, père de trois enfants, a subi une vasectomie : section et ligature des deux canaux déférents. Six mois plus tard, il fait un spermogramme et un bilan hormonal de contrôle.",
 steps:[
 {q:"Que montre le spermogramme ?",o:["Un volume presque normal","Une azoospermie","Une absence totale de liquide","Beaucoup de spermatozoïdes immobiles"],a:[0,1],e:"Les glandes annexes fournissent l'essentiel du volume ; les spermatozoïdes ne passent plus."},
 {q:"Comment sont sa testostérone, sa LH et sa FSH ?",o:["Normales","Testostérone basse, LH haute","Toutes effondrées","FSH effondrée"],a:[0],e:"Aucune glande endocrine n'a été touchée."},
 {q:"Que deviennent les spermatozoïdes produits ? Pourquoi sa libido n'est-elle pas modifiée ?",open:"La spermatogenèse continue dans les tubes séminifères ; les spermatozoïdes s'accumulent dans l'épididyme, qui assure la résorption (spermiophages). La libido dépend de la testostérone des cellules de Leydig, qui passe dans le sang : elle n'emprunte pas le canal déférent, donc la vasectomie ne la modifie pas."},
 {q:"Pourquoi faut-il attendre plusieurs semaines avant de considérer la vasectomie efficace ?",open:"Des spermatozoïdes déjà présents en aval de la section (ampoule déférentielle, canal éjaculateur) peuvent encore être éjaculés pendant un certain temps ; on vérifie l'azoospermie par un spermogramme de contrôle."}]},
{id:"c10",t:"Hypophysectomie chez le rat mâle",tags:["axe_h","hormones_h","sperma"],diff:3,
 intro:"On enlève l'hypophyse d'un rat mâle adulte. Trois semaines plus tard : testicules atrophiés, tubes séminifères sans spermatozoïdes, cellules de Leydig réduites, vésicules séminales et prostate atrophiées. On fait ensuite des injections quotidiennes.",
 steps:[
 {q:"Pourquoi la testostérone chute-t-elle ?",o:["Plus de LH pour stimuler Leydig","Les cellules de Leydig ont été enlevées","L'inhibine a augmenté","La GnRH a disparu"],a:[0],e:"Leydig est intacte mais n'est plus stimulée."},
 {q:"Comment évolue la GnRH ?",o:["Elle augmente","Elle diminue","Elle disparaît","Elle ne change pas"],a:[0],e:"Plus de testostérone, donc plus de rétrocontrôle sur l'hypothalamus ; mais elle n'a plus de cible."},
 {q:"On injecte de la LH seule, puis de la FSH seule, puis les deux. Prévois les résultats.",open:"LH seule : les cellules de Leydig reprennent, la testostérone remonte, les glandes annexes se développent à nouveau ; la spermatogenèse redémarre partiellement grâce à la testostérone liée à l'ABP. FSH seule : Sertoli est stimulée, mais sans testostérone la spermatogenèse ne se fait pas correctement et les caractères sexuels ne sont pas restaurés. LH + FSH : spermatogenèse et fonction endocrine normales. Conclusion : les deux gonadotrophines sont nécessaires."},
 {q:"Pourquoi la prostate s'est-elle atrophiée ?",o:["Son développement dépend de la testostérone","Elle dépend directement de la FSH","Elle a été lésée par l'opération","Elle dépend de l'inhibine"],a:[0],e:"La testostérone développe l'épididyme, le déférent et la prostate."}]},
{id:"c11",t:"Castration avant et après la puberté",tags:["axe_h","hormones_h"],diff:2,
 intro:"On compare deux situations : A, un garçon dont les testicules ont été enlevés à 8 ans (traumatisme) ; B, un homme de 40 ans castré pour une tumeur.",
 steps:[
 {q:"Chez A, à 16 ans, que constate-t-on ?",o:["Pas de mue de la voix","Pilosité réduite","Organes génitaux et prostate peu développés","Puberté normale"],a:[0,1,2],e:"La testostérone pubertaire n'a jamais été produite."},
 {q:"Chez B, quelles hormones augmentent ?",o:["GnRH","LH","FSH","Testostérone"],a:[0,1,2],e:"Levée des rétrocontrôles de la testostérone et de l'inhibine."},
 {q:"Pourquoi B garde-t-il sa voix grave et une partie de sa pilosité, contrairement à A ?",open:"La testostérone a déjà agi à la puberté : la mue du larynx et la croissance du squelette sont acquises et ne reviennent pas en arrière. Chez B, les effets entretenus en permanence par la testostérone régressent (libido, glandes annexes, masse musculaire, une partie de la pilosité), mais pas ceux qui sont définitifs."},
 {q:"Quel traitement proposer à B, et que ne corrigera-t-il pas ?",open:"Des injections de testostérone : elles rétablissent libido, glandes annexes et caractères sexuels, et font redescendre la LH par rétrocontrôle. Elles ne corrigent pas la stérilité, car il n'y a plus de tubes séminifères."}]},
{id:"c12",t:"Ovariectomie et traitement substitutif",tags:["axe_f","cycle"],diff:2,
 intro:"Mme Idrissi, 38 ans, a subi une ovariectomie bilatérale pour des kystes. Elle n'a plus de règles et souffre de bouffées de chaleur. Le bilan montre FSH et LH élevées, œstradiol et progestérone effondrés.",
 steps:[
 {q:"Pourquoi la FSH et la LH sont-elles élevées ?",o:["Les stéroïdes ovariens ne freinent plus l'hypothalamus et l'hypophyse","L'hypophyse est lésée","L'utérus sécrète de la FSH","La progestérone stimule la FSH"],a:[0],e:"Levée du rétrocontrôle."},
 {q:"Comment est sa courbe de température ?",o:["Plate, sans plateau","Biphasique normale","Toujours au-dessus de 37 °C","Avec un pic à J14"],a:[0],e:"Pas de corps jaune, donc pas de progestérone."},
 {q:"On lui donne des œstrogènes 21 jours en ajoutant de la progestérone les 10 derniers jours, puis on arrête. Qu'observe-t-on sur l'endomètre ? Pourquoi ?",open:"Les œstrogènes font épaissir l'endomètre (comme en phase folliculaire), la progestérone l'entretient (comme en phase lutéale). À l'arrêt, la chute des deux hormones provoque le décollement de l'endomètre : des règles (de privation). Le traitement reproduit le cycle utérin, mais pas l'ovulation : elle reste stérile."},
 {q:"Pourquoi la FSH redescend-elle sous traitement ?",o:["Les œstrogènes et la progestérone exercent un rétrocontrôle négatif","L'utérus produit de l'inhibine","Les ovaires repoussent","La FSH ne change pas"],a:[0],e:"Même principe que la pilule."}]},
{id:"c13",t:"Une ovariectomie pendant la grossesse",tags:["fecond","axe_f"],diff:3,
 intro:"Expérience chez une femelle de mammifère gestante (et observations chez la femme) : une ovariectomie bilatérale faite au tout début de la gestation entraîne un avortement ; faite plus tard, la gestation continue.",
 steps:[
 {q:"Au début de la grossesse, qui sécrète la progestérone ?",o:["Le corps jaune, maintenu par l'hCG","Le placenta seul","L'hypophyse","L'utérus"],a:[0],e:"L'hCG de l'embryon est lutéotrope."},
 {q:"Explique l'avortement après une ovariectomie précoce.",open:"L'ovariectomie enlève le corps jaune : la progestérone s'effondre. Or c'est elle qui entretient l'endomètre où l'embryon est implanté. L'endomètre se décolle comme lors des règles et l'embryon est éliminé."},
 {q:"Pourquoi la même opération plus tardive n'interrompt-elle pas la grossesse ?",open:"Le placenta a pris le relais : il sécrète hCG, HPL, œstrogènes et progestérone en quantité suffisante. Le corps jaune n'est plus indispensable."},
 {q:"Quelle injection aurait évité l'avortement après l'ovariectomie précoce ?",o:["De la progestérone","De la FSH","De l'hCG seule","De l'ocytocine"],a:[0],e:"L'hCG seule ne sert à rien sans corps jaune à maintenir ; l'ocytocine ferait contracter l'utérus."}]},
{id:"c14",t:"Hystérectomie ou ligature des trompes ?",tags:["anat_f","axe_f","cycle"],diff:2,
 intro:"Deux femmes de 40 ans : Mme A a eu une hystérectomie (utérus enlevé, ovaires conservés) ; Mme B une ligature des trompes. Toutes deux notent leur température chaque matin.",
 steps:[
 {q:"Qui a encore des règles ?",o:["Mme B seulement","Mme A seulement","Les deux","Aucune"],a:[0],e:"Sans utérus, pas d'endomètre à éliminer."},
 {q:"Qui ovule encore ?",o:["Les deux","Mme A seulement","Mme B seulement","Aucune"],a:[0],e:"Les ovaires et l'axe sont intacts chez les deux."},
 {q:"Les deux courbes de température sont biphasiques. Explique pourquoi, même chez Mme A.",open:"La hausse thermique dépend du corps jaune et de sa progestérone, donc de l'ovaire. Chez Mme A, les ovaires fonctionnent : FSH, LH, follicule dominant, pic de LH, ovulation, corps jaune ; la température monte après l'ovulation comme d'habitude. Seule la conséquence utérine (les règles) manque."},
 {q:"Pourquoi aucune des deux n'est-elle ménopausée par l'opération ?",open:"La ménopause correspond à l'arrêt de la fonction ovarienne (chute des œstrogènes, hausse de FSH et LH). Ni l'utérus ni les trompes ne sécrètent d'hormones dans le cours : les enlever ou les ligaturer ne modifie pas l'axe hypothalamo-hypophyso-ovarien."}]},
{id:"c15",t:"Hypophysectomie chez la femme qui allaite",tags:["naiss","axe_f"],diff:3,
 intro:"Une jeune mère allaitant depuis un mois présente une hémorragie qui détruit son hypophyse (antérieure et postérieure).",
 steps:[
 {q:"Pourquoi la production de lait s'arrête-t-elle ?",o:["Plus de prolactine","Plus d'œstrogènes","Plus de progestérone","Plus d'hCG"],a:[0],e:"La prolactine stimule la production par l'épithélium alvéolaire."},
 {q:"Même si un peu de lait restait, pourquoi le bébé aurait-il du mal à le recevoir ?",o:["Plus d'ocytocine, donc pas d'éjection","Les canaux galactophores sont détruits","La prolactine est trop haute","Le mamelon est atrophié"],a:[0],e:"L'ocytocine provoque l'éjection."},
 {q:"Prévois l'évolution de ses cycles et explique.",open:"Sans FSH ni LH, aucun follicule ne grandit, pas d'œstradiol, pas de pic de LH, pas d'ovulation ni de corps jaune : aménorrhée et stérilité. La GnRH reste sécrétée (et augmente car plus de rétrocontrôle des stéroïdes), mais elle n'a plus de cible."}]},
{id:"c16",t:"GnRH pulsatile ou continue",tags:["axe_f","axe_h"],diff:3,
 intro:"Une femme sans règles a une lésion de l'hypothalamus : plus de GnRH. On essaie deux traitements : une pompe qui injecte de la GnRH toutes les 90 minutes, puis une perfusion continue de la même quantité.",
 steps:[
 {q:"Avec la pompe pulsatile :",o:["FSH et LH remontent","Un follicule peut devenir dominant","Une ovulation devient possible","Rien ne change"],a:[0,1,2],e:"On reproduit le rythme circhoral."},
 {q:"Avec la perfusion continue :",o:["L'hypophyse se désensibilise","FSH et LH chutent","Ovulations multiples","Pic de LH permanent"],a:[0,1],e:"La GnRH n'agit que pulsatile (complément : c'est le principe de la « castration chimique »)."},
 {q:"Que t'apprend cette expérience sur le mode de sécrétion de la GnRH ?",open:"L'effet de la GnRH dépend de sa pulsatilité et non seulement de sa quantité : il faut des pulses réguliers (rythme circhoral, générés dans les noyaux arqués) pour que l'hypophyse sécrète FSH et LH. Une sécrétion continue, ou une pulsatilité bloquée (par exemple par une hyperprolactinémie), supprime l'axe."}]},
{id:"c17",t:"Destruction des cellules de Leydig",tags:["testicule","axe_h","hormones_h"],diff:3,
 intro:"Chez un animal, on détruit sélectivement les cellules de Leydig avec un toxique ; tubes séminifères et cellules de Sertoli sont épargnés au départ.",
 steps:[
 {q:"Comment évoluent la testostérone et la LH ?",o:["Testostérone ↓, LH ↑","Testostérone ↑, LH ↓","Les deux ↓","Les deux normales"],a:[0],e:"Plus de production, plus de rétrocontrôle."},
 {q:"Pourquoi la spermatogenèse diminue-t-elle alors que la FSH est présente ?",open:"La testostérone produite par Leydig diffuse dans le tube et, liée à l'ABP sécrétée par Sertoli, a un rôle trophique indispensable sur la lignée germinale. La FSH seule déclenche le processus mais ne suffit pas : sans testostérone locale, la spermatogenèse ralentit."},
 {q:"Comment évolue l'inhibine au début ?",o:["Normale (Sertoli intactes)","Nulle","Très élevée","Remplacée par l'ABP"],a:[0],e:"L'inhibine vient de Sertoli."}]},
{id:"c18",t:"Le corps jaune enlevé, le corps jaune sauvé",tags:["cycle","axe_f","fecond"],diff:2,
 intro:"Expériences chez une femelle de mammifère à cycle de 28 jours. A : ablation du corps jaune à J20. B : injection quotidienne d'hCG de J20 à J30, sans fécondation.",
 steps:[
 {q:"En A, que se passe-t-il dans les jours suivants ?",o:["Chute de la progestérone","Chute de la température","Règles précoces","Plateau thermique prolongé"],a:[0,1,2],e:"Ce qui arrive normalement à J28 arrive plus tôt."},
 {q:"En B, que se passe-t-il ?",o:["Le corps jaune est maintenu","Les règles sont retardées","La température reste haute","Une nouvelle ovulation survient à J21"],a:[0,1,2],e:"L'hCG est lutéotrope (structure proche de la LH, durée de vie plus longue)."},
 {q:"Que démontrent ces deux expériences ensemble ?",open:"Les règles sont déclenchées par la chute des hormones du corps jaune (progestérone et œstrogènes) : l'enlever avance les règles, le maintenir les retarde. En cas de grossesse, c'est l'hCG de l'embryon qui maintient le corps jaune et empêche les règles ; c'est aussi la base du test de grossesse."}]}
);

ESSAYS.push(
{id:"e9",c:"ovaire",pts:20,t:"Comparez la spermatogenèse et l'ovogenèse : lieu, début, déroulement, arrêts, nombre de gamètes et contrôle hormonal.",
 model:`<p><b>Spermatogenèse</b> : dans les <b>tubes séminifères</b>, <b>continue</b> de la <b>puberté</b> à la fin de la vie (≈ 200 millions/j, ≈ <b>70 jours</b>). Spermatogonies (mitoses, cellule souche) → spermatocytes I → <b>méiose</b> → spermatocytes II → spermatides → <b>spermiogenèse</b> → <b>4 spermatozoïdes</b> par spermatocyte I. Contrôle : <b>FSH</b> sur Sertoli, <b>LH</b> sur Leydig (testostérone + ABP), rétrocontrôle par testostérone et <b>inhibine</b>.</p>
 <p><b>Ovogenèse</b> : dans le <b>cortex de l'ovaire</b>, au sein des <b>follicules</b> ; <b>discontinue</b>. Multiplication des ovogonies pendant la <b>vie embryonnaire</b> ; l'ovocyte I se bloque en <b>prophase I</b> jusqu'à la puberté ; à chaque cycle, le <b>pic de LH</b> fait terminer la méiose I (1<sup>er</sup> <b>globule polaire</b>) ; l'<b>ovocyte II</b> est ovulé, bloqué en <b>métaphase II</b> ; la méiose II ne se termine qu'à la <b>fécondation</b> (2<sup>e</sup> globule polaire). <b>Un seul</b> gamète par ovocyte I, qui garde le cytoplasme. Stock limité (≈ 200 000–300 000 ; ≈ 200–300 ovulés), fin à la <b>ménopause</b>. Contrôle : FSH (granulosa, follicule dominant), LH (ovulation, corps jaune).</p>
 <p><b>Conclusion</b> : production massive, continue et égale chez l'homme ; production rare, cyclique, avec un gros gamète riche en réserves chez la femme.</p>`,
 bareme:[
 {pts:3,crit:"Lieux et début",kw:[["tube"],["follicule","cortex"],["puberte"],["embryon"]]},
 {pts:3,crit:"Continue / discontinue",kw:[["continu"],["discontinu"],["menopause","stock"]]},
 {pts:5,crit:"Étapes de la spermatogenèse",kw:[["spermatogonie"],["spermatocyte"],["spermatide"],["spermiogenese"],["70"]]},
 {pts:5,crit:"Étapes et arrêts de l'ovogenèse",kw:[["prophase"],["metaphase"],["globule polaire"],["ovocyte ii","ovocyte 2"],["fecondation"]]},
 {pts:2,crit:"Nombre de gamètes",kw:[["4","quatre"],["un seul","1 seul","un ovule"]]},
 {pts:2,crit:"Contrôle hormonal",kw:[["fsh"],["lh"]]}]},
{id:"e10",c:"axe_h",pts:20,t:"Comparez la régulation hormonale de la fonction testiculaire et de la fonction ovarienne.",
 model:`<p><b>Points communs</b> : un même étage supérieur. Les neurones de l'<b>hypothalamus</b> sécrètent la <b>GnRH</b> de façon <b>pulsatile</b> (rythme circhoral, noyaux arqués) ; elle stimule la sécrétion hypophysaire de <b>FSH</b> et de <b>LH</b>. Les gonades exercent un <b>rétrocontrôle</b> sur l'hypothalamus et l'hypophyse.</p>
 <p><b>Chez l'homme</b> : la <b>LH (ICSH)</b> stimule les <b>cellules de Leydig</b> → <b>testostérone</b> ; la <b>FSH</b> agit sur les <b>cellules de Sertoli</b> → déclenche la spermatogenèse, <b>ABP</b>, <b>inhibine</b>. Rétrocontrôle <b>négatif</b> : testostérone (sur l'hypothalamus et l'hypophyse) et inhibine (sur la FSH). Régulation <b>tonique</b> et continue.</p>
 <p><b>Chez la femme</b> : la FSH agit sur la <b>granulosa</b> (prolifération, récepteurs à LH, transformation des androgènes de la <b>thèque interne</b> en <b>œstradiol</b>) ; la LH déclenche l'<b>ovulation</b> par son <b>pic</b>, transforme le follicule en <b>corps jaune</b> et augmente la <b>progestérone</b>. Régulation <b>cyclique</b> (≈ 28 j) ; les stéroïdes ovariens rétroagissent sur l'axe ; à la fin du cycle, <b>lutéolyse</b>, sauf si l'<b>hCG</b> maintient le corps jaune.</p>
 <p><b>Preuves</b> : castration ou ovariectomie → FSH et LH ↑ ; hypophysectomie → gonades au repos ; hormones exogènes (anabolisants, pilule) → axe freiné.</p>`,
 bareme:[
 {pts:3,crit:"GnRH pulsatile, FSH, LH",kw:[["gnrh"],["pulsatile"],["hypophys"]]},
 {pts:5,crit:"Axe masculin",kw:[["leydig"],["sertoli"],["testosterone"],["inhibine"],["abp"]]},
 {pts:5,crit:"Axe féminin",kw:[["granulosa"],["theque"],["oestradiol"],["pic"],["corps jaune"]]},
 {pts:4,crit:"Rétrocontrôles et différence tonique / cyclique",kw:[["retrocontrole","feed-back","retroaction"],["negatif"],["cycl"],["continu","tonique"]]},
 {pts:3,crit:"Preuves expérimentales",kw:[["castration","ovariectomie"],["hypophysectomie"],["pilule","anabolis","exogene"]]}]},
{id:"e11",c:"axe_h",pts:10,t:"Conséquences d'une castration, d'une vasectomie et d'une hypophysectomie chez l'homme adulte. Justifiez.",
 model:`<p><b>Castration</b> : plus de cellules de Leydig ni de Sertoli → <b>testostérone</b> et <b>inhibine</b> effondrées → levée du <b>rétrocontrôle</b> → GnRH, <b>LH</b>, <b>FSH ↑</b> ; stérilité ; baisse de la libido, atrophie de la <b>prostate</b> et des vésicules. La testostérone injectée corrige les caractères, pas la fertilité.</p>
 <p><b>Vasectomie</b> : section des <b>canaux déférents</b> ; aucune glande endocrine touchée → hormones <b>normales</b> ; spermatogenèse continue, spermatozoïdes <b>résorbés</b> dans l'<b>épididyme</b> ; sperme de volume presque normal mais <b>azoospermie</b>.</p>
 <p><b>Hypophysectomie</b> : plus de LH ni de FSH → Leydig non stimulée → testostérone ↓ ; Sertoli non stimulée → arrêt de la spermatogenèse ; GnRH ↑ (sans cible). Correction : <b>LH + FSH</b>.</p>`,
 bareme:[
 {pts:4,crit:"Castration",kw:[["inhibine"],["retrocontrole","frein","feed-back"],["lh","fsh"],["prostate","libido"]]},
 {pts:3,crit:"Vasectomie",kw:[["deferent"],["normale"],["azoospermie","sans spermatozoide"]]},
 {pts:3,crit:"Hypophysectomie",kw:[["hypophysectomie","hypophyse"],["leydig"],["spermatogenese"]]}]},
{id:"e12",c:"axe_f",pts:10,t:"Conséquences d'une ovariectomie bilatérale, d'une hystérectomie et d'une ligature des trompes chez la femme adulte ; cas de l'ovariectomie pendant la grossesse.",
 model:`<p><b>Ovariectomie bilatérale</b> : plus de follicules ni de corps jaune → <b>œstrogènes</b> et <b>progestérone</b> effondrés → <b>FSH et LH ↑</b> (rétrocontrôle levé) ; plus de cycle, plus de <b>règles</b>, température plate ; stérilité ; endomètre atrophique.</p>
 <p><b>Hystérectomie</b> (ovaires conservés) : <b>hormones normales</b>, ovulation et température biphasique conservées ; plus de règles ni de grossesse possible.</p>
 <p><b>Ligature des trompes</b> : hormones, cycles et règles <b>normaux</b> ; la rencontre des gamètes dans l'<b>ampoule</b> est impossible : stérilité.</p>
 <p><b>Grossesse</b> : au début, la progestérone vient du <b>corps jaune</b> maintenu par l'<b>hCG</b> : l'ovariectomie provoque un <b>avortement</b> ; plus tard, le <b>placenta</b> a pris le relais et la grossesse continue.</p>`,
 bareme:[
 {pts:3,crit:"Ovariectomie",kw:[["oestrogene","oestradiol"],["progesterone"],["fsh","lh"]]},
 {pts:2,crit:"Hystérectomie",kw:[["hysterectomie","uterus"],["ovulation","normale"]]},
 {pts:2,crit:"Ligature des trompes",kw:[["trompe"],["rencontre","fecondation"]]},
 {pts:3,crit:"Pendant la grossesse",kw:[["corps jaune"],["avortement"],["placenta"]]}]},
{id:"e13",c:"ovaire",pts:20,t:"Du follicule primordial au corps blanc : étapes de la folliculogenèse, rôle endocrine du follicule et du corps jaune, contrôle hormonal.",
 model:`<p><b>Follicule</b> : ovocyte + cellules folliculeuses ; dans le <b>cortex</b> ovarien. Sur ≈ 200 000–300 000, ≈ 200–300 arrivent à maturité ; les autres subissent l'<b>atrésie</b>.</p>
 <p><b>Étapes</b> : <b>primordial</b> (ovocyte I bloqué en prophase I, couche aplatie) → <b>primaire</b> (≈ 25 µm, une couche de granulosa) → <b>secondaire / préantral</b> (plusieurs couches, thèque interne ; ≈ 2 j, indépendant des hormones) → <b>tertiaire / antral</b> (<b>antrum</b> ; dépend de FSH et LH) → <b>De Graaf</b> (≈ 2 cm, un seul : le <b>dominant</b>, plus sensible à la FSH, récepteurs à LH, toxique pour les autres).</p>
 <p><b>Endocrine</b> : la <b>thèque interne</b> fabrique des androgènes, la <b>granulosa</b> les transforme en <b>œstradiol</b> sous <b>FSH</b>.</p>
 <p><b>Ovulation</b> : <b>pic de LH</b>, fin de la méiose I, rupture vers J14, ovocyte II.</p>
 <p><b>Corps jaune</b> : la LH transforme le follicule rompu ; cellules <b>lutéiniques</b> ; <b>progestérone</b> (max 8 j après l'ovulation) + œstrogènes ; vit 10–14 j ; <b>lutéolyse</b> puis <b>corps blanc</b>, sauf si l'<b>hCG</b> le maintient.</p>`,
 bareme:[
 {pts:2,crit:"Définition, stock, atrésie",kw:[["atresie"],["200"]]},
 {pts:6,crit:"Étapes de croissance",kw:[["primordial"],["primaire"],["antrum","antral"],["de graaf"],["dominant"],["25"]]},
 {pts:4,crit:"Coopération thèque-granulosa",kw:[["theque"],["granulosa"],["androgene"],["oestradiol"]]},
 {pts:3,crit:"Ovulation",kw:[["pic"],["lh"],["ovocyte"]]},
 {pts:5,crit:"Corps jaune et devenir",kw:[["corps jaune"],["progesterone"],["luteolyse"],["corps blanc"],["hcg"]]}]},
{id:"e14",c:"voies",pts:20,t:"Le chemin du spermatozoïde, de sa formation dans le tube séminifère jusqu'à la fécondation : organes traversés, apport de chaque organe, transformations du spermatozoïde.",
 model:`<p><b>Formation</b> : tube séminifère, ≈ 70 j (mitoses, méiose, spermiogenèse), avec les cellules de <b>Sertoli</b> ; libéré <b>immobile</b> dans la lumière.</p>
 <p><b>Voies intra-testiculaires</b> : tubes droits → <b>rete testis</b> → <b>canaux efférents</b>.</p>
 <p><b>Épididyme</b> : tête et corps = <b>maturation</b> (fécondance, mobilité) ; queue = <b>stockage</b> (≈ 10 j à 2 mois) ; résorption.</p>
 <p><b>Canal déférent</b> (≈ 40 cm) → <b>ampoule</b> → <b>canal éjaculateur</b> (avec la vésicule séminale, traverse la prostate) → <b>urètre</b> → méat.</p>
 <p><b>Liquide séminal</b> : <b>vésicules séminales</b> ≈ 60 % (<b>fructose</b> = énergie, prostaglandines = transport) ; <b>prostate</b> ≈ 20 % (sécrétions <b>alcalines</b>, neutralisation, pH ≈ 6,5) ; <b>Cowper</b> (nettoie, lubrifie).</p>
 <p><b>Voies féminines</b> : vagin → col (<b>glaire</b> filante autour de l'ovulation) → utérus → trompe ; <b>capacitation</b> (hypermobilité, membrane de la tête) ; dans l'<b>ampoule</b>, liaison à la <b>zone pellucide</b>, <b>réaction acrosomiale</b>, fécondation ; survie ≈ 2 jours.</p>`,
 bareme:[
 {pts:3,crit:"Formation",kw:[["tube"],["70"],["sertoli"]]},
 {pts:3,crit:"Voies intra-testiculaires",kw:[["rete"],["efferent"],["tubes droits","tube droit"]]},
 {pts:3,crit:"Épididyme",kw:[["epididyme"],["maturation"],["stockage"]]},
 {pts:3,crit:"Déférent, éjaculateur, urètre",kw:[["deferent"],["ejaculateur"],["uretre"]]},
 {pts:4,crit:"Glandes annexes",kw:[["vesicule"],["fructose"],["prostate"],["cowper"]]},
 {pts:4,crit:"Voies féminines et fécondation",kw:[["glaire"],["capacitation"],["ampoule"],["acrosom"]]}]},
{id:"e15",c:"fecond",pts:10,t:"Le corps jaune : formation, sécrétions, rôle, et devenir avec ou sans fécondation.",
 model:`<p><b>Formation</b> : après l'<b>ovulation</b> (J14), la <b>LH</b> transforme le follicule rompu ; les cellules de la granulosa se chargent de <b>lutéine</b> (cellules lutéiniques).</p>
 <p><b>Sécrétions et rôle</b> : surtout <b>progestérone</b> (maximum ≈ 8 j après l'ovulation) et œstrogènes ; la progestérone entretient l'<b>endomètre</b>, prépare l'implantation, provoque le plateau thermique > 37 °C.</p>
 <p><b>Sans fécondation</b> : <b>lutéolyse</b> après 10–14 j → chute des stéroïdes → <b>règles</b> → <b>corps blanc</b>.</p>
 <p><b>Avec fécondation</b> : l'<b>hCG</b> de l'embryon (lutéotrope, proche de la LH, plus durable) maintient le corps jaune → progestérone maintenue, pas de règles ; relais ensuite par le <b>placenta</b>.</p>`,
 bareme:[
 {pts:2,crit:"Formation",kw:[["lh"],["lutein","lutéine"]]},
 {pts:3,crit:"Sécrétions et rôles",kw:[["progesterone"],["endometre"],["temperature","37"]]},
 {pts:2,crit:"Sans fécondation",kw:[["luteolyse","degener"],["regles"]]},
 {pts:3,crit:"Avec fécondation",kw:[["hcg"],["maint"],["placenta"]]}]},
{id:"e16",c:"axe_h",pts:10,t:"Infertilité : à partir d'un spermogramme et de dosages (FSH, LH, testostérone, inhibine, prolactine), comment localiser l'origine du trouble chez l'homme et chez la femme ?",
 model:`<p><b>Raisonnement</b> : comparer chaque étage (hypothalamus → hypophyse → gonade → voies) : une hormone gonadique basse avec FSH/LH <b>hautes</b> = atteinte de la <b>gonade</b> (frein levé) ; avec FSH/LH <b>basses</b> = atteinte <b>haute</b> (hypothalamus, hypophyse).</p>
 <p><b>Homme</b> : FSH ↑ + <b>inhibine B</b> ↓ + testostérone normale = atteinte de <b>Sertoli</b>/lignée germinale (ex. <b>chaleur</b>, cryptorchidie) ; testostérone ↓ + LH ↑ = atteinte de <b>Leydig</b> ; azoospermie + hormones normales = obstacle des voies (ex. <b>vasectomie</b>) ; volume ↓ + fructose ↓ = vésicules séminales.</p>
 <p><b>Femme</b> : <b>prolactine</b> ↑ + FSH/LH ↓ = hyperprolactinémie qui bloque la GnRH pulsatile ; LH ↑, FSH normale, androgènes ↑ = <b>SOPK</b> ; hormones normales + salpingite = obstacle <b>tubaire</b> (risque de GEU).</p>`,
 bareme:[
 {pts:2,crit:"Principe du raisonnement par étage",kw:[["retrocontrole","frein","feed-back"],["gonade","hypophys"]]},
 {pts:4,crit:"Homme",kw:[["inhibine"],["sertoli"],["leydig"],["chaleur","deferent","vasectomie"]]},
 {pts:4,crit:"Femme",kw:[["prolactine"],["gnrh"],["sopk","polykystique"],["trompe","salpingite"]]}]}
);

ORDERS.push(
{id:"o13",c:"ovaire",t:"Ovogenèse",items:["Ovogonies : mitoses (vie embryonnaire)","Ovocyte I bloqué en prophase I","Puberté : recrutement du follicule","Pic de LH : fin de la méiose I","1er globule polaire","Ovocyte II bloqué en métaphase II","Ovulation","Fécondation : fin de la méiose II","2e globule polaire","Fusion des pronoyaux"]},
{id:"o14",c:"axe_h",t:"Castration : la chaîne des conséquences",items:["Ablation des testicules","Plus de testostérone ni d'inhibine","Levée du rétrocontrôle négatif","Hausse de la GnRH","Hausse de la LH et de la FSH","Régression des glandes annexes et de la libido"]},
{id:"o15",c:"axe_f",t:"Hyperprolactinémie : de l'adénome à l'aménorrhée",items:["Microprolactinome hypophysaire","Prolactine élevée","Pulsatilité de la GnRH inhibée","Baisse de la FSH et de la LH","Pas de follicule dominant ni de pic de LH","Anovulation et hypoestrogénie","Aménorrhée et infertilité"]},
{id:"o16",c:"fecond",t:"Le maintien du corps jaune",items:["Fécondation dans l'ampoule","Segmentation dans la trompe (morula)","Blastocyste dans l'utérus","Implantation dans l'endomètre","Sécrétion d'hCG par l'embryon","Corps jaune maintenu","Progestérone élevée, pas de règles","Relais par le placenta"]},
{id:"o17",c:"naiss",t:"Mode d'action de la pilule œstroprogestative",items:["Prise quotidienne d'œstrogène + progestatif","Rétrocontrôle négatif sur l'hypothalamus et l'hypophyse","Baisse de la GnRH, de la FSH et de la LH","Pas de follicule dominant","Pas de pic de LH, pas d'ovulation","Arrêt à J21 : règles de privation"]},
{id:"o18",c:"naiss",t:"Préparation du sein et lactation",items:["Œstrogènes : développement des canaux","Progestérone : lobules et alvéoles","Prolactine : enzymes du lait","Accouchement","Prolactine : production du lait","Tétée","Ocytocine : éjection du lait"]}
);

const C2 = (c,k,f,b)=>({c,k,f,b});
CARDS.push(
C2("intro","def","Gonade","Glande sexuelle mixte : exocrine (gamètes) et endocrine (hormones) ; testicule chez l'homme, ovaire chez la femme."),
C2("testicule","def","Testicule","Gonade masculine (≈ 4,5 cm, 40 g) dans le scrotum à 33–34 °C : tubes séminifères (60–80 %, spermatogenèse, Sertoli) et tissu interstitiel (Leydig, testostérone)."),
C2("testicule","def","Tube séminifère","Tube contourné du lobule testiculaire : épithélium séminifère (cellules germinales + Sertoli) sur une membrane basale ; lieu de la spermatogenèse."),
C2("testicule","def","Albuginée","Capsule conjonctive du testicule, épaissie au pôle supérieur en corps d'Highmore, d'où partent les cloisons des 250–300 lobules."),
C2("testicule","def","Scrotum","Poche cutanée (peau + dartos) qui contient les testicules et assure leur thermorégulation (33–34 °C)."),
C2("testicule","def","Azoospermie","Absence de spermatozoïdes dans le sperme (cryptorchidie bilatérale, vasectomie, atteinte de Sertoli…)."),
C2("testicule","def","Oligozoospermie, asthénozoospermie","Oligo- : trop peu de spermatozoïdes ; asthéno- : spermatozoïdes peu mobiles ; tératozoospermie : morphologie anormale."),
C2("voies","def","Spermogramme","Analyse du sperme : volume, nombre, mobilité et morphologie des spermatozoïdes ; premier examen d'une infertilité masculine."),
C2("voies","def","Liquide séminal","Sécrétions des glandes annexes qui accompagnent les spermatozoïdes : vésicules ≈ 60 % (fructose, prostaglandines), prostate ≈ 20 % (alcalin), Cowper (pré-éjaculatoire)."),
C2("voies","def","Canal déférent","Conduit de ≈ 40 cm qui prolonge la queue de l'épididyme et se termine par l'ampoule déférentielle ; sectionné lors d'une vasectomie."),
C2("hormones_h","def","Testostérone","Androgène stéroïde des cellules de Leydig (4–10 mg/j, sous LH) : caractères sexuels, glandes annexes, libido, anabolisme ; liée à l'ABP, rôle trophique sur la spermatogenèse ; rétrocontrôle négatif sur l'axe."),
C2("hormones_h","def","Aromatisation","Transformation des androgènes en œstrogènes (testostérone → estradiol) par l'aromatase ; dans le follicule, réalisée par la granulosa sous FSH."),
C2("hormones_h","def","SHBG","Globuline qui transporte la testostérone dans le sang ; quand elle baisse (ex. hyperinsulinisme du SOPK), la testostérone libre augmente."),
C2("axe_h","def","FSH","Hormone folliculo-stimulante (hypophyse) : chez l'homme sur Sertoli (spermatogenèse, ABP, inhibine) ; chez la femme sur la granulosa (prolifération, récepteurs LH, œstradiol)."),
C2("axe_h","def","LH","Hormone lutéinisante (hypophyse) : chez l'homme = ICSH, stimule Leydig (testostérone) ; chez la femme, son pic déclenche l'ovulation et elle forme le corps jaune (↑ progestérone)."),
C2("axe_h","def","Gonadotrophines","FSH et LH, hormones hypophysaires qui commandent les gonades ; sécrétées sous l'effet de la GnRH pulsatile."),
C2("axe_h","def","Rétrocontrôle négatif","Une hormone produite en aval freine les étages qui la commandent (testostérone et inhibine chez l'homme, stéroïdes ovariens chez la femme) ; supprimer la gonade lève le frein."),
C2("axe_h","def","Castration (orchidectomie)","Ablation des testicules : testostérone et inhibine ≈ 0, GnRH, LH, FSH ↑, stérilité, régression des caractères sexuels et des glandes annexes."),
C2("axe_h","def","Vasectomie","Section-ligature des canaux déférents : hormones normales, spermatogenèse continue, spermatozoïdes résorbés dans l'épididyme, sperme sans spermatozoïdes."),
C2("axe_h","def","Hypophysectomie","Ablation de l'hypophyse : plus de FSH ni de LH (ni de prolactine) ; gonades au repos (testostérone ou œstrogènes ↓), stérilité ; GnRH ↑ faute de rétrocontrôle."),
C2("anat_f","def","Ovaire","Gonade féminine (≈ 1 × 3 cm) : albuginée, cortex (follicules), médulla (vaisseaux) ; glande mixte : ovocytes, œstrogènes, progestérone."),
C2("anat_f","def","Trompe utérine","Conduit de l'ovaire à l'utérus : pavillon (capte l'ovocyte), ampoule (fécondation), isthme, partie interstitielle ; transport de l'œuf 3–4 j."),
C2("anat_f","def","Pavillon","Extrémité frangée de la trompe qui recueille l'ovocyte II après l'ovulation."),
C2("anat_f","def","Utérus","Organe musculaire (col, isthme, corps) : myomètre + endomètre ; nidation, gestation, contractions de l'accouchement."),
C2("anat_f","def","Col de l'utérus","Partie basse étroite de l'utérus, ouverte dans le vagin ; glandes endocervicales (glaire) ; barrière et passage des spermatozoïdes ; se dilate à l'accouchement."),
C2("anat_f","def","Vagin","Conduit fibro-musculaire (≈ 8 cm) de la vulve au col, entre vessie et rectum ; organe de la copulation."),
C2("anat_f","def","Vulve","Organes génitaux externes : vestibule (urètre, vagin), grandes et petites lèvres, clitoris ; glandes de Bartholin (orifice vaginal) et de Skène (méat urétral)."),
C2("anat_f","def","Grossesse extra-utérine","Implantation de l'œuf hors de l'utérus, le plus souvent dans l'ampoule tubaire ; favorisée par la salpingite ; hCG positive, utérus vide."),
C2("anat_f","def","Hystérectomie","Ablation de l'utérus : plus de règles ni de grossesse, mais si les ovaires sont conservés, hormones, ovulation et température biphasique restent normales."),
C2("anat_f","def","Ligature des trompes","Contraception définitive : la rencontre des gamètes est impossible ; hormones, cycles et règles normaux."),
C2("ovaire","def","Ovogenèse","Formation des ovocytes : multiplication pendant la vie embryonnaire, arrêt en prophase I, reprise cyclique à partir de la puberté (méiose I sous LH), arrêt en métaphase II jusqu'à la fécondation ; un seul gamète par ovocyte I."),
C2("ovaire","def","Ovocyte II","Ovocyte ayant terminé la méiose I (1er globule polaire), bloqué en métaphase II ; c'est lui qui est ovulé."),
C2("ovaire","def","Globule polaire","Petite cellule qui reçoit un lot de chromosomes et très peu de cytoplasme à chaque division méiotique de l'ovocyte."),
C2("ovaire","def","Granulosa","Couche de cellules folliculeuses autour de l'ovocyte ; récepteurs FSH ; transforme les androgènes thécaux en œstradiol ; devient lutéinique dans le corps jaune."),
C2("ovaire","def","Thèque interne","Couche cellulaire autour de la granulosa, qui fabrique les androgènes précurseurs de l'œstradiol ; stimulée par la LH."),
C2("ovaire","def","Antrum","Cavité remplie de liquide qui apparaît dans le follicule tertiaire (antral)."),
C2("ovaire","def","Zone pellucide","Enveloppe glycoprotéique autour de l'ovocyte ; le spermatozoïde s'y lie avant la réaction acrosomiale."),
C2("ovaire","def","Corona radiata","Cellules folliculeuses qui restent autour de l'ovocyte II à l'ovulation."),
C2("ovaire","def","Ovulation","Rupture du follicule de De Graaf vers J14, déclenchée par le pic de LH : libération de l'ovocyte II, capté par le pavillon."),
C2("ovaire","def","Corps blanc","Cicatrice qui succède au corps jaune après la lutéolyse."),
C2("ovaire","def","Ovariectomie","Ablation des ovaires : œstrogènes et progestérone effondrés, FSH et LH ↑, plus de cycle ni de règles ; au début de la grossesse, avortement."),
C2("cycle","def","Œstrogènes (œstradiol)","Hormones du follicule (granulosa, sous FSH) puis du placenta : épaississement de l'endomètre, glaire filante, canaux mammaires ; rétroagissent sur l'axe."),
C2("cycle","def","Progestérone","Hormone du corps jaune puis du placenta (max ≈ 8 j après l'ovulation) : entretien de l'endomètre, implantation, plateau thermique, lobules et alvéoles mammaires."),
C2("cycle","def","Règles (menstruation)","Élimination de la couche superficielle de l'endomètre après la chute des œstrogènes et de la progestérone ; J1 du cycle."),
C2("cycle","def","Aménorrhée","Absence de règles (grossesse, ovariectomie, hyperprolactinémie, lésion hypothalamique, hystérectomie…)."),
C2("cycle","def","Puberté","Augmentation de la GnRH pulsatile qui déclenche FSH et LH : début de la spermatogenèse ou des cycles et des caractères sexuels secondaires."),
C2("cycle","def","Ménopause","Arrêt de la fonction ovarienne (stock folliculaire épuisé) : disparition des cycles, œstrogènes ↓, FSH et LH ↑."),
C2("axe_f","def","Pic de LH","Brusque décharge de LH (avec FSH) en fin de phase folliculaire : fin de la méiose I, rupture du follicule (ovulation), début de la progestérone."),
C2("axe_f","def","Prolactine","Hormone antéhypophysaire (= LTH) : production du lait par l'épithélium alvéolaire ; en excès, bloque la GnRH pulsatile (aménorrhée, galactorrhée)."),
C2("axe_f","def","Hyperprolactinémie","Prolactine trop élevée (ex. microprolactinome) : GnRH freinée, FSH et LH ↓, anovulation, aménorrhée, galactorrhée ; traitée par agonistes dopaminergiques."),
C2("axe_f","def","Galactorrhée","Écoulement de lait en dehors de la grossesse et de l'allaitement ; signe d'hyperprolactinémie."),
C2("fecond","def","Fécondation","Fusion d'un spermatozoïde et de l'ovocyte II dans l'ampoule de la trompe : capacitation, réaction acrosomiale, entrée, réaction corticale, fin de méiose II, fusion des pronoyaux → zygote diploïde."),
C2("fecond","def","Zygote (cellule-œuf)","Cellule diploïde issue de la fusion des pronoyaux mâle et femelle ; se divise en morula dans la trompe."),
C2("fecond","def","Pronoyau","Noyau haploïde du spermatozoïde (décondensé) ou de l'ovocyte (après méiose II) avant leur fusion."),
C2("fecond","def","Polyspermie","Entrée de plusieurs spermatozoïdes dans l'ovocyte ; empêchée par la réaction corticale (membrane de fécondation)."),
C2("fecond","def","Nidation (implantation)","Installation du blastocyste dans l'endomètre, ≈ 6–7 jours après la fécondation ; nécessite un endomètre entretenu par la progestérone."),
C2("fecond","def","Placenta","Organe d'échanges mère-fœtus qui sécrète hCG, HPL, œstrogènes et progestérone ; prend le relais du corps jaune."),
C2("fecond","def","Chorion","Enveloppe embryonnaire externe dont dérive la partie fœtale du placenta ; à l'origine de l'hCG (hormone chorionique gonadotrope)."),
C2("fecond","def","Test de grossesse","Détection de l'hCG : dans le sang dès J7 après l'ovulation, dans les urines ≈ 2 semaines après."),
C2("naiss","def","Ocytocine","Hormone libérée par la post-hypophyse : contraction du myomètre (accouchement) et éjection du lait."),
C2("naiss","def","Accouchement","Expulsion du fœtus : dilatation du col, contractions utérines (ocytocine), puis délivrance du placenta."),
C2("naiss","def","Pilule œstroprogestative","Œstrogène + progestatif 21 j : rétrocontrôle négatif sur l'axe, pas d'ovulation, glaire compacte, règles de privation à l'arrêt ; oubli > 12 h = risque."),
C2("naiss","def","Micro-pilule","Progestatif faible dose en continu, à heure fixe (≤ 3 h d'écart) : agit surtout sur la glaire et l'endomètre."),
C2("naiss","def","Pilule du lendemain","Comprimé unique de progestatif fortement dosé (lévonorgestrel), d'autant plus efficace qu'il est pris tôt (0–72 h)."),
C2("naiss","def","Stérilet","Dispositif intra-utérin : méthode contragestive, empêche la nidation."),
C2("axe_h","pq","Pourquoi une vasectomie ne change-t-elle pas la testostérone ?","La testostérone des cellules de Leydig passe dans le sang, pas dans le canal déférent ; l'axe et les cellules endocrines sont intacts."),
C2("axe_h","pq","Pourquoi la LH monte-t-elle après une castration ?","Plus de testostérone ni d'inhibine : le rétrocontrôle négatif sur l'hypothalamus et l'hypophyse disparaît."),
C2("axe_h","pq","Pourquoi la GnRH doit-elle être pulsatile ?","Seuls des pulses réguliers (rythme circhoral) font sécréter FSH et LH ; en continu, l'hypophyse se désensibilise et l'axe s'arrête."),
C2("axe_f","pq","Pourquoi une hystérectomie ne provoque-t-elle pas de ménopause ?","L'utérus n'a pas de rôle endocrine : les ovaires et l'axe continuent (ovulation, œstrogènes, progestérone) ; seules les règles disparaissent."),
C2("axe_f","pq","Pourquoi FSH et LH sont-elles élevées à la ménopause ou après ovariectomie ?","Les œstrogènes et la progestérone ovariens ne freinent plus l'hypothalamus et l'hypophyse."),
C2("fecond","pq","Pourquoi une ovariectomie précoce interrompt-elle la grossesse, mais pas une tardive ?","Au début, la progestérone vient du corps jaune (maintenu par l'hCG) ; plus tard, le placenta la sécrète lui-même."),
C2("ovaire","pq","Pourquoi l'ovogenèse ne donne-t-elle qu'un gamète par ovocyte I ?","Les divisions méiotiques sont inégales : l'ovocyte garde presque tout le cytoplasme (réserves), les globules polaires ne reçoivent que des chromosomes."),
C2("naiss","pq","Pourquoi l'oubli de pilule de plus de 12 h est-il risqué ?","Le rétrocontrôle négatif se lève : GnRH, FSH et LH remontent, un follicule peut mûrir et une ovulation survenir.")
);

const RTABLES = [
{id:"t1",t:"Sertoli ou Leydig",c:"testicule",head:["Critère","Cellule de Sertoli","Cellule de Leydig"],rows:[
 ["Localisation",["Dans le tube séminifère, de la membrane basale à la lumière",["tube","seminifere"]],["Tissu interstitiel, entre les tubes",["interstitiel","entre les tubes"]]],
 ["Hormone qui la stimule",["FSH",["fsh"]],["LH (ICSH)",["lh","icsh"]]],
 ["Ce qu'elle sécrète",["ABP, inhibine",["abp","inhibine"]],["Testostérone",["testosterone","androgene"]]],
 ["Récepteurs",["FSH (membrane), testostérone (cytoplasme)",["fsh","cytoplasm"]],["LH",["lh","icsh"]]],
 ["Conséquence de sa destruction",["Arrêt de la spermatogenèse, inhibine ↓, FSH ↑",["spermatogenese","fsh","inhibine"]],["Testostérone ↓, LH ↑, spermatogenèse ↓",["testosterone","lh"]]]]},
{id:"t2",t:"Les glandes annexes masculines",c:"voies",head:["Glande","Position","Part du liquide séminal","Apport"],rows:[
 ["Vésicules séminales",["Derrière la vessie (paires)",["vessie","arriere","posterieur"]],["≈ 60 %",["60"]],["Fructose, prostaglandines",["fructose","prostaglandine"]]],
 ["Prostate",["Sous la vessie, autour de l'urètre (impaire)",["sous la vessie","uretre"]],["≈ 20 %",["20"]],["Sécrétions alcalines (neutralisation)",["alcalin","neutralis"]]],
 ["Glandes de Cowper",["De chaque côté du bulbe spongieux",["bulbe","spongieux"]],["Faible, avant l'éjaculation",["faible","pre","avant"]],["Nettoie l'urètre, lubrifie",["nettoi","lubrif"]]]]},
{id:"t3",t:"Spermatogenèse et ovogenèse",c:"ovaire",head:["Critère","Spermatogenèse","Ovogenèse"],rows:[
 ["Lieu",["Tubes séminifères",["tube"]],["Cortex de l'ovaire (follicules)",["follicule","cortex","ovaire"]]],
 ["Début",["Puberté",["puberte"]],["Vie embryonnaire (multiplication)",["embryon"]]],
 ["Déroulement",["Continu",["continu"]],["Discontinu (arrêts en prophase I et métaphase II)",["discontinu","arret","prophase"]]],
 ["Gamètes par cellule entrant en méiose",["4",["4","quatre"]],["1 (+ globules polaires)",["un seul","une seule","1 seul","un ovule","1 ovule","un gamete","1 gamete","1 +","1 et"]]],
 ["Fin",["Toute la vie",["vie","jamais","continue"]],["Ménopause",["menopause"]]]]},
{id:"t4",t:"Les hormones de la femme",c:"axe_f",head:["Hormone","Origine","Effet principal"],rows:[
 ["GnRH",["Hypothalamus (pulsatile)",["hypothalamus"]],["Stimule FSH et LH",["fsh","lh"]]],
 ["FSH",["Hypophyse",["hypophys"]],["Croissance folliculaire, œstradiol par la granulosa",["follicul","granulosa","oestradiol"]]],
 ["LH",["Hypophyse",["hypophys"]],["Ovulation (pic), corps jaune",["ovulation","corps jaune"]]],
 ["Œstrogènes",["Follicule (puis placenta)",["follicul","granulosa","placenta"]],["Épaississement de l'endomètre, glaire filante",["endometre","epaiss","glaire"]]],
 ["Progestérone",["Corps jaune (puis placenta)",["corps jaune","placenta"]],["Entretien de l'endomètre, plateau thermique",["endometre","entretien","temperature"]]],
 ["hCG",["Embryon",["embryon","placenta","chorion"]],["Maintient le corps jaune",["corps jaune","maint"]]],
 ["Prolactine",["Antéhypophyse",["hypophys"]],["Production du lait",["production","lait"]]],
 ["Ocytocine",["Post-hypophyse",["hypophys"]],["Contraction utérine, éjection du lait",["contraction","ejection"]]]]},
{id:"t5",t:"Ablations chez l'homme",c:"axe_h",head:["Situation","LH et FSH","Testostérone","Spermatozoïdes dans le sperme"],rows:[
 ["Castration",["Augmentent",["augment","hausse","eleve","monte","+"]],["Effondrée",["effondr","nulle","diminu","baisse"]],["Aucun",["aucun","absen","azoo"]]],
 ["Vasectomie",["Normales",["norma"]],["Normale",["norma"]],["Aucun",["aucun","absen","azoo"]]],
 ["Hypophysectomie",["Nulles",["nul","absen","effondr","diminu","baisse"]],["Effondrée",["effondr","nulle","diminu","baisse"]],["Aucun",["aucun","absen","azoo"]]],
 ["Testostérone injectée",["Diminuent",["diminu","baisse","freine"]],["Élevée dans le sang",["eleve","augment","haute","+"]],["Diminués",["diminu","baisse","peu","oligo"]]],
 ["Cryptorchidie bilatérale",["LH normale",["norma"]],["Normale",["norma"]],["Aucun",["aucun","absen","azoo"]]]]},
{id:"t6",t:"Ablations chez la femme",c:"axe_f",head:["Situation","FSH et LH","Œstrogènes et progestérone","Règles","Ovulation"],rows:[
 ["Ovariectomie bilatérale",["Augmentent",["augment","hausse","eleve","monte","+"]],["Effondrés",["effondr","nul","diminu","baisse"]],["Absentes",["absen","non","plus","aucun"]],["Non",["non","absen","aucun","plus"]]],
 ["Hystérectomie (ovaires conservés)",["Normales",["norma"]],["Normaux",["norma"]],["Absentes",["absen","non","plus","aucun"]],["Oui",["oui","norma","continu"]]],
 ["Ligature des trompes",["Normales",["norma"]],["Normaux",["norma"]],["Normales",["norma","oui"]],["Oui",["oui","norma","continu"]]],
 ["Hypophysectomie",["Nulles",["nul","absen","effondr","diminu","baisse"]],["Effondrés",["effondr","nul","diminu","baisse"]],["Absentes",["absen","non","plus","aucun"]],["Non",["non","absen","aucun","plus"]]],
 ["Ménopause",["Augmentent",["augment","hausse","eleve","monte","+"]],["Effondrés",["effondr","nul","diminu","baisse"]],["Absentes",["absen","non","plus","aucun"]],["Non",["non","absen","aucun","plus"]]]]},
{id:"t7",t:"Le cycle de 28 jours",c:"cycle",head:["Période","Événement ovarien","Hormone dominante","Endomètre","Température"],rows:[
 ["J1–J4",["Recrutement folliculaire",["recrut","follicul"]],["FSH qui remonte",["fsh"]],["Règles (élimination)",["regle","elimin","decoll"]],["Basse",["basse","36"]]],
 ["J5–J13",["Croissance du follicule dominant",["dominant","croissance","follicul"]],["Œstrogènes",["oestro","oestradiol"]],["S'épaissit",["epaiss"]],["Basse",["basse","36"]]],
 ["J14",["Ovulation",["ovulation"]],["Pic de LH",["lh"]],["Prêt pour l'implantation",["implant","epais","pret","apte"]],["Monte de 0,5 à 1 °C",["monte","hausse","0,5"]]],
 ["J15–J28",["Corps jaune",["corps jaune"]],["Progestérone",["progesterone"]],["Entretenu",["entret","maint","secret"]],["Plateau > 37 °C",["37","plateau","haute"]]]]},
{id:"t8",t:"Méthodes de contraception",c:"naiss",head:["Méthode","Composition ou principe","Ce qui est bloqué"],rows:[
 ["Pilule œstroprogestative",["Œstrogène + progestatif, 21 j",["oestro","progest"]],["Ovulation (rétrocontrôle), glaire",["ovulation","retrocontrole"]]],
 ["Micro-pilule",["Progestatif faible dose, heure fixe",["progest","faible"]],["Glaire et nidation",["glaire","nidation","endometre"]]],
 ["Pilule du lendemain",["Progestatif fortement dosé (lévonorgestrel)",["progest","levonorgestrel","fort"]],["Nidation / ovulation, à prendre tôt",["nidation","ovulation","tot"]]],
 ["Stérilet",["Dispositif intra-utérin",["uterin","dispositif","diu"]],["Nidation",["nidation"]]],
 ["Préservatif",["Barrière",["barriere"]],["Rencontre des gamètes",["rencontre","gamete","spermatozoide"]]],
 ["Ligature des trompes / vasectomie",["Chirurgie définitive",["chirurg","definiti","section","ligature"]],["Rencontre des gamètes / passage des spermatozoïdes",["rencontre","passage","gamete","spermatozoide"]]]]}
];
window.RTABLES = RTABLES;
})();

if (!ST.tabs || typeof ST.tabs !== "object") ST.tabs = {};
function trainTables(box){
  const T = RTABLES.find(t=>t.id===TRAIN.table) || RTABLES[0];
  const done = RTABLES.filter(t=>ST.tabs[t.id]!=null).length;
  box.innerHTML = `<div class="panel stack"><label class="field">Tableau à remplir<select id="tsel">${RTABLES.map(t=>`<option value="${t.id}" ${t.id===T.id?"selected":""}>${esc(t.t)}${ST.tabs[t.id]!=null?` (dernier score ${ST.tabs[t.id]} %)`:""}</option>`).join("")}</select></label>
   <p class="small muted" style="margin:0">Comme à l'examen : remplis chaque case avec tes mots, puis corrige. La correction automatique cherche les notions clés ; relis toujours la réponse attendue. ${done}/${RTABLES.length} tableaux déjà faits.</p>
   <div class="tbl"><table><tr>${T.head.map(h=>`<th>${esc(h)}</th>`).join("")}</tr>${T.rows.map((r,i)=>`<tr><th>${esc(r[0])}</th>${r.slice(1).map((c,j)=>`<td><textarea class="tcell" data-i="${i}" data-j="${j}" rows="2" style="min-height:52px;width:100%"></textarea><div class="tans small" hidden></div></td>`).join("")}</tr>`).join("")}</table></div>
   <div class="row"><button class="btn primary" id="tchk">Corriger</button><button class="btn" id="tsol">Voir le corrigé</button><button class="btn ghost" id="trst">Vider</button></div><div id="tres"></div></div>`;
  $("#tsel",box).onchange = e => { TRAIN.table = e.target.value; trainTables(box); };
  const showAns = (mark) => {
    let n=0, ok=0;
    $$(".tcell",box).forEach(ta=>{ const cell=T.rows[+ta.dataset.i][+ta.dataset.j+1], txt=" "+norm(ta.value)+" ";
      const good = ta.value.trim().length>0 && cell[1].some(k=>{ const nk=norm(k).trim(); return nk && txt.includes(nk); });
      n++; if(good) ok++;
      const a=ta.nextElementSibling; a.hidden=false; a.innerHTML=`${mark?(good?"✓ ":"✗ "):""}<b>${esc(cell[0])}</b>`;
      if(mark){ ta.style.borderColor = good ? "var(--good)" : "var(--bad)"; a.style.color = good ? "var(--good)" : "var(--bad)"; }
    });
    return {n, ok};
  };
  $("#tchk",box).onclick = () => { const r=showAns(true), pct=Math.round(r.ok/r.n*100); ST.tabs[T.id]=pct; save();
    $("#tres",box).innerHTML=`<div class="fb ${pct>=80?"ok":"ko"}"><b class="v">${r.ok}/${r.n} cases justes (${pct} %).</b>${pct>=80?"Tableau maîtrisé : refais-le dans quelques jours.":"Recopie les réponses attendues en rouge, puis refais le tableau de mémoire demain."}</div>`; };
  $("#tsol",box).onclick = () => showAns(false);
  $("#trst",box).onclick = () => trainTables(box);
}

if (!TRAIN.vfn) TRAIN.vfn = 15;
function trainVF(box){
  const run = () => {
    const base = VF.map((x,i)=>({...x,i})).filter(x=>TRAIN.chapters.has(x.c) && (!TRAIN.vfErr || ST.vf[x.i]===0));
    const list = shuffle(base).slice(0, TRAIN.vfn || base.length); let j=0, ok=0;
    const head = () => `<div class="panel stack"><div>${chapterChips(TRAIN.chapters)}</div>
      <div class="row" style="gap:6px"><span class="small muted">Nombre :</span>${[15,30,0].map(n=>`<span class="chip" data-vn="${n}" aria-pressed="${TRAIN.vfn===n}">${n||"Toutes"}</span>`).join("")}<span class="chip" data-verr aria-pressed="${!!TRAIN.vfErr}">Seulement mes erreurs</span><span class="small muted">${base.length} affirmations</span></div></div>`;
    const bindHead = () => { bindChapterChips(box,TRAIN.chapters,run);
      $$(".chip[data-vn]",box).forEach(c=>c.onclick=()=>{TRAIN.vfn=+c.dataset.vn; run();});
      const e=$(".chip[data-verr]",box); if(e) e.onclick=()=>{TRAIN.vfErr=!TRAIN.vfErr; run();}; };
    const show = () => {
      if(!list.length){ box.innerHTML=head()+`<p class="muted">Aucune affirmation avec ces filtres.</p>`; bindHead(); return; }
      if(j>=list.length){ box.innerHTML=`<div class="panel stack"><span class="eyebrow">Série terminée</span><div class="score">${ok} / ${list.length}</div><p>${ok/list.length>=.85?"Très bien. À l'examen, n'oublie pas d'écrire la justification, même quand c'est vrai.":"Relis les corrections : ce sont exactement les pièges des vrai/faux d'examen."}</p><div class="row"><button class="btn primary" id="again">Nouvelle série</button><button class="btn" id="verr">Refaire mes erreurs</button></div></div>`; $("#again",box).onclick=run; $("#verr",box).onclick=()=>{TRAIN.vfErr=true; run();}; return; }
      const x=list[j];
      box.innerHTML = head()+`<div class="qcard" style="margin-top:14px"><div class="progress" style="margin-bottom:10px"><span>${j+1}/${list.length}</span><span class="bar"><i style="width:${j/list.length*100}%"></i></span><span>${ok} juste(s)</span></div>
       <div class="qhead"><span class="small muted">${esc(chName(x.c))}</span><span class="small muted">Vrai ou faux ? Corrige et justifie</span></div>
       <div class="qtext">${esc(x.s)}</div>
       <textarea id="vjust" placeholder="Comme à l'examen : si c'est faux, réécris l'affirmation corrigée ; dans tous les cas, justifie en une ou deux phrases." style="min-height:80px;margin-top:10px"></textarea>
       <div class="row" style="margin-top:10px" id="vfb"><button class="btn" data-v="1">Vrai</button><button class="btn" data-v="0">Faux</button></div><div id="vfr"></div></div>`;
      bindHead();
      $$("#vfb button",box).forEach(b=>b.onclick=()=>{ const ans=b.dataset.v==="1", good=ans===x.v; if(good) ok++; ST.vf[x.i]=good?1:0; save();
        $$("#vfb button",box).forEach(z=>{ z.disabled=true; if((z.dataset.v==="1")===x.v) z.classList.add("ok"); else if(z===b) z.classList.add("ko"); });
        const jt=$("#vjust",box).value.trim();
        $("#vfr",box).innerHTML=`<div class="fb ${good?"ok":"ko"}"><b class="v">${good?"Exact : ":"Non : "}c'est ${x.v?"VRAI":"FAUX"}.</b><b>Correction et justification attendues :</b> ${esc(x.e)}</div>
         <div class="row" style="margin-top:10px"><button class="btn primary" id="vnx">Suivante</button>${jt.length>=10?`<button class="btn claude needs-claude" id="vcl">Faire évaluer ma justification par Claude</button>`:""}</div><div id="vco"></div>`;
        $("#vnx",box).onclick=()=>{ j++; show(); };
        const cl=$("#vcl",box); if(cl) cl.onclick=async()=>{ cl.disabled=true; await claudeGrade($("#vco",box), `Vrai ou faux ? Corriger si faux et justifier : « ${x.s} »`, `${x.v?"VRAI":"FAUX"}. ${x.e}`, `Réponse : ${ans?"VRAI":"FAUX"}. Justification : ${jt}`); };
      });
    };
    show();
  };
  run();
}

VIEWS.entrainement = (app, sub) => {
  if (sub) TRAIN.sub = sub;
  const subs = [["qcm","QCM"],["vraifaux","Vrai / Faux justifiés"],["tableaux","Tableaux à remplir"],["cartes","Flashcards"],["ordre","Chemins"]];
  app.innerHTML = `<div class="stack"><div class="row" style="justify-content:space-between"><h2>Entraînement</h2>
   <div class="seg" role="group">${subs.map(([k,l])=>`<button data-k="${k}" aria-pressed="${TRAIN.sub===k}">${l}</button>`).join("")}</div></div><div id="sub"></div></div>`;
  $$(".seg button",app).forEach(b=>b.onclick=()=>{TRAIN.sub=b.dataset.k; VIEWS.entrainement(app);});
  (({qcm:trainQCM, cartes:trainCards, ordre:trainOrder, vraifaux:trainVF, tableaux:trainTables})[TRAIN.sub]||trainQCM)($("#sub",app));
};

if (typeof route === "function") route();
