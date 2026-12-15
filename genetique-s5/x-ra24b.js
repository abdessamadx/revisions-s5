/* ===== Rattrapage 2023/2024, version B (photos du 14 décembre 2026) : QCM 1-10 + partie II ===== */
(function(){
if(typeof QCM==="undefined"||typeof TD==="undefined") return;
const SB="Rattrapage 2023/2024, version B (photos : pages 1, 2 et 4), correction proposée";
const FIG=(f,cap)=>`<figure style="margin:.6em 0"><img src="${f}" alt="${cap}" style="width:100%;max-width:620px;height:auto;display:block;border:1px solid var(--line);border-radius:10px;background:#fff"><figcaption class="muted" style="font-size:.85em;margin-top:.3em">${cap}</figcaption></figure>`;
const byId=id=>QCM.find(q=>q.id===id);
const clone=(id,nid,num,extra)=>{ const o=byId(id); if(!o) return null;
  const q=Object.assign({},o,{id:nid,ex:"24b",src:SB,q:`(Rattrapage 2023/2024 B, Q${num}) `+o.q.replace(/^\(Rattrapage 2023\/2024, Q\d+\)\s*/,"")},extra||{}); return q; };
const B=[];
[["ra24q1",1],["ra24q2",2],["ra24q3",3],["ra24q4",4],["ra24q5",5]].forEach(([id,n])=>{ const q=clone(id,"rbq"+n,n); if(q) B.push(q); });
const q6=clone(byId("anxq6")?"anxq6":"hx1","rbq6",6); if(q6) B.push(q6);
const q7=clone("hx2","rbq7",7,{fig:FIG("ra24b-q7.jpg","Arbre de la question 7 (sujet). Sur la copie : A et C entourées, « 1/100 » pour III1 et « 1/4 » pour IV1.")}); if(q7) B.push(q7);
const q8=clone("anxq8","rbq8",8); if(q8) B.push(q8);
B.push(
 {id:"rbq9",ex:"24b",c:"cyto",l:1,src:SB,k:"technique",q:"(Rattrapage 2023/2024 B, Q9) Quelle technique utilise des sondes d'ADN marquées par fluorescence pour l'observation des anomalies chromosomiques ?",
  o:["PCR","FISH","CGH","Séquençage","Caryotype conventionnel"],a:[1],
  x:["Amplification d'ADN, pas d'observation de chromosomes.","Fluorescent In Situ Hybridization : sonde fluorescente hybridée sur chromosomes ou noyaux.","La CGH utilise aussi la fluorescence, mais elle compare deux ADN marqués (patient / témoin) hybridés ensemble : ce n'est pas « une sonde » qui cible une région. La réponse attendue est la FISH.","Lecture de la séquence.","Coloration au Giemsa, sans sonde."],
  n:"Techniques de cytogénétique",p:"Cocher la CGH parce qu'elle utilise aussi la fluorescence.",r:"Sonde fluorescente ciblée sur un chromosome = FISH ; comparaison de deux génomes = CGH."},
 {id:"rbq10",ex:"24b",c:"cyto",l:1,src:SB,k:"turner",q:"(Rattrapage 2023/2024 B, Q10) Concernant les anomalies suivantes, laquelle correspond au syndrome de Turner ?",
  o:["Trisomie 21","Trisomie 18","Monosomie gonosomique","Trisomie gonosomique","Translocation robertsonienne"],a:[2],
  x:["Syndrome de Down.","Syndrome d'Edwards.","45,X : un seul chromosome sexuel.","Ce serait 47,XXY (Klinefelter) ou 47,XXX.","Remaniement de structure entre acrocentriques."],
  n:"Syndromes",p:"Confondre Turner (45,X) et Klinefelter (47,XXY).",r:"Turner = 45,X = monosomie gonosomique."}
);
B.forEach(q=>{ q.e=q.e||((q.r||"")+(q.p?" Piège : "+q.p:"")); if(!byId(q.id)) QCM.push(q); });
window.ANX=(window.ANX||[]).concat(B);
if(/^#examen/.test(location.hash)&&typeof route==="function") setTimeout(route,0);
window.ANSUJ=(window.ANSUJ||[]).concat([{k:"24b",t:"Rattrapage 2023/2024 (version B)",d:"10 QCM (Q1-5 communes avec la version A ; la partie II est dans TD corrigés)"}]);

/* ---------- Partie II : exercices rédigés ---------- */
const POM=`<table><tr><th>Masse (g)</th><th>54</th><th>72</th><th>85</th><th>100</th><th>125</th><th>155</th><th>174</th><th>192</th><th>205</th><th>220</th><th>236</th><th>250</th><th>268</th><th>Total</th></tr>
<tr><td>F1</td><td></td><td></td><td></td><td></td><td>8</td><td>14</td><td>12</td><td>16</td><td>10</td><td></td><td></td><td></td><td></td><td>60</td></tr>
<tr><td>F2</td><td>1</td><td>0</td><td>2</td><td>2</td><td>8</td><td>12</td><td>16</td><td>13</td><td>8</td><td>4</td><td>3</td><td>0</td><td>1</td><td>70</td></tr></table>`;
TD.push({id:"tdra24b",t:"Rattrapage 2023/2024 (version B) · Partie II : sélection et pomme de terre",c:"quanti",qs:[
 {n:"II.1",m:"popsel",k:"calc",q:"Calculez les coefficients de sélection des génotypes AA, Aa et aa à partir des taux de viabilité et de fertilité.\nViabilité : AA 0,50 ; Aa 0,25 ; aa 0,05. Fertilité : AA 10 ; Aa 20 ; aa 50.",
  sol:`<p><b>Valeur sélective absolue</b> = viabilité × fertilité (il faut survivre <b>et</b> se reproduire) :</p>
<table><tr><th></th><th>AA</th><th>Aa</th><th>aa</th></tr><tr><td>viabilité × fertilité</td><td>0,50 × 10 = 5</td><td>0,25 × 20 = 5</td><td>0,05 × 50 = 2,5</td></tr>
<tr><td>w (÷ 5)</td><td>1</td><td>1</td><td>0,5</td></tr><tr><td>s = 1 − w</td><td><b>0</b></td><td><b>0</b></td><td><b>0,5</b></td></tr></table>
<p><b>Conclusion</b> : sélection contre le récessif aa (s = 0,5) ; AA et Aa ont la même aptitude (dominance de l'aptitude).</p>
<p><b>Pièges</b> : prendre la viabilité seule (w = 1 ; 0,5 ; 0,1) ou la fertilité seule (w = 0,2 ; 0,4 ; 1) ; additionner au lieu de multiplier ; diviser par le total au lieu de la meilleure valeur.</p>`},
 {n:"II.2 a",m:"var",k:"calc",q:"Deux lignées homozygotes de pomme de terre ont été croisées. Masse des tubercules en F1 et F2 (tableau). a) Calculer la variance d'échantillon puis l'écart-type pour F1 et F2.",fig:POM,
  sol:`<p><b>F1</b> (N = 60) : x̄ = (125×8 + 155×14 + 174×12 + 192×16 + 205×10)/60 = 10 380/60 = <b>173 g</b>.<br>s² = Σ nᵢ(xᵢ − x̄)² / (N − 1) = 38 996/59 ≈ <b>660,9</b> ; s ≈ <b>25,7 g</b>.</p>
<p><b>F2</b> (N = 70) : x̄ = 12 060/70 ≈ <b>172,3 g</b> ; s² ≈ 105 260/69 ≈ <b>1525,5</b> ; s ≈ <b>39,1 g</b>.</p>
<p><b>À remarquer</b> : même moyenne en F1 et F2 (effets additifs), mais variance bien plus grande en F2 (ségrégation). La copie photographiée trouve bien 660,94 et s ≈ 25 pour F1.</p>
<p class="note">« Variance d'échantillon » = diviser par <b>N − 1</b>, pas par N.</p>`},
 {n:"II.2 b",m:"ngenes",k:"calc",q:"b) Estimer le nombre de gènes impliqués dans le contrôle de ce caractère. Justifier.",
  sol:`<p>Les parents sont les phénotypes extrêmes. En F2, chaque extrême (54 g et 268 g) est représenté par <b>1 individu sur 70</b>.</p>
<p>Proportion d'un extrême = (1/4)ⁿ → (1/4)ⁿ = 1/70 → 4ⁿ = 70 → n ≈ <b>3 gènes</b> (4³ = 64).</p>
<p class="note">La copie photographiée écrit « n = 60, 1/60 ≈ 0,016 → 3 gènes » : le résultat est juste, mais le 60 est l'effectif de la <b>F1</b>. Il faut utiliser la <b>F2</b> (1/70), car c'est elle qui ségrège.</p>
<p><b>Autre indice</b> : la F1 est entièrement intermédiaire et la F2 retrouve les extrêmes parentaux, mais très rarement : déterminisme polygénique à effets additifs.</p>`},
 {n:"II.2 c",m:"herit",k:"calc",q:"c) Calculez l'héritabilité au sens large (H²) de la masse des tubercules. Justifier.",
  sol:`<p>La F1 (hybride de deux lignées homozygotes) est génétiquement homogène : toute sa variance est due au milieu → <b>V_E = V_F1 ≈ 660,9</b> (les variances des parents ne sont pas données).</p>
<p>La F2 ségrège : V_F2 = V_G + V_E → V_G = 1525,5 − 660,9 ≈ <b>864,6</b>.</p>
<p><b>H² = V_G / V_F2 = 864,6 / 1525,5 ≈ 0,57</b> (57 %) : un peu plus de la moitié de la variation de masse en F2 est d'origine génétique.</p>
<p><b>Piège</b> : diviser par V_F1 ou faire V_F1/V_F2 (ce serait la part du milieu, 0,43).</p>`}
]});
if(typeof AUDIT!=="undefined"){ const a=AUDIT.find(x=>x.c[0]==="quanti"); if(a&&a.td&&!a.td.includes("tdra24b")) a.td.push("tdra24b"); }

/* l'ancien exercice « pomme de terre (incomplet) » du TD 5 renvoie maintenant au sujet complet */
const td5=TD.find(t=>t.id==="td5"); const pq=td5&&td5.qs.find(q=>/incomplet/.test(q.n));
if(pq){ pq.n="Ex. examen (pomme de terre)"; pq.sol+=`<p><b>Mise à jour</b> : le sujet complet a été retrouvé (rattrapage 2023/2024, version B). Corrigé chiffré dans TD corrigés · « Rattrapage 2023/2024 (version B) » : V_F1 ≈ 660,9 ; V_F2 ≈ 1525,5 ; n ≈ 3 gènes ; H² ≈ 0,57.</p>`; }

/* QCM tirés de la partie II (format examen 100 % QCM) */
[
 {id:"rbx1",c:"pop",l:3,q:"Viabilité AA 0,50 ; Aa 0,25 ; aa 0,05. Fertilité AA 10 ; Aa 20 ; aa 50 (rattrapage 2023/2024 B, II.1).",
  o:["La valeur sélective se calcule viabilité × fertilité","w(AA) = w(Aa) = 1","s(aa) = 0,5","Si on ne tient compte que de la viabilité, s(aa) = 0,9","La sélection favorise aa grâce à sa forte fertilité"],a:[0,1,2,3],
  x:["Il faut survivre puis se reproduire.","5 et 5, divisés par 5.","1 − 2,5/5.","w = 0,05/0,5 = 0,1.","5 > 2,5 : aa est désavantagé malgré sa fertilité."],r:"w = produit des composantes, relatif à la meilleure.",p:"Ne regarder qu'une composante."},
 {id:"rbx2",c:"quanti",l:3,q:"Pomme de terre : V_F1 ≈ 661 (N = 60), V_F2 ≈ 1525 (N = 70) ; en F2, un seul individu à chaque extrême parental.",
  o:["V_E ≈ 661","H² ≈ 0,57","n ≈ 3 gènes car (1/4)ⁿ ≈ 1/70","H² = V_F1/V_F2","On utilise la F1 pour estimer le nombre de gènes"],a:[0,1,2],
  x:["F1 homogène.","(1525 − 661)/1525.","4³ = 64 ≈ 70.","Ce serait la part du milieu (0,43).","La F1 ne ségrège pas : c'est la F2 qui compte."],r:"V_E = variance des générations homogènes ; extrêmes F2 = (1/4)ⁿ.",p:"Utiliser l'effectif de la F1 (60)."}
].forEach(q=>{ q.src=SB; q.n="Rattrapage 2023/2024 B, partie II"; q.e=q.r+" Piège : "+q.p; if(!byId(q.id)) QCM.push(q); });
})();
