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
.pnote textarea{width:100%;box-sizing:border-box;margin-top:6px;font:inherit;font-size:15px;padding:8px 10px;border-radius:8px;border:1px solid color-mix(in srgb,#b8860b 45%,transparent);background:var(--card,#fff);color:inherit;min-height:54px;resize:vertical}
.pnote .pn-r{display:flex;gap:8px;justify-content:flex-end;margin-top:6px}
.pnote .pn-s{font-weight:700;letter-spacing:0;text-transform:none;opacity:.8}
.pnote.empty{border-style:dashed}.pnote.empty textarea{min-height:0}
.pn-add{margin-top:10px;font:inherit;font-size:14px;font-weight:700;border:1px dashed color-mix(in srgb,#b8860b 60%,transparent);background:transparent;color:inherit;border-radius:10px;padding:6px 12px;cursor:pointer}`;
function ncss(){if(document.getElementById("pn-css"))return;const st=document.createElement("style");st.id="pn-css";st.textContent=NCSS;document.head.appendChild(st)}
/* the note box for one question (agreed 8 Dec 2026): always open, saves itself a second after you stop typing and when you
   leave the box, stays editable; Delete asks first. Works on any page that shows noteHTML, through the listeners below. */
const tfmt=t=>{const d=new Date(t);return d.toDateString()===new Date().toDateString()?d.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"}):d.toLocaleDateString("en-GB",{day:"numeric",month:"short"})};
function noteHTML(id,opts){ncss();const r=note(id),ro=opts&&opts.readOnly;
 if(ro)return r?`<div class="pnote"><div class="pn-h"><span>Personal note</span></div><div class="pn-t">${escH(r.txt)}</div></div>`:"";
 return `<div data-pn="${escH(id)}"><div class="pnote${r?"":" empty"}"><div class="pn-h"><span>Personal note</span><span class="pn-s">${r?"Saved "+tfmt(r.t):"Saves automatically"}</span></div><textarea rows="${r?Math.min(12,Math.max(2,r.txt.split("\n").length+1)):2}" placeholder="Add your own note: what you looked up or worked out about this question" aria-label="Personal note">${escH(r?r.txt:"")}</textarea><div class="pn-r"${r?"":" hidden"}><button type="button" data-pn-del>Delete note</button></div></div></div>`}
/* kept for callers that want to know when a note changes: onSave(id,txt) */
function bindNotes(root,onSave){if(!root)return;root.querySelectorAll("[data-pn]").forEach(box=>{box.__pn=onSave})}
const pnTimers={};
function pnSave(box){const id=box.dataset.pn,ta=box.querySelector("textarea");if(!ta)return;clearTimeout(pnTimers[id]);
 const r=note(id),v=ta.value.trim();if((r?r.txt:"")===v)return;setNote(id,v);const s=box.querySelector(".pn-s");if(s)s.textContent=v?"Saved ✓ "+tfmt(Date.now()):"Saves automatically";
 box.querySelector(".pnote").classList.toggle("empty",!v);const rr=box.querySelector(".pn-r");if(rr)rr.hidden=!v;box.__pn&&box.__pn(id,v)}
if(typeof document!=="undefined"&&!window.__pnWired){window.__pnWired=1;
 const grow=ta=>{ta.style.height="auto";ta.style.height=Math.min(ta.scrollHeight+2,360)+"px"};
 document.addEventListener("input",e=>{const box=e.target.closest&&e.target.closest("[data-pn]");if(!box||e.target.tagName!=="TEXTAREA")return;grow(e.target);
  const s=box.querySelector(".pn-s");if(s)s.textContent="Saving…";clearTimeout(pnTimers[box.dataset.pn]);pnTimers[box.dataset.pn]=setTimeout(()=>pnSave(box),1000)});
 document.addEventListener("focusout",e=>{const box=e.target.closest&&e.target.closest("[data-pn]");if(box&&e.target.tagName==="TEXTAREA")pnSave(box)});
 document.addEventListener("click",e=>{const d=e.target.closest&&e.target.closest("[data-pn-del]");if(!d)return;e.preventDefault();e.stopPropagation();const box=d.closest("[data-pn]");
  if(!confirm("Delete this personal note?"))return;box.querySelector("textarea").value="";pnSave(box)},true);
 ["keydown","keyup","keypress"].forEach(ev=>window.addEventListener(ev,e=>{if(e.target&&e.target.closest&&e.target.closest("[data-pn]"))e.stopPropagation()},true));
 window.addEventListener("pagehide",()=>document.querySelectorAll("[data-pn]").forEach(pnSave))}
/* the full explanation of a question (agreed 8 Dec 2026). q = {o, a, e, x}; x (new-format questions) = {lp: learning point,
   w: [why each option is wrong, "" for the answer], t: the trap, g: step number in the lesson}. Old questions show e only. */
const XCSS=`.lpbox{margin:8px 0 10px;border:1px solid color-mix(in srgb,#0b8577 40%,transparent);border-left:5px solid #0b8577;background:color-mix(in srgb,#0b8577 9%,var(--card,#fff));border-radius:10px;padding:9px 12px;text-align:left}
.lpbox b{display:block;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:#0b7065;margin-bottom:3px}
.xwhy{margin:6px 0;text-align:left}.xwr{margin:6px 0 0;padding-left:0;list-style:none;text-align:left}.xwr li{margin:4px 0;line-height:1.45}.xwr i{font-style:normal;font-weight:800;display:inline-block;min-width:22px}
.xtrap{margin-top:8px;border-left:4px solid #b86e00;padding:4px 10px;background:color-mix(in srgb,#b86e00 8%,transparent);border-radius:0 8px 8px 0;text-align:left}
.xh{font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;opacity:.75;margin-top:10px}`;
function explainHTML(q,opts){if(typeof document!=="undefined"&&!document.getElementById("x-css")){const st=document.createElement("style");st.id="x-css";st.textContent=XCSS;document.head.appendChild(st)}
 const x=q.x,L="ABCDE",raw=opts&&opts.raw,E=t=>raw?String(t||""):escH(t);
 if(!x||!x.lp)return `<span class="xwhy">${E(q.e)}</span>`;
 const w=(x.w||[]).map((t,k)=>t&&k!==q.a?`<li><i>${L[k]}</i>${escH(t)}</li>`:"").join("");
 return `<div class="lpbox"><b>Learning point</b>${escH(x.lp)}</div><div class="xh">Why ${L[q.a]} is right</div><div class="xwhy">${E(q.e)}</div>`+
  (w?`<div class="xh">Why the others are wrong</div><ul class="xwr">${w}</ul>`:"")+(x.t?`<div class="xtrap"><b>The trap:</b> ${escH(x.t)}</div>`:"")}
window.RTG_REVIEW={RV0,CAP,states,queue,unsurePoints,markSure,pointText,doneToday,dk,note,setNote,noteHTML,bindNotes,explainHTML};
})();
