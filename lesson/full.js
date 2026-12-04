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
const h=/^#s(\d+)$/.exec(location.hash);si=h?+h[1]-1:me.last||0;
quiz();layout();
})();
