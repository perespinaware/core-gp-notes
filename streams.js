/* Road to GP · weekly statistics and admin lessons for the AKT Programme.
   Every lesson the Exam map sorts into Statistics (ebp) or Admin (org) is given a programme week, so all of them
   are covered by the end of Phase 1 (week 26). Allocation starts at week FROM (the week this was introduced).
   Order: highest yield first (RCGP-flagged stream tier from programme/data.js, then the lesson's own yield),
   pulling forward a lesson from the same area as the week's clinical topic where one exists.
   New lessons added to the site are included automatically. A lesson counts as done when it is studied (studied.js).
   Needs: lessons.js (CATS), domains.js (RTG_DOMAIN), programme/data.js (WEEKS, STATS, ADMIN, STREAM_MAP), studied.js. */
(function(){
"use strict";
const FROM=3,TO=26;
let cache=null;
function build(){
 if(cache)return cache;
 if(typeof CATS==="undefined"||typeof RTG_DOMAIN!=="function")return null;
 const tier={};
 const mark=(L)=>(L||[]).forEach(([n,t])=>{const m=(typeof STREAM_MAP!=="undefined"&&STREAM_MAP[n])||{pages:[]};
  const star=/★★/.test(n)?0.5:/★/.test(n)?0.25:0;
  m.pages.forEach(p=>{const v=t-star;if(tier[p]===undefined||v<tier[p])tier[p]=v})});
 if(typeof STATS!=="undefined")mark(STATS);if(typeof ADMIN!=="undefined")mark(ADMIN);
 const pools={ebp:[],org:[]};let k=0;
 CATS.filter(c=>c.id!=="sca").forEach(c=>c.lessons.forEach(l=>{if(!l[2]||/^https?:/.test(l[2]))return;const d=RTG_DOMAIN(c.id,l[2]);if(!pools[d])return;
  const path="/"+c.id+"/"+l[2];pools[d].push({name:l[0],cat:c.id,catName:c.name,col:c.c,path,tier:tier[path]===undefined?3:tier[path],y:+l[3]||3,k:k++})}));
 const area=n=>(typeof WEEKS!=="undefined"&&WEEKS[n-1]&&WEEKS[n-1].area)||"";
 const out={stats:[],admin:[]};
 [["stats","ebp"],["admin","org"]].forEach(([kind,d])=>{
  const rest=pools[d].sort((a,b)=>a.tier-b.tier||b.y-a.y||a.k-b.k),nW=TO-FROM+1,N=rest.length;
  for(let w=FROM;w<=TO;w++){const i=w-FROM,q=Math.floor((i+1)*N/nW)-Math.floor(i*N/nW);
   for(let j=0;j<q&&rest.length;j++){let x=rest.findIndex(o=>o.cat===area(w));if(x<0)x=0;const it=rest.splice(x,1)[0];it.week=w;out[kind].push(it)}}});
 return cache=out}
const done=it=>!!(window.RTG_STUDIED&&RTG_STUDIED.is(it.name));
const all=kind=>{const b=build();return b?b[kind]:[]};
/* lessons planned for week n */
const forWeek=(kind,n)=>all(kind).filter(it=>it.week===n);
/* lessons from earlier weeks still not studied */
const catchUp=(kind,n)=>all(kind).filter(it=>it.week<n&&!done(it));
window.RTG_STREAMS={FROM,TO,all,forWeek,catchUp,done};
})();
