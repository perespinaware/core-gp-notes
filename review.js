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
window.RTG_REVIEW={RV0,CAP,states,queue,unsurePoints,markSure,pointText,doneToday,dk};
})();
