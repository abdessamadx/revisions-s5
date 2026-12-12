/* ===== PRÉPARATION 20/20 : diagnostic du module, banque de QCM d'examen avec correction proposition par proposition ===== */

(function(){
const st=document.createElement("style");
st.textContent=`.qfig{margin:4px 0 10px;overflow-x:auto}.qfig figure{margin:0!important}
.corr{width:100%;border-collapse:collapse;margin:10px 0;font-size:.9rem}.corr th,.corr td{border-top:1px solid var(--line);padding:7px 8px;text-align:left;vertical-align:top}
.corr th{font-size:.75rem;text-transform:uppercase;letter-spacing:.04em;color:var(--muted)}.corr .vv{color:var(--good);font-weight:700;white-space:nowrap}.corr .vf{color:var(--bad);font-weight:700;white-space:nowrap}
.corr .me{white-space:nowrap;color:var(--muted);font-size:.82rem}.corr tr.err td{background:var(--bad-soft)}
.cmeta{display:grid;gap:6px;margin-top:8px;font-size:.9rem}.cmeta div b{color:var(--ink)}
.prio{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px}.prio>div{border:1px solid var(--line);border-radius:10px;padding:10px 12px}
.prio h4{margin:0 0 6px;font-size:.8rem;letter-spacing:.05em;text-transform:uppercase}.prio ul{margin:0;padding-left:1.1em;font-size:.9rem}
.p-ind{border-top:4px solid var(--bad)!important}.p-imp{border-top:4px solid var(--warn)!important}.p-adv{border-top:4px solid var(--good)!important}
.steps6{display:flex;flex-wrap:wrap;gap:6px}.steps6 label{display:inline-flex;gap:5px;align-items:center;font-size:.82rem;border:1px solid var(--line);border-radius:999px;padding:3px 9px;cursor:pointer}
.proba{font-size:.75rem;font-weight:700;padding:2px 8px;border-radius:999px;white-space:nowrap}.pr1{background:var(--bad-soft);color:var(--bad)}.pr2{background:var(--warn-soft);color:var(--warn)}.pr3{background:var(--sunk);color:var(--muted)}
details.audit{border:1px solid var(--line);border-radius:10px;padding:10px 14px;background:var(--surface)}details.audit+details.audit{margin-top:8px}details.audit summary{cursor:pointer;font-weight:700}`;
document.head.append(st);
})();

/* ---------- Correction détaillée (utilisée par l'entraînement et l'examen blanc) ---------- */
function corrHTML(q, sel){
  const L=i=>String.fromCharCode(65+i);
  const ok = sel.length===q.a.length && sel.every(i=>q.a.includes(i));
  const good = q.a.length ? "Bonne(s) réponse(s) : "+q.a.map(L).join(", ") : "Aucune bonne réponse : toutes les propositions sont fausses";
  let h = `<div class="fb ${ok?"ok":"ko"}"><b class="v">${ok?"Exact. ":"Pas tout à fait. "}${good}.</b>`;
  if (q.x) {
    h += `<table class="corr"><tr><th>Prop.</th><th>Verdict</th><th>Toi</th><th>Justification</th></tr>${q.o.map((o,i)=>{ const v=q.a.includes(i), s=sel.includes(i);
      return `<tr class="${v!==s?"err":""}"><td><b>${L(i)}</b></td><td class="${v?"vv":"vf"}">${v?"Vraie":"Fausse"}</td><td class="me">${s?"cochée":"—"}${v!==s?" ✗":" ✓"}</td><td>${esc(String(q.x[i]||"").replace(/^(Vrai|Faux)\s*:\s*/,""))}</td></tr>`; }).join("")}</table>`;
    const m=[]; if(q.n) m.push(`<div><b>Notion évaluée :</b> ${esc(q.n)}</div>`); if(q.p) m.push(`<div><b>Piège de l'examinateur :</b> ${esc(q.p)}</div>`); if(q.r) m.push(`<div><b>Règle à retenir :</b> ${esc(q.r)}</div>`);
    if(m.length) h += `<div class="cmeta">${m.join("")}</div>`;
    else if(q.e) h += `<div class="small" style="margin-top:6px">${esc(q.e)}</div>`;
  } else h += esc(q.e||"");
  return h + `</div>`;
}

/* ---------- Arbres des QCM d'examen ---------- */
const PREP_TREES = {
 qa:{alt:"QCM : maladie très rare autosomique récessive",
  ind:"I1 0 1.5 M | I2 0 2.5 F a | II1 1 0 F | II2 1 1 M | II3 1 2 M a | II4 1 3.2 F | II5 1 4.2 M | III1 2 0.5 M a | III2 2 3.2 F | III3 2 4.2 U q",
  u:[["I1","I2",["II2","II3","II4"]],["II1","II2",["III1"]],["II4","II5",["III2","III3"]]]},
 qb:{alt:"QCM : arbre des questions « 1 sur 100 » et Tay-Sachs",
  ind:"I1 0 0.5 F | I2 0 1.5 M | I3 0 3 F | I4 0 4 M | II1 1 0 M | II2 1 1 F | II3 1 2 M a | II4 1 3 F a | II5 1 4 M a | III1 2 0.2 M | III2 2 1.2 F | III3 2 2.2 M | III4 2 3.5 M a | IV1 3 0.7 U q",
  u:[["I1","I2",["II1","II2"]],["I3","I4",["II3","II4"]],["II2","II3",["III2","III3"]],["II4","II5",["III4"]],["III1","III2",["IV1"]]]},
 p2:{alt:"Exercice d'examen : maladie autosomique récessive, 2 % d'hétérozygotes",cap:"Arbre lu sur une photo floue ; l'ordre de la première fratrie est réarrangé pour que les traits ne se croisent pas (les numéros sont ceux de l'énoncé).",
  ind:"I1 0 1 M | I2 0 2 F | I3 0 5.5 M | I4 0 6.5 F | II1 1 0 M | II3 1 1 M a 3 | II4 1 2 M - 4 | II2 1 3 F - 2 | II5 1 4 M | II6 1 5 F | II7 1 6 F a | II8 1 7 M | II9 1 8 F | III1 2 2.5 F | III2 2 3.5 M | III3 2 4.5 U q | III4 2 7.5 U q",
  u:[["I1","I2",["II1","II3","II4","II2"]],["I3","I4",["II5","II6","II7","II8"]],["II2","II5",["III1","III2","III3"]],["II8","II9",["III4"]]]},
 tard:{gl:false,alt:"Exercice d'examen : maladie dont les symptômes apparaissent vers 40 ans",cap:"Numéros de l'énoncé. 22 et 21 ont 25 ans.",
  ind:"n1 0 0.8 M - 1 | n2 0 1.8 F a 2 | n3 0 2.7 F - 3 | n4 0 3.7 M - 4 | n5 0 5.2 F - 5 | n6 0 6.2 M a 6 | n7 1 0 M - 7 | n8 1 0.8 M a 8 | n9 1 1.7 F a 9 | n10 1 2.7 M - 10 | n11 1 3.7 M - 11 | n12 1 4.7 F a 12 | n13 1 5.7 F - 13 | n14 1 6.7 M - 14 | n15 2 1.2 F a 15 | n16 2 2.2 F - 16 | n17 2 3.2 M a 17 | n18 2 4.2 F - 18 | n19 2 5.2 M - 19 | n20 2 6.2 F - 20 | n21 2 7.2 M - 21 | n22 3 2.7 M - 22 | n23 3 6.7 M - 23",
  u:[["n1","n2",["n7","n8","n9"]],["n3","n4",["n10"]],["n5","n6",["n12","n13"]],["n9","n10",["n15","n16"]],["n11","n12",["n17","n18","n19"]],["n13","n14",["n20"]],["n16","n17",["n22"]],["n20","n21",["n23"]]]}
};
const PRF = k => PED.draw(PREP_TREES[k]);

