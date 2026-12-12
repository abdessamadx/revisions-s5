/* ===== Préparation 20/20 · Cytogénétique (partie 1 : QCM du prof et QCM existants) ===== */
(function(){
const X={
 k1:["Échange de segments entre les chromosomes 11 et 22.","Rien n'est perdu ni gagné : le porteur est en général sain.","Sa méiose peut donner des gamètes déséquilibrés (par exemple +der(22)).","Il n'y a pas de 22 surnuméraire : 46 chromosomes, segments échangés."],
 k2:["46 chromosomes, dont un rob(14;21) qui porte un 21 en plus : trisomie 21 par translocation.","46 chromosomes, inversion du 3.","46 chromosomes, délétion du bras court du 5.","45 chromosomes : porteuse équilibrée d'une translocation robertsonienne."],
 k3:["Les cassures p12 et q13 encadrent le centromère.","Paracentrique = deux cassures sur le même bras.","Rien n'est perdu ni gagné.","Une inversion est équilibrée."],
 k4:["Deux bras q identiques.","Le bras court du X manque, le bras long est en double.","Perte de Xp : phénotype de Turner.","C'est un seul chromosome anormal, déséquilibré."],
 k5:["Microdélétion d'environ 3 Mb, sous la résolution du caryotype : FISH ciblée (ou CGH).","Un caryotype normal n'exclut pas une microdélétion.","Même technique, même résolution : même résultat.","On confirme d'abord chez l'enfant ; les parents ensuite."],
 k6:["« / » sépare les lignées.","[n] = nombre de métaphases comptées.","Une mosaïque vient le plus souvent d'une erreur mitotique après la fécondation.","Seulement 12 cellules sur 30."],
 ka1:["Équilibrée : ni perte ni gain.","Perte de matériel : déséquilibrée.","Un anneau perd en général ses extrémités : déséquilibré.","Équilibrée ; le porteur est sain mais produit des gamètes déséquilibrés, d'où les fausses couches.","Gain de matériel : déséquilibrée."],
 ka2:["L'inversion est équilibrée.","Gain de matériel.","Un bras en double, l'autre absent.","Perte de matériel.","Perte des extrémités."],
 ka3:["45,X (Turner) est une monosomie homogène viable.","Turner, Klinefelter et trisomie 21 sont viables.","Une trisomie libre vient d'une non-disjonction, pas d'une robertsonienne parentale.","La plupart des 45,X n'arrivent pas à terme.","Les polyploïdies ne sont pas viables à long terme."],
 ka4:["Un seul chromosome en trois exemplaires.","Les bandes C marquent les centromères : rien à voir.","La triploïdie est une cause de fausse couche.","46,XXX n'existe pas : 47,XXX est une trisomie X.","69 chromosomes."],
 ka5:["t(7;14).","La planche place la cassure du 7 sur le bras p (7p15).","14q11.","La planche descriptive sert justement à localiser les bandes.","7p15."],
 ka6:["Sang, fibroblastes, moelle, liquide amniotique…","Par exemple la phytohémagglutinine pour les lymphocytes.","Il faut encore colchicine, choc hypotonique, fixation, étalement, coloration.","72 h seulement pour le sang.","C'est le choc hypotonique qui fait gonfler la cellule ; la colchicine bloque le fuseau."],
 ka7:["Il faut une dénaturation avant la coloration.","Chaleur puis Giemsa.","Le caryotype ne voit pas les mutations géniques.","Anomalies de nombre et de structure, au-dessus de sa résolution.","La dénaturation enzymatique (trypsine) donne les bandes G."],
 ka8:["Il repère le fragment muté.","On séquence ensuite ce fragment.","Les anomalies de nombre relèvent du caryotype.","Échelle du gène (microlésions)."]
};
const tag=id=>{ if(/^cyq[12]/.test(id)) return "chromatine"; if(/^cyq3/.test(id)) return "caryotype"; if(/^cyq4/.test(id)) return "fish"; if(/^cyq5/.test(id)) return "cgh"; if(/^cyq6/.test(id)) return "classif"; if(/^cyq7/.test(id)) return "nombre"; if(/^cyq8/.test(id)) return "structure"; return null; };
const KK={k1:"structure",k2:"iscn",k3:"structure",k4:"structure",k5:"fish",k6:"mosaique",ka1:"structure",ka2:"structure",ka3:"nombre",ka4:"nombre",ka5:"iscn",ka6:"caryotype",ka7:"caryotype",ka8:"chromatine"};
let parsed=0;
QCM.forEach(q=>{ if(q.c!=="cyto") return;
  if(X[q.id]) q.x=X[q.id];
  else if(!q.x && q.e){ const parts=q.e.split(/(?:^|\s)([A-G]) \((?:juste|faux)\) : /); const m={}; for(let i=1;i<parts.length;i+=2) m[parts[i]]=parts[i+1].trim();
    const xs=q.o.map((_,i)=>m[String.fromCharCode(65+i)]); if(xs.every(Boolean)){ q.x=xs; q.e=""; parsed++; } }
  q.k = KK[q.id] || tag(q.id) || q.k;
  if(/^ka/.test(q.id)){ q.src="QCM de l'amphi (Pr Bousfiha)"; q.q=q.q.replace(/^\(Amphi\)\s*/,""); }
});
const a=AUDIT.find(x=>x.c[0]==="cyto"); if(a) a.gap="Partie 1 faite : les 95 QCM (dont les 8 QCM de l'amphi du prof) sont corrigés proposition par proposition. Partie 2 à venir : nouveaux QCM tirés des 5 séries d'exercices.";
Object.assign(KLAB,{chromatine:"Chromatine et techniques",caryotype:"Réalisation et lecture du caryotype",fish:"FISH",cgh:"CGH",classif:"Classification des anomalies",nombre:"Anomalies de nombre et non-disjonction",structure:"Anomalies de structure",iscn:"Formules ISCN",mosaique:"Mosaïques"});
window.__cytoParsed=parsed;
route();
})();
