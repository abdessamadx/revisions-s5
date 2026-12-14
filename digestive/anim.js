/* Schémas animés du cours de physiologie digestive */
(function(){
var st=document.createElement('style');st.textContent="\n/* ===== Sch\u00e9mas anim\u00e9s du cours ===== */\n.anim{margin:16px 0 6px;background:var(--surface);border:1px solid var(--line);border-left:4px solid var(--filtrat);border-radius:12px;padding:12px 14px}\n.anim .ah{display:flex;justify-content:space-between;gap:8px;align-items:baseline;flex-wrap:wrap;margin-bottom:6px}\n.anim .ah b{font-family:var(--f-display);font-size:1.05rem;color:var(--filtrat)}\n.anim .ah span{font-size:.78rem;color:var(--muted)}\n.anim svg{width:100%;height:auto;display:block;overflow:visible}\n.anim svg text{font-family:var(--f-body);font-size:20px;fill:var(--ink)}\n.anim svg text.s{font-size:16px;fill:var(--muted)}\n.anim svg text.h{font-weight:700;fill:var(--rein)}\n.anim svg text.w{fill:#fff;font-weight:700;font-size:16px}\n.anim .cap{min-height:3.1em;margin:8px 0 8px;font-size:.95rem;line-height:1.45}\n.anim .cap b{color:var(--rein)}\n.anim .ctl{display:flex;gap:6px;align-items:center;flex-wrap:wrap}\n.anim .ctl button{min-width:44px;min-height:40px;border:1px solid var(--line);background:var(--surface);border-radius:8px;cursor:pointer;font-weight:700;color:var(--ink)}\n.anim .ctl button:hover{border-color:var(--muted)}\n.anim .dots{display:flex;gap:5px;margin-left:4px;flex-wrap:wrap}\n.anim .dots i{width:10px;height:10px;border-radius:50%;background:var(--line);cursor:pointer}\n.anim .dots i.on{background:var(--filtrat)}\n.anim .pp,.anim .pop,.anim .sq,.anim .wall,.anim .rise,.anim .wig,.anim .grow{transform-box:fill-box;transform-origin:center}\n.anim .pp{animation:anP 1.4s ease-in-out infinite}\n.anim .pop{animation:anPop .5s ease-out both}\n.anim .grow{transform-origin:left center;animation:anGrow 1.4s ease-out both}\n.anim .flow{stroke-dasharray:10 8;animation:anDash 1s linear infinite}\n.anim .sq{animation:anSq 2.4s ease-in-out infinite}\n.anim .wall{animation:anWall 2.2s ease-in-out infinite}\n.anim .rise{animation:anRise 3s ease-in infinite}\n.anim .wig{animation:anWig 1.1s ease-in-out infinite}\n.anim .blink{animation:anP .9s steps(2) infinite}\n@keyframes anP{50%{opacity:.3}}\n@keyframes anPop{from{transform:scale(0);opacity:0}to{transform:scale(1);opacity:1}}\n@keyframes anGrow{from{transform:scaleX(0)}to{transform:scaleX(1)}}\n@keyframes anDash{to{stroke-dashoffset:-36}}\n@keyframes anSq{0%,100%{transform:scale(1)}50%{transform:scale(.72)}}\n@keyframes anWall{0%,100%{transform:scale(1)}50%{transform:scale(.9)}}\n@keyframes anRise{0%{transform:translateY(0);opacity:0}15%{opacity:1}100%{transform:translateY(-150px);opacity:0}}\n@keyframes anWig{0%,100%{transform:rotate(-10deg)}50%{transform:rotate(10deg)}}\n.anim.paused *{animation-play-state:paused!important}\n@media (prefers-reduced-motion:reduce){.anim *{animation:none!important}}\n";document.head.appendChild(st);
})();