/* ---------- Corrections proposition par proposition des 30 QCM existants ---------- */
const PREP_X = {
 h1:["Les générations sont numérotées en chiffres romains (I, II, III…) de haut en bas.","Dans chaque génération, les individus sont numérotés en chiffres arabes de gauche à droite (« III4 »).","Le double trait relie deux conjoints apparentés (des cousins, par exemple).","Le losange signifie « sexe non précisé » (ou enfant à naître) ; un individu décédé est barré d'un trait oblique."],
 h2:["Les parents sains portent l'allèle sans l'exprimer : c'est la signature du récessif.","Cet argument exclut le récessif lié à l'X (le père d'une fille XᵃXᵃ serait atteint) : il oriente vers l'autosomique récessif.","Les porteurs Aa sont sains : l'allèle passe en silence d'une génération à l'autre.","Une transmission père → fils exclut le lien à l'X, mais elle existe aussi en dominant : ce n'est pas un argument en faveur du récessif."],
 h3:["Un seul allèle suffit : tout porteur est malade. Exceptions : néomutation, pénétrance incomplète, mosaïque germinale.","Aa × Aa donne 1/4 aa, sains : c'est même la preuve du dominant.","Deux parents aa n'ont aucun allèle A à transmettre.","Un atteint Aa avec un conjoint sain aa a 1/2 (50 %) d'enfants atteints ; 25 % est le chiffre du récessif (Aa × Aa)."],
 h4:["Aa × Aa donne 1/4 d'enfants aa, sains.","En récessif, deux atteints sont aa × aa : tous les enfants sont aa, donc atteints.","Le couple XᵃXᵃ × XᵃY ne transmet que des Xᵃ : tous les enfants sont atteints.","Une mère atteinte transmet ses mitochondries mutées à tous ses enfants."],
 h5:["L'homme hémizygote (XᵃY) exprime son unique Xᵃ ; une femme doit en avoir deux.","Le père donne son Y à ses fils, jamais son X.","Il donne son unique X (Xᵃ) à toutes ses filles.","Avec un père sain, les filles d'une conductrice reçoivent Xᴬ de leur père : elles sont saines (la moitié conductrices)."],
 h6:["Le sexe est connu (un fils) : il reçoit l'un des deux X de sa mère, donc 1/2.","1/4 est le risque pour un enfant de sexe inconnu (1/2 garçon × 1/2 Xᵃ).","1/8 correspondrait à une mère conductrice seulement avec une probabilité de 1/2.","La mère est conductrice certaine : le risque n'est pas nul."],
 h7:["Elles reçoivent toutes le Xᵃ du père.","Les fils reçoivent le Y du père et un Xᴬ de leur mère non conductrice.","La mère n'a pas de Xᵃ : aucun fils ne peut être atteint.","Les filles sont XᴬXᵃ : conductrices, mais saines."],
 h8:["Les femmes ont deux X, donc deux occasions de recevoir l'allèle muté.","Il donne son X, muté et dominant, à toutes ses filles : toutes atteintes.","Un homme ne donne jamais son X à ses fils : aucun fils atteint.","Une femme hétérozygote transmet l'X muté à la moitié de ses enfants, garçons et filles."],
 h9:["Gène CFTR : l'exemple phare du cours.","Déficit en tyrosinase : pas de mélanine.","Défaut de synthèse de la chaîne β de l'hémoglobine.","Huntington est autosomique dominante, à début tardif (vers 40 ans)."],
 h10:["Gène FGFR3 ; 80 à 90 % des cas sont des néomutations.","Exemple du cours (pénétrance parfois incomplète).","Doigts courts : exemple du cours.","Duchenne est récessive liée à l'X (dystrophine)."],
 h11:["Facteur VIII (hémophilie A) ou IX (hémophilie B).","Perception des couleurs.","Gène de la dystrophine, sur l'X.","Le rachitisme vitaminorésistant hypophosphatémique est dominant lié à l'X."],
 h12:["Seuls les hommes ont un Y.","Le père donne son Y à tous ses fils.","Les filles ne reçoivent pas de Y : elles ne peuvent ni l'exprimer ni le transmettre.","Tous ses fils reçoivent le même Y."],
 h13:["B est dominant chez l'homme (taux d'androgènes élevé).","Chez la femme, B se comporte en récessif : il faut BB.","C'est un caractère autosomique influencé par le sexe : une transmission père → fils est possible.","BB chez la femme donne une calvitie, à un âge plus avancé."],
 h14:["Toutes les mitochondries de l'œuf viennent de l'ovocyte.","Les mitochondries du spermatozoïde sont éliminées.","Garçons et filles reçoivent les mitochondries de leur mère.","C'est une hérédité non mendélienne (cytoplasmique), pas un mode dominant autosomique."],
 h15:["Il est sain : on élimine aa ; parmi AA, Aa, aA, 2 sur 3 sont porteurs.","1/2 est la probabilité avant de savoir qu'il est sain (ou celle d'un enfant de Aa × AA).","1/4 est le risque d'être atteint (aa) pour un enfant de deux Aa.","3/4 est la probabilité d'être sain, pas d'être porteur."],
 h16:["q² = 1/2500, donc q = 1/50.","2pq ≈ 2 × 1/50 = 1/25.","p = 1 − q = 49/50.","1/2500 est la fréquence des malades (q²), pas celle des porteurs."],
 h17:["Pas de dérive génétique dans une grande population.","Condition centrale de la loi.","Aucune force évolutive ne modifie p et q.","La consanguinité rompt la panmixie et augmente la proportion d'homozygotes."],
 h18:["P(aucun atteint) = 3/4 × 3/4 = 9/16 ; au moins un = 1 − 9/16 = 7/16.","1/16 = les deux atteints seulement.","6/16 = exactement un des deux atteint (2 × 1/4 × 3/4).","1/4 est le risque pour un seul enfant, ou pour des jumeaux monozygotes."],
 h19:["Une fille XᵃXᵃ a reçu un Xᵃ de son père, qui serait donc atteint.","Avec deux parents sains, aucun ne porte l'X muté dominant : la fille ne peut pas être atteinte.","Une fille n'a pas de chromosome Y.","Deux parents sains Aa peuvent avoir une fille aa."],
 h20:["50 % d'activité : un allèle fonctionnel sur deux.","Un homme n'a qu'un X : s'il est à 50 %, il porte deux allèles différents, donc le gène est autosomique.","100 % d'activité : deux allèles fonctionnels.","Les parents hétérozygotes (50 %) sont sains : la maladie est récessive, 50 % suffit."],
 h21:["Deux cousins ont des grands-parents communs : un allèle rare a pu descendre des deux côtés.","La consanguinité ne crée aucune mutation : elle réunit des allèles déjà présents.","Elle augmente les homozygotes (F = 1/16 pour l'enfant de cousins germains).","La dominance est une propriété de l'allèle, pas du type d'union."],
 h22:["La fille est conductrice obligatoire (Xᵃ de son père) ; chaque fils reçoit Xᵃ avec 1/2.","Seulement la moitié : chaque fils reçoit l'un des deux X de sa mère.","La mère est conductrice : le risque n'est pas nul.","Un fils reçoit le Y de son père et son X de sa mère."],
 h23:["Sa mère, sœur de l'hémophile et fille d'une conductrice, est conductrice avec 1/2 ; elle : 1/2 × 1/2 = 1/4.","1/2 est la probabilité de sa mère, pas la sienne.","1/8 serait le risque pour un de ses fils d'être atteint (1/4 × 1/2), pas sa probabilité d'être conductrice.","2/3 est une règle de l'autosomique récessif (frère ou sœur sain d'un atteint)."],
 h24:["La mutation apparaît dans un gamète d'un parent sain.","Un atteint né de parents sains fait penser au récessif si on oublie la néomutation.","Les parents ne portent pas l'allèle (sauf mosaïque germinale) : risque faible pour les frères et sœurs.","La néomutation est un événement isolé : les frères et sœurs sont en général sains."],
 h25:["Chez l'homme, fréquence des atteints = q = 1/12 ≈ 8,3 %.","Chez la femme, q² = 1/144 ≈ 0,7 %.","q chez l'homme contre q² chez la femme : environ 12 fois plus d'hommes atteints.","8 % est la fréquence chez les hommes, pas chez les femmes."],
 h26:["C'est la définition : ovaire et testicule, ou ovotestis.","Le caryotype le plus fréquent est 46,XX ; 46,XX/46,XY (chimère) n'est qu'une des possibilités.","Les organes génitaux externes sont souvent ambigus.","Il y a des gonades, mais mixtes."],
 h27:["Un crossing-over anormal entre Xp et Yp emporte SRY sur l'X paternel.","Une non-disjonction ne crée pas de testicules en l'absence de SRY.","Cause plus rare, sans SRY.","Le récepteur des androgènes (AR) concerne des 46,XY à aspect féminin."],
 h28:["Testicules présents (SRY), mais les tissus ne répondent pas aux androgènes.","Le gène AR est sur l'X.","Les testicules sécrètent l'AMH : les canaux de Müller régressent, il n'y a pas d'utérus.","La mère est souvent conductrice, comme en récessif lié à l'X."],
 h29:["Gonades ovariennes, organes génitaux externes masculinisés par les androgènes surrénaliens.","Gène CYP21A2, autosomique.","Le gène est autosomique et les patientes sont 46,XX.","Le blocage de la synthèse du cortisol dévie la voie vers les androgènes."],
 h30:["Convention du cours.","Un carré barré = homme décédé.","Ce symbole n'existe pas dans les conventions.","Le point central signale une conductrice d'une maladie liée à l'X."]
};
const PREP_K = {h2:"AR-signes",h3:"AD-preuve",h4:"AD-preuve",h5:"conductrice",h6:"conductrice",h7:"X-pere-fils",h8:"XD",h13:"sexe-influence",h14:"mito",h15:"2/3",h16:"q-2pq",h18:"proba",h19:"exclure",h20:"hemizygote",h21:"consang",h22:"conductrice",h23:"conductrice",h24:"neomut",h25:"q-2pq"};
QCM.forEach(q=>{ if(PREP_X[q.id]) q.x=PREP_X[q.id]; if(PREP_K[q.id]) q.k=PREP_K[q.id]; if(q.id==="h24") q.e="Exemple : achondroplasie (80 à 90 % de néomutations)."; });

