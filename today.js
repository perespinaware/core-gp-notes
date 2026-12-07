/* Road to GP · the daily routine: the same six items every day, in this order.
   1 Study room · 2 Programme of the week (clinical area + the week's statistics and admin lessons, from streams.js) · 3 Daily Practice (60 questions) · 3a Daily Review (up to 15) · 3b Learning points (10) · 4 NICE in 5 Steps · 5 AKT cases (2, from the week's programme) · 5a Reading from my cases (up to 3, once cases are logged) · 6 SCA (two clinic weeks, then a live week).
   A minimum day (one tap, per date, saved in cgn-v1.dayMode so it syncs) keeps only items 2, 3 (first session) and 5; the rest show as optional.
   Nothing carries over: every day starts fresh. The 3-hour study target is shown separately, as time engaged on the site and the study timer.
   Ticks are worked out from progress the site already saves. */
(function(){
const DAY=864e5;
const get=k=>{try{return JSON.parse(localStorage.getItem(k)||"null")}catch(e){return null}};
const dk=(t)=>{const d=t?new Date(t):new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const ROTA={1:["plan","Weekly plan"],2:["clinic","Mistake clinic"],3:["teach","Teach-back"],4:["ask","Pals ask you"],5:["huddle","Case huddle"],6:["mock","Mini mock"],0:["debrief","Weekly debrief"]};
/* SCA: keep in step with SCA_CYCLE in sca/cases.js */
const SCA={start:"2026-11-30",order:[1,3,5,2,6,4,7,8,9,10,11,12],names:{1:"Patients under 19",2:"Gender, reproductive and sexual health",3:"Long-term conditions",4:"Older adults and end of life",5:"Mental health",6:"Urgent care",7:"Health disadvantage",8:"Ethnicity and diversity",9:"Undifferentiated disease",10:"Prescribing",11:"Investigations and results",12:"Professional dilemmas"}};
const STUDY_GOAL=180; /* daily target of time engaged in study and preparation (3 hours) */
const MIN_IDS=["prog","review","case"];
function mode(k){const v=get("cgn-v1")||{};return ((v.dayMode||{})[k||dk()])==="min"?"min":"full"}
function setMode(m){let v=get("cgn-v1");if(!v||typeof v!=="object")v={q:{},log:[],cases:{}};const k=dk(),dm={};
 Object.keys(v.dayMode||{}).filter(x=>x>=dk(Date.now()-14*DAY)).forEach(x=>dm[x]=v.dayMode[x]);if(m==="min")dm[k]="min";else delete dm[k];v.dayMode=dm;
 try{localStorage.setItem("cgn-v1",JSON.stringify(v))}catch(e){}}
function studyMinutes(k){const td=((get("cgn-time")||{}).d||{})[k]||{};let s=0;for(const p in td)s+=td[p];const pr=get("cgn-programme"),T=pr&&pr.timer;if(T&&dk(T.t0)===k)s+=Math.min(10800,(Date.now()-T.t0)/1000);return Math.floor(s/60)}
function all(){const now=new Date(),k=dk(),v=get("cgn-v1")||{},m=mode(k),out=[];
 const studied=v.studied?Object.values(v.studied).filter(s=>s.on).length:0;
 /* 1. Study room: quiz + today's activity */
 const gd=((v.group||{}).days||{})[k]||{},act=ROTA[now.getDay()],aDone=!!(gd.actDone&&gd.act===act[0]),gn=(gd.quiz?1:0)+(aDone?1:0);
 out.push({id:"room",label:"Study room",detail:gn===2?"Quiz and "+act[1].toLowerCase()+" done":`Quiz${gd.quiz?" ✓":""} · ${act[1]}${aDone?" ✓":""}`,href:"/group/",done:gn===2,prog:[gn,2]});
 /* 2. Programme of the week: one must-know item a day (a tick on the Programme page today, or a lesson finished today) */
 const pr=get("cgn-programme");let wk=null,cw=0,next="";
 try{if(typeof WEEKS!=="undefined"&&typeof PROG!=="undefined"){const ps=new Date(((pr&&pr.start)||PROG.start)+"T00:00:00");cw=Math.floor((now-ps)/7/DAY)+1;if(cw>=1&&cw<=WEEKS.length)wk=WEEKS[cw-1]}}catch(e){}
 const w=(pr&&pr.weeks&&pr.weeks[cw])||{},tk=w.ticks||{},tt=w.tickT||{};
 if(wk){const i=wk.must.findIndex((_,j)=>!tk["m"+j]);next=i>=0?wk.must[i]:(wk.then.find((_,j)=>!tk["t"+j])||"")}
 const R=window.RTG_STREAMS,streamNext=(kind,l)=>{if(!R||!cw)return "";const W=R.forWeek(kind,cw),L=[...R.catchUp(kind,cw),...W].filter(x=>!R.done(x));
  return !W.length&&!L.length?"":` · ${l}: ${L.length?L[0].name+(L.length>1?` (+${L.length-1})`:""):"done ✓"}`};
 const tickToday=Object.keys(tt).some(x=>tk[x]&&dk(tt[x])===k);
 const lessonToday=Object.values(v.studied||{}).some(s=>s.on&&s.via==="lesson"&&dk(s.t)===k);
 const pDone=tickToday||lessonToday;
 out.push({id:"prog",label:"Programme of the week",detail:(pDone?"Today's item done · ":"")+(wk?`Week ${cw} · Clinical: ${wk.f}${next&&!pDone?" ("+next.replace(/\s*★+$/,"")+")":""}${streamNext("stats","Statistics")}${streamNext("admin","Admin")}`:"This week's programme topic"),href:"/programme/",done:pDone});
 /* 3. Daily Practice: 60 questions in 6 sessions of 10 (cgn-v1.daily, built on the AKT practice page). Minimum day: the first session */
 const dp=v.daily&&v.daily.date===k?v.daily:null,dl=dp?dp.done.filter(Boolean).length:0,tot=dp?dp.done.length:6,need=m==="min"?Math.min(1,tot):tot,sz=dp&&dp.v5?10:5;
 out.push({id:"review",label:m==="min"?"Daily Practice: one session":`Daily Practice: ${dp&&dp.v5?dp.sessions.reduce((a,x)=>a+x.ids.length,0):60} questions`,detail:!studied?"Study a topic first to unlock questions":dl>=need?(dl>=tot?`All ${tot} sessions done`:"Today's session done"):`Session ${dl+1} of ${need} · ${sz} questions`,href:"/akt/",done:studied>0&&dl>=need,prog:[Math.min(dl,need),need]});
 /* 3a. Daily Review: mistakes, guesses and Not sure points, at most 15 a day (cap worked out on the AKT practice page as cgn-v1.rvq) */
 {const rd=new Set();(v.log||[]).forEach(x=>{if(x&&x.rv&&dk(x.t)===k)rd.add(x.id)});const rq=v.rvq&&v.rvq.date===k?v.rvq.cap:null,cap=rq===null?Math.max(rd.size,1):rq;
  out.push({id:"dreview",label:`Daily Review${rq?": "+rq:""}`,detail:rq===0?"Nothing to review today":rd.size>=cap&&rq!==null?`${rd.size} reviewed today`:rq===null?"Your mistakes, read then retried, up to 15":`${rd.size} of ${cap} done`,href:"/akt/?review",done:rq===0||(rq!==null&&rd.size>=cap),prog:[Math.min(rd.size,cap),cap]})}
 /* 3b. Learning points (separate private bank in cgn-points): 10 a day */
 const lpb=get("cgn-points"),nlp=lpb&&lpb.pts?Object.keys(lpb.pts).length:0;
 if(!nlp)out.push({id:"lp",label:"Learning points: 10",detail:"Import your learning points file to start",href:"/points/",done:false});
 else{const dy=lpb.day&&lpb.day.date===k?lpb.day:null,lt=dy?dy.ids.length:Math.min(10,nlp),ld=dy?(dy.done||0):0;
  out.push({id:"lp",label:`Learning points: ${lt}`,detail:ld>=lt?"Today's points done":ld?`${ld} of ${lt} read`:"About 5 minutes",href:"/points/",done:ld>=lt,prog:[Math.min(ld,lt),lt]})}
 /* 4. NICE in 5 Steps */
 const st=get("cgn-steps")||{},sd=((st.days||{})[k]||0)>0;
 out.push({id:"steps",label:"NICE in 5 Steps",detail:sd?"Today's topic done":"Today's topic: one case per step",href:"/steps/",done:sd});
 /* 5. AKT cases: 2 a day from this week's programme (picked on akt/case.html#today, saved as cgn-v1.caseDay). Minimum day: 1 */
 const cdy=v.caseDay&&v.caseDay.date===k?v.caseDay:null,cneed=m==="min"?1:2,cdone=cdy?cdy.ids.filter(x=>(v.cases||{})[x]&&dk((v.cases||{})[x].date)===k).length:0;
 out.push({id:"case",label:m==="min"?"AKT case: 1":"AKT cases: 2",detail:cdone>=cneed?"Today's cases done":cdone?`${cdone} of ${cneed} done`:"Two cases from this week's programme",href:"/akt/case.html#today",done:cdone>=cneed,prog:[Math.min(cdone,cneed),cneed]});
 /* 5a. Reading from my cases (cases/index.html): up to 3 logged cases a day, due the day after logging, then 3, 7, 21, 60 days after each read. Shown once a case is logged */
 {const cs=(get("cgn-cases")||{}).c||{},rd=(get("cgn-reading")||{}).c||{},L=Object.values(cs).filter(c=>c&&c.id&&c.d);
  if(L.length){const GAP=[1,3,7,21,60],dn=s=>Math.round(new Date(s+"T00:00:00").getTime()/DAY),td=dn(k);
   const done=L.filter(c=>rd[c.id]&&rd[c.id].last===k).length,due=L.filter(c=>{const r=rd[c.id]||{r:0};return r.r<GAP.length&&!(r.last===k)&&dn(r.last||c.d)+GAP[r.r]<=td}).length,cap=Math.min(3,done+due);
   out.push({id:"creading",label:`Reading from my cases${cap?": "+cap:""}`,detail:!cap?"Nothing due today":done>=cap?`${done} case${done===1?"":"s"} read today`:`${done?done+" of "+cap+" read · ":""}About ${(cap-done)*4} minutes`,href:"/cases/",done:done>=cap,prog:cap?[Math.min(done,cap),cap]:undefined})}}
 /* 6. SCA: 3-week blocks. Clinic weeks = one taught case a day; live week = 3 live cases (one a day until done) */
 const s0=new Date(SCA.start+"T00:00:00"),i=Math.floor((now-s0)/7/DAY);
 if(i>=0){const pos=i%3,bb=Math.floor(i/3)%(SCA.order.length/2),ci=2*bb+Math.min(pos,1),g=SCA.order[ci],ws=s0.getTime()+i*7*DAY,sp=get("sca-progress")||{};
  if(pos<2){const readToday=Object.values(sp.read||{}).some(t=>dk(t)===k);out.push({id:"sca",label:`SCA clinic ${ci+1}`,detail:readToday?"A case worked through today":`One taught case today · ${SCA.names[g]}`,href:"/sca/clinic.html?g="+g,done:readToday})}
  else{const lv=Object.values(sp.live||{}),wk=lv.filter(t=>t>=ws).length,td=lv.some(t=>dk(t)===k),dn=wk>=3||td;out.push({id:"sca",label:"SCA live week",detail:wk>=3?"All 3 live cases done":td?`Live case done today · ${wk} of 3 this week`:`Live case: ${wk} of 3 this week · random from clinics ${ci} and ${ci+1}${bb>0||i>=18?" and earlier":""}`,href:"/sca/",done:dn,prog:[Math.min(wk,3),3]})}}
 else out.push({id:"sca",label:"SCA clinic",detail:"Starts "+new Date(SCA.start+"T00:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"short"}),href:"/sca/",done:false});
 if(m==="min")out.forEach(t=>{if(!MIN_IDS.includes(t.id))t.optional=true});
 return out}
/* tasks(): the items that count today (the floating Today panel and the home page use this) */
const tasks=()=>all().filter(t=>!t.optional);
const study=()=>{const m=studyMinutes(dk());return {m,goal:STUDY_GOAL}};
window.RTG_TODAY={tasks,all,dk,mode:()=>mode(),setMode,study};
})();
