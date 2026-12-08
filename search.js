/* Road to GP · site-wide search. Loaded on every page by theme.js.
   Opens from the magnifier button (top right), the home-page search bar, "/" or Ctrl/⌘+K.
   Searches search-index.json (built by tools/build-search.py: every page, lesson step, SCA case, AKT case,
   symptom and PDF guide page) plus your own data on this device: My cases, calendar events and My bank questions. */
(function(){
"use strict";
if(window.RTG_SEARCH)return;window.RTG_SEARCH=1;
const D=document,KINDS={lesson:"Lesson",walk:"Walkthrough",pdf:"PDF guide",sca:"SCA case",case:"AKT case",symptom:"Symptom",pres:"Presentation",abx:"Antibiotics",page:"Page",mine:"Yours"};
const FILTERS=[["all","All"],["lesson","Lessons"],["pdf","PDF guides"],["sca","SCA"],["case","AKT cases"],["pres","Presentations"],["mine","Yours"],["page","Other"]];
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const norm=s=>String(s||"").normalize("NFKD").replace(/[̀-ͯ]/g,"").replace(/[₀-₉]/g,c=>String(c.charCodeAt(0)-8320)).toLowerCase().replace(/[^a-z0-9%.+]+/g," ").replace(/(^|\s)[.+]+|[.+]+(\s|$)/g," ").trim();
const get=k=>{try{return JSON.parse(localStorage.getItem(k)||"null")}catch(e){return null}};
let IDX=null,loading=null,filt="all",sel=0,shown=[];

/* ---------- styles ---------- */
const css=D.createElement("style");css.textContent=`
#rtg-sbtn{position:fixed;top:12px;right:60px;z-index:98;width:40px;height:40px;border-radius:50%;border:1px solid rgba(127,140,150,.45);background:rgba(22,33,42,.82);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;box-shadow:0 2px 8px rgba(0,0,0,.2);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
#rtg-s{position:fixed;inset:0;z-index:200;background:rgba(10,16,20,.55);display:flex;justify-content:center;align-items:flex-start;padding:min(8vh,70px) 12px 12px;-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)}
#rtg-s[hidden]{display:none}
#rtg-s .p{--bg:#fff;--ink:#17222b;--mut:#5b6873;--line:#dde3e7;--soft:#f3f6f7;--acc:#b3263a;width:min(760px,100%);max-height:calc(100vh - min(8vh,70px) - 24px);display:flex;flex-direction:column;background:var(--bg);color:var(--ink);border-radius:16px;box-shadow:0 24px 60px rgba(0,0,0,.35);overflow:hidden;font:16px/1.45 "Atkinson Hyperlegible",system-ui,sans-serif}
@media (prefers-color-scheme:dark){:root:not([data-theme=light]) #rtg-s .p{--bg:#172128;--ink:#e7edf0;--mut:#9aabb4;--line:#2b3b45;--soft:#1e2c35;--acc:#ff6b78}}
:root[data-theme=dark] #rtg-s .p{--bg:#172128;--ink:#e7edf0;--mut:#9aabb4;--line:#2b3b45;--soft:#1e2c35;--acc:#ff6b78}
#rtg-s .top{display:flex;gap:8px;align-items:center;padding:12px 14px;border-bottom:1px solid var(--line)}
#rtg-s .top svg{flex:0 0 auto;color:var(--mut)}
#rtg-s input{flex:1;font:inherit;font-size:18px;border:0;outline:0;background:transparent;color:var(--ink);min-width:0}
#rtg-s .x{all:unset;font-size:14px;border:1px solid var(--line);background:var(--soft);color:var(--ink);border-radius:8px;padding:4px 10px;cursor:pointer}
#rtg-s .f{display:flex;gap:6px;overflow-x:auto;padding:8px 14px;border-bottom:1px solid var(--line);scrollbar-width:none}
#rtg-s .f button{all:unset;box-sizing:border-box;flex:0 0 auto;line-height:1.3;font:700 13px "Atkinson Hyperlegible",system-ui,sans-serif;border:1px solid var(--line);background:var(--bg);color:var(--mut);border-radius:20px;padding:5px 11px;cursor:pointer}
#rtg-s .f button.on{background:var(--ink);color:var(--bg);border-color:var(--ink)}
#rtg-s .f small{font-weight:400;opacity:.8;margin-left:3px}
#rtg-s .r{overflow-y:auto;padding:6px}
#rtg-s a.it{display:block;text-decoration:none;color:inherit;border-radius:10px;padding:10px 12px}
#rtg-s a.it.on,#rtg-s a.it:hover{background:var(--soft)}
#rtg-s .it .h{display:flex;gap:8px;align-items:baseline;flex-wrap:wrap}
#rtg-s .it b{font-size:16px}
#rtg-s .k{font:700 11px "IBM Plex Mono",ui-monospace,monospace;letter-spacing:.06em;text-transform:uppercase;color:#fff;background:var(--kc,#5b6873);border-radius:4px;padding:1px 6px;white-space:nowrap}
#rtg-s .c{font-size:13px;color:var(--mut)}
#rtg-s .sn{font-size:14px;color:var(--mut);margin-top:3px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
#rtg-s mark{background:#ffe27a;color:#17222b;border-radius:3px;padding:0 1px}
#rtg-s .msg{padding:16px 14px;color:var(--mut);font-size:15px}
#rtg-s .msg button{all:unset;display:inline-block;font-size:14px;border:1px solid var(--line);background:var(--soft);color:var(--ink);border-radius:20px;padding:4px 12px;margin:4px 4px 0 0;cursor:pointer}
#rtg-s .ft{padding:8px 14px;border-top:1px solid var(--line);font-size:12px;color:var(--mut);display:flex;gap:14px;flex-wrap:wrap}
@media (max-width:600px){#rtg-s{padding:0}#rtg-s .p{max-height:100vh;height:100vh;border-radius:0}#rtg-s .ft{display:none}}`;
D.head.appendChild(css);
const KC={lesson:"#1b7a8c",walk:"#5b6873",pdf:"#6d28d9",sca:"#7a4bc2",case:"#b86e00",symptom:"#2e7d4f",pres:"#1f5f8b",abx:"#8a3b12",page:"#1f3a5f",mine:"#b3263a"};
const ICON='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M15.5 15.5L21 21" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';

/* ---------- UI ---------- */
const btn=D.createElement("button");btn.id="rtg-sbtn";btn.type="button";btn.title="Search the site ( / )";btn.setAttribute("aria-label","Search the site");btn.innerHTML=ICON;
const ov=D.createElement("div");ov.id="rtg-s";ov.hidden=true;ov.setAttribute("role","dialog");ov.setAttribute("aria-label","Search");
ov.innerHTML=`<div class="p"><div class="top">${ICON}<input type="search" id="rtg-sq" placeholder="Search anything…" autocomplete="off" spellcheck="false" aria-label="Search"><button class="x" type="button" id="rtg-sx">Esc</button></div>
<div class="f" id="rtg-sf"></div><div class="r" id="rtg-sr" role="listbox"></div><div class="ft"><span>↑↓ to move · Enter to open · Esc to close</span><span>Press / anywhere to search</span></div></div>`;
function mount(){D.body.appendChild(btn);D.body.appendChild(ov)}
if(D.body)mount();else D.addEventListener("DOMContentLoaded",mount);
const $=id=>D.getElementById(id);

function open(q){ov.hidden=false;D.documentElement.style.overflow="hidden";const i=$("rtg-sq");if(q!==undefined)i.value=q;i.focus();i.select();load().then(run)}
function close(){ov.hidden=true;D.documentElement.style.overflow=""}
window.RTG_SEARCH_OPEN=open;
btn.onclick=()=>open();
ov.addEventListener("click",e=>{if(e.target===ov)close()});
D.addEventListener("keydown",e=>{const t=e.target,typing=t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
 if(!ov.hidden){if(e.key==="Escape"){e.preventDefault();close()}else if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();move(e.key==="ArrowDown"?1:-1)}else if(e.key==="Enter"&&t.id==="rtg-sq"){const a=$("rtg-sr").querySelector("a.it.on");if(a){e.preventDefault();go(a)}}return}
 if((e.key==="k"||e.key==="K")&&(e.ctrlKey||e.metaKey)){e.preventDefault();open()}else if(e.key==="/"&&!typing){e.preventDefault();open()}});
D.addEventListener("click",e=>{if(e.target.id==="rtg-sx")close()});
let tmr;D.addEventListener("input",e=>{if(e.target.id==="rtg-sq"){clearTimeout(tmr);tmr=setTimeout(run,120)}});

/* ---------- data ---------- */
function load(){if(IDX)return Promise.resolve();if(loading)return loading;
 $("rtg-sr").innerHTML=`<div class="msg">Loading the search index…</div>`;
 loading=fetch("/search-index.json").then(r=>r.json()).then(d=>{IDX=d.e.map(e=>({...e,n:norm(e.t+" "+(e.s||"")),nx:norm(e.x)}))}).catch(()=>{IDX=[];$("rtg-sr").innerHTML=`<div class="msg">The search index couldn't load. Check your connection and try again.</div>`});
 return loading}
let MINE_N={};
function mine(){const out=[],add=(u,t,c,x)=>out.push({u,t,c,k:"mine",x,n:norm(t),nx:norm(x)}),flat=o=>typeof o==="string"?o:Array.isArray(o)?o.map(flat).join(" · "):o&&typeof o==="object"?Object.values(o).map(flat).join(" · "):"";
 const safe=f=>{try{f()}catch(e){}};MINE_N={cases:0,cal:0,bank:0};
 safe(()=>{const cs=get("cgn-cases");if(cs&&cs.c)Object.values(cs.c).forEach(c=>{if(!c||(cs.del||{})[c.id])return;MINE_N.cases++;add("/cases/","My case: "+(c.p||c.sym||"untitled")+(c.d?" ("+c.d+")":""),"My cases",flat(c))});
 if(cs&&cs.sym)Object.entries(cs.sym).forEach(([id,s])=>{if(s&&!s.gone)add("/cases/#library","Symptom (yours): "+(s.name||id),"Symptom library",flat(s))})});
 safe(()=>{const cal=get("cgn-calendar");if(cal&&cal.ev)Object.values(cal.ev).forEach(v=>{if(!v||(cal.del||{})[v.id])return;MINE_N.cal++;add("/calendar/",(v.t||"Event")+(v.d?" · "+new Date(v.d+"T00:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}):""),"Calendar",[v.t,v.loc,v.n,v.d].filter(Boolean).join(" · "))})});
 safe(()=>{const ab=get("cgn-abx");if(ab&&ab.items)ab.items.forEach(e=>add("/antimicrobials/#"+String(e.n).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""),"Antibiotics: "+e.n,"Antimicrobial library (private)",flat([e.w,e.f,e.a,e.c,e.r,e.x,e.k]).replace(/\*\*/g,"")))});
 safe(()=>{const mb=get("cgn-mybank");if(mb&&mb.q)Object.entries(mb.q).forEach(([k,q])=>{if(!q||(mb.del||{})[q.id||k])return;MINE_N.bank++;add("/mybank/#q="+encodeURIComponent(q.id||k),"My bank: "+String(q.s||"").slice(0,80),"My bank"+(q.topic?" · "+q.topic:""),flat([q.s,q.o,q.e,q.topic,q.area]))})});
 return out}

/* ---------- search ---------- */
function terms(q){return norm(q).split(" ").filter(Boolean)}
function has(hay,t){if(t.length<=3){const i=hay.indexOf(t);if(i<0)return false;return new RegExp("(^|\\s)"+t.replace(/[.+%]/g,"\\$&")+"(\\s|$)").test(hay)||new RegExp("(^|\\s)"+t.replace(/[.+%]/g,"\\$&")).test(hay)}return hay.includes(t)}
function score(e,ts,phrase){let s=0;for(const t of ts){const inT=e.n.includes(t),inX=has(e.nx,t);if(!inT&&!inX)return -1;if(inT)s+=30+(e.n.startsWith(t)?15:0);if(inX){let c=0,i=-1;while(c<8&&(i=e.nx.indexOf(t,i+1))>=0)c++;s+=c}}
 if(ts.length>1){if(e.n.includes(phrase))s+=40;else if(e.nx.includes(phrase))s+=15}
 s+={lesson:8,sca:5,case:3,symptom:3,pres:6,abx:6,mine:10,page:2,pdf:0,walk:-6}[e.k]||0;return s}
function run(){const q=$("rtg-sq").value,ts=terms(q),box=$("rtg-sr");
 if(!IDX)return;
 if(!ts.length){const rec=get("rtg-search-recent")||[];
  mine();$("rtg-sf").innerHTML="";box.innerHTML=`<div class="msg">On this device: <b>${MINE_N.bank}</b> My bank questions, <b>${MINE_N.cases}</b> of your cases, <b>${MINE_N.cal}</b> calendar events.<br><br>Search everything: lessons, both PDF guides page by page, all 88 SCA cases, AKT cases, the symptom library, and your own cases, calendar and My bank questions.${rec.length?`<br><br>Recent: ${rec.map(r=>`<button type="button" data-r="${esc(r)}">${esc(r)}</button>`).join("")}`:`<br><br>Try: <button type="button" data-r="isotretinoin">isotretinoin</button><button type="button" data-r="CHA2DS2-VASc">CHA2DS2-VASc</button><button type="button" data-r="safety netting">safety netting</button><button type="button" data-r="number needed to treat">number needed to treat</button>`}</div>`;
  box.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>{$("rtg-sq").value=b.dataset.r;run()});return}
 const phrase=ts.join(" "),pool=IDX.concat(mine()),hits=[];
 for(const e of pool){const s=score(e,ts,phrase);if(s>=0)hits.push([s,e])}
 hits.sort((a,b)=>b[0]-a[0]);
 const counts={};hits.forEach(([,e])=>{const k=e.k==="walk"||e.k==="symptom"?(e.k==="walk"?"lesson":"case"):e.k;counts[k]=(counts[k]||0)+1});
 $("rtg-sf").innerHTML=FILTERS.map(([k,l])=>{const n=k==="all"?hits.length:counts[k]||0;return (k==="all"||n)?`<button type="button" class="${filt===k?"on":""}" data-f="${k}">${l}<small>${n}</small></button>`:""}).join("");
 $("rtg-sf").querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{filt=b.dataset.f;run();$("rtg-sq").focus()});
 const fk=e=>e.k==="walk"?"lesson":e.k==="symptom"?"case":e.k;
 shown=hits.filter(([,e])=>filt==="all"||fk(e)===filt).slice(0,60).map(([,e])=>e);
 if(!shown.length){box.innerHTML=`<div class="msg">Nothing found for “${esc(q)}”${filt!=="all"?" in this filter":""}. Try fewer or different words, or a drug or condition name.</div>`;return}
 sel=0;box.innerHTML=shown.map((e,i)=>`<a class="it${i===0?" on":""}" href="${esc(link(e,ts))}" data-i="${i}" role="option"><div class="h"><span class="k" style="--kc:${KC[e.k]||"#5b6873"}">${KINDS[e.k]||"Page"}</span><b>${hl(e.t,ts)}</b>${e.s?`<span class="c">› ${esc(e.s)}</span>`:""}</div><div class="c">${esc(e.c||"")}</div><div class="sn">${snip(e.x,ts)}</div></a>`).join("");
 box.querySelectorAll("a.it").forEach(a=>a.addEventListener("click",ev=>{if(ev.metaKey||ev.ctrlKey||ev.shiftKey)return;ev.preventDefault();go(a)}))}
function link(e,ts){if(e.k==="pdf"||e.k==="sca"||e.k==="case"||e.k==="mine"||e.k==="symptom"||e.k==="pres"||e.u.includes("#"))return e.u;
 const w=firstWords(e.x,ts);return w?e.u+"#:~:text="+encodeURIComponent(w):e.u}
function firstWords(x,ts){const lx=x.toLowerCase();for(const t of ts){const i=lx.indexOf(t);if(i>=0){const m=x.slice(i).match(/^[^\s.,;:·()]+(?:\s+[^\s.,;:·()]+){0,3}/);return m?m[0]:null}}return null}
function go(a){const q=$("rtg-sq").value.trim();if(q){const r=(get("rtg-search-recent")||[]).filter(x=>x.toLowerCase()!==q.toLowerCase());r.unshift(q);try{localStorage.setItem("rtg-search-recent",JSON.stringify(r.slice(0,8)))}catch(e){}}
 close();const h=a.getAttribute("href");try{sessionStorage.setItem("rtg-hit",JSON.stringify({p:h.split("#")[0].split("?")[0],ts:terms($("rtg-sq").value)}))}catch(e){}if(/\.pdf(#|$)/.test(h)){window.open(h,"_blank","noopener");return}location.href=h;
 if(h.split("#")[0]===location.pathname+location.search&&h.includes("#")&&!/^\/mybank\//.test(h))setTimeout(()=>location.reload(),50)}
function move(d){const as=[...$("rtg-sr").querySelectorAll("a.it")];if(!as.length)return;sel=(sel+d+as.length)%as.length;as.forEach((a,i)=>a.classList.toggle("on",i===sel));as[sel].scrollIntoView({block:"nearest"})}
function rx(ts){return new RegExp("("+ts.filter(t=>t.length>1).map(t=>t.replace(/[.*+?^${}()|[\]\\%]/g,"\\$&")).join("|")+")","gi")}
function hl(s,ts){const r=rx(ts);return esc(s).replace(r,"<mark>$1</mark>")}
function snip(x,ts){if(!x)return "";const lx=x.toLowerCase();let i=lx.indexOf(ts.join(" "));
 if(i<0){let best=-1,bs=-1;for(const t of ts){let j=-1,n=0;while(n++<25&&(j=lx.indexOf(t,j+1))>=0){const w=lx.slice(Math.max(0,j-120),j+160),sc=ts.filter(u=>w.includes(u)).length;if(sc>bs){bs=sc;best=j}}if(bs===ts.length)break}i=best}
 if(i<0)return esc(x.slice(0,160));const a=Math.max(0,i-60),b=Math.min(x.length,i+160);return (a?"… ":"")+hl(x.slice(a,b),ts)+(b<x.length?" …":"")}
})();