/* ---------- Banque d'examen de génétique humaine ---------- */
const SRC_PROF="QCM corrigé par le prof (examens précédents)", SRC_TD="TD 1 corrigé par le prof", SRC_EX="Exercice d'examen du prof (en QCM)", SRC_COURS="Exercice fait en cours", SRC_ENT="Entraînement construit sur le cours";
const HUM_BANK = [
 {id:"hx1",l:2,src:SRC_PROF,k:"porteur-enfant",fig:PRF("qa"),q:"À partir de cet arbre d'une famille touchée par une maladie très rare, autosomique récessive, on peut affirmer que :",
  o:["L'individu I1 est porteur sain de l'allèle provoquant la maladie","L'état sain de l'individu II2 est révélateur d'une pénétrance incomplète","L'individu II4 est homozygote pour l'allèle normal","Le fœtus à naître III3 a plus de risque d'être atteint que le fœtus d'un couple sans antécédent","Le fœtus à naître III3 n'a pas plus de risque d'être atteint que le fœtus d'un couple sans antécédent"],a:[0,3],
  x:["II3 est atteint (aa) : il a reçu un a de chacun de ses parents. I1 est sain, il est donc Aa obligatoire.","II2 est le fils d'une mère aa : il est Aa, et un Aa est normalement sain en récessif. La pénétrance incomplète décrit un porteur qui devrait être malade : c'est une notion du dominant.","II4 est la fille d'une mère aa : elle a forcément reçu a, elle est Aa obligatoire.","Sa mère II4 est porteuse avec certitude (1) au lieu de 2pq : risque = 1 × P(II5 Aa) × 1/4, contre 2pq × 2pq × 1/4 dans la population.","C'est le contraire de D, qui est vraie."],
  n:"Génotypes obligatoires en autosomique récessif (parents et enfants d'un atteint)",p:"Plaquer « pénétrance incomplète » sur un porteur sain de maladie récessive ; oublier que les enfants d'un aa sont tous Aa.",r:"Enfant d'un atteint aa = Aa obligatoire. En récessif, Aa est sain : aucune exception à invoquer."},
 {id:"hx2",l:2,src:SRC_PROF,k:"risque-pop",fig:PRF("qb"),q:"On estime qu'un individu sur 100 est porteur de la mutation dans la population étudiée. À partir de cet arbre, cochez les bonnes réponses :",
  o:["La maladie se transmet selon le mode récessif autosomique","Le risque que l'individu III1 soit hétérozygote est nul","Le risque que l'individu III1 soit hétérozygote est de 1/100","Le risque que le fœtus IV1 soit malade est de 1/100","Le risque que le fœtus IV1 soit malade est de 1/400"],a:[0,2,4],
  x:["II3 et II4 sont atteints, nés de I3 et I4 sains : récessif. II4 est une fille atteinte dont le père I4 est sain : pas lié à l'X.","III1 vient de la population : on lui applique la fréquence des porteurs, pas zéro.","L'énoncé donne directement la fréquence des porteurs : 1/100 (c'est déjà 2pq).","Le facteur 1/4 a été oublié : deux porteurs n'ont un enfant aa qu'une fois sur quatre.","III2 est la fille de II3 (aa) : Aa obligatoire. Risque = 1/100 × 1 × 1/4 = 1/400."],
  n:"Risque combinant la famille (porteur obligatoire) et la population",p:"Oublier le 1/4 ; recalculer 2pq alors que la fréquence des porteurs est donnée.",r:"Risque = P(père Aa) × P(mère Aa) × 1/4 : toujours trois facteurs."},
 {id:"hx3",l:2,src:SRC_PROF,k:"porteur-enfant",fig:PRF("qb"),q:"La maladie de Tay-Sachs (« idiotie infantile amaurotique ») est une affection humaine rare, autosomique et récessive. Parmi les propositions suivantes, laquelle ou lesquelles sont exactes ?",
  o:["Les parents (I1 et I2) de la génération II sont obligatoirement hétérozygotes","Les parents (I3 et I4) de la génération II sont obligatoirement hétérozygotes","Les enfants malades peuvent être hétérozygotes","La femme III2 est hétérozygote pour l'allèle responsable de la maladie","La femme III2 a un risque de 25 % d'avoir un enfant malade quel que soit le génotype de son mari"],a:[1,3],
  x:["I1 et I2 n'ont aucun enfant atteint : rien ne les oblige à être porteurs. Les enfants porteurs de II2 tiennent leur allèle de leur père II3.","Parents sains de deux atteints (II3, II4) : hétérozygotes obligatoires.","En récessif, un malade est toujours aa ; un hétérozygote est sain.","Son père II3 est aa : il lui a transmis a. Elle est saine, donc Aa.","Le risque dépend du mari : 1/4 s'il est Aa, 0 s'il est AA, 1/2 s'il est aa. « Quel que soit » rend la phrase fausse."],
  n:"Qui est porteur obligatoire, et qui ne l'est pas",p:"Les mots absolus « obligatoirement » et « quel que soit ».",r:"Seuls les parents d'un atteint et les enfants d'un atteint sont porteurs obligatoires."},
 {id:"hx4",l:3,src:"Rattrapage 2024-2025, Génétique II (corrigé du prof)",k:"hemizygote",q:"L'analyse d'ADN d'un père atteint d'une maladie héréditaire montre qu'il présente l'allèle normal et l'allèle muté. Cette maladie est :",
  o:["Récessive autosomale","Dominante autosomale","Dominante liée à l'X","Récessive liée à l'X","Liée à l'Y"],a:[1],
  x:["Un malade récessif est aa : il n'aurait pas d'allèle normal.","Il est hétérozygote et malade : un seul allèle muté suffit (dominant). Un homme ne peut être hétérozygote que pour un gène autosomique.","Un homme n'a qu'un seul X : il ne peut pas porter à la fois l'allèle normal et l'allèle muté d'un gène de l'X.","Même raison : un homme atteint serait XᵃY, sans allèle normal.","Un seul Y, donc une seule copie : aucune hétérozygotie possible."],
  n:"Hémizygotie de l'homme et définition de la dominance",p:"Répondre « dominante liée à l'X » en oubliant qu'un homme n'a qu'un X.",r:"Homme hétérozygote ⇒ gène autosomique ; hétérozygote malade ⇒ dominant. (Pour une mère hétérozygote atteinte : dominant autosomique ou dominant lié à l'X.)"},
 {id:"hx5",l:3,src:SRC_EX,k:"2/3",fig:PRF("p2"),q:"Maladie autosomique récessive ; un individu pris au hasard est hétérozygote avec une probabilité de 2 %. Le couple II2 × II5 a déjà deux enfants sains et attend III3 ; II8 épouse II9, sans lien avec la famille.",
  o:["Le risque pour un couple pris au hasard d'avoir un enfant atteint est 1/10 000","II2 est porteuse avec une probabilité de 1/2","Le risque que III3 soit atteint est 1/9","Le risque que III4 soit atteint est 1/300","Le risque que III4 soit atteint est 2/3 × 2/3 × 1/4"],a:[0,2,3],
  x:["1/50 × 1/50 × 1/4 = 1/10 000.","II2 est la sœur saine d'un atteint (II3), ses parents sont Aa : 2/3, pas 1/2.","II2 (sœur saine de II3) : 2/3 ; II5 (frère sain de II7) : 2/3 ; 2/3 × 2/3 × 1/4 = 1/9. Les deux enfants déjà nés ne changent pas ce calcul au niveau du cours.","II8 (frère sain de II7) : 2/3 ; II9 (population) : 1/50 ; 2/3 × 1/50 × 1/4 = 1/300.","II9 n'a aucun lien avec la famille : on lui applique 1/50, pas 2/3."],
  n:"Règle des 2/3 et conjoint venu de la population",p:"Donner 2/3 à un conjoint extérieur ; donner 1/2 au frère ou à la sœur sain(e) d'un atteint.",r:"2/3 seulement pour le frère ou la sœur sain(e) d'un atteint ; la fréquence de la population pour tout conjoint extérieur."},
 {id:"hx6",l:3,src:SRC_EX,k:"tardif",fig:PRF("tard"),q:"Arbre d'une famille présentant une maladie génétique dont les symptômes apparaissent vers 40 ans. Le garçon 22 et l'homme 21 ont 25 ans.",
  o:["La maladie est autosomique dominante","Le dominant lié à l'X est exclu grâce à l'individu 13","Le garçon 22, sain à 25 ans, n'est pas porteur","Le risque que 22 développe la maladie est 1/2","Le père 21, sain à 25 ans, peut être considéré comme non porteur"],a:[0,1,3],
  x:["Chaque atteint a un parent atteint (8 et 9 ← 2 ; 12 ← 6 ; 15 ← 9 ; 17 ← 12), les deux sexes sont touchés, transmission verticale. Un récessif exigerait que les conjoints extérieurs 1, 5, 10 et 11 soient tous porteurs d'un allèle rare.","13 est une fille saine (assez âgée pour être grand-mère) de l'homme atteint 6 : en dominant lié à l'X, toutes ses filles seraient atteintes.","La maladie débute vers 40 ans : à 25 ans, un porteur est encore sain. L'absence de symptômes ne prouve rien.","Son père 17 est atteint (Aa) : 1/2. Sa mère 16 a plus de 40 ans (elle a un fils de 25 ans) et elle est saine : on la considère aa.","Même raison que C : à 25 ans, on ne peut pas l'exclure ; il est porteur avec la fréquence de la population (2pq ≈ 1/25 si q = 1/50)."],
  n:"Maladie autosomique dominante à début tardif (type chorée de Huntington)",p:"Conclure qu'un sujet jeune et sain n'est pas porteur.",r:"Pour une maladie tardive, seul un sujet sain ayant dépassé l'âge de début peut être considéré comme non porteur."},
 {id:"hx7",l:3,src:SRC_TD,k:"penetrance",fig:HGF("q2"),q:"TD 1, exercice 2 : l'ataxie, maladie rare. D'après la correction du prof :",
  o:["L'ataxie est autosomique récessive, car IV2 est atteinte alors que ses parents sont sains","L'ataxie est autosomique dominante, avec un phénomène de pénétrance incomplète","III2 est un porteur non pénétrant : AA⁺","II3 est obligatoirement A⁺A⁺","Le gène peut être lié à l'X"],a:[1,2],
  x:["C'est la réponse « réflexe », mais le prof la rejette : l'arbre est vertical (I2 → II2 ; I2 → II5 → III5 → IV4) et, pour une maladie rare, il faudrait que III3, extérieure à la famille, soit aussi porteuse.","Tous les atteints sauf IV2 ont un parent atteint ; le seul « trou » s'explique par un porteur sain : pénétrance incomplète.","III2 a reçu A de son père atteint II2 et l'a transmis à IV2 sans être malade (notation du prof : A = allèle muté, A⁺ = allèle sauvage).","II3 est saine mais pourrait elle aussi être un porteur non pénétrant : AA⁺ ou A⁺A⁺ (réponse du prof).","III2 a reçu l'allèle de son père II2 : la transmission père → fils exclut le lien à l'X."],
  n:"Pénétrance incomplète en autosomique dominant",p:"Conclure « récessif » sur un seul atteint né de parents sains, sans regarder la verticalité du reste de l'arbre.",r:"Arbre vertical avec un seul « trou » = dominant à pénétrance incomplète ; le parent sain intermédiaire est porteur."},
 {id:"hx8",l:2,src:SRC_TD,k:"XD",fig:HGF("q3"),q:"TD 1, exercice 3 : maladie RARE. D'après la correction du prof :",
  o:["La maladie est dominante liée à l'X","II5, IV2 et IV5 transmettent la maladie à toutes leurs filles et à aucun de leurs fils","La descendance de V1 × V9 comprend 3/4 d'enfants atteints","La descendance de V2 × V3 comprend 1/4 d'enfants atteints","V2 × V8 ne peuvent pas avoir d'enfant atteint"],a:[0,1,2,4],
  x:["Pères atteints → toutes leurs filles atteintes, aucun fils ; mères atteintes → la moitié des enfants des deux sexes ; plus de femmes atteintes.","C'est l'argument clé : II5 (3 filles atteintes, 2 fils sains), IV5 (3 filles atteintes, 2 fils sains), IV2 (V1 atteinte, V2 sain).","XᴬXᴬ⁺ × XᴬY : toutes les filles atteintes (Xᴬ du père) et la moitié des fils : 1/2 + 1/4 = 3/4.","Xᴬ⁺Y × XᴬXᴬ⁺ : la mère transmet Xᴬ à la moitié de ses enfants : 1/2, pas 1/4.","Xᴬ⁺Y × Xᴬ⁺Xᴬ⁺ : aucun des deux ne porte l'allèle muté."],
  n:"Dominant lié à l'X : la signature des pères atteints",p:"Conclure « autosomique dominant » parce que les deux sexes sont touchés.",r:"Homme atteint → toutes ses filles atteintes, aucun fils = dominant lié à l'X."},
 {id:"hx9",l:3,src:SRC_TD,k:"2/3",fig:HGF("q8"),q:"TD 1, exercice 8 : mucoviscidose (1 naissance sur 2500). III1, fille de II1 × II2, est atteinte ; II3 est le frère de II2 ; II4, II5 et II6 n'ont pas d'antécédent.",
  o:["Le risque pour II1 × II2 est 1/4","II3 est porteur avec une probabilité de 2/3","Selon le calcul du prof, II3 est porteur avec une probabilité de 38/75","Le risque pour II3 × II4 est d'environ 1/197","Le risque pour II5 × II6 est 1/625"],a:[0,2,3],
  x:["Parents d'une enfant atteinte : porteurs obligatoires ; 1 × 1 × 1/4.","II3 n'est pas le frère d'un atteint mais d'une porteuse (II2) : il n'y a aucun atteint dans sa fratrie.","Un parent de II2 est porteur ; l'autre l'est avec 1/25 (alors II3 sain : 2/3) ou ne l'est pas avec 24/25 (alors 1/2) : 1/25 × 2/3 + 24/25 × 1/2 = 38/75.","38/75 × 1/25 × 1/4 = 38/7500 ≈ 1/197 (≈ 1/200 si on arrondit 38/75 à 1/2).","1/625 est la fréquence des couples à risque ; le risque d'enfant atteint est 1/25 × 1/25 × 1/4 = 1/2500."],
  n:"Frère ou sœur d'un porteur : le calcul fin du prof",p:"Appliquer 2/3 au frère d'un porteur ; confondre couple à risque et enfant atteint.",r:"2/3 = frère ou sœur sain(e) d'un atteint ; ≈ 1/2 (38/75) = frère ou sœur d'un porteur."},
 {id:"hx10",l:2,src:SRC_TD,k:"X-homme-sain",fig:HGF("q10"),q:"TD 1, exercice 10 : hémophilie B (récessive liée à l'X). Les consultants épousent des conjoints non conducteurs. Le risque d'avoir un enfant hémophile est de :",
  o:["IV1 : 1/8","IV3 : 1/8","IV4 : 1/4","IV5 : 1/2","IV10 : 1/16"],a:[0,2],
  x:["Sa mère III2 est conductrice obligatoire (mère de IV2 atteint) : IV1 est conductrice avec 1/2 ; risque = 1/2 × 1/4 = 1/8.","Sa grand-mère II2 est conductrice : sa mère III4 l'est avec 1/2, elle avec 1/4 ; risque = 1/4 × 1/4 = 1/16.","Fille d'un homme atteint (III7) : conductrice obligatoire ; risque = 1/4.","Fils d'un homme atteint : il a reçu le Y de son père, et son X vient de sa mère non conductrice : risque 0.","Son père III9 est un homme sain (XᴴY) : il ne porte pas l'allèle, même si sa mère était conductrice : risque 0."],
  n:"Conductrices obligatoires et potentielles",p:"Faire « descendre » le risque par un homme sain.",r:"En récessif lié à l'X, le risque ne passe que par les femmes ; un homme sain coupe la chaîne."},
 {id:"hx11",l:2,src:SRC_TD,k:"X-homme-sain",fig:HGF("q11"),q:"TD 1, exercice 11 : maladie rare, récessive et liée au sexe.",
  o:["III5 est conductrice obligatoire","Le risque pour le couple III1 × III5 est 1/8","III2 est conductrice avec une probabilité de 1/2","Le couple III2 × III6 ne peut pas avoir d'enfant malade","Toutes les filles de III6 seront conductrices"],a:[1,3,4],
  x:["Sa mère II3 est conductrice obligatoire (deux fils atteints), mais III5 elle-même ne l'est qu'avec 1/2.","1/2 (III5 conductrice) × 1/4 = 1/8.","Son père II2 est un homme sain (XᴬY) et sa mère vient d'une autre famille : elle est XᴬXᴬ (réponse du prof : « homozygote normale »).","III2 est XᴬXᴬ : les fils reçoivent Xᴬ de leur mère ; les filles sont XᴬXᵃ, saines.","III6, atteint, donne son Xᵃ à toutes ses filles."],
  n:"Récessif lié à l'X : qui est conductrice",p:"Croire que la nièce d'une conductrice est à risque alors qu'elle descend d'un frère sain.",r:"Fille d'un homme sain (mère hors famille) = non conductrice."},
 {id:"hx12",l:2,src:SRC_TD,k:"q-2pq",fig:HGF("q7"),q:"TD 1, exercice 7 : la phénylcétonurie (1 cas sur 16 000 naissances, un individu sur 63 porteur).",
  o:["La phénylcétonurie est autosomique récessive","Le risque pour l'enfant de III2 × III3 est 1/4","III5 est porteuse avec une probabilité de 1/2","Le risque pour III5 × III6 est 2/3 × 1/63 × 1/4","1/63 est la fréquence de l'allèle q"],a:[0,1,3],
  x:["Les deux sexes sont atteints ; des atteints naissent de parents sains (II3, III4, IV1, IV2) ; III4 et IV1 sont des filles atteintes de pères sains.","Ils ont déjà deux enfants atteints : hétérozygotes obligatoires, 1/4.","III5 est la sœur saine d'une atteinte (III4) : 2/3.","2/3 × 1/63 × 1/4 = 2/756 = 1/378.","1/63 est la fréquence des porteurs (2pq) ; q = √(1/16 000) ≈ 1/126. Vérification du prof : 1/63 × 1/63 × 1/4 ≈ 1/16 000."],
  n:"Calcul de risque en autosomique récessif avec la population",p:"Confondre q (allèle) et 2pq (porteurs).",r:"La fréquence des porteurs donnée s'utilise telle quelle ; q² = fréquence des malades."},
 {id:"hx13",l:2,src:SRC_COURS,k:"conductrice",fig:(typeof HGC==="function"?HGC("fabry"):""),q:"Maladie de Fabry (déficit en α-galactosidase A), arbre étudié en cours :",
  o:["La maladie est récessive liée à l'X","II2 et II4 sont conductrices obligatoires","V4, fille atteinte, est XᵃXᵃ","V1 n'est pas conductrice puisqu'elle est saine","La consanguinité IV1 × IV2 a favorisé la naissance de V4"],a:[0,1,2,4],
  x:["IV1 et IV3 sont atteints, nés de parents sains ; surtout des hommes ; passage par les filles saines d'un homme atteint ; aucune transmission père → fils.","Filles d'un homme atteint (I1) : elles ont reçu son Xᵃ.","Fille atteinte en récessif lié à l'X : deux Xᵃ, l'un de son père atteint IV1, l'autre de sa mère conductrice IV2.","V1 est la fille d'un homme atteint (IV1) : conductrice obligatoire, et saine.","IV1 et IV2 sont cousins : deux apparentés portant le même allèle rare se rencontrent plus facilement. C'est le cas rare mère conductrice × père malade."],
  n:"Le cas rare : fille atteinte en récessif lié à l'X",p:"Croire que « saine » veut dire « non conductrice ».",r:"Fille d'un homme atteint = conductrice obligatoire, même si elle est saine."},
 {id:"hx14",l:2,src:SRC_ENT,k:"2/3",q:"La sœur saine d'un garçon atteint de mucoviscidose (parents sains) épouse un homme sans antécédent ; la fréquence des porteurs est 1/25.",
  o:["Les parents de la femme sont hétérozygotes obligatoires","Elle est porteuse avec une probabilité de 1/2","Le risque pour leur enfant est 1/150","Si leur premier enfant est atteint, le risque pour le deuxième est 1/4","Si leur premier enfant est sain, elle n'est pas porteuse"],a:[0,2,3],
  x:["Parents sains d'un atteint.","Elle est saine : 2/3.","2/3 × 1/25 × 1/4 = 1/150.","Un enfant atteint prouve que les deux sont Aa : 1/4.","Aa × Aa donne 3/4 d'enfants sains : un enfant sain ne prouve rien."],
  n:"Règle des 2/3",p:"Prendre 1/2 ; croire qu'un enfant sain innocente les parents.",r:"Un enfant atteint transforme les probabilités en certitudes ; un enfant sain ne prouve rien."},
 {id:"hx15",l:2,src:SRC_ENT,k:"X-pere-fils",q:"Un homme hémophile A épouse une femme non conductrice.",
  o:["Tous ses fils sont sains et non porteurs","Toutes ses filles sont conductrices","Chacune de ses filles est conductrice avec une probabilité de 1/2","Chaque fils de ses filles a 1/2 de risque d'être atteint","Chaque fils de ses fils a 1/4 de risque d'être atteint"],a:[0,1,3],
  x:["Ils reçoivent son Y.","Elles reçoivent toutes son Xᵃ.","C'est 1 (certitude), pas 1/2.","Fils d'une conductrice : 1/2.","Ses fils sont XᴬY : risque 0 pour leurs enfants."],
  n:"Transmission d'un homme atteint (récessif lié à l'X)",p:"Donner 1/2 au lieu de 1 aux filles ; donner un risque à la descendance des fils.",r:"Homme atteint : filles toutes conductrices, fils tous sains et non porteurs."},
 {id:"hx16",l:2,src:SRC_ENT,k:"AD-preuve",q:"Deux parents atteints ont une fille saine.",
  o:["L'autosomique récessif est possible","L'autosomique dominant est possible","Les deux parents sont hétérozygotes","Le risque pour l'enfant suivant d'être atteint est 3/4","Le dominant lié à l'X est possible"],a:[1,2,3],
  x:["aa × aa ne donne que des atteints.","Aa × Aa donne 1/4 d'enfants aa sains.","S'il y avait un AA, aucun enfant ne pourrait être sain.","1/4 AA + 1/2 Aa = 3/4 d'atteints.","Un père atteint donne son X muté à toutes ses filles : une fille saine l'exclut."],
  n:"La preuve du dominant",p:"Confondre deux parents atteints (aa × aa en récessif) et deux porteurs sains.",r:"Deux atteints avec un enfant sain = dominant (dans le cadre monogénique du cours)."},
 {id:"hx17",l:3,src:SRC_ENT,k:"penetrance",q:"Maladie autosomique dominante à pénétrance de 80 %. Un homme sain a un père atteint et un enfant atteint ; son épouse est saine et sans antécédent.",
  o:["Il est obligatoirement porteur","Son cas illustre une néomutation","Son génotype est AA⁺","Le risque qu'un nouvel enfant soit atteint est 0,4","Le risque qu'un nouvel enfant soit porteur est 1/2"],a:[0,2,3,4],
  x:["L'allèle est passé de son père à son enfant par lui.","L'allèle est hérité, pas nouveau : c'est une pénétrance incomplète.","Porteur non pénétrant (notation du prof).","1/2 (transmission) × 0,8 (pénétrance) = 0,4.","Être porteur = avoir reçu A, malade ou non : 1/2."],
  n:"Pénétrance incomplète et calcul de risque",p:"Confondre pénétrance incomplète (allèle hérité) et néomutation (allèle nouveau).",r:"Risque d'être atteint = P(recevoir A) × pénétrance."},
 {id:"hx18",l:2,src:SRC_ENT,k:"neomut",q:"Deux parents sains, sans antécédent, ont un enfant atteint d'achondroplasie (autosomique dominante).",
  o:["Les parents sont hétérozygotes obligatoires","La cause la plus probable est une néomutation","Le risque pour un futur enfant est 1/4","Si un deuxième enfant est atteint, on pense à une mosaïque germinale","L'enfant atteint transmettra la maladie à la moitié de ses enfants"],a:[1,3,4],
  x:["Raisonnement de récessif : ici 80 à 90 % des achondroplasies sont des néomutations.","Un seul atteint, parents sains, maladie dominante connue.","1/4 est un raisonnement de récessif ; le risque de récurrence est faible.","Plusieurs atteints de parents sains : mutation dans une partie des gamètes d'un parent.","Il est Aa : Aa × aa → 1/2."],
  n:"Néomutation et mosaïque germinale",p:"Appliquer le 1/4 du récessif à une maladie dominante.",r:"Un atteint isolé = néomutation ; plusieurs atteints de parents sains = mosaïque germinale."},
 {id:"hx19",l:2,src:SRC_ENT,k:"q-2pq",q:"Une maladie autosomique récessive touche 1 naissance sur 10 000.",
  o:["q = 1/100","La fréquence des porteurs est d'environ 1/50","La fréquence des porteurs est 1/100","Le risque pour un couple pris au hasard d'avoir un enfant atteint est 1/10 000","La fréquence des couples à risque est 1/2500"],a:[0,1,3,4],
  x:["q² = 1/10 000.","2pq ≈ 2 × 1/100.","Confusion entre q et 2pq.","1/50 × 1/50 × 1/4 = 1/10 000 = q².","1/50 × 1/50."],
  n:"Hardy-Weinberg appliqué",p:"Confondre q et 2pq.",r:"Malades = q² ; porteurs = 2pq ≈ 2q ; couples à risque = (2pq)²."},
 {id:"hx20",l:2,src:SRC_ENT,k:"q-2pq",q:"Le daltonisme (récessif lié à l'X) touche 8 % des hommes.",
  o:["q = 0,08","Les femmes daltoniennes représentent environ 0,64 %","Les femmes conductrices représentent environ 15 %","Il y a autant de femmes que d'hommes daltoniens","q = √0,08"],a:[0,1,2],
  x:["Un homme n'a qu'un X : fréquence des hommes atteints = q.","q² = 0,0064.","2pq = 2 × 0,08 × 0,92 ≈ 0,147.","q chez l'homme contre q² chez la femme.","La racine carrée sert pour l'autosomique (q²), pas pour les hommes."],
  n:"Fréquences pour un gène lié à l'X",p:"Prendre la racine carrée d'une fréquence masculine.",r:"Gène lié à l'X : hommes atteints = q ; femmes atteintes = q²."},
 {id:"hx21",l:1,src:SRC_ENT,k:"mito",q:"Neuropathie optique de Leber (mitochondriale).",
  o:["Une femme atteinte transmet à tous ses enfants","Un homme atteint transmet à ses filles","C'est un mode dominant","Les enfants atteints peuvent avoir des sévérités différentes","On parle d'hérédité cytoplasmique ou non conventionnelle"],a:[0,3,4],
  x:["Les mitochondries viennent de l'ovocyte.","Les mitochondries du spermatozoïde sont éliminées.","Le cours insiste : ce n'est pas un mode dominant (hérédité non mendélienne).","Hétéroplasmie : la proportion d'ADNmt muté varie d'un enfant à l'autre.","L'ADN est dans le cytoplasme et l'hérédité ne suit pas Mendel."],
  n:"Hérédité mitochondriale",p:"Appeler « dominant » une transmission maternelle à tous les enfants.",r:"Mère atteinte → tous ses enfants ; père atteint → aucun."},
 {id:"hx22",l:2,src:SRC_ENT,k:"sexe-influence",q:"Calvitie : un homme Bb épouse une femme Bb.",
  o:["L'homme est chauve","La femme est chauve","Leurs fils sont chauves avec une probabilité de 3/4","Leurs filles sont chauves avec une probabilité de 1/4","Le gène est lié à l'X"],a:[0,2,3],
  x:["B est dominant chez l'homme.","B est récessif chez la femme : il faut BB.","BB + Bb = 1/4 + 1/2.","Seulement BB.","Caractère autosomique influencé par le sexe."],
  n:"Caractère influencé par le sexe",p:"Confondre « influencé par le sexe » et « lié au sexe ».",r:"Même génotype, phénotype différent selon le sexe : gène autosomique."},
 {id:"hx23",l:3,src:SRC_ENT,k:"conductrice",q:"Une femme saine a un frère et un oncle maternel hémophiles ; ses parents sont sains ; son mari est sain.",
  o:["Sa mère est conductrice obligatoire","Elle est conductrice avec une probabilité de 1/2","Le risque qu'un de ses fils soit atteint est 1/4","Le risque pour un enfant de sexe inconnu est 1/8","Son père est porteur sain"],a:[0,1,2,3],
  x:["Mère d'un garçon atteint, et sœur d'un homme atteint.","Fille d'une conductrice.","1/2 (elle conductrice) × 1/2 (le fils reçoit Xᵃ).","1/2 × 1/4.","Un homme sain est XᴬY : il ne peut pas porter Xᵃ."],
  n:"Conductrice obligatoire et potentielle",p:"Imaginer un homme « porteur sain » d'une maladie liée à l'X.",r:"Un homme est soit atteint (XᵃY), soit sain non porteur (XᴬY)."},
 {id:"hx24",l:2,src:SRC_ENT,k:"consang",q:"La consanguinité :",
  o:["Augmente la fréquence de l'allèle dans la population","Augmente la proportion d'homozygotes","Pour des cousins germains, F = 1/16","Augmente surtout le risque des maladies dominantes","Rompt une condition de Hardy-Weinberg"],a:[1,2,4],
  x:["Elle change la répartition des génotypes, pas p et q.","Deux copies d'un même allèle ancestral.","Valeur du cours.","Elle révèle les récessifs.","Elle rompt la panmixie (unions au hasard)."],
  n:"Consanguinité",p:"Croire que la consanguinité crée des allèles ou change p et q.",r:"Consanguinité : plus d'homozygotes, p et q inchangés, récessifs révélés."},
 {id:"hx25",l:1,src:SRC_ENT,k:"2/3",q:"Une fille est atteinte ; ses deux parents sont sains.",
  o:["Cela exclut l'autosomique dominant (pénétrance complète)","Cela exclut le récessif lié à l'X","Cela exclut l'autosomique récessif","En autosomique récessif, ses parents sont Aa obligatoires","Son frère sain est porteur avec une probabilité de 1/2"],a:[0,1,3],
  x:["Elle n'a pas de parent atteint.","Son père serait atteint.","C'est le cas typique de l'autosomique récessif.","Elle a reçu a de chacun.","Frère sain d'une atteinte : 2/3."],
  n:"Exclure des modes à partir d'un seul individu",p:"Oublier le 2/3.",r:"Fille atteinte de père sain ⇒ autosomique récessif."},
 {id:"hx26",l:3,src:SRC_ENT,k:"X-pere-fils",q:"Un homme atteint d'une maladie récessive liée à l'X épouse une femme non conductrice. Parmi les propositions suivantes, lesquelles sont exactes ?",
  o:["Chacun de leurs fils a 1/2 de risque d'être atteint","Leurs filles sont conductrices avec une probabilité de 1/2","Un de leurs fils peut transmettre la maladie à ses propres fils","Leurs filles sont atteintes","Le risque pour un enfant de sexe inconnu d'être atteint est 1/4"],a:[],
  x:["Ses fils reçoivent son Y : risque 0.","Toutes ses filles reçoivent son Xᵃ : conductrices avec certitude (1), pas 1/2.","Ses fils sont XᴬY : ils ne portent pas l'allèle.","Les filles sont XᴬXᵃ : conductrices mais saines.","Aucun enfant n'est atteint : 0. 1/4 serait le risque d'une conductrice × homme sain."],
  n:"Transmission d'un homme atteint",p:"Question où toutes les propositions sont fausses : ne pas cocher « au hasard » pour éviter une copie vide.",r:"Si aucune proposition n'est juste, ne coche rien."},
 {id:"hx27",l:2,src:SRC_ENT,k:"neomut",q:"Mosaïque germinale, néomutation et chimère :",
  o:["La mosaïque germinale peut expliquer plusieurs enfants atteints d'une maladie dominante nés de parents sains","Une chimère provient de deux zygotes","Une mosaïque provient de deux zygotes fusionnés","La néomutation explique en général un atteint isolé dans la famille","Le chimérisme est l'une des exceptions de l'autosomique dominant vues en cours"],a:[0,1,3],
  x:["Un parent sain porte la mutation dans une partie de ses cellules germinales : il peut la transmettre plusieurs fois.","Deux zygotes fusionnés en un embryon (exemple : DSD 46,XX/46,XY).","Une mosaïque vient d'un seul zygote ; deux lignées apparaissent par un accident de mitose.","Mutation apparue dans un gamète : événement isolé, risque faible pour la fratrie.","Les exceptions du dominant sont la pénétrance incomplète, la néomutation et la mosaïque germinale ; la chimère relève des DSD."],
  n:"Exceptions du dominant ; mosaïque et chimère",p:"Confondre mosaïque germinale et chimère.",r:"Mosaïque = un zygote ; chimère = deux zygotes."},
 {id:"hx28",l:2,src:SRC_ENT,k:"haplo",q:"Pourquoi l'hétérozygote Aa est-il sain dans la phénylcétonurie ?",
  o:["L'allèle A produit environ 50 % de phénylalanine hydroxylase, ce qui suffit","L'allèle a est inactivé par l'allèle A","Une enzyme est un catalyseur : une quantité réduite suffit à maintenir le flux","Au niveau biochimique, Aa se distingue quand même de AA","La maladie est due à un excès d'enzyme"],a:[0,2,3],
  x:["Haplosuffisance : une seule copie fonctionnelle suffit.","Les deux allèles sont exprimés ; a donne simplement une enzyme non fonctionnelle.","Une enzyme n'est pas consommée, et la cellule en a une marge de sécurité.","Activités 100 / 50 / 0 % : codominance au niveau enzymatique (galactosémie au TD).","C'est un déficit : la phénylalanine s'accumule faute de PAH."],
  n:"Pourquoi les maladies enzymatiques sont récessives",p:"Croire que l'allèle dominant « éteint » l'allèle récessif.",r:"Haplosuffisance : 50 % d'enzyme suffit, d'où le phénotype récessif."},
 {id:"hx29",l:2,src:SRC_ENT,k:"AD-preuve",q:"Transmission verticale et horizontale :",
  o:["La transmission verticale est typique du dominant","La transmission horizontale correspond à des atteints regroupés dans une fratrie née de parents sains","« Toute la famille est atteinte » prouve le dominant","Deux parents atteints avec un enfant sain prouvent le dominant","Un saut de génération n'est compatible avec le dominant qu'en cas de pénétrance incomplète"],a:[0,1,3,4],
  x:["Tout porteur est malade : la maladie apparaît à chaque génération.","Le récessif se révèle quand deux porteurs ont des enfants : les atteints sont frères et sœurs.","aa × aa donne aussi 100 % d'atteints : il faut chercher ailleurs un atteint né de parents sains.","Aa × Aa → 1/4 aa sains ; impossible en récessif (aa × aa).","Sinon, chaque atteint a un parent atteint, sans saut."],
  n:"Lire la forme d'un arbre",p:"Conclure au dominant parce que beaucoup de personnes sont atteintes.",r:"Vertical = dominant ; horizontal = récessif ; l'argument décisif reste un individu précis."}
];
HUM_BANK.forEach(q=>{ q.c="hum"; if(!q.e) q.e=(q.r||"")+(q.p?" Piège : "+q.p:""); QCM.push(q); });

