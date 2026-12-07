/* Road to GP · Daily Review state, shared by AKT practice, the Mistakes tracker and the Study room.
   Worked out from the answer log in cgn-v1 (so private sync carries it) plus learning points in cgn-points.
   Each question that has gone wrong has one status:
     active   – needs Daily Review: a wrong answer anywhere, an "I guessed" answer, or a relapse
     reviewed – passed Daily Review (read the explanation, then answered right); it now comes back in Daily Practice
     fixed    – answered right again later, outside Daily Review
   Log entries this file reads: {id, ok, t, a (option chosen), src, rv:1 (Daily Review: "I understand this now"),
   rv:1+hold:1 ("Still not sure": stays active, hidden for 2 days), why (reason picked in review), g:1 ("I guessed" marker)}.
   Answers logged before RV0 follow the old rule: any right answer after a wrong one fixes it.
   Learning points (cgn-points) you've rated Not sure are also active, until you get their question right in Daily Review. */
(function(){
"use strict";
const RV0=Date.parse("2026-12-06T00:00:00Z"),CAP=15;
const get=k=>{try{return JSON.parse(localStorage.getItem(k)||"null")}catch(e){return null}};
const dk=t=>{const d=t?new Date(t):new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
function states(log){
 if(!log){const v=get("cgn-v1");log=(v&&v.log)||[]}
 const S={},L=log.slice().sort((a,b)=>(a.t||0)-(b.t||0));
 for(const x of L){if(!x||!x.id||/^gen-/.test(x.id))continue;
  const s=S[x.id]||(S[x.id]={st:null,w:0,k:0,t:0,g:0,n:0});
  const activate=()=>{s.snz=0;if(s.st==="reviewed"||s.st==="fixed")s.k++;if(s.st!=="active"){s.st="active";s.t=x.t}};
  if(x.g){activate();s.g=1;s.gt=x.t;continue}
  if(x.hold){s.snz=x.t+2*864e5;if(x.why)s.why=x.why;continue}   /* "Still not sure": stays active, back in 2 days */
  if(!x.rv)s.n++;
  if(!x.ok){s.w++;s.lw=x.t;if(x.a!==undefined)s.a=x.a;s.src=x.src||"";activate();continue}
  if(x.rv){if(s.st==="active"){s.st="reviewed";s.rt=x.t;s.snz=0;if(x.why)s.why=x.why}continue}
  if(x.t<RV0){if(s.st==="active")s.st="fixed",s.ft=x.t;continue}
  if(s.st==="reviewed"){s.st="fixed";s.ft=x.t}}
 for(const id in S){const s=S[id];if(!s.st){delete S[id];continue}s.repeat=s.st==="active"&&(s.w>=2||s.k>0)}
 return S}
/* learning points rated Not sure: question ids, with the time they became unsure (oldest first) */
function unsurePoints(){const P=get("cgn-points");if(!P||!P.pts)return {};const o={};
 for(const pid in P.pts){const c=(P.p||{})[pid];if(!c||c.sure)continue;o[pid.replace(/^lp-/,"")]={t:c.miss||c.due||0,txt:P.pts[pid].t}}return o}
function markSure(qid){try{const P=get("cgn-points"),pid="lp-"+qid;if(!P||!P.pts||!P.pts[pid])return;P.p=P.p||{};const c=P.p[pid]||{box:0,due:0,n:0,ok:0};
 c.sure=1;c.miss=0;c.n=(c.n||0)+1;c.ok=(c.ok||0)+1;c.due=Date.now()+864e5;P.p[pid]=c;localStorage.setItem("cgn-points",JSON.stringify(P))}catch(e){}}
function pointText(qid){const P=get("cgn-points");return P&&P.pts&&P.pts["lp-"+qid]?P.pts["lp-"+qid].t:""}
/* ids reviewed today (Daily Review retries, right or wrong) */
function doneToday(log){if(!log){const v=get("cgn-v1");log=(v&&v.log)||[]}const k=dk(),s=new Set();log.forEach(x=>{if(x&&x.rv&&dk(x.t)===k)s.add(x.id)});return s}
/* the review queue: active questions and unsure points, oldest first. ok(id) filters to questions that exist and are in scope */
function queue(ok,log){const S=states(log),U=unsurePoints(),m={};
 for(const id in S)if(S[id].st==="active"&&(!ok||ok(id)))m[id]={id,t:S[id].t,why:S[id].g&&!S[id].w?"guess":S[id].k?"relapse":"wrong",s:S[id]};
 for(const id in U)if(!m[id]&&(!ok||ok(id))&&!(S[id]&&S[id].st==="reviewed"&&S[id].rt>U[id].t))m[id]={id,t:U[id].t,why:"point",s:S[id]||null};
 return Object.values(m).sort((a,b)=>a.t-b.t)}
/* ---- personal notes (agreed 7 Dec 2026): your own note on a question, saved in cgn-v1.rules[id] = {txt, t, why} (synced, newest wins),
   shown under the explanation wherever the question comes up, clearly marked as yours. An emptied note is kept as {txt:""} so the deletion syncs. ---- */
const escH=s=>String(s??"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
function note(id){const v=get("cgn-v1"),r=v&&v.rules&&v.rules[id];return r&&r.txt&&r.txt.trim()?r:null}
function setNote(id,txt,why){try{const v=get("cgn-v1")||{q:{},log:[],cases:{}};v.rules=v.rules||{};const old=v.rules[id]||{},t=String(txt||"").trim();
 v.rules[id]={txt:t,t:Date.now(),why:why||old.why||""};localStorage.setItem("cgn-v1",JSON.stringify(v))}catch(e){}}
const NCSS=`.pnote{margin-top:10px;border:1px solid color-mix(in srgb,#b8860b 45%,transparent);border-left:5px solid #c79100;background:color-mix(in srgb,#f2c14e 14%,var(--card,#fff));border-radius:10px;padding:9px 12px;color:inherit;text-align:left}
.pnote .pn-h{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:color-mix(in srgb,#8a6100 80%,currentColor)}
.pnote .pn-t{white-space:pre-wrap;margin-top:4px;font-size:15px;line-height:1.5}
.pnote button{font:inherit;font-size:13px;font-weight:700;border:1px solid color-mix(in srgb,#b8860b 45%,transparent);background:transparent;color:inherit;border-radius:999px;padding:3px 11px;cursor:pointer;text-transform:none;letter-spacing:0}
.pnote textarea{width:100%;box-sizing:border-box;margin-top:6px;font:inherit;font-size:15px;padding:8px 10px;border-radius:8px;border:1px solid color-mix(in srgb,#b8860b 45%,transparent);background:var(--card,#fff);color:inherit;min-height:90px}
.pnote .pn-r{display:flex;gap:8px;justify-content:flex-end;margin-top:6px}
.pn-add{margin-top:10px;font:inherit;font-size:14px;font-weight:700;border:1px dashed color-mix(in srgb,#b8860b 60%,transparent);background:transparent;color:inherit;border-radius:10px;padding:6px 12px;cursor:pointer}`;
function ncss(){if(document.getElementById("pn-css"))return;const st=document.createElement("style");st.id="pn-css";st.textContent=NCSS;document.head.appendChild(st)}
/* the note box (or an "add" button) for one question */
function noteHTML(id,opts){ncss();const r=note(id),ro=opts&&opts.readOnly;
 if(!r)return ro?"":`<div data-pn="${escH(id)}"><button type="button" class="pn-add" data-pn-edit>+ Add personal note</button></div>`;
 return `<div data-pn="${escH(id)}"><div class="pnote"><div class="pn-h"><span>Personal note</span>${ro?"":`<button type="button" data-pn-edit>Edit</button>`}</div><div class="pn-t">${escH(r.txt)}</div></div></div>`}
/* make every note box in root editable; onSave(id,txt) runs after a save */
function bindNotes(root,onSave){if(!root)return;root.querySelectorAll("[data-pn]").forEach(box=>{const id=box.dataset.pn;
 box.onclick=e=>{if(!e.target.closest("[data-pn-edit]"))return;e.preventDefault();const r=note(id);
  box.innerHTML=`<div class="pnote"><div class="pn-h"><span>Personal note</span></div><textarea placeholder="What you looked up or worked out about this question, in your own words">${escH(r?r.txt:"")}</textarea><div class="pn-r">${r?`<button type="button" data-pn-del>Delete</button>`:""}<button type="button" data-pn-cancel>Cancel</button><button type="button" data-pn-save style="background:#c79100;color:#fff;border-color:#c79100">Save</button></div></div>`;
  const ta=box.querySelector("textarea");ta.focus();ta.addEventListener("keydown",ev=>ev.stopPropagation());
  const redraw=()=>{box.outerHTML=noteHTML(id);bindNotes(root,onSave)};
  box.querySelector("[data-pn-cancel]").onclick=redraw;
  box.querySelector("[data-pn-save]").onclick=()=>{setNote(id,ta.value);onSave&&onSave(id,ta.value);redraw()};
  const del=box.querySelector("[data-pn-del]");if(del)del.onclick=()=>{if(confirm("Delete this personal note?")){setNote(id,"");onSave&&onSave(id,"");redraw()}}}})}
window.RTG_REVIEW={RV0,CAP,states,queue,unsurePoints,markSure,pointText,doneToday,dk,note,setNote,noteHTML,bindNotes};
})();
