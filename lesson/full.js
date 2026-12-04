/* Road to GP · full lesson engine.
   A lesson page holds the whole PDF topic as HTML: <section class="step" data-t="Recognise"> … </section>.
   This script adds: the step rail and pager, think-first prompts (.think[data-q] before .body),
   cover-a-column tables (table.cv), quick checks (.chk), the question set (#qz from LESSON.qs),
   score bands and the readiness table (LESSON.bands, LESSON.themes), and the exit bar (which marks the topic studied). */
(function(){
"use strict";
const $=id=>document.getElementById(id),stage=$("stage"),L=window.LESSON||{},PATH=location.pathname;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const PK="rtg-full",prefs=get("rtg-full-prefs",{think:true,all:false}),P=get(PK,{}),me=P[PATH]=P[PATH]||{seen:[],last:0};
const steps=[...stage.querySelectorAll(":scope>.step")],COL=["var(--s1)","var(--s2)","var(--s3)","var(--s4)","var(--s5)","var(--navy)","var(--ok)"];
let si=0;

/* prefs row */
const pr=document.createElement("div");pr.className="prefs";
pr.innerHTML=`<label><input type="checkbox" id="pthink" ${prefs.think?"checked":""}> Think-first prompts</label><label><input type="checkbox" id="pall" ${prefs.all?"checked":""}> All steps on one page</label>`;
$("rail").before(pr);
$("pthink").onchange=e=>{prefs.think=e.target.checked;put("rtg-full-prefs",prefs);document.body.classList.toggle("nothink",!prefs.think);steps.forEach(lockState)};
document.body.classList.toggle("nothink",!prefs.think);
$("pall").onchange=e=>{prefs.all=e.target.checked;put("rtg-full-prefs",prefs);layout()};

/* rail */
$("rail").innerHTML=steps.map((s,i)=>`<button data-i="${i}">${esc(s.dataset.t)}</button>`).join("");
$("rail").querySelectorAll("button").forEach(b=>b.onclick=()=>go(+b.dataset.i,true));

/* think first */
function lockState(s){const th=s.querySelector(":scope>.think");if(!th)return;const i=steps.indexOf(s);s.classList.toggle("locked",prefs.think&&!me.seen.includes(i)&&!s.dataset.open)}
steps.forEach((s,i)=>{const th=s.querySelector(":scope>.think");if(!th)return;
 th.innerHTML=`<span class="lb">THINK FIRST</span><p>${th.dataset.q}</p><textarea aria-label="Your answer" placeholder="Jot down what you remember, then open the step and check yourself."></textarea><div class="row"><button class="btn" type="button">Open the step</button><span class="small">Not marked; it's for you.</span></div>`;
 const k="rtg-think:"+PATH+"#"+i,ta=th.querySelector("textarea");ta.value=get(k,"")||"";ta.oninput=()=>put(k,ta.value);
 th.querySelector("button").onclick=()=>{s.dataset.open=1;lockState(s);th.querySelector("button").textContent="Step open ✓"};lockState(s)});

/* cover-a-column */
stage.querySelectorAll("table.cv").forEach(t=>{const hs=[...t.querySelectorAll("thead th")];
 hs.forEach((h,ci)=>{if(ci===0)return;const b=document.createElement("button");b.type="button";b.className="cv";b.textContent="Hide";h.appendChild(b);
  b.onclick=()=>{const on=b.textContent==="Hide";b.textContent=on?"Show":"Hide";t.querySelectorAll("tbody tr").forEach(r=>{const c=r.children[ci];if(c)c.classList.toggle("hid",on)})}});
 t.addEventListener("click",e=>{const c=e.target.closest("td.hid");if(c)c.classList.remove("hid")});
 const st=t.closest(".step");if(st&&!st.querySelector(".cvnote")){const n=document.createElement("p");n.className="cvnote";n.textContent="Test yourself: tap Hide on a column, recall each answer, then tap a cell to check it.";(t.closest(".tw")||t).after(n)}});

/* quick checks */
stage.querySelectorAll(".chk").forEach(c=>{const a=+c.dataset.a,q=c.querySelector(".q").innerHTML,os=[...c.querySelectorAll("li")].map(l=>l.innerHTML),why=c.dataset.why||"";
 const draw=pick=>{c.innerHTML=`<span class="lb">QUICK CHECK</span><p class="q">${q}</p><div class="opts">${os.map((o,k)=>`<button type="button" class="opt${pick===undefined?"":k===a?" right":k===pick?" wrong":""}" data-k="${k}" ${pick===undefined?"":"disabled"}><i>${"ABCDE"[k]}</i><span>${o}</span></button>`).join("")}</div>${pick===undefined?"":`<div class="fbk${pick===a?"":" no"}"><b>${pick===a?"Right.":"Not quite."}</b> ${why}</div>`}`;
  c.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>draw(+b.dataset.k))};draw()});

/* question set */
let qi=0,qa=[];
function quiz(){const box=$("qz");if(!box||!L.qs)return;const q=L.qs[qi],done=qa[qi]!==undefined,A="ABCDE";
 box.innerHTML=`<div class="qwrap"><div class="stem">Q${qi+1}. ${q[0]}</div><div class="opts">${q[1].map((o,k)=>`<button type="button" class="opt${done?(k===q[2]?" right":k===qa[qi]?" wrong":""):""}" data-o="${k}" ${done?"disabled":""}><i>${A[k]}</i><span>${o}</span></button>`).join("")}</div>
 ${done?`<div class="fbk${qa[qi]===q[2]?"":" no"}"><b>${qa[qi]===q[2]?"Correct.":"Not quite: the answer is "+A[q[2]]+"."}</b> ${q[3]}</div>`:""}
 <div class="qnav"><div class="qdots">${L.qs.map((_,k)=>`<span class="${qa[k]===undefined?"":qa[k]===L.qs[k][2]?"ok":"no"}${k===qi?" cur":""}"></span>`).join("")}</div>
 <div style="display:flex;gap:8px;flex-wrap:wrap">${qi>0?`<button class="btn g" id="qprev">Back</button>`:""}${qi<L.qs.length-1?`<button class="btn" id="qnext">Next question</button>`:`<button class="btn" id="qscore" ${qa.filter(x=>x!==undefined).length<L.qs.length?"disabled title='Answer every question first'":""}>See my score</button>`}</div></div></div>`;
 box.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{qa[qi]=+b.dataset.o;const ok=qa[qi]===q[2];log(qi,ok);quiz()});
 if($("qprev"))$("qprev").onclick=()=>{qi--;quiz()};if($("qnext"))$("qnext").onclick=()=>{qi++;quiz()};if($("qscore"))$("qscore").onclick=score}