/* ---------- TD 1 : corrections alignées sur celles du prof ---------- */
(function(){
  const td=TD.find(t=>t.id==="tdgh"); if(!td) return;
  const Q=n=>td.qs.find(q=>q.n===n);
  const det=(t,a)=>`<details style="margin-top:8px"><summary><b>Variante plus difficile</b></summary><p>${t}</p><p><b>Réponse :</b> ${a}</p></details>`;
  const err=t=>`<p><b>Erreur fréquente :</b> ${t}</p>`;
  const q2=Q("2"); if(q2) q2.sol=`<p><b>Correction du prof : autosomique dominant, avec un phénomène de pénétrance incomplète.</b></p>
<p><b>Ce qui fait hésiter :</b> IV2 est atteinte alors que ses parents III2 et III3 sont sains. Pris isolément, cet argument fait penser au récessif.</p>
<p><b>Pourquoi le prof retient le dominant :</b></p><ul><li>Transmission verticale : I2 → II2 et II5 ; II5 → III5 → IV4. Tous les autres atteints ont un parent atteint.</li><li>Les deux sexes sont atteints.</li><li>La maladie est rare : en récessif, il faudrait que les conjoints extérieurs (II1, II6, III3, III6) soient porteurs, ce qui est très improbable.</li><li>Le seul « trou » s'explique si III2, fils de l'atteint II2, a reçu l'allèle sans l'exprimer : c'est la <b>pénétrance incomplète</b>.</li></ul>
<p><b>Pas lié à l'X :</b> l'allèle passe du père II2 à son fils III2 (transmission père → fils).</p>
<table><tr><th>Individu</th><th>Génotype (notation du prof)</th><th>Justification</th></tr><tr><td>I2</td><td>AA⁺</td><td>Atteinte ; maladie rare, donc hétérozygote</td></tr><tr><td>II3</td><td>AA⁺ ou A⁺A⁺</td><td>Saine, fille d'une atteinte : elle peut être un porteur non pénétrant, on ne peut pas trancher</td></tr><tr><td>III2</td><td>AA⁺</td><td>Sain, mais il a transmis l'allèle à IV2 : porteur non pénétrant</td></tr></table>
<p class="note">A = allèle muté (dominant), A⁺ = allèle sauvage. Une version précédente de ce corrigé concluait « autosomique récessif » : c'est la conclusion du prof qui compte.</p>`
    +err("conclure « récessif » sur un seul atteint né de parents sains, sans regarder le reste de l'arbre.")
    +det("Si la pénétrance est de 80 %, quel est le risque que le prochain enfant de III2 × III3 soit atteint ?","III2 est AA⁺, III3 A⁺A⁺ : l'enfant reçoit A avec 1/2 et l'exprime avec 0,8, soit <b>0,4</b>.");
  const q8=Q("8d"); if(q8) q8.sol=`<table><tr><th>Couple</th><th>P(père Aa)</th><th>P(mère Aa)</th><th>Risque</th></tr>
<tr><td>II1 × II2</td><td>1 (obligatoire)</td><td>1 (obligatoire)</td><td>1/4</td></tr>
<tr><td>II3 × II4</td><td><b>38/75</b> (calcul du prof)</td><td>1/25</td><td>38/75 × 1/25 × 1/4 ≈ <b>1/197</b></td></tr>
<tr><td>II5 × II6</td><td>1/25</td><td>1/25</td><td>1/2500</td></tr></table>
<p><b>Le calcul fin du prof pour II3</b> (frère de II2, porteuse obligatoire) :</p><ol><li>II2 est porteuse : au moins un de ses parents I1, I2 est hétérozygote.</li><li>L'autre parent est hétérozygote avec 2pq = 1/25, ou homozygote normal avec 24/25.</li><li>Si les deux sont hétérozygotes, II3 sain est porteur avec 2/3 ; si un seul l'est, avec 1/2.</li><li>P(II3 Aa) = 1/25 × 2/3 + 24/25 × 1/2 = 2/75 + 36/75 = <b>38/75</b>.</li></ol>
<p>II5 × II6 : population générale, pas de lien de parenté avec un malade.</p>`
    +err("donner 2/3 à II3 : il est le frère d'une porteuse, pas d'un atteint. Ou confondre 1/625 (couples à risque) et 1/2500 (enfant atteint).")
    +det("Si on arrondit 38/75 à 1/2, quel risque obtient-on pour II3 × II4 ?","1/2 × 1/25 × 1/4 = <b>1/200</b>. Les deux réponses sont proches ; si un QCM propose 1/197, c'est le calcul du prof qui est attendu.");
  ["3a","3b"].forEach(n=>{ const q=Q(n); if(q) q.sol+=`<p class="note">Notation du prof : Xᴬ = allèle muté dominant, Xᴬ⁺ = allèle sauvage (par exemple V4 = Xᴬ⁺Y, V8 = Xᴬ⁺Xᴬ⁺).</p>`; });
  const add={
   "1c":[ "oublier que 11 est Aa obligatoire parce que sa mère 4 est aa.","Si 11 et 12 n'avaient encore aucun enfant, quel serait leur risque ?","11 est Aa (mère aa) ; 12 est la fille de 5, frère sain de 4 (2/3) : 2/3 × 1/2 = 1/3 ; risque = 1 × 1/3 × 1/4 = <b>1/12</b>."],
   "3b":[ "donner 1/2 d'atteints pour V1 × V9 en oubliant que toutes les filles reçoivent le Xᴬ du père.","Pour V1 × V9, quelle proportion des filles est homozygote XᴬXᴬ ?","<b>1/2</b> (elles reçoivent toutes Xᴬ du père, et Xᴬ de la mère une fois sur deux)."],
   "7b":[ "prendre 1/63 pour la fréquence de l'allèle q.","III1, fils de II1 × II2 (II2 sœur saine de l'atteint II3), épouse une femme de la population : risque ?","III1 : 2/3 × 1/2 = 1/3 ; risque = 1/3 × 1/63 × 1/4 = <b>1/756</b>."],
   "9":[ "donner 2/3 à C, demi-frère de A : il n'a qu'un parent commun avec elle.","Si B et C avaient un enfant ensemble ?","2/3 × 1/2 × 1/4 = <b>1/12</b>."],
   "10b":[ "donner un risque à IV10 par son père sain.","IV1 a un premier fils hémophile : que devient son risque ?","Elle devient conductrice obligatoire : <b>1/4</b> pour un enfant, 1/2 pour un garçon."],
   "11":[ "croire III2 à risque parce que son père est le frère d'une conductrice.","Risque que le couple III1 × III5 ait une fille atteinte ?","<b>0</b> : le père III1 est sain, toute fille reçoit son Xᴬ."],
   "5b":[ "penser au lien à l'X parce que seuls des garçons sont atteints : un homme à 50 % d'activité l'exclut.","Roger (100 %) épouse une porteuse : risque pour leur enfant ?","<b>0</b> : Roger est GG."],
   "6":[ "croire que la fille d'Ayoub peut être non conductrice.","Hajar (XᵈXᵈ) a une fille avec un homme normal : son génotype ?","XᴰXᵈ : <b>conductrice obligatoire</b>, vision normale."]
  };
  Object.entries(add).forEach(([n,[e,v,a]])=>{ const q=Q(n); if(q) q.sol+=err(e)+det(v,a); });
})();