{
const F=c=>`style="fill:var(--${c})"`, SK=(c,w)=>`style="fill:none;stroke:var(--${c});stroke-width:${w}"`;
const t=(x,y,s,o="")=>`<text x="${x}" y="${y}" ${o}>${s}</text>`;
const tm=(x,y,s,o="")=>t(x,y,s,`text-anchor="middle" ${o}`);
const dot=(p,d,c,r=7,b=0,o="")=>`<circle r="${r}" ${F(c)} ${o}><animateMotion path="${p}" dur="${d}s" begin="${b}s" repeatCount="indefinite"/></circle>`;
const dots=(p,d,c,n,r=7)=>Array.from({length:n},(_,i)=>dot(p,d,c,r,-(d/n)*i)).join("");
const box=(x,y,w,h,c,s,tc="ink")=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" style="fill:var(--${c});stroke:var(--line)"/>`+tm(x+w/2,y+h/2+7,s,`style="fill:var(--${tc})"`);
const pill=(x,y,w,s,act,c="enz")=>act?`<g class="pop"><rect x="${x}" y="${y}" width="${w}" height="34" rx="17" ${F(c)}/>${tm(x+w/2,y+23,s,'class="w"')}</g>`:`<g><rect x="${x}" y="${y}" width="${w}" height="34" rx="17" style="fill:var(--surface);stroke:var(--muted);stroke-width:2;stroke-dasharray:6 4"/>${tm(x+w/2,y+23,s,'style="font-size:16px;fill:var(--muted)"')}</g>`;
const ln=(x1,y1,x2,y2,c="muted",w=2,o="")=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:var(--${c});stroke-width:${w}" ${o}/>`;
const arrowDefs=`<defs><marker id="anA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10z" style="fill:var(--muted)"/></marker><marker id="anR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10z" style="fill:var(--bad)"/></marker></defs>`;
const ar=(d,c="muted",w=3,o="")=>`<path d="${d}" style="fill:none;stroke:var(--${c});stroke-width:${w}" marker-end="url(#${c==="bad"?"anR":"anA"})" ${o}/>`;

const FIGS=[
/* 1. INTRODUCTION */
{h:"Appareil digestif = tube digestif",t:"Le trajet d'un repas",vb:"0 0 680 300",svg:`
<ellipse cx="60" cy="108" rx="34" ry="16" ${F("gland")}/>${tm(60,82,"glandes salivaires",'class="s"')}
<rect x="20" y="140" width="84" height="60" rx="24" ${F("mucosa")}/>${tm(62,232,"Bouche",'class="s"')}
<rect x="100" y="161" width="76" height="18" ${F("tube")}/>${tm(138,215,"Œsophage",'class="s"')}
<ellipse cx="238" cy="170" rx="58" ry="46" ${F("stom")}/>${tm(238,240,"Estomac",'class="s"')}
<rect x="298" y="159" width="62" height="22" ${F("tube2")}/>
<ellipse cx="330" cy="62" rx="70" ry="30" ${F("liver")}/>${tm(330,68,"Foie",'class="s"')}
<ellipse cx="372" cy="112" rx="14" ry="18" ${F("bile")}/>
<path d="M350 92 L340 158 M370 128 L345 150" ${SK("bile",4)}/>
<ellipse cx="350" cy="244" rx="50" ry="14" ${F("panc")}/>${tm(350,280,"Pancréas",'class="s"')}
<path d="M342 230 L336 182" ${SK("enz",4)}/>
<path d="M360 170 q20 -34 40 0 t40 0 t40 0 t40 0" ${SK("tube2",20)}/>${tm(440,222,"Grêle",'class="s"')}
<rect x="528" y="156" width="92" height="28" rx="8" ${F("colon")}/><rect x="620" y="156" width="44" height="28" rx="6" ${F("colon")}/>${tm(600,222,"Côlon · rectum",'class="s"')}
${[175,296,524].map(x=>`<circle cx="${x}" cy="170" r="8" style="fill:var(--surface);stroke:var(--valve);stroke-width:4"/>`).join("")}
<g data-o="1">${dot("M40 170 h40 h-40",1.6,"rein",11)}${dots("M60 120 V160",1.2,"base",3,4)}${tm(62,130,"bol",'class="h"')}</g>
<g data-o="2">${dot("M60 170 H230",3,"rein",11)}${dots("M238 170 m-30 0 a30 24 0 1 0 60 0 a30 24 0 1 0 -60 0",2.4,"acid",4,5)}${tm(238,112,"chyme",'class="h"')}</g>
<g data-o="3">${dot("M240 170 H350",2.5,"rein",9)}<path d="M350 92 L340 158" class="flow" ${SK("bile",4)}/>${dots("M342 230 L336 182",1.2,"enz",3,5)}${tm(470,120,"bile + suc pancréatique",'class="h"')}</g>
<g data-o="4">${dot("M360 170 q20 -34 40 0 t40 0 t40 0 t40 0",3,"rein",9)}${dots("M420 182 V262",1.4,"blood",3,5)}${dots("M480 182 V262",1.6,"lymph",3,5)}${tm(420,290,"sang",'style="fill:var(--blood);font-size:16px"')}${tm(486,290,"lymphe",'style="fill:var(--lymph);font-size:16px"')}</g>
<g data-o="5">${dot("M530 170 H650",2.4,"muted",11)}${tm(600,130,"défécation",'class="h"')}</g>`,
steps:["<b>Bouche</b> : la langue et les dents broient, la salive amorce la dégradation : c'est le <b>bol alimentaire</b>.","<b>Déglutition</b> puis <b>estomac</b> : le bol se mélange à l'HCl pendant quelques heures ; ce qui en sort est le <b>chyme</b>.","<b>Intestin grêle (duodénum)</b> : les graisses subissent l'action de la <b>bile</b> (foie, vésicule) et des <b>enzymes du pancréas</b>.","<b>Absorption</b> : les nutriments traversent la paroi du grêle vers le <b>sang</b> et la <b>lymphe</b>.","<b>Rectum</b> : la matière fécale y est stockée jusqu'à la <b>défécation</b>. Les cercles = sphincters (cardia, pylore, valvule iléo-cæcale)."]},

/* 2. RÉGULATION : plexus */
{h:"Le système nerveux entérique",t:"Coupe de la paroi : plexus de Meissner et d'Auerbach",vb:"0 0 680 370",svg:`
<g class="__W">
<circle cx="180" cy="185" r="165" style="fill:var(--surface);stroke:var(--ink);stroke-width:2"/>
<circle cx="180" cy="185" r="156" ${F("tube")}/>
<circle cx="180" cy="185" r="132" class="__A" style="fill:none;stroke:var(--enz);stroke-width:9;stroke-linecap:round;stroke-dasharray:1 16"/>
<circle cx="180" cy="185" r="126" ${F("tube2")}/>
<circle cx="180" cy="185" r="100" ${F("z1")}/>
<circle cx="180" cy="185" r="88" class="__M" style="fill:none;stroke:var(--filtrat);stroke-width:8;stroke-linecap:round;stroke-dasharray:1 14"/>
<circle cx="180" cy="185" r="74" ${F("mucosa")}/>
<circle cx="180" cy="185" r="60" style="fill:none;stroke:var(--mucosa);stroke-width:16;stroke-dasharray:6 6"/>
<circle cx="180" cy="185" r="50" ${F("surface")}/></g>
${[["Séreuse",162,40],["Musculaire longitudinale",144,78],["Plexus d'Auerbach",132,116],["Musculaire circulaire",113,154],["Sous-muqueuse",94,192],["Plexus de Meissner",88,230],["Muqueuse",68,268],["Lumière",30,306]].map(([s,r,y],i)=>{const a=Math.asin(Math.max(-.95,Math.min(.95,(y-6-185)/r)));return ln((180+r*Math.cos(a)).toFixed(1),(185+r*Math.sin(a)).toFixed(1),385,y-6,"muted",1.2)+`<circle cx="${(180+r*Math.cos(a)).toFixed(1)}" cy="${(185+r*Math.sin(a)).toFixed(1)}" r="3" style="fill:var(--ink)"/>`+t(390,y,s,i==2?'class="__la"':i==5?'class="__lm"':"")})}
<g data-o="2">${["M180 97 L180 140","M268 185 L225 185","M180 273 L180 230","M92 185 L135 185"].map(p=>dots(p,1.4,"base",2,5)).join("")}</g>
<g data-o="4">${ar("M20 20 Q60 60 70 90","filtrat",3)}${t(14,16,"X (vague) : ACh → stimule",'style="font-size:17px;fill:var(--filtrat)"')}${ar("M330 12 Q300 40 285 70","bad",3)}${t(330,14,"splanchniques → inhibent",'style="font-size:17px;fill:var(--bad)"')}${dot("M20 20 Q60 60 70 90",1.2,"filtrat",6)}${dot("M330 12 Q300 40 285 70",1.2,"bad",6)}</g>`,
steps:["De la lumière vers l'extérieur : <b>muqueuse</b> → <b>sous-muqueuse</b> → <b>musculaire circulaire</b> → <b>musculaire longitudinale</b> → <b>séreuse</b>. Deux réseaux de neurones (plexus) sont logés dans cette paroi.","<b>Plexus sous-muqueux (Meissner)</b>, dans la sous-muqueuse : contrôle la motricité <b>et les sécrétions intestinales</b> (gouttes bleues vers la lumière).","<b>Plexus myentérique (Auerbach)</b>, entre la musculaire circulaire et la longitudinale : contrôle la <b>motricité</b>. Ici la paroi se contracte et rétrécit la lumière.","Les plexus sont reliés au <b>système nerveux autonome extrinsèque</b> : nerf vague (parasympathique, ACh) stimule ; nerfs splanchniques (sympathique) inhibent. Innervation <b>bilatérale</b>."],
on:(s,k)=>{s.querySelector(".__W").classList.toggle("wall",k===3);s.querySelector(".__M").classList.toggle("pp",k===2);s.querySelector(".__A").classList.toggle("pp",k===3);s.querySelector(".__lm").classList.toggle("h",k===2);s.querySelector(".__la").classList.toggle("h",k===3);}},

/* 3. RÉFLEXES */
{h:"Réflexes courts et réflexes longs",t:"Réflexe court vs réflexe long",vb:"0 0 680 340",svg:`${arrowDefs}
<rect x="10" y="240" width="660" height="80" rx="12" ${F("mucosa")}/>${t(20,336,"paroi du tube digestif",'class="s"')}
<polygon points="90,256 76,282 104,282" ${F("filtrat")}/>${tm(90,306,"récepteur",'style="font-size:16px"')}
<g>${[0,1,2,3].map(i=>`<circle cx="${328+i%2*24}" cy="${266+Math.floor(i/2)*20}" r="9" ${F("enz")}/>`).join("")}</g>${tm(340,312,"plexus",'style="font-size:16px"')}
<rect x="560" y="254" width="60" height="34" rx="8" ${F("rein")}/>${tm(590,306,"effecteur",'style="font-size:16px"')}
${box(250,30,180,50,"sunk","SNC (bulbe…)")}
<g data-s="3"><ellipse cx="80" cy="55" rx="34" ry="18" style="fill:var(--surface);stroke:var(--ink);stroke-width:2"/><circle cx="80" cy="55" r="8" ${F("ink")}/>${tm(80,100,"vue, odeur",'style="font-size:16px"')}</g>
<g data-o="1"><path d="M90 268 Q215 220 330 268 Q450 220 560 270" class="flow" ${SK("filtrat",3)}/>${dot("M90 268 Q215 220 330 268 Q450 220 560 270",2.4,"filtrat",8)}${tm(340,210,"réflexe COURT : tout reste dans la paroi",'class="h"')}</g>
<g data-o="2"><path d="M90 256 C60 160 160 60 250 56 M430 56 C520 60 360 170 340 252 M352 268 Q450 230 560 270" class="flow" ${SK("rein",3)}/>${dot("M90 256 C60 160 160 60 250 56 L430 56 C520 60 360 170 340 252 L352 268 Q450 230 560 270",4,"rein",8)}${t(30,150,"afférent",'class="s"')}${t(470,150,"efférent végétatif",'class="s"')}</g>
<g data-o="3"><path d="M116 55 H250 M430 56 C520 60 360 170 340 252 M352 268 Q450 230 560 270" class="flow" ${SK("rein",3)}/>${dot("M116 55 L250 55 L430 56 C520 60 360 170 340 252 L352 268 Q450 230 560 270",3.6,"rein",8)}</g>`,
steps:["<b>Réflexe court (intrinsèque)</b> : récepteur → <b>plexus</b> → effecteur. Le stimulus (distension, osmolarité, acidité, produits de digestion) est traité sans le SNC.","<b>Réflexe long (extrinsèque)</b> : récepteur → nerfs <b>afférents</b> → <b>SNC</b> → fibres du système <b>végétatif</b> → plexus → effecteur (muscle ou glande).","Un réflexe long peut partir d'un stimulus <b>non luminal</b> : la vue, l'odeur, le goût ou l'idée de la nourriture (phase céphalique)."]},

/* 4. DÉGLUTITION */
{h:"Déglutition",t:"Les 3 temps de la déglutition",vb:"0 0 680 380",svg:`
<rect x="60" y="56" width="240" height="34" rx="10" ${F("sunk")}/>${t(70,48,"fosses nasales",'class="s"')}
<rect x="60" y="122" width="240" height="62" rx="18" ${F("mucosa")}/>${t(70,214,"bouche",'class="s"')}
<path d="M90 184 Q170 140 270 170 L270 184 Z" ${F("tube")}/>${t(130,172,"langue",'style="font-size:15px"')}
<rect x="300" y="56" width="70" height="210" rx="12" ${F("mucosa")}/>${t(380,110,"pharynx",'class="s"')}
<rect x="300" y="262" width="28" height="112" ${F("sunk")}/>${t(200,330,"trachée",'class="s"')}
<rect x="342" y="262" width="28" height="112" ${F("tube")}/>${t(380,330,"œsophage",'class="s"')}
<g data-o="1 3"><path d="M300 92 L318 124" style="stroke:var(--rein);stroke-width:8;stroke-linecap:round"/><path d="M314 230 L312 258" style="stroke:var(--warn);stroke-width:7;stroke-linecap:round"/></g>
<g data-o="2"><path d="M300 92 L368 82" style="stroke:var(--rein);stroke-width:8;stroke-linecap:round"/><path d="M296 262 L334 250" style="stroke:var(--warn);stroke-width:7;stroke-linecap:round"/>${t(400,82,"voile du palais : ferme le nez",'style="font-size:16px;fill:var(--rein)"')}${t(400,252,"épiglotte : ferme la trachée",'style="font-size:16px;fill:var(--warn)"')}</g>
<g data-o="1">${dot("M120 150 C180 140 240 140 300 150",2.2,"gland",14)}${t(420,170,"VOLONTAIRE",'class="h"')}</g>
<g data-o="2">${dot("M335 120 L340 200 L356 270",2,"gland",14)}${t(440,170,"RÉFLEXE",'class="h"')}</g>
<g data-o="3">${dot("M356 268 L356 372",2.6,"gland",13)}<rect x="338" y="0" width="36" height="8" ${F("ink")}><animateMotion path="M0 262 L0 358" dur="2.6s" begin="-0.4s" repeatCount="indefinite"/></rect>${t(420,170,"RÉFLEXE",'class="h"')}${t(440,370,"onde péristaltique",'class="s"')}</g>`,
steps:["<b>Temps buccal (volontaire)</b> : la langue pousse le bol vers l'arrière, vers le pharynx.","<b>Temps pharyngien (réflexe)</b> : le <b>voile du palais</b> ferme la cavité nasale et l'<b>épiglotte</b> ferme la trachée : le bol ne prend pas la voie respiratoire.","<b>Temps œsophagien (réflexe)</b> : onde <b>péristaltique</b> (contraction en amont, relâchement en aval) jusqu'au cardia."]},

/* 5. INNERVATION SALIVAIRE */
{h:"Innervation des glandes salivaires",t:"Parasympathique vs orthosympathique",vb:"0 0 680 250",svg:`
<ellipse cx="140" cy="110" rx="80" ry="54" ${F("gland")}/>${tm(140,118,"glande",'style="font-size:17px"')}
<path d="M215 120 C320 130 380 160 470 160" ${SK("gland",10)}/>
<path d="M470 120 Q560 100 640 130 Q650 200 560 210 Q480 205 470 160Z" ${F("mucosa")}/>${tm(560,168,"bouche",'class="s"')}
<g data-o="1">${dots("M215 120 C320 130 380 160 470 160",1.6,"base",7,7)}${t(20,226,"Parasympathique (cholinergique) : salive ABONDANTE et fluide",'style="font-size:18px;fill:var(--good)"')}</g>
<g data-o="2">${dots("M215 120 C320 130 380 160 470 160",3.6,"warn",2,12)}${tm(560,90,"peu de salive, épaisse",'class="h"')}${t(20,226,"Sympathique (adrénergique) : salive PEU abondante, ÉPAISSE (mucine)",'style="font-size:17px;fill:var(--warn)"')}</g>`,
steps:["<b>Parasympathique</b> (cholinergique) : effet <b>stimulant</b> → salive abondante et fluide.","<b>Orthosympathique = sympathique</b> (adrénergique) : il <b>stimule aussi</b>, mais la salive est <b>peu abondante, épaisse, riche en mucine</b> (vasoconstriction) : d'où la bouche sèche et pâteuse du trac. <b>Pas d'antagonisme</b> : c'est l'exception dans le tube digestif."]},

/* 6. ESTOMAC ANATOMIE */
{h:"Étude descriptive",t:"Régions de l'estomac et brassage",vb:"0 0 460 400",svg:`
<defs><clipPath id="anSt"><path d="M255,75 C270,30 360,25 385,80 C410,140 405,250 360,310 C320,360 230,370 170,345 C140,330 120,310 104,292 L112,268 C150,282 200,290 230,250 C255,215 250,140 255,75Z"/></clipPath></defs>
<path d="M108,282 C80,284 56,296 42,320 C32,340 32,362 36,384" ${SK("tube2",26)}/>
<path d="M250,0 L255,74" ${SK("tube",24)}/>
<path d="M255,75 C270,30 360,25 385,80 C410,140 405,250 360,310 C320,360 230,370 170,345 C140,330 120,310 104,292 L112,268 C150,282 200,290 230,250 C255,215 250,140 255,75Z" style="fill:var(--stom);stroke:var(--ink);stroke-width:2.5"/>
<ellipse cx="335" cy="64" rx="34" ry="14" style="fill:var(--surface);opacity:.6"/>
<circle cx="255" cy="77" r="9" style="fill:var(--surface);stroke:var(--valve);stroke-width:4"/><circle cx="108" cy="280" r="9" style="fill:var(--surface);stroke:var(--valve);stroke-width:4"/>
<g data-s="1" style="font-size:17px">${t(268,18,"œsophage",'class="s"')}${t(206,84,"cardia",'style="font-size:16px"')}${tm(345,100,"Fundus")}${tm(330,205,"Corps")}${tm(220,326,"Antre")}${t(30,262,"pylore",'style="font-size:16px"')}${t(48,398,"duodénum",'class="s"')}</g>
<g data-o="2 3" clip-path="url(#anSt)"><rect x="-6" y="-48" width="12" height="96" style="fill:var(--ink);opacity:.35"><animateMotion path="M345 130 C345 240 300 300 230 318 C180 326 140 304 108 282" dur="3s" rotate="auto" repeatCount="indefinite"/></rect>${dots("M300 120 C360 200 330 290 250 300 C200 300 240 200 300 120",3.2,"acid",4,5)}</g>
<g data-o="3">${dots("M108 282 C80 284 56 296 42 320 C32 340 32 362 36 384",3,"rein",2,8)}${t(4,226,"petites doses",'class="h"')}</g>`,
steps:["<b>Cardia</b> (entrée) → <b>fundus = grosse tubérosité</b> (poche à air) → <b>corps</b> → <b>antre</b> → <b>pylore</b> (sortie vers le duodénum).","Rôle <b>mécanique</b> : stockage et malaxage. Les ondes de contraction brassent le bol avec le suc acide.","Le <b>pylore</b> dose le passage : le chyme entre dans le duodénum par petites quantités."]},

/* 7. GLANDE GASTRIQUE */
{h:"Les glandes gastriques",t:"La glande gastrique et ses cellules",vb:"0 0 680 420",svg:`
${tm(340,22,"lumière de l'estomac",'class="s"')}
<rect x="318" y="34" width="44" height="372" rx="20" style="fill:var(--surface);stroke:var(--line)"/>
${[0,1,2].map(i=>`<rect x="252" y="${44+i*30}" width="62" height="26" rx="8" ${F("gland")}/><rect x="366" y="${44+i*30}" width="62" height="26" rx="8" ${F("gland")}/>`).join("")}
${[0,1,2].map(i=>`<circle cx="284" cy="${160+i*42}" r="20" style="fill:var(--rein-soft);fill:var(--rein-soft);stroke:var(--rein);stroke-width:2"/><circle cx="396" cy="${160+i*42}" r="20" style="fill:var(--rein-soft);stroke:var(--rein);stroke-width:2"/>`).join("")}
${[0,1,2].map(i=>`<rect x="252" y="${290+i*36}" width="62" height="32" rx="8" style="fill:var(--filtrat-soft);stroke:var(--filtrat)"/><rect x="366" y="${290+i*36}" width="62" height="32" rx="8" style="fill:var(--filtrat-soft);stroke:var(--filtrat)"/>`).join("")}
${t(20,92,"à mucus (collet)",'style="font-size:18px"')}${t(20,206,"bordantes = pariétales",'style="font-size:18px"')}${t(20,350,"principales",'style="font-size:18px"')}
<g data-s="1">${dots("M340 120 V36",1.8,"gland",3,7)}${t(450,92,"mucus alcalin",'style="font-size:18px"')}</g>
<g data-s="2">${dots("M340 220 V36",2.4,"acid",4,5)}${dots("M332 200 V36",3,"warn",2,6)}${t(450,180,"H⁺ (HCl)",'style="font-size:18px;fill:var(--acid)"')}${t(450,210,"facteur intrinsèque",'style="font-size:18px;fill:var(--warn)"')}</g>
<g data-s="3"><g><rect x="-14" y="-7" width="28" height="14" rx="7" style="fill:none;stroke:var(--enz);stroke-width:2.5;stroke-dasharray:4 3"/><animateMotion path="M340 380 V80" dur="3.2s" repeatCount="indefinite"/></g>${t(450,350,"pepsinogène (inactif)",'style="font-size:18px;fill:var(--enz)"')}</g>
<g data-s="4"><g class="pp"><rect x="326" y="40" width="28" height="14" rx="7" ${F("enz")}/></g>${t(450,48,"HCl → PEPSINE active",'class="h"')}</g>`,
steps:["<b>Cellules à mucus</b> (surtout au collet) : mucus épais mêlé à une sécrétion alcaline.","<b>Cellules bordantes = pariétales</b>, les plus grandes et les plus nombreuses : <b>HCl</b> + <b>facteur intrinsèque</b>.","<b>Cellules principales</b> (riches en ARN, Golgi) : <b>pepsinogène</b>, forme inactive.","Dans la lumière, l'<b>HCl active le pepsinogène en pepsine</b>. Les cellules <b>G</b> (antre) sécrètent la gastrine dans le sang."]},

/* 8. PEPSINE */
{h:"Activités enzymatiques",t:"La pepsine : activation puis coupure",vb:"0 0 680 260",svg:`
<g data-o="1 2">${Array.from({length:12},(_,i)=>`<circle cx="${110+i*42}" cy="190" r="15" ${F(i%3?"panc":"tube")}/>`).join("")}${ln(110,190,572,190,"muted",3,'opacity=".6"')}</g>
<g data-o="3">${Array.from({length:12},(_,i)=>`<circle cx="${110+i*42+Math.floor(i/4)*40-40}" cy="190" r="15" ${F(i%3?"panc":"tube")}/>`).join("")}${tm(160,238,"peptide",'class="s"')}${tm(340,238,"peptide",'class="s"')}${tm(520,238,"peptide",'class="s"')}${tm(242,160,"✂",'style="fill:var(--bad);font-size:26px"')}${tm(450,160,"✂",'style="fill:var(--bad);font-size:26px"')}</g>
${tm(340,236,"protéine",'data-o="1 2" class="s"')}
<g data-o="1"><rect x="40" y="50" width="150" height="40" rx="20" style="fill:var(--surface);stroke:var(--enz);stroke-width:2.5;stroke-dasharray:6 4"/>${tm(115,76,"pepsinogène",'style="font-size:17px;fill:var(--enz)"')}${t(220,76,"inactif : ne digère pas la cellule qui le fabrique",'class="s"')}</g>
<g data-o="2">${dots("M660 40 L200 70",2,"acid",5,7)}${t(470,30,"H⁺ (HCl)",'style="fill:var(--acid);font-size:18px"')}<g class="pop"><rect x="40" y="50" width="150" height="40" rx="20" ${F("enz")}/>${tm(115,77,"PEPSINE",'class="w"')}</g></g>
<g data-o="3"><g><rect x="-50" y="-20" width="100" height="40" rx="20" ${F("enz")}/>${tm(0,7,"pepsine",'class="w"')}<animateMotion path="M120 110 H560" dur="3s" repeatCount="indefinite"/></g></g>`,
steps:["Les cellules principales sécrètent le <b>pepsinogène</b>, forme <b>inactive</b> : il ne digère pas la cellule qui le produit.","L'<b>HCl</b> transforme le pepsinogène en <b>pepsine</b> ; le pH très acide est indispensable à son action.","La pepsine, <b>endopeptidase</b> (seule protéase gastrique), coupe à l'intérieur des chaînes : protides → <b>peptides</b> (pas d'acides aminés libres)."]},

/* 9. FACTEUR INTRINSÈQUE */
{h:"Facteur intrinsèque et anémie de Biermer",t:"Le voyage de la vitamine B12",vb:"0 0 680 290",svg:`
<ellipse cx="90" cy="90" rx="70" ry="48" ${F("stom")}/>${tm(90,96,"estomac",'style="font-size:17px"')}
<path d="M160 96 q25 -30 50 0 t50 0 t50 0 t50 0 t50 0" ${SK("tube2",16)}/>${tm(290,150,"grêle",'class="s"')}
<rect x="410" y="78" width="80" height="34" rx="10" ${F("tube")}/>${tm(450,101,"iléon",'class="w"')}
<path d="M450 112 V220 H300" ${SK("blood",8)}/>${t(462,190,"sang",'style="fill:var(--blood);font-size:17px"')}
<rect x="150" y="196" width="150" height="56" rx="14" style="fill:var(--sunk);stroke:var(--line)"/>${tm(225,230,"moelle osseuse",'style="font-size:17px"')}
<g data-o="1"><g><circle r="9" ${F("warn")}/><circle cx="14" r="7" ${F("rein")}/><animateMotion path="M110 90 L160 96 q25 -30 50 0 t50 0 t50 0 t50 0 t50 0 L450 96 V220 H300" dur="5s" repeatCount="indefinite"/></g>${dots("M150 224 L20 224",2,"blood",4,8)}${t(20,280,"FI (orange) + B12 (rouge) → absorption à l'iléon → globules rouges",'style="font-size:16px"')}</g>
<g data-o="2">${dot("M110 90 L160 96 q25 -30 50 0 t50 0 t50 0 t50 0 t50 0 L660 96",4,"rein",7)}${tm(600,80,"non absorbée",'class="h"')}${dot("M150 224 L20 224",3,"blood",8)}${t(20,280,"Pas de FI → B12 non absorbée → anémie de BIERMER",'style="font-size:17px;fill:var(--bad)"')}</g>`,
steps:["Le <b>facteur intrinsèque</b> (cellules pariétales) se combine à la <b>vitamine B12</b> et permet son absorption à l'<b>iléon</b> ; la B12 sert à la multiplication des globules rouges.","Sans facteur intrinsèque, la B12 n'est pas absorbée : les globules rouges diminuent, c'est l'<b>anémie de Biermer</b>."]},

/* 10. TROIS PHASES */
{h:"Double commande",t:"Les 3 phases de la sécrétion gastrique",vb:"0 0 680 330",svg:`
${[["Céphalique","nerf vague (X)","latence 3–6 min · max 20–30 min",10,"filtrat",30],["Gastrique","gastrine (humorale)","latence 30–45 min · max 2–3 h",70,"rein",120],["Duodénale","gastrine duodénale","mêmes caractères, moins abondante",20,"bile",210]].map(([n,c,l,p,col,y],i)=>`<g data-s="${i+1}">${t(10,y+22,n,'style="font-weight:700"')}${t(10,y+46,c,'class="s"')}<rect x="200" y="${y+4}" width="${p*5.4}" height="34" rx="8" class="grow" ${F(col)}/>${t(210+p*5.4,y+30,p+" %",'style="font-weight:700"')}${t(200,y+66,l,'class="s"')}</g>`).join("")}
<g data-s="4">${tm(400,322,"10 + 70 + 20 = 100 % de la sécrétion gastrique",'class="h"')}</g>`,
steps:["<b>Céphalique</b> : vue, odeur, goût, idée d'un repas → <b>nerf vague</b>. Commence avant l'arrivée des aliments ; abolie par la section des vagues.","<b>Gastrique</b> : aliments dans l'estomac → <b>gastrine</b> (commande humorale) ; plus tardive mais entretien bien plus important ; persiste après vagotomie.","<b>Duodénale</b> : arrivée des aliments dans le duodénum → gastrine duodénale ; mêmes caractères, moins abondante.","Retiens l'ordre : la céphalique est la plus faible, la gastrique la plus forte."]},

/* 11. FREINS */
{h:"Les freins",t:"La boucle gastrine → HCl et ses freins",vb:"0 0 680 380",svg:`${arrowDefs}
${box(20,30,200,56,"sunk","Protéines, distension")}
${box(250,30,190,56,"rein-soft","Cellule G (antre)")}
${box(470,150,200,56,"rein-soft","Cellule pariétale")}
${box(250,290,190,56,"acid","HCl → pH ↓","surface")}
${box(10,180,220,80,"bile","",)}${tm(120,212,"Entérogastrones",'style="font-weight:700"')}${tm(120,240,"GIP · VIP · CCK …",'style="font-size:16px"')}
<g data-s="1">${ar("M220 58 H246")}${dots("M220 58 H246",1,"rein",1,5)}</g>
<g data-s="2">${ar("M440 58 C520 60 570 100 570 146","rein",3)}${dots("M440 58 C520 60 570 100 570 146",1.8,"rein",3,6)}${t(510,90,"gastrine",'style="font-size:17px;fill:var(--rein)"')}</g>
<g data-s="3">${ar("M570 206 C570 280 520 318 444 318","acid",3)}${dots("M570 206 C570 280 520 318 444 318",1.8,"acid",3,6)}</g>
<g data-s="4"><path d="M345 288 V92" class="flow" ${SK("bad",4)} marker-end="url(#anR)"/>${t(355,200,"⊖ feed-back",'style="font-size:18px;fill:var(--bad);font-weight:700"')}</g>
<g data-s="5"><path d="M180 180 C220 140 250 110 290 90" class="flow" ${SK("bad",4)} marker-end="url(#anR)"/>${t(10,284,"graisses, sol. hypertoniques",'class="s"')}</g>`,
steps:["<b>Protéines</b> (surtout certains AA) et <b>distension de l'antre</b> stimulent les cellules G.","La <b>gastrine</b> (17 AA) passe dans le sang et stimule surtout la sécrétion d'<b>HCl</b> par les cellules pariétales.","L'HCl fait baisser le pH antral.","<b>Feed-back négatif</b> : une forte concentration de H⁺ inhibe directement les cellules G → moins de gastrine → moins d'HCl (autorégulation pH-dépendante).","<b>Entérogastrones</b> : graisses et solutions hypertoniques dans le duodénum → GIP, VIP, CCK freinent la sécrétion gastrique (et la sécrétine, la somatostatine)."]},

/* 12. CASCADE PANCRÉATIQUE */
{h:"Activation : l'entérokinase",t:"La cascade d'activation des zymogènes",vb:"0 0 680 380",svg:`${arrowDefs}
${[["Trypsinogène","TRYPSINE",90],["Procarboxypolypeptidases","Carboxypolypeptidases",160],["Procolipase","Colipase",230],["Chymotrypsinogène","Chymotrypsine",300]].map(([a,b,y],i)=>`${pill(196,y,232,a,false)}${ar(`M430 ${y+17} H448`)}<g data-s="${[3,4,5,6][i]}">${pill(452,y,226,b,true)}</g>`).join("")}
<g data-o="1">${t(10,40,"Dans le pancréas : tout est INACTIF",'class="h"')}</g>
<g data-s="2">${box(10,20,180,60,"filtrat","Entérokinase","surface")}${t(200,56,"(muqueuse du duodénum)",'class="s"')}</g>
<g data-o="3">${dot("M100 80 C100 100 150 107 196 107",1.4,"filtrat",8)}</g>
<g data-o="4">${dot("M100 80 C90 140 150 177 196 177",1.4,"filtrat",8)}</g>
<g data-o="5">${dot("M565 124 C640 150 640 230 430 247",1.6,"enz",8)}</g>
<g data-o="6">${dot("M565 124 C660 170 650 300 430 317",1.8,"enz",8)}${dot("M520 106 C470 70 380 70 340 90",1.6,"enz",7)}${t(10,370,"complément : auto-activation par la trypsine",'class="s"')}</g>`,
steps:["Les protéases sont sécrétées sous forme <b>inactive</b> (zymogènes), sauf une collagénase : le pancréas ne se digère pas lui-même.","Dans le duodénum, la muqueuse sécrète l'<b>entérokinase</b>.","L'entérokinase active le <b>trypsinogène en trypsine</b> (endopeptidase, pH optimal 7).","Elle active aussi les <b>procarboxypolypeptidases</b> en carboxypolypeptidases A et B (exopeptidases).","La <b>trypsine</b> active la procolipase en <b>colipase</b>, cofacteur de la lipase.","(Complément) La trypsine active aussi le chymotrypsinogène et d'autres trypsinogènes : la cascade s'amplifie."]},

/* 13. CONTRÔLE HORMONAL PANCRÉAS */
{h:"Contrôle hormonal",t:"Sécrétine et CCK : deux hormones, deux cibles",vb:"0 0 680 380",svg:`
<path d="M120 90 C160 40 300 50 360 60 C440 70 540 50 600 80 C620 110 590 130 560 130 C460 140 300 140 180 140 C130 140 100 120 120 90Z" ${F("panc")}/>
${tm(210,100,"cellules ductales",'style="font-size:16px"')}${tm(480,100,"acinus",'style="font-size:16px"')}
<path d="M340 135 L340 296" ${SK("enz",7)}/>${t(350,220,"Wirsung",'class="s"')}
<rect x="10" y="296" width="660" height="56" rx="12" ${F("tube2")}/>${t(20,376,"duodénum",'class="s"')}
<circle cx="150" cy="300" r="14" ${F("filtrat")}/>${tm(150,306,"S",'class="w"')}<circle cx="520" cy="300" r="14" ${F("rein")}/>${tm(520,306,"I",'class="w"')}
<ellipse cx="625" cy="210" rx="26" ry="36" class="__V" ${F("bile")}/>${tm(625,268,"vésicule",'style="font-size:15px"')}
<g data-o="1">${dots("M20 330 H120",1.6,"acid",3,6)}${dots("M150 286 C140 220 190 170 210 130",1.8,"filtrat",3,6)}${dots("M340 140 L340 330 H240",2.2,"base",4,7)}${t(20,40,"H⁺ → sécrétine → eau + HCO₃⁻",'class="h"')}</g>
<g data-o="2">${dots("M660 330 H560",1.6,"warn",3,6)}${dots("M520 286 C520 220 500 170 480 130",1.8,"rein",3,6)}${dots("M520 286 C560 260 590 250 610 240",1.6,"rein",2,6)}${dots("M340 140 L340 330 H420",2.2,"enz",4,7)}${t(20,40,"Peptides, AA, AG → CCK → enzymes + vésicule",'class="h"')}</g>
<g data-o="3">${t(20,40,"Aussi : VIP (H) → eau + HCO₃⁻ ; gastrine, vague → enzymes",'class="h"')}</g>`,
steps:["Le <b>chyme acide</b> (ion H⁺, stimulus le plus puissant) → cellules <b>S</b> → <b>sécrétine</b> (27 AA) → cellules <b>ductales</b> → eau et <b>bicarbonates</b> qui neutralisent le chyme.","<b>Peptides, AA, acides gras</b> → cellules <b>I</b> → <b>CCK</b> → acinus : suc plus <b>riche en enzymes</b> (pas plus de volume) ; contracte aussi la <b>vésicule</b>.","À retenir : sécrétine et VIP règlent le <b>volume</b> (ductales) ; CCK, gastrine et vague règlent la <b>richesse en enzymes</b> (acineuses)."],
on:(s,k)=>s.querySelector(".__V").classList.toggle("sq",k===2)},

/* 14. VOIES BILIAIRES */
{h:"Voies biliaires",t:"Jeûne vs repas : la bile et le sphincter d'Oddi",vb:"0 0 680 400",svg:`
<path d="M20 40 C140 0 360 10 400 60 C380 110 280 130 180 140 C100 146 30 110 20 40Z" ${F("liver")}/>${tm(180,80,"Foie",'style="font-weight:700"')}
<path d="M300 120 L304 210" class="flow" ${SK("bile",8)}/>${t(312,170,"hépatique commun",'class="s"')}
<path class="__C" d="M304 210 C260 214 220 214 196 212" ${SK("bile",8)}/>
<g class="__V"><path d="M190 170 C225 170 232 205 218 238 C205 262 170 262 162 238 C154 212 166 170 190 170Z" ${F("bile")}/></g>${tm(190,290,"vésicule",'class="s"')}
<path class="__K" d="M304 210 C308 250 306 290 300 326" ${SK("bile",8)}/>${t(316,272,"cholédoque",'class="s"')}
<path d="M640 300 C560 300 420 320 310 332" ${SK("enz",7)}/><path d="M400 300 C480 280 600 270 650 280 L650 320 C580 330 480 340 410 345Z" ${F("panc")} opacity=".7"/>${t(520,368,"pancréas (Wirsung)",'class="s"')}
<rect x="240" y="320" width="60" height="80" ${F("tube2")}/>${t(150,392,"duodénum",'class="s"')}
<circle class="__O" cx="298" cy="333" r="12" style="fill:var(--surface);stroke:var(--bad);stroke-width:7"/>${t(330,330,"Oddi",'style="font-size:17px;font-weight:700"')}
<g data-o="1"><path d="M304 210 C260 214 220 214 196 212" class="flow" ${SK("bile",8)}/>${t(420,236,"Oddi FERMÉ",'class="h"')}${t(420,262,"la bile remplit la vésicule",'class="s"')}</g>
<g data-o="2"><path d="M196 212 C220 214 260 214 304 210" class="flow" ${SK("bile",8)}/><path d="M304 210 C308 250 306 290 300 326" class="flow" ${SK("bile",8)}/>${dots("M300 340 L270 390",1.4,"bile",3,8)}${dots("M270 360 C200 330 170 290 180 262",1.8,"rein",3,6)}${t(60,300,"CCK",'style="fill:var(--rein);font-weight:700"')}${t(420,236,"Oddi OUVERT",'class="h"')}${t(420,262,"chasse biliaire",'class="s"')}</g>`,
steps:["<b>Entre les repas</b> : le sphincter d'Oddi est <b>fermé</b> ; la bile sécrétée en continu par le foie remonte par le canal cystique vers la <b>vésicule</b>, qui la stocke et la concentre.","<b>Au repas</b> (graisses dans le duodénum) : la <b>CCK</b> contracte la vésicule et <b>relâche le sphincter d'Oddi</b> : la bile descend par le cholédoque jusqu'au duodénum (cholagogue)."],
on:(s,k)=>{s.querySelector(".__V").classList.toggle("sq",k===2);const o=s.querySelector(".__O");o.style.stroke=k===2?"var(--good)":"var(--bad)";o.style.strokeWidth=k===2?"3":"7";}},

/* 15. CYCLE ENTÉRO-HÉPATIQUE */
{h:"Cycle entéro-hépatique",t:"Le recyclage des sels biliaires",vb:"0 0 680 350",svg:`
<path d="M340 70 C150 70 90 120 90 175 C90 240 200 290 340 290 C480 290 590 240 590 175 C590 110 480 70 340 70" ${SK("line",14)}/>
${dots("M340 70 C150 70 90 120 90 175 C90 240 200 290 340 290 C480 290 590 240 590 175 C590 110 480 70 340 70",8,"bile",6,8)}
${box(260,40,160,50,"liver","Foie","surface")}${box(10,150,160,50,"tube2","Duodénum")}${box(260,265,160,50,"tube","Iléon","surface")}${box(510,150,160,50,"blood","Veine porte","surface")}
${tm(340,170,"≥ 2 cycles",'class="h"')}${tm(340,196,"par 24 h",'class="s"')}
${dot("M340 315 L340 345",2.5,"muted",5)}${t(360,345,"faible perte (selles)",'class="s"')}
${t(80,110,"bile : émulsion",'class="s"')}${t(110,262,"réabsorption",'class="s"')}`,
steps:["Les sels biliaires sont sécrétés avec la bile, agissent dans l'intestin, sont <b>réabsorbés à l'iléon</b>, reviennent au foie par la <b>veine porte</b> et sont resécrétés : au moins <b>2 cycles par 24 h</b>."]},

/* 16. RÔLE DE LA BILE */
{h:"Rôle de la bile",t:"Émulsion, lipase et micelles",vb:"0 0 680 280",svg:`
<g data-o="1"><circle cx="160" cy="140" r="80" ${F("gland")}/>${tm(160,148,"grosse goutte",'style="font-size:17px"')}${tm(160,250,"triglycérides",'class="s"')}</g>
<g data-s="2">${[[100,90],[170,70],[230,120],[120,170],[200,190],[60,140],[280,70],[290,180],[160,130]].map(([x,y],i)=>`<circle class="pop" cx="${x}" cy="${y}" r="${18+i%3*4}" style="fill:var(--gland);animation-delay:${i*.08}s;fill:var(--gland)"/>`).join("")}${[[140,40],[250,160],[70,200],[310,120]].map(([x,y])=>`<g class="wig"><line x1="${x}" y1="${y}" x2="${x+16}" y2="${y+16}" style="stroke:var(--bile);stroke-width:4"/><circle cx="${x}" cy="${y}" r="6" ${F("bile")}/></g>`).join("")}${t(360,60,"sels biliaires = détergent",'class="h"')}${t(360,90,"↑ surface de contact",'class="s"')}</g>
<g data-s="3">${[[100,90],[230,120],[200,190],[290,180]].map(([x,y])=>`<circle class="pp" cx="${x+16}" cy="${y-14}" r="9" ${F("enz")}/>`).join("")}${t(360,140,"lipase → monoglycérides",'style="fill:var(--enz);font-size:19px"')}</g>
<g data-s="4"><g><circle r="16" ${F("panc")}/>${Array.from({length:8},(_,i)=>`<line x1="${Math.cos(i*.785)*16}" y1="${Math.sin(i*.785)*16}" x2="${Math.cos(i*.785)*26}" y2="${Math.sin(i*.785)*26}" style="stroke:var(--bile);stroke-width:3"/>`).join("")}<animateMotion path="M330 220 H650" dur="3s" repeatCount="indefinite"/></g>${t(360,190,"micelles → absorption des graisses",'style="font-size:19px"')}</g>`,
steps:["Les graisses forment de grosses gouttes : peu de surface pour les enzymes.","La bile, <b>sans enzyme</b>, agit en <b>détergent</b> : ses sels biliaires fragmentent les graisses en fines gouttelettes et <b>augmentent la surface de contact</b>.","La <b>lipase pancréatique</b> dégrade les globules lipidiques surtout en <b>monoglycérides</b> (diglycérides, peu de glycérol libre).","Les sels biliaires forment des <b>micelles</b> avec les AG libres et les monoglycérides : ils <b>activent l'absorption</b> des graisses."]},

/* 17. SURFACE */
{h:"Une surface immense",t:"Trois niveaux de replis",vb:"0 0 680 280",svg:`${arrowDefs}
<g data-s="1"><rect x="10" y="40" width="200" height="190" rx="12" ${F("sunk")}/><path d="M20 170 q20 -60 40 0 t40 0 t40 0 t40 0 t20 -20" ${SK("mucosa",12)}/>${tm(110,260,"replis",'style="font-weight:700"')}</g>
<g data-s="2">${ar("M214 135 H236")}<rect x="240" y="40" width="200" height="190" rx="12" ${F("sunk")}/>${[0,1,2,3,4].map(i=>`<rect class="pop" x="${258+i*36}" y="90" width="22" height="110" rx="11" style="fill:var(--mucosa);animation-delay:${i*.1}s"/>`).join("")}${tm(340,260,"villosités",'style="font-weight:700"')}</g>
<g data-s="3">${ar("M444 135 H466")}<rect x="470" y="40" width="200" height="190" rx="12" ${F("sunk")}/><rect x="500" y="110" width="140" height="100" rx="8" style="fill:var(--cell);stroke:var(--rein)"/>${Array.from({length:14},(_,i)=>`<rect class="pop" x="${504+i*10}" y="80" width="5" height="30" rx="2.5" style="fill:var(--rein);animation-delay:${i*.04}s"/>`).join("")}${tm(570,260,"microvillosités",'style="font-weight:700"')}</g>
<g data-s="4">${tm(340,28,"surface d'échange > 250 m²",'class="h" style="font-size:22px"')}</g>`,
steps:["Premier niveau : les <b>replis</b> de la muqueuse du grêle.","Sur chaque repli, des <b>villosités</b>.","Sur chaque entérocyte, des <b>microvillosités</b> (bordure en brosse).","Résultat : une surface d'absorption de <b>plus de 250 m²</b>."]},

/* 18. DEUX VOIES */
{h:"Deux voies d'absorption",t:"Dans la villosité : sang ou lymphe ?",vb:"0 0 680 400",svg:`
${tm(340,22,"lumière intestinale",'class="s"')}
<path d="M220 380 V150 C220 40 460 40 460 150 V380" ${F("mucosa")}/>
<path d="M262 380 V156 C262 96 418 96 418 156 V380" ${SK("blood",7)}/>
<path d="M340 380 V118" ${SK("lymph",12)}/>
<g data-s="1">${dots("M290 30 L270 150 L262 170 V390",3,"blood",4,8)}${t(10,300,"capillaire sanguin",'style="fill:var(--blood);font-size:18px"')}${t(10,330,"→ veine porte → foie",'style="font-size:17px"')}${t(10,360,"oses, AA, glycérol,",'class="s"')}${t(10,384,"AG courts, eau, sels…",'class="s"')}</g>
<g data-s="2">${dots("M380 30 L345 130 L340 140 V390",3.4,"gland",3,11)}${t(476,240,"chylifère",'style="fill:var(--lymph);font-size:18px"')}${t(476,270,"→ chyle, lymphe",'style="font-size:17px"')}${t(476,296,"→ v. sous-clavière G",'style="font-size:17px"')}${t(476,330,"majorité des lipides",'class="s"')}${t(476,354,"(chylomicrons)",'class="s"')}</g>`,
steps:["<b>Voie sanguine</b> : la majeure partie de l'eau et des sels, les vitamines, les oses, les acides aminés, le glycérol, les AG à chaîne courte → capillaire → <b>veine porte → foie</b>.","<b>Voie lymphatique</b> : la majeure partie des lipides, sous forme de <b>chylomicrons</b>, gagne le <b>chylifère</b> central ; la lymphe rejoint le sang à la veine sous-clavière gauche, sans passer d'abord par le foie."]},

/* 19. CRANE */
{h:"B. Glucides",t:"Modèle de Crane : l'entrée des sucres",vb:"0 0 680 360",svg:`
${tm(340,24,"lumière",'class="s"')}
<rect x="150" y="80" width="380" height="200" rx="14" style="fill:var(--cell);stroke:var(--rein);stroke-width:2"/>${tm(340,190,"entérocyte",'class="s"')}
${Array.from({length:30},(_,i)=>`<rect x="${154+i*12.5}" y="62" width="6" height="20" rx="3" ${F("rein")} opacity=".5"/>`).join("")}
<rect x="10" y="306" width="660" height="40" rx="10" style="fill:var(--bloodsoft)"/>${t(20,332,"capillaire sanguin",'style="fill:var(--blood);font-size:17px"')}
<rect x="222" y="70" width="56" height="26" rx="8" ${F("enz")}/><rect x="402" y="70" width="56" height="26" rx="8" ${F("warn")}/>
<g data-s="1">${dot("M236 30 V200",2.4,"base",7)}${dot("M262 30 V200",2.4,"gland",11)}${t(10,50,"Na⁺ + glucose",'style="font-size:18px;fill:var(--enz);font-weight:700"')}${t(10,74,"(ou galactose)",'class="s"')}</g>
<g data-s="2">${dot("M430 30 V200",2.6,"warn",11)}${t(470,50,"fructose",'style="font-size:18px;fill:var(--warn);font-weight:700"')}${t(470,74,"diffusion facilitée",'class="s"')}</g>
<g data-s="3">${dot("M262 210 V326",2,"gland",11)}${dot("M430 210 V326",2,"warn",11)}${t(20,300,"sortie basale : diffusion facilitée",'style="font-size:16px"')}</g>
<g data-s="4"><circle cx="340" cy="280" r="16" ${F("good")}/>${dot("M330 250 V320",1.6,"base",6)}${dot("M350 320 V250",1.6,"filtrat",6)}${t(370,262,"pompe Na⁺/K⁺ (complément)",'style="font-size:16px"')}</g>`,
steps:["<b>Glucose et galactose</b> : <b>transport actif secondaire couplé au Na⁺</b>. Le Na⁺ augmente la perméabilité de la membrane au glucose (modèle de Crane).","<b>Fructose</b> : <b>diffusion facilitée</b>, sans Na⁺.","Les oses quittent l'entérocyte par diffusion facilitée vers le capillaire sanguin.","(Complément) La pompe Na⁺/K⁺-ATPase basale maintient le gradient de Na⁺ qui alimente le cotransport : d'où le nom « actif secondaire »."]},

/* 20. LIPIDES */
{h:"D. Lipides",t:"Des triglycérides aux chylomicrons",vb:"0 0 680 392",svg:`
<rect x="300" y="40" width="230" height="260" rx="14" style="fill:var(--cell);stroke:var(--rein);stroke-width:2"/>${tm(415,330,"entérocyte",'class="s"')}
<rect x="560" y="20" width="44" height="330" rx="20" style="fill:var(--lymphsoft)"/>${t(612,60,"chylifère",'style="fill:var(--lymph);font-size:16px" transform="rotate(90 612 60)"')}
${tm(140,30,"lumière",'class="s"')}
<g data-s="1"><circle cx="100" cy="110" r="44" ${F("gland")}/>${[[200,80],[220,140],[180,190]].map(([x,y])=>`<circle class="pop" cx="${x}" cy="${y}" r="20" ${F("gland")}/>`).join("")}${t(20,190,"émulsion",'style="font-size:17px"')}</g>
<g data-s="2">${[[200,80],[220,140],[180,190]].map(([x,y])=>`<circle class="pp" cx="${x+18}" cy="${y-14}" r="8" ${F("enz")}/>`).join("")}${t(20,220,"lipase + colipase",'style="fill:var(--enz);font-size:17px"')}${t(20,244,"→ AG + monoglycérides",'style="font-size:17px"')}</g>
<g data-s="3">${[0,1].map(i=>`<g><circle r="14" ${F("panc")}/>${Array.from({length:8},(_,j)=>`<line x1="${Math.cos(j*.785)*14}" y1="${Math.sin(j*.785)*14}" x2="${Math.cos(j*.785)*22}" y2="${Math.sin(j*.785)*22}" style="stroke:var(--bile);stroke-width:3"/>`).join("")}<animateMotion path="M190 ${110+i*70} H290" dur="2.4s" begin="${-i*1.2}s" repeatCount="indefinite"/></g>`).join("")}${t(20,272,"micelles (sels biliaires)",'style="font-size:17px"')}</g>
<g data-s="4">${dots("M296 120 H360",1.4,"warn",3,6)}${dot("M296 250 H330 V300",2,"blood",6)}${t(310,380,"AG courts → sang",'style="fill:var(--blood);font-size:16px"')}${t(20,300,"diffusion simple ; glycérol direct",'style="font-size:16px"')}</g>
<g data-s="5"><circle class="pop" cx="450" cy="150" r="30" ${F("gland")}/>${tm(450,156,"TG",'style="font-size:16px"')}${t(320,226,"resynthèse des TG",'style="font-size:16px"')}${t(320,250,"→ chylomicrons",'style="font-size:16px;font-weight:700"')}</g>
<g data-s="6">${dot("M480 150 H582 V350",2.6,"gland",14)}${t(20,330,"→ lymphe (chyle)",'style="fill:var(--lymph);font-size:17px;font-weight:700"')}</g>`,
steps:["La bile <b>émulsionne</b> les triglycérides en fines gouttelettes.","La <b>lipase</b> (avec la colipase) libère des <b>acides gras</b> et des <b>monoglycérides</b> (et du glycérol).","Les AG et monoglycérides forment avec les <b>sels biliaires</b> des <b>micelles</b> qui les amènent à la membrane.","Ils entrent par <b>diffusion simple</b> ; le glycérol entre directement ; les <b>AG à chaîne courte</b> rejoignent directement le capillaire sanguin.","Dans l'entérocyte, ils sont <b>retransformés en triglycérides</b>, emballés en <b>chylomicrons</b>.","Les chylomicrons passent dans le <b>chylifère</b> : lymphe (chyle) → veine sous-clavière gauche."]},

/* 21. CÔLON MOTRICITÉ */
{h:"Organisation et motricité",t:"Mouvements du gros intestin",vb:"0 0 680 330",svg:`
<path id="anCol" d="M110 300 V90 Q110 60 140 60 H540 Q570 60 570 90 V250 Q570 290 520 300 H470" style="fill:none;stroke:var(--colon);stroke-width:48;stroke-linejoin:round"/>
${[[110,240],[110,170],[110,110],[200,60],[290,60],[380,60],[470,60],[570,120],[570,190],[570,250]].map(([x,y])=>x===110||x===570?`<line x1="${x-24}" y1="${y}" x2="${x+24}" y2="${y}" style="stroke:var(--surface);stroke-width:3"/>`:`<line x1="${x}" y1="${y-24}" x2="${x}" y2="${y+24}" style="stroke:var(--surface);stroke-width:3"/>`).join("")}
${t(20,320,"cæcum",'class="s"')}${t(420,320,"rectum",'class="s"')}${tm(340,130,"transverse",'class="s"')}
<g data-o="1">${[[110,200],[250,60],[430,60],[570,160]].map(([x,y],i)=>`<circle class="pp" cx="${x}" cy="${y}" r="16" style="fill:var(--ink);opacity:.35;animation-delay:${i*.35}s"/>`).join("")}${tm(340,210,"segmentaires : mélange",'class="h"')}</g>
<g data-o="2 3"><rect x="-6" y="-30" width="12" height="60" style="fill:var(--ink);opacity:.45"><animateMotion path="M200 60 H540 Q570 60 570 90 V250 Q570 290 520 300 H470" dur="3s" rotate="auto" repeatCount="indefinite"/></rect>${dot("M240 60 H540 Q570 60 570 90 V250 Q570 290 520 300 H470",3,"muted",10)}${tm(340,210,"péristaltique de masse",'class="h"')}</g>
<g data-s="3">${tm(340,250,"parasympathique ↑ · sympathique ↓",'style="font-size:18px"')}</g>`,
steps:["Mouvements <b>segmentaires</b> : contractions localisées qui brassent le contenu.","Mouvements <b>péristaltiques de masse</b> : une onde pousse le contenu vers le rectum.","Contrôle végétatif : le <b>parasympathique augmente</b> l'activité, le <b>sympathique l'inhibe</b>."]},

/* 22. FLORE */
{h:"B. Rôle digestif",t:"Le côlon : réabsorption et flore",vb:"0 0 680 320",svg:`
<path d="M40 300 C20 200 40 110 140 90 C260 70 330 140 320 230 C310 300 200 320 40 300Z" ${F("colon")}/>${tm(180,290,"cæcum / côlon",'class="s"')}
${[[90,170],[150,210],[220,160],[250,240],[120,250]].map(([x,y])=>`<path d="M${x} ${y} q20 -14 40 0 t40 0" ${SK("lymph",4)}/>`).join("")}
${[[110,140],[200,200],[260,180],[160,260],[230,130],[90,220]].map(([x,y],i)=>`<rect class="wig" x="${x}" y="${y}" width="24" height="10" rx="5" style="fill:var(--enz);animation-delay:${i*.2}s"/>`).join("")}
${[["CO₂",130],["H₂",190],["CH₄",250],["H₂S",310]].map(([g,x],i)=>`<g class="rise" style="animation-delay:${i*.7}s"><circle cx="${x-60}" cy="150" r="18" style="fill:var(--surface);stroke:var(--muted);stroke-width:2"/><text x="${x-60}" y="156" text-anchor="middle" style="font-size:14px">${g}</text></g>`).join("")}
${t(360,90,"cellulose (fibres) → fermentée",'style="fill:var(--lymph)"')}${t(360,120,"par les bactéries",'class="s"')}
${t(360,170,"produits :",'style="font-weight:700"')}${t(360,198,"éthanol, acide lactique",'style="font-size:18px"')}${t(360,224,"vitamines B et K",'style="font-size:18px"')}
${dots("M320 270 H470",1.8,"base",3,6)}${t(480,278,"eau + électrolytes",'style="font-size:17px"')}${t(480,302,"réabsorbés",'class="s"')}`,
steps:["Le côlon <b>réabsorbe l'eau et les électrolytes</b> d'un contenu presque digéré. Les bactéries <b>fermentent la cellulose</b> (sans enzyme colique) et produisent éthanol, acide lactique, <b>vitamines B et K</b> et des gaz (CO₂, hydrogène, méthane, H₂S)."]}
];

const norm=s=>(s||"").replace(/[’']/g,"'").trim();
function build(f){
  const el=document.createElement("div"); el.className="anim"; const n=f.steps.length;
  el.innerHTML=`<div class="ah"><b>${f.t}</b><span>schéma animé${n>1?` · ${n} étapes`:""}</span></div><svg viewBox="${f.vb}" role="img" aria-label="${f.t}">${f.svg.replace(/class="__W"/,'class="__W"')}</svg><div class="cap"></div>
  <div class="ctl">${n>1?`<button data-a="p" aria-label="Étape précédente">◀</button>`:""}<button data-a="t" aria-label="Pause ou lecture">❚❚</button>${n>1?`<button data-a="n" aria-label="Étape suivante">▶</button><span class="dots">${f.steps.map((_,i)=>`<i data-i="${i+1}"></i>`).join("")}</span>`:""}</div>`;
  const svg=el.querySelector("svg"), cap=el.querySelector(".cap"), tb=el.querySelector('[data-a="t"]');
  let k=1, play=!matchMedia("(prefers-reduced-motion: reduce)").matches, vis=false, timer=null;
  const set=i=>{ k=((i-1+n)%n)+1;
    svg.querySelectorAll("[data-s]").forEach(e=>e.style.display=k>=+e.dataset.s?"":"none");
    svg.querySelectorAll("[data-o]").forEach(e=>e.style.display=e.dataset.o.split(" ").includes(String(k))?"":"none");
    cap.innerHTML=f.steps[k-1]; el.querySelectorAll(".dots i").forEach(d=>d.classList.toggle("on",+d.dataset.i===k));
    if(f.on) f.on(svg,k); };
  const sched=()=>{ clearTimeout(timer); if(play&&vis&&n>1) timer=setTimeout(()=>{ if(!document.body.contains(el)) return; set(k+1); sched(); }, 5200); };
  const playState=()=>{ el.classList.toggle("paused",!play); try{ play?svg.unpauseAnimations():svg.pauseAnimations(); }catch(e){} tb.textContent=play?"❚❚":"▶ Lire"; sched(); };
  el.querySelectorAll("button").forEach(b=>b.onclick=()=>{ const a=b.dataset.a; if(a==="t"){play=!play; playState(); return;} play=false; playState(); set(a==="n"?k+1:k-1); });
  el.querySelectorAll(".dots i").forEach(d=>d.onclick=()=>{ play=false; playState(); set(+d.dataset.i); });
  try{ new IntersectionObserver(es=>{ vis=es[0].isIntersecting; sched(); },{threshold:.4}).observe(el); }catch(e){ vis=true; }
  set(1); playState();
  return el;
}
const inject=()=>{
  document.querySelectorAll("section").forEach(sec=>{
    if(sec.dataset.anim) return; const h=sec.querySelector("h3"); if(!h) return;
    const ht=norm(h.textContent); const f=FIGS.find(x=>ht.startsWith(norm(x.h))); if(!f) return;
    sec.dataset.anim="1"; sec.append(build(f));
  });
};
const root=document.getElementById("app")||document.body;
try{ new MutationObserver(inject).observe(root,{childList:true,subtree:true}); }catch(e){}
inject();
window.__ANIMFIGS=FIGS.length;
}
