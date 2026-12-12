/* ===== Barre des chapitres simple : liste fixe qui défile seule (ordinateur), bouton « Chapitres » (téléphone) ===== */
(function(){
const css=document.createElement("style");
css.textContent=`
@media (min-width:861px){
 .toc{top:58px!important;max-height:calc(100vh - 70px);overflow-y:auto;overscroll-behavior:contain;padding-right:6px;scrollbar-width:thin}
 .toc a{padding:6px 8px}
 .navbar-m{display:none!important}
}
@media (max-width:860px){.course > nav.toc{display:none!important}}
.navbar-m{position:sticky;top:48px;z-index:30;margin:-4px 0 12px;padding:8px 0;background:var(--bg,#f3f3f7)}
.navbar-m button{width:100%;display:flex;justify-content:space-between;align-items:center;border:1px solid var(--line);background:var(--surface);border-radius:10px;padding:9px 12px;font:inherit;font-size:.92rem;color:var(--ink);text-align:left}
.navdrawer{position:fixed;inset:0;z-index:100;background:rgba(20,20,30,.45);display:flex;align-items:flex-end}
.navdrawer .pane{background:var(--surface,#fff);width:100%;max-height:80vh;overflow-y:auto;border-radius:16px 16px 0 0;padding:12px 14px 24px}
.navdrawer h4{margin:12px 4px 4px;font-size:.75rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.navdrawer a{display:flex;gap:8px;padding:9px 8px;border-radius:8px;text-decoration:none;color:var(--ink)}
.navdrawer a.cur{font-weight:700;background:var(--bg,#eee)}
.navdrawer a .num{color:var(--acc);min-width:1.6em;font-family:var(--f-mono)}
`;
document.head.appendChild(css);
function enhance(app){
  const course=app.querySelector(".course"), toc=course&&course.querySelector("nav.toc"); if(!toc) return;
  const cur=toc.querySelector('a[aria-current="true"]');
  if(cur) toc.scrollTop=Math.max(0,cur.offsetTop-toc.clientHeight/3);
  course.parentElement.querySelectorAll(".navbar-m").forEach(x=>x.remove());
  const n=cur&&cur.querySelector(".num"), t=cur?[...cur.children].filter(x=>x!==n).map(x=>x.textContent).join(" ").trim():"";
  const bar=document.createElement("div"); bar.className="navbar-m";
  bar.innerHTML=`<button type="button"><span>☰ ${cur?esc((n?n.textContent+". ":"")+t):"Chapitres"}</span><b>▾</b></button>`;
  course.before(bar);
  bar.querySelector("button").onclick=()=>{
    const d=document.createElement("div"); d.className="navdrawer";
    d.innerHTML=`<div class="pane">${[...toc.children].map(el=>el.tagName==="A"?`<a href="${el.getAttribute("href")}" class="${el===cur?"cur":""}">${el.innerHTML}</a>`:`<h4>${esc(el.textContent.trim())}</h4>`).join("")}</div>`;
    document.body.appendChild(d);
    d.onclick=e=>{ if(e.target===d||e.target.closest("a")) d.remove(); };
  };
}
const base=VIEWS.cours;
VIEWS.cours=(app,cid)=>{ base(app,cid); try{ enhance(app); }catch(e){ console.error(e); } };
if(location.hash.startsWith("#cours")) route();
})();