/* ---------- Nouveaux TD : sujets d'examen corrigés par le prof ---------- */
TD.push({id:"tdghx",t:"Génétique humaine · Sujets d'examen (corrigés en séance)",c:"hum",qs:[
 {n:"A",m:"pedrisk",k:"calc",fig:PRF("p2"),q:"On considère une maladie qui se transmet selon le mode autosomique récessif. La probabilité pour qu'un individu pris au hasard dans la population soit hétérozygote pour le gène considéré est de 2 %.\n1) Quelle est la probabilité pour un couple pris au hasard dans la population d'avoir un enfant atteint ?\n2) Quelle est la probabilité pour le couple II2 × II5 d'avoir un troisième enfant atteint (III3) ?\n3) Quelle est la probabilité pour le couple II8 × II9 d'avoir un enfant atteint (III4) ?",
  sol:`<p><b>Méthode :</b> pour chaque parent, chercher s'il est porteur obligatoire, frère ou sœur sain(e) d'un atteint (2/3), ou extérieur (fréquence de la population) ; multiplier, puis × 1/4.</p>
<table><tr><th>Question</th><th>Raisonnement</th><th>Résultat</th></tr><tr><td>1</td><td>2 % = 1/50 pour chacun : 1/50 × 1/50 × 1/4</td><td><b>1/10 000</b></td></tr><tr><td>2</td><td>II2 sœur saine de II3 atteint : 2/3 ; II5 frère sain de II7 atteinte : 2/3 ; 2/3 × 2/3 × 1/4</td><td><b>1/9</b></td></tr><tr><td>3</td><td>II8 frère sain de II7 : 2/3 ; II9 population : 1/50 ; 2/3 × 1/50 × 1/4</td><td><b>1/300</b></td></tr></table>
<p><b>Erreurs fréquentes :</b> donner 1/2 au lieu de 2/3 ; donner 2/3 à II9, qui est extérieure ; croire que « troisième enfant » change le calcul (chaque grossesse est indépendante).</p>
<p class="small muted">Arbre lu sur une photo floue : vérifie la numérotation sur ta feuille.</p>
<details style="margin-top:8px"><summary><b>Variante plus difficile</b></summary><p>Si le couple II2 × II5 avait déjà un enfant atteint, quel serait le risque pour III3 ?</p><p><b>Réponse :</b> les deux deviennent hétérozygotes obligatoires : <b>1/4</b>.</p></details>`},
 {n:"B1",m:"pedmode",k:"log",fig:PRF("tard"),q:"Voici l'arbre généalogique d'une famille présentant une maladie génétique dont les symptômes apparaissent vers 40 ans.\nQuel est le déterminisme génétique de cette maladie ? Justifier.",
  sol:`<p><b>Autosomique dominant, à début tardif</b> (type chorée de Huntington).</p><ul><li><b>Dominant :</b> chaque atteint a un parent atteint (8 et 9 ← 2 ; 12 ← 6 ; 15 ← 9 ; 17 ← 12) ; transmission verticale ; deux sexes atteints. En récessif, les conjoints extérieurs 1, 5, 10 et 11 devraient tous être porteurs d'un allèle rare.</li><li><b>Pas dominant lié à l'X :</b> l'homme atteint 6 a une fille saine, 13.</li><li><b>Pas récessif lié à l'X :</b> la femme atteinte 2 a un fils sain, 7.</li><li><b>Pas mitochondrial :</b> l'homme 6 transmet à sa fille 12. <b>Pas lié à l'Y :</b> des femmes sont atteintes.</li></ul>
<p><b>Erreur fréquente :</b> oublier que les jeunes sains (22, 23, 21) ne renseignent pas : la maladie n'apparaît que vers 40 ans.</p>`},
 {n:"B2",m:"pedrisk",k:"calc",q:"Le garçon (n° 22) âgé de 25 ans souhaite savoir s'il risque de développer cette maladie. Si oui, calculer ce risque.",
  sol:`<p><b>Oui : 1/2.</b></p><ul><li>À 25 ans, il est sain, mais la maladie commence vers 40 ans : son état actuel ne prouve rien.</li><li>Son père 17 est atteint : Aa, il transmet A avec 1/2.</li><li>Sa mère 16 a un fils de 25 ans : elle a plus de 40 ans. Saine après 40 ans, on la considère aa.</li></ul><p><b>Erreur fréquente :</b> répondre « non, il est sain ».</p>
<details style="margin-top:8px"><summary><b>Variante plus difficile</b></summary><p>Et si sa mère 16 avait moins de 40 ans ?</p><p><b>Réponse :</b> elle serait porteuse avec 1/2 (fille de 9 atteinte). P(22 ne reçoit A d'aucun parent) = 1/2 × (1/2 × 1 + 1/2 × 1/2) = 3/8 ; risque = 1 − 3/8 = <b>5/8</b>.</p></details>`},
 {n:"B3",m:"pedrisk",k:"calc",q:"Quel est le risque que le garçon n° 23 développe la maladie, sachant que son père est âgé de 25 ans et que la fréquence de l'allèle délétère dans la population est de 1/50 ?",
  sol:`<p><b>Réponse la plus probable : 1/50.</b></p><ul><li><b>Côté mère :</b> 20 est la fille de 13, saine et assez âgée pour être grand-mère : 13 est aa, et ne transmet rien.</li><li><b>Côté père :</b> 21 vient de la population et n'a que 25 ans : on ne peut pas l'exclure. P(21 porteur) = 2pq ≈ 2 × 1/50 = 1/25.</li><li>Risque = 1/25 × 1/2 = <b>1/50</b>, c'est-à-dire q : un gamète pris au hasard porte l'allèle avec la probabilité q.</li></ul>
<p class="note">La correction écrite du prof pour cette question n'est pas dans tes photos. Si on tient compte aussi de la mère 20 (jeune, dont le père 14 vient de la population), on ajoute environ 1/100. L'énoncé insiste sur l'âge du père : 1/50 est la réponse attendue la plus probable.</p>`}
]});