function log(i,ok){try{const K="cgn-v1",D=get(K,null)||{q:{},log:[],cases:{}},ID=PATH.replace(/^.*?(\/[^/]+\/[^/]+\.html)$/,"$1")+"#"+i,C=D.q[ID]||{box:0,due:0,n:0,ok:0},G=[0,1,3,7,14,30,60];
 C.n++;if(ok){C.ok++;C.box=Math.min(6,C.box+1);C.due=Date.now()+G[C.box]*864e5}else{C.box=0;C.due=Date.now()+6e5}D.q[ID]=C;D.log=D.log||[];D.log.push({t:Date.now(),theme:L.name||document.querySelector("h1").textContent,ok,id:ID});put(K,D)}catch(e){}}
function score(){const n=qa.filter((a,k)=>a===L.qs[k][2]).length,box=$("qz"),b=(L.bands||[]).find(x=>n>=x[0])||[0,"","",""],miss=L.qs.map((q,k)=>qa[k]!==q[2]?k+1:0).filter(Boolean);
 box.innerHTML=`<div class="card" style="border-top:6px solid ${b[3]};padding:14px 0"><div class="score" style="color:${b[3]}">${n} / ${L.qs.length}</div><h3 style="color:${b[3]};margin-top:4px">${b[1]}</h3><p>${b[2]}</p><p class="small">Scored ${new Date().toLocaleDateString("en-GB",{day:"numeric",month:"short"})}${b[4]?` · re-test by <b>${new Date(Date.now()+b[4]*864e5).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"})}</b>`:""}</p>${miss.length?`<p class="small">Missed: ${miss.map(x=>"Q"+x).join(", ")}</p>`:""}<button class="btn" id="qagain">Try again</button></div>`;
 $("qagain").onclick=()=>{qi=0;qa=[];quiz();document.querySelectorAll(".bands>div,tr[data-q]").forEach(e=>e.classList.remove("me","miss"))};
 document.querySelectorAll(".bands>div").forEach(d=>d.classList.toggle("me",n>=+d.dataset.min&&n<=+d.dataset.max));
 document.querySelectorAll("tr[data-q]").forEach(r=>r.classList.toggle("miss",r.dataset.q.split(",").some(x=>miss.includes(+x))));
 me.best=Math.max(me.best||0,n);me.score=n;me.t=Date.now();put(PK,P)}

/* layout and navigation */
function layout(){stage.classList.toggle("all",prefs.all);go(prefs.all?0:si,false)}
function go(i,scroll){si=Math.max(0,Math.min(steps.length-1,i));const s=steps[si];
 steps.forEach((x,k)=>x.classList.toggle("on",k===si));
 document.documentElement.style.setProperty("--c",s.dataset.c||COL[si]||"var(--navy)");
 if(!me.seen.includes(si))me.seen.push(si);me.last=si;put(PK,P);
 $("rail").querySelectorAll("button").forEach((b,k)=>{b.classList.toggle("on",!prefs.all&&k===si);b.classList.toggle("seen",me.seen.includes(k))});
 const rb=$("rail").children[si];if(rb&&!prefs.all)$("rail").scrollTo({left:rb.offsetLeft-$("rail").offsetLeft-20,behavior:"smooth"});
 $("bar").style.width=(me.seen.length/steps.length*100)+"%";
 $("pprev").style.visibility=si>0&&!prefs.all?"visible":"hidden";
 const last=si===steps.length-1||prefs.all;$("pnext").textContent=last?"Finished":"Next: "+(steps[si+1]?steps[si+1].dataset.t:"");$("pnext").style.visibility=last?"hidden":"visible";
 if(prefs.all){if(scroll)steps[i].scrollIntoView({behavior:"smooth"});watchEnd();return}
 if(last)exitbar();
 if(scroll)window.scrollTo({top:$("rail").offsetTop-4,behavior:"smooth"});history.replaceState(null,"","#s"+(si+1))}
function exitbar(){if(!stage.querySelector(".exitbar"))stage.insertAdjacentHTML("beforeend",`<div class="exitbar"><a href="./">Exit lesson ✓</a><a class="g" href="/akt/">Practise questions</a>${L.walk?`<a class="g" href="${L.walk}">Narrated walkthrough</a>`:""}</div>`)}
/* on one long page, the lesson counts as finished when you reach the end of the last step */
let watched=false;function watchEnd(){if(watched||!("IntersectionObserver" in window))return;watched=true;const end=document.createElement("div");steps[steps.length-1].appendChild(end);
 new IntersectionObserver((es,o)=>{if(es.some(e=>e.isIntersecting)){exitbar();steps.forEach((_,k)=>{if(!me.seen.includes(k))me.seen.push(k)});put(PK,P);o.disconnect()}}).observe(end)}
$("pprev").onclick=()=>go(si-1,true);$("pnext").onclick=()=>go(si+1,true);
/* ---------- read aloud: reads the open step, block by block, highlighting as it goes ---------- */
const synth=window.speechSynthesis;let voices=[],reading=false,queue=[],qn=0,guard=null;
const ra=document.createElement("div");ra.className="ra";
ra.innerHTML=`<button class="btn" id="raplay" type="button">▶ Read aloud</button><button class="btn g" id="rastop" type="button" hidden>■ Stop</button>
<label>Speed <select id="raspeed"><option>0.9</option><option selected>1</option><option>1.15</option><option>1.3</option><option>1.5</option></select></label>
<label>Voice <select id="ravoice"></select></label><label><input type="checkbox" id="ranext" ${get("rtg-ra-next",true)?"checked":""}> Carry on to the next step</label>`;
$("rail").after(ra);
if(!synth){ra.innerHTML=`<span class="small">Read aloud isn't available in this browser.</span>`}
const rv=$("ravoice"),rs=$("raspeed");
function loadVoices(){if(!synth||!rv)return;voices=synth.getVoices().filter(v=>/^en/i.test(v.lang));if(!voices.length)return;
 const rank=v=>(/natural|neural|premium|enhanced|siri/i.test(v.name)?4:0)+(/en[-_]GB/i.test(v.lang)?2:0)+(/google uk|sonia|libby|ryan|serena|daniel|kate/i.test(v.name)?1:0);
 voices.sort((a,b)=>rank(b)-rank(a));const saved=get("rtg-voice","");
 rv.innerHTML=voices.map((v,k)=>`<option value="${k}">${esc(v.name)} (${v.lang})</option>`).join("");const k=voices.findIndex(v=>v.name===saved);rv.value=k>=0?k:0}
if(synth&&rv){loadVoices();synth.onvoiceschanged=loadVoices;rv.onchange=()=>put("rtg-voice",voices[+rv.value].name);rs.value=get("rtg-rate","1");rs.onchange=()=>put("rtg-rate",rs.value);$("ranext").onchange=e=>put("rtg-ra-next",e.target.checked)}
const SAY=[[/\b(Disease|Test)\s*−/g,"$1 negative"],[/\b(Disease|Test)\s*\+/g,"$1 positive"],[/2×2/g,"two by two"],[/\s=\s/g," equals "],[/(\d)\s*[-–]\s*(\d)/g,"$1 to $2"],[/mg\/kg\/day/g,"milligrams per kilogram per day"],[/mg\/kg/g,"milligrams per kilogram"],[/(\d)\s*mg\b/g,"$1 milligrams"],[/\s−\s/g," minus "],[/−/g,"minus "],[/÷/g," divided by "],[/×/g," times "],[/≈/g," about "],[/→/g,", so "],[/\s\+\s/g," plus "],[/\bvs\b/g,"versus"],
 [/\bSnNOut\b/g,"Snout"],[/\bSpPIn\b/g,"Spin"],[/\bNG(\d+)/g,"N G $1"],[/\bCG(\d+)/g,"C G $1"],[/\bCKS\b/g,"C K S"],[/\bLFTs\b/g,"L F Ts"],[/\bPHQ-9\b/g,"P H Q 9"],[/\bPHQ-A\b/g,"P H Q A"],[/\bGAD-2\b/g,"GAD 2"],[/\bCO2\b/g,"C O 2"],
 [/\b(AKT|BPO|COCP|PCOS|MHRA|PPP|PPV|NPV|ROC|DVT|PE|TP|TN|FP|FN|BAD|UKHSA|GMC|BNF)\b/g,m=>m.split("").join(" ")],[/\bC\. acnes\b/g,"C acnes"],[/★/g,""],[/✓/g,""]];
const say=t=>SAY.reduce((s,[a,b])=>s.replace(a,b),t).replace(/\b[A-Z]{4,}\b/g,w=>w[0]+w.slice(1).toLowerCase()).replace(/\s+/g," ").trim();
const SEL="h2,h3,h4,p,li,tr,.call,.pearl2,.trap,.angle,.hook,.bands>div,.sh";
function blocks(s){if(s.querySelector("#qz")){const st=s.querySelector(".sh,h2");const q=$("qz").querySelector(".stem"),o=[...$("qz").querySelectorAll(".opt")];
  return [st,...(q?[q]:[]),...o,...[...$("qz").querySelectorAll(".fbk")]].filter(Boolean).map(e=>({e,t:e.classList.contains("opt")?e.textContent.replace(/^([A-E])/,"$1: "):e.textContent}))}
 const all=[...s.querySelectorAll(SEL)].filter(e=>!e.closest(".think,.chk,.cvnote,.exitbar,.curve,details:not([open]),thead")&&!e.parentElement.closest(SEL.replace(",tr","")));
 return all.map(e=>{if(e.tagName==="TR"){const hs=[...e.closest("table").querySelectorAll("thead th")].map(h=>h.childNodes[0]?h.childNodes[0].textContent.trim():"");
   const cs=[...e.children].map((c,i)=>c.classList.contains("hid")?"":(i&&hs[i]?hs[i]+": ":"")+txt(c).trim()).filter(Boolean);return {e,t:cs.join(". ")}}
  if(e.classList.contains("sh")&&e.children.length)return {e,t:[...e.children].map(c=>c.textContent.trim()).join(". ")};
  if(e.matches(".bands>div"))return {e,t:[...e.childNodes].map(c=>c.textContent.trim()).join(". ")};
  return {e,t:txt(e)}}).filter(b=>b.t.trim())}
/* readable text: fractions as "a over b", line breaks as pauses */
function txt(e){if(!e.querySelector(".frac,br"))return e.textContent;const c=e.cloneNode(true);c.querySelectorAll(".frac").forEach(f=>f.replaceWith(" "+[...f.children].map(x=>x.textContent).join(" over ")+" "));c.querySelectorAll("br").forEach(b=>b.replaceWith(". "));return c.textContent}
function mark(e){stage.querySelectorAll(".speaking").forEach(x=>x.classList.remove("speaking"));if(e){e.classList.add("speaking");const r=e.getBoundingClientRect();if(r.top<80||r.bottom>innerHeight-40)e.scrollIntoView({block:"center",behavior:"smooth"})}}
function speak(text,end){const parts=say(text).split(/(?<=[.!?])\s+(?=[A-Z"(])/).flatMap(x=>x.length>220?x.split(/(?<=;)\s+/):[x]).filter(x=>x.trim());let i=0;
 const next=()=>{if(!reading)return;if(i>=parts.length){end();return}const u=new SpeechSynthesisUtterance(parts[i++]);const v=voices[+rv.value];if(v){u.voice=v;u.lang=v.lang}u.rate=+rs.value;
  let done=false;const fin=()=>{if(done)return;done=true;clearTimeout(guard);next()};u.onend=fin;u.onerror=fin;guard=setTimeout(fin,(3000+u.text.split(" ").length*650)/u.rate);synth.speak(u)};next()}
function readStep(){const s=steps[si];if(s.classList.contains("locked")){s.dataset.open=1;lockState(s);const tb=s.querySelector(".think .btn");if(tb)tb.textContent="Step open ✓"}queue=blocks(s);qn=0;step()}
function step(){if(!reading)return;if(qn>=queue.length){mark(null);if($("ranext").checked&&si<steps.length-1&&!steps[si+1].querySelector("#qz")&&!steps[si].querySelector("#qz")){go(si+1,false);setTimeout(readStep,500)}else stopRead();return}
 const b=queue[qn++];mark(b.e);speak(b.t,()=>setTimeout(step,250))}
function stopRead(){reading=false;if(synth)synth.cancel();clearTimeout(guard);mark(null);if($("raplay")){$("raplay").hidden=false;$("rastop").hidden=true}}
if(synth&&$("raplay")){$("raplay").onclick=()=>{if(prefs.all){prefs.all=false;$("pall").checked=false;put("rtg-full-prefs",prefs);layout()}synth.cancel();reading=true;$("raplay").hidden=true;$("rastop").hidden=false;readStep()};
 $("rastop").onclick=stopRead;addEventListener("pagehide",stopRead)}
/* stop reading when the reader changes step by hand */
$("rail").addEventListener("click",()=>reading&&stopRead(),true);document.querySelector(".pager").addEventListener("click",()=>reading&&stopRead(),true);

const h=/^#s(\d+)$/.exec(location.hash);si=h?+h[1]-1:me.last||0;
quiz();layout();
})();