TD.push({id:"td5x",t:"Génétique quantitative · Exercice d'examen : Roxy et Roxane",c:"quanti",qs:[
 {n:"a",m:"ngenes",k:"calc",q:"Roxy et Roxane sont respectivement chien et chienne, croisés entre eux. La queue de Roxy mesure 6 cm, celle de Roxane 30 cm. Les chiens de la F1 ont tous une queue de 18 cm. Croisés entre eux, les F1 donnent de très nombreux chiens dont la queue varie entre 6 et 30 cm ; la plupart ont 18 cm, 1/64 ont 6 cm et 1/64 ont 30 cm.\na) Expliquer le type d'hérédité de la taille de la queue et préciser le nombre de gènes impliqués.",
  sol:`<p>Caractère étudié : taille de la queue, de 6 à 30 cm, <b>variation continue</b> → <b>caractère quantitatif à déterminisme polygénique</b>, avec des allèles contribuant de manière additive.</p><p>Nombre de gènes : 1/64 des F2 a l'un des phénotypes extrêmes : (1/4)ⁿ = 1/64 → 4ⁿ = 64 → <b>n = 3</b>.</p><p><b>Erreur fréquente :</b> additionner les deux extrêmes (1/64 + 1/64) avant de chercher n : (1/4)ⁿ correspond à <b>un</b> extrême.</p>`},
 {n:"b",m:"ngenes",k:"calc",q:"b) En admettant que la taille de la queue est déterminée par des gènes à effet additif et égal, déterminer la contribution relative de chaque allèle additif.",
  sol:`<p>Variation entre les deux phénotypes extrêmes : 30 − 6 = 24 cm. 6 allèles additifs potentiels (AABBCC) → contribution de chacun = 24/6 = <b>4 cm</b>. Hauteur de base : 6 cm (aabbcc).</p><p><b>Erreur fréquente :</b> diviser par 3 (gènes) au lieu de 6 (allèles additifs).</p>`},
 {n:"c",m:"ngenes",k:"calc",q:"c) Donner les génotypes de Roxy et Roxane et celui de leurs descendants ayant une queue de 18 cm.",
  sol:`<p>Roxy (6 cm) <b>aabbcc</b> × Roxane (30 cm) <b>AABBCC</b> → F1 <b>AaBbCc</b> (18 cm = 6 + 3 × 4).</p>`},
 {n:"d",m:"f2",k:"calc",q:"d) Un des chiens de la F1 ayant une queue de 18 cm est croisé avec une chienne de la F2 ayant une queue de 6 cm. Réaliser un tableau de croisement et déduire les fréquences des génotypes et des phénotypes attendus dans leur descendance.",
  sol:`<p>F1 AaBbCc × aabbcc. Le chien F1 produit 8 types de gamètes équiprobables (1/8 chacun) ; la chienne un seul type (abc).</p><table><tr><th>Gamètes du F1</th><th>Allèles additifs</th><th>Descendants</th><th>Taille</th></tr><tr><td>ABC</td><td>3</td><td>1/8 AaBbCc</td><td>6 + 3 × 4 = 18 cm</td></tr><tr><td>ABc, AbC, aBC</td><td>2</td><td>3/8</td><td>6 + 2 × 4 = 14 cm</td></tr><tr><td>Abc, aBc, abC</td><td>1</td><td>3/8</td><td>6 + 4 = 10 cm</td></tr><tr><td>abc</td><td>0</td><td>1/8 aabbcc</td><td>6 cm</td></tr></table><p><b>Bilan :</b> 1/8 [18] ; 3/8 [14] ; 3/8 [10] ; 1/8 [6].</p><p><b>Erreur fréquente :</b> confondre ce croisement-test (4 classes, 1-3-3-1) avec un F1 × F1 (2n + 1 = 7 classes).</p>`}
]});

/* ---------- Diagnostic du module ---------- */
const AUDIT = [
 {c:["hum"],t:"Génétique humaine (Pr Malki)",td:["tdgh","tdghc","tdghx"],pr:1,pt:"Très probable",why:"TD 1, exercices faits en cours, séance de correction de QCM d'examens précédents et une question de génétique humaine au rattrapage 2024-2025.",
  ind:["Reconnaître AR, AD, X récessif, X dominant avec l'argument qui exclut chaque mode","Génotypes obligatoires : parents et enfants d'un atteint (AR), filles d'un homme atteint (X)","Règle des 2/3, conjoint de la population (2pq donné), facteur 1/4","Hardy-Weinberg appliqué : q² → q → 2pq"],
  imp:["Exceptions du dominant : pénétrance incomplète, néomutation, mosaïque germinale","Conductrice obligatoire ou potentielle ; aucun risque par un homme sain","Lié à l'Y, mitochondrial, influencé par le sexe (calvitie)","Maladie à début tardif ; homme hétérozygote ⇒ gène autosomique"],
  adv:["Calcul fin du prof pour le frère d'un porteur (38/75)","Jumeaux dizygotes (7/16)","Fréquences liées à l'X : q chez l'homme, q² chez la femme","DSD et symboles particuliers"],
  gap:"La correction écrite de la question sur le garçon 23 (maladie tardive) manque ; la photo de l'exercice à 2 % est floue."},
 {c:["pop"],t:"Génétique des populations (Pr Malki)",td:["tdpop"],pr:2,pt:"Probable",why:"TD 4 du même professeur ; Hardy-Weinberg revient aussi dans les calculs de risque de génétique humaine.",
  ind:["Conditions de Hardy-Weinberg ; codominance (comptage direct) ou dominance (q = √f[aa])","χ² sur effectifs, ddl = classes − 1 − paramètres (H-W : 1, seuil 3,84)","Gène lié à l'X : mâles q, femelles q²"],
  imp:["Consanguinité : F, déficit en hétérozygotes, p et q inchangés","Sélection : w, s, W̄ ; avantage de l'hétérozygote (drépanocytose)","Dérive, migration, mutation"],
  adv:["ABO : r = √[O]","Sélection sur plusieurs générations","Effet fondateur, goulot d'étranglement"],
  gap:"Aucun QCM d'examen de cette partie dans les photos : la formulation du prof reste à découvrir."},
 {c:["quanti"],t:"Génétique quantitative",td:["td5","td5x"],pr:1,pt:"Très probable",why:"TD 5 et exercice Roxy et Roxane corrigé par le prof pendant la séance de révision d'examen.",
  ind:["Caractère quantitatif : polygénique + milieu, variation continue, loi normale","Nombre de gènes : (1/4)ⁿ pour un extrême, 2n + 1 classes","Contribution relative d'un allèle additif et prédiction des phénotypes","V_P = V_G + V_E ; V_E du prof = [(V_P1 + V_P2)/2 + V_F1]/2"],
  imp:["H² = V_G/V_P et h² = V_A/V_P : pourquoi deux sens","R = h²S ; S = iσ_P","Croisement-test F1 × parent récessif : 1-3-3-1"],
  adv:["Castle-Wright","Degré de dominance d/a","Hétérosis et dépression de consanguinité"],
  gap:"Corrigé : le site utilise désormais la formule de V_E du prof partout ; le triangle de Pascal, que le prof n'utilise pas, n'est plus présenté comme méthode."},
 {c:["adn","types","mecas"],t:"Mutations et mutagènes",td:["td2"],pr:2,pt:"Probable",why:"TD 2 corrigé ; questions classiques de spécificité des mutagènes.",
  ind:["Transition ou transversion ; substitution ou décalage du cadre","Faux-sens, non-sens, silencieuse ; réversion ou suppression","Spécificité des mutagènes (HNO₂, HA, EMS, 5-BU, 2-AP, acridines, UV, aflatoxine)"],
  imp:["Tautomérie, désamination, dépurination, oxydation (8-oxo-dG)","Test d'Ames","Raisonner sur la paire d'ADN, pas sur l'ARNm"],
  adv:["Points chauds (5-méthylC)","Mutagène incapable de faire revenir un mutant donné (TD 2 Q3)"],gap:""},
 {c:["repar"],t:"Réparation de l'ADN",td:["td3"],pr:2,pt:"Probable",why:"TD 3 corrigé.",
  ind:["Quel système pour quelle lésion","MMR : Dam (A de GATC), MutS → MutL → MutH coupe le brin non méthylé","BER : glycosylase → site AP → endonucléase AP → Pol I → ligase","NER (UvrABC) ; photoréactivation (réparation directe)"],
  imp:["SOS : RecA, LexA, synthèse infidèle","Maladies : XP (NER), HNPCC (MMR), BRCA, Fanconi","Système GO : MutM, MutY"],
  adv:["VSP (Vsr, Dcm)","Effet synergique de deux défauts de réparation"],gap:""},
 {c:["cyto"],t:"Cytogénétique (Pr Bousfiha)",td:["tdcy1","tdcy2","tdcy3","tdcy4","tdcy5"],pr:2,pt:"Probable",why:"Partie évaluée à l'examen (confirmé). Cours et QCM d'amphi du Pr Bousfiha, 5 séries d'exercices.",
  ind:["Caryotype : étapes, bandes, IC, groupes A à G","Lire et écrire une formule ISCN","Anomalies de nombre et de structure"],
  imp:["FISH ou CGH : ce que chacune voit et ne voit pas","Translocation robertsonienne : 45 équilibré, trisomie 21 à 46 chromosomes","Risque pour la descendance d'un porteur équilibré"],
  adv:["Isochromosomes, mosaïques","Résolutions en Mb"],gap:""},
 {c:["evo"],t:"Génétique évolutive (Pr Rhouda)",td:[],pr:2,pt:"Probable (sans TD)",why:"Partie évaluée à l'examen (confirmé), mais sans TD : attends-toi à des QCM de connaissance et de réflexion sur le cours du Pr Rhouda.",
  ind:["Lamarck ou Darwin (la girafe) ; théorie synthétique","Mécanismes : variation, transmission, fixation (sélection, dérive)","L'antibiotique sélectionne la résistance, il ne la crée pas"],
  imp:["Types de sélection ; sélection sexuelle et de parentèle","Arguments en faveur de l'évolution","Spéciation"],
  adv:["Questions de réflexion du prof","Caractères acquis et épigénétique"],
  gap:"Aucun TD ni QCM du prof : les QCM de cette partie dans le site sont construits à partir du cours, pas tirés d'examens."},
 {c:["bioinfo"],t:"Initiation à la bioinformatique (Pr Bouqdayr)",td:[],pr:2,pt:"Probable (sans TD)",why:"Partie évaluée à l'examen (confirmé), sans TD : les QCM porteront sur les définitions, les formats, l'homologie, le score d'alignement et BLAST.",
  ind:["Définitions, formats FASTA, FASTQ, GenBank","Homologie (binaire) ou identité/similarité ; orthologue ou paralogue","Score d'alignement, BLAST, E-value"],
  imp:["Programmes BLAST (blastn, blastp, blastx, tblastn)","Bases de données"],adv:["Frise historique"],gap:""},
 {c:["expr","cell","stats"],t:"Prérequis : bases moléculaires, cycle cellulaire, statistique",td:[],pr:3,pt:"Prérequis",why:"Pas évalués seuls a priori, mais indispensables pour raisonner (méiose, probabilités, χ²).",
  ind:["Méiose et brassages","Règles des probabilités (« et », « ou », « au moins un »)","Code génétique et sens 5'→3'"],imp:["χ²","Mosaïque et chimère"],adv:[],gap:""}
];
const PREP_STEPS=[["A","Comprendre"],["B","Connaissances"],["C","Pièges"],["D","TD refaits seul"],["E","QCM ≥ 85 %"],["F","Oral ou examen ciblé"]];
const KLAB={"2/3":"Règle des 2/3 et conjoint de la population","porteur-enfant":"Porteurs obligatoires (parents et enfants d'un atteint)","risque-pop":"Risque famille × population (facteur 1/4)","hemizygote":"Hémizygotie de l'homme","tardif":"Maladie à début tardif","penetrance":"Pénétrance incomplète","XD":"Dominant lié à l'X","X-homme-sain":"Le risque lié à l'X ne passe pas par un homme sain","X-pere-fils":"Transmission d'un homme atteint (lié à l'X)","q-2pq":"q, q² et 2pq","conductrice":"Conductrice obligatoire ou potentielle","AD-preuve":"Preuve du dominant","neomut":"Néomutation, mosaïque germinale, chimère","mito":"Hérédité mitochondriale","sexe-influence":"Caractère influencé par le sexe","consang":"Consanguinité","haplo":"Haplosuffisance","AR-signes":"Signes de l'autosomique récessif","proba":"Calculs de probabilité","exclure":"Exclure un mode"};
function failedTags(){ const s={}; QCM.forEach(q=>{ const r=ST.q[q.id]; if(q.k && r && !r.last) s[q.k]=(s[q.k]||0)+1; }); return s; }
function bankStats(cid){ const qs=QCM.filter(q=>q.c===cid && q.x); let seen=0,ok=0; qs.forEach(q=>{const r=ST.q[q.id]; if(r){seen++; if(r.last) ok++;}}); return {n:qs.length,seen,ok}; }
function startBank(cid, onlyErr){ TRAIN.chapters=new Set(Array.isArray(cid)?cid:[cid]); TRAIN.levels=new Set([1,2,3]); TRAIN.bank=true; TRAIN.onlyErr=!!onlyErr; TRAIN.n=10; TRAIN.sub="qcm"; TRAIN.autostart=true; go("entrainement-qcm"); }

VIEWS.prep = (app) => {
  ST.prep = ST.prep || {};
  const fails=failedTags(), fk=Object.entries(fails).sort((a,b)=>b[1]-a[1]);
  const hs=bankStats("hum");
  const tdLink=id=>{ const t=TD.find(x=>x.id===id); return t?`<a href="#td-${id}">${esc(t.t.replace(/^.*· /,""))}</a> (${t.qs.length})`:""; };
  const chStats=cs=>{ let n=0,ok=0; cs.forEach(c=>{ const s=chapterStats(c); n+=s.total; ok+=s.ok; }); return n?Math.round(ok/n*100):0; };
  app.innerHTML = `<div class="stack">
  <div><span class="eyebrow">Objectif 20/20</span><h2>Préparation à l'examen</h2><p class="muted" style="max-width:72ch;margin:0">Le diagnostic de tout le module, le parcours chapitre par chapitre et ta progression. Chaque QCM de la banque d'examen est corrigé proposition par proposition : pourquoi chaque réponse est vraie ou fausse, la notion évaluée, le piège et la règle à retenir.</p></div>

  <div class="panel stack" style="border-left:4px solid var(--bad)"><span class="eyebrow">Chapitre en cours</span><h3 style="margin:0">1. Génétique humaine</h3>
   <div class="row small" style="gap:10px"><span>Banque d'examen : <b>${hs.ok}/${hs.n}</b> réussis (${hs.seen} faits)</span><span class="bar" style="flex:1;min-width:80px"><i style="width:${hs.n?hs.ok/hs.n*100:0}%"></i></span></div>
   <ol class="small" style="margin:0;padding-left:1.2em">
    <li><b>Comprendre</b> : <a href="#cours-hum">le cours</a>, sections 3 à 5 et 10 à 12 en priorité.</li>
    <li><b>Connaissances</b> : <a href="#methodes-pedmode">méthode « mode de transmission »</a>, <a href="#methodes-pedrisk">méthode « calcul de risque »</a>, flashcards du chapitre.</li>
    <li><b>Pièges</b> : la liste ci-dessous, à relire avant chaque série.</li>
    <li><b>TD</b> : ${tdLink("tdgh")}, ${tdLink("tdghc")}, ${tdLink("tdghx")}. Écris ta réponse avant d'ouvrir la correction.</li>
    <li><b>QCM</b> : séries de 10 jusqu'à 85 % de réussite sur la banque d'examen.</li>
    <li><b>Vérifier</b> : <a href="#oral">oral avec Claude</a> ou examen blanc niveau 2.</li></ol>
   <div class="row"><button class="btn primary" id="bk">Série de 10 QCM d'examen (génétique humaine)</button><button class="btn" id="bke" ${Object.keys(fails).length?"":"disabled"}>Refaire mes erreurs</button><a class="btn ghost" href="#td-tdghx">Sujets d'examen corrigés</a></div>
   <details><summary class="small"><b>Les pièges qui reviennent chez ce prof</b></summary><ol class="small" style="margin:8px 0 0;padding-left:1.2em">
    <li>Pénétrance incomplète = notion du dominant ; un Aa sain en récessif est normal.</li><li>Un malade récessif est toujours aa.</li><li>Les enfants d'un atteint aa sont Aa obligatoires.</li><li>Des parents sans enfant atteint ne sont pas porteurs obligatoires.</li><li>« Quel que soit le génotype du mari » : un risque dépend toujours des deux parents.</li><li>« 1 sur 100 est porteur » = 2pq déjà donné.</li><li>Ne pas oublier le facteur 1/4.</li><li>2/3 pour le frère ou la sœur <b>sain(e) d'un atteint</b> ; ≈ 1/2 (38/75) pour celui d'un porteur.</li><li>Lié à l'X : fils d'un homme atteint → 0 ; fille d'un homme sain → non conductrice.</li><li>Maladie tardive : un jeune sain peut être porteur.</li><li>Homme hétérozygote ⇒ gène autosomique.</li></ol></details>
  </div>

  <div class="panel stack"><h3 style="margin:0">Banques d'examen par partie</h3><p class="small muted" style="margin:0">QCM corrigés proposition par proposition. Une partie sans banque n'a encore que des QCM à explication courte : elle sera ajoutée dans l'ordre du plan.</p>
   <div class="tbl"><table><tr><th>Partie</th><th>QCM détaillés</th><th>Réussis</th><th></th></tr>${AUDIT.filter(a=>a.pt!=="Prérequis").map((a,i)=>{ const qs=QCM.filter(q=>a.c.includes(q.c)&&q.x); const ok=qs.filter(q=>ST.q[q.id]&&ST.q[q.id].last).length; return `<tr><td><b>${esc(a.t)}</b></td><td class="mono">${qs.length||"à venir"}</td><td class="mono">${qs.length?ok+"/"+qs.length:"—"}</td><td>${qs.length?`<button class="btn sm" data-bank="${a.c.join(",")}">Série de 10</button>`:""}</td></tr>`; }).join("")}</table></div></div>
  <div class="panel stack" style="border-left:4px solid var(--warn)"><h3 style="margin:0">Stratégie pour un QCM en tout ou rien</h3><ul class="small" style="margin:0;padding-left:1.1em">
   <li>Une seule case de trop ou d'oubliée = <b>0 point</b> pour la question. Une proposition juste à 90 % est fausse.</li>
   <li>Juge les cinq propositions <b>une par une</b>, avec un individu ou un mécanisme précis ; ne cherche pas « la » bonne réponse.</li>
   <li>Méfie-toi des mots absolus (<i>toujours, obligatoirement, quel que soit, aucun</i>) et des propositions qui mélangent une partie juste et une partie fausse.</li>
   <li>Zéro bonne réponse est possible : ne coche pas « au hasard » pour éviter une copie vide.</li>
   <li>Pour les calculs, refais le résultat avant de cocher : un oubli du 1/4 ou du 2/3 fait tomber toute la question.</li></ul></div>
  <div class="panel stack"><h3 style="margin:0">Notions à retravailler</h3>
   ${fk.length?`<p class="small muted" style="margin:0">Calculé à partir de tes QCM ratés. Les questions qui portent sur ces notions passent en priorité dans les séries suivantes, avec d'autres formulations.</p><ul class="small" style="margin:0;padding-left:1.1em">${fk.map(([k,n])=>`<li><b>${esc(KLAB[k]||k)}</b> · ${n} erreur(s)</li>`).join("")}</ul>`:`<p class="small muted" style="margin:0">Rien pour l'instant. Après ta première série, tes notions fragiles apparaîtront ici.</p>`}
  </div>

  <div class="panel stack"><h3 style="margin:0">Diagnostic du module</h3>
   <p class="small muted" style="margin:0">Pour chaque partie : les TD disponibles, la probabilité de tomber à l'examen d'après les indices dont on dispose (pas d'après l'importance scientifique), puis ce qui est indispensable, important ou avancé.</p>
   <div class="tbl"><table><tr><th>Partie</th><th>TD</th><th>À l'examen</th><th>QCM réussis</th><th>Parcours</th></tr>
   ${AUDIT.map((a,i)=>`<tr><td><b>${esc(a.t)}</b></td><td class="small">${a.td.length?a.td.map(tdLink).join("<br>"):"<span class='muted'>aucun</span>"}</td><td><span class="proba pr${a.pr}">${esc(a.pt)}</span></td><td class="mono">${chStats(a.c)} %</td><td><div class="steps6">${PREP_STEPS.map(([k,l])=>`<label title="${esc(l)}"><input type="checkbox" data-a="${i}" data-s="${k}" ${(ST.prep[a.c[0]]||{})[k]?"checked":""}>${k}</label>`).join("")}</div></td></tr>`).join("")}</table></div>
   <p class="small muted" style="margin:0">Parcours : ${PREP_STEPS.map(([k,l])=>`<b>${k}</b> ${esc(l)}`).join(" · ")}.</p>
   ${AUDIT.map(a=>`<details class="audit"><summary>${esc(a.t)} <span class="proba pr${a.pr}">${esc(a.pt)}</span></summary><p class="small" style="margin:8px 0">${esc(a.why)}</p>
     <div class="prio"><div class="p-ind"><h4>Indispensable</h4><ul>${a.ind.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div><div class="p-imp"><h4>Important</h4><ul>${a.imp.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div><div class="p-adv"><h4>Avancé</h4><ul>${a.adv.length?a.adv.map(x=>`<li>${esc(x)}</li>`).join(""):"<li class='muted'>—</li>"}</ul></div></div>
     ${a.gap?`<p class="note" style="margin-top:10px">${esc(a.gap)}</p>`:""}
     <div class="row" style="margin-top:8px">${a.c.map(c=>`<a class="btn sm ghost" href="#cours-${c}">Cours : ${esc(SHORT[c]||c)}</a>`).join("")}</div></details>`).join("")}
  </div>

  <div class="panel stack"><h3 style="margin:0">Ce qui manque ou se contredit dans les ressources</h3><ul class="small" style="margin:0;padding-left:1.1em">
   <li><b>Confirmé :</b> examen en <b>QCM</b>, <b>1 h 30</b>, notation en <b>tout ou rien</b>, et <b>toutes les parties</b> sont évaluées. Le nombre de questions n'est pas connu : l'examen blanc « examen réel » utilise 40 QCM par défaut.</li>
   <li><b>Génétique évolutive et bioinformatique</b> n'ont pas de TD : leurs QCM dans le site sont construits sur le cours.</li>
   <li><b>V_E</b> : le site utilise maintenant partout la formule du prof, [(V_P1 + V_P2)/2 + V_F1]/2 (cours, TD 5 Q7, méthode, générateur, Mémo).</li>
   <li><b>Corrections alignées sur le prof</b> : TD 1 Q2 (l'ataxie est autosomique dominante à pénétrance incomplète, et non récessive comme le disait mon ancien corrigé) ; TD 1 Q8d (≈ 1/197 avec le calcul fin du prof, au lieu de 1/200).</li>
   <li>Photo de l'exercice à 2 % floue ; correction écrite de la question sur le garçon 23 absente.</li></ul></div>

  <div class="panel stack"><h3 style="margin:0">Plan stratégique</h3><ol class="small" style="margin:0;padding-left:1.2em">
   <li><b>Génétique humaine</b> (en cours) : parcours A → F, objectif ≥ 85 % sur la banque d'examen.</li>
   <li><b>Génétique des populations</b> : elle prolonge Hardy-Weinberg et la consanguinité.</li>
   <li><b>Génétique quantitative</b> : TD 5 + Roxy et Roxane.</li>
   <li><b>Mutations et mutagènes</b> (TD 2), puis <b>réparation</b> (TD 3).</li>
   <li><b>Cytogénétique</b> (5 séries d'exercices).</li>
   <li><b>Génétique évolutive</b> : QCM de cours et questions de réflexion.</li>
   <li><b>Bioinformatique</b> : définitions, formats, score d'alignement, BLAST.</li>
   <li><b>Examens blancs</b> : niveau 1 (consolidation), niveau 2 (examen), niveau 3 (excellence) ; refaire chaque erreur deux jours plus tard.</li></ol>
   <div class="row"><a class="btn" href="#examen">Examen blanc</a><a class="btn ghost" href="#bilan">Mon bilan</a></div></div>
  </div>`;
  $("#bk",app).onclick=()=>startBank("hum",false);
  $$("button[data-bank]",app).forEach(x=>x.onclick=()=>startBank(x.dataset.bank.split(","),false));
  $("#bke",app).onclick=()=>startBank("hum",true);
  $$("input[data-a]",app).forEach(x=>x.onchange=()=>{ const a=AUDIT[+x.dataset.a].c[0]; ST.prep[a]=ST.prep[a]||{}; if(x.checked) ST.prep[a][x.dataset.s]=1; else delete ST.prep[a][x.dataset.s]; save(); });
};

/* ---------- Examen blanc à trois niveaux ---------- */
EX.lvl = EX.lvl || 2; if(EX.real===undefined) EX.real=true; if(![20,30,40,60].includes(EX.n)) EX.n=40; else if(EX.n===20) EX.n=40;
buildExam = function(n){
  const lv=EX.lvl, nc = EX.real?0:(lv===1?Math.round(n*0.2):Math.round(n*0.3)), nq=n-nc;
  let pool;
  if (EX.real) { const parts=[["hum"],["pop"],["quanti"],["adn","types","mecas"],["repar"],["cyto"],["evo"],["bioinfo"]];
    const lvOk=q=>lv===1?q.l<=2:lv===3?q.l>=2:true;
    const per=parts.map(cs=>shuffle(QCM.filter(q=>cs.includes(q.c)&&lvOk(q))).sort((x,y)=>(y.x?1:0)-(x.x?1:0)));
    const qs=[]; let i=0; while(qs.length<n && per.some(p=>p.length)){ const p=per[i%per.length]; if(p.length) qs.push(p.shift()); i++; }
    return shuffle(qs.map(q=>({kind:"qcm",id:q.id,q}))); }
  if (lv===1) pool = shuffle(QCM.filter(q=>q.l===1)).concat(shuffle(QCM.filter(q=>q.l===2)));
  else if (lv===3) pool = shuffle(QCM.filter(q=>q.l===3 || (q.x && q.l>=2))).concat(shuffle(QCM.filter(q=>q.l===2)));
  else { const by={1:shuffle(QCM.filter(q=>q.l===1)),2:shuffle(QCM.filter(q=>q.l===2)),3:shuffle(QCM.filter(q=>q.l===3))}; const want={1:Math.round(nq*.3),3:Math.round(nq*.3)}; want[2]=nq-want[1]-want[3]; pool=[...by[1].slice(0,want[1]),...by[2].slice(0,want[2]),...by[3].slice(0,want[3])]; }
  const seen=new Set(), qs=[]; for(const q of pool){ if(qs.length>=nq) break; if(!seen.has(q.id)){ seen.add(q.id); qs.push({kind:"qcm",id:q.id,q}); } }
  const types=shuffle(Object.keys(GEN)); const cs=[]; for(let i=0;i<nc;i++){ const it=calcItem(types[i%types.length]); cs.push({kind:"calc",id:"c"+i,it}); }
  return shuffle([...qs,...cs]);
};

/* ---------- Onglet ---------- */
TABS.splice(1,0,["prep","Préparation"]);
$("#tabs").innerHTML = TABS.map(([k,l])=>`<a href="#${k}" data-t="${k}">${l}</a>`).join("");
route();
