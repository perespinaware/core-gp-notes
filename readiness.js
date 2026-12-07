/* Road to GP · AKT readiness score and graph (top right of the home page and AKT practice).
   The score is a projected AKT mark in %, worked out from your own answers, with the real exam's weighting:
   80% clinical knowledge, 10% evidence-based practice, 10% organisation and management (128/16/16 questions).
   - Every topic in lessons.js counts once (duplicates by name merged), split by RTG_DOMAIN.
   - A topic's mark: your last 25 answers there, pulled towards a starting value (k=4 answers' worth):
     40% if you've never answered it, 50% if you've studied it. "I guessed" answers count as half wrong.
     Topics not answered for over 3 weeks drift back towards that starting value (you forget).
   - Domain mark = average of its topics; projected mark = 0.8 clinical + 0.1 EBP + 0.1 org.
   - A mock exam in the last 3 weeks (40+ questions) counts for a quarter of the score.
   - Pass line: 70% (112/160, July 2026 AKT). Recent pass marks have been 67.5–70%.
   The graph replays your answer log day by day, so it fills in from your first answer. Nothing is stored. */
(function(){
"use strict";
const PASS=70,DAY=864e5,HIST=60,WIN=25,K=4,B_NEW=.40,B_STUD=.50;
const W={clin:.8,ebp:.1,org:.1},DN={clin:"Clinical knowledge",ebp:"Evidence-based practice",org:"Organisation and management"};
const get=k=>{try{return JSON.parse(localStorage.getItem(k)||"null")}catch(e){return null}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const norm=s=>String(s||"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
function topics(){const T=new Map();if(typeof CATS==="undefined")return [];
 CATS.forEach(c=>c.lessons.forEach(l=>{const k=norm(l[0]);if(!k||T.has(k))return;
  T.set(k,{name:l[0],key:k,cat:c.id,catName:c.name,col:c.c,d:window.RTG_DOMAIN?RTG_DOMAIN(c.id,l[2]||""):"clin"})}));
 return [...T.values()]}
/* score as at time `at`, from log entries before it */
function scoreAt(T,log,mocks,at,studiedNow){
 const per={};
 for(const x of log){if(x.t>=at)break;if(x.rv)continue;const k=norm(x.theme||x.tp);if(!k)continue;const p=per[k]||(per[k]={a:[],g:0,last:0});
  if(x.g){p.g++;continue}p.a.push(x.ok?1:0);if(p.a.length>WIN)p.a.shift();p.last=x.t}
 const dom={clin:[],ebp:[],org:[]},mt={};let seen=0;
 for(const t of T){const p=per[t.key],stud=p||(studiedNow&&studiedNow(t.name)),b=stud?B_STUD:B_NEW;let m=b;
  if(p&&p.a.length){seen++;const c=Math.max(0,p.a.reduce((s,v)=>s+v,0)-.5*Math.min(p.g,p.a.length));m=(c+K*b)/(p.a.length+K);
   const days=(at-p.last)/DAY;if(days>21)m=b+(m-b)*Math.exp(-(days-21)/120)}
  mt[t.key]=m;(dom[t.d]||dom.clin).push(m)}
 const D={};let proj=0;for(const k in W){const a=dom[k];D[k]=a.length?a.reduce((s,v)=>s+v,0)/a.length:B_NEW;proj+=W[k]*D[k]}
 proj*=100;const mk=(mocks||[]).filter(m=>m.t<at&&at-m.t<21*DAY&&m.q>=40).pop();let mock=null;
 if(mk){mock=Math.round(mk.c/mk.q*100);proj=.75*proj+.25*mock}
 return {score:Math.round(proj*10)/10,D,mt,seen,mock}}
function compute(){const v=get("cgn-v1")||{},log=(v.log||[]).filter(x=>x&&x.t).sort((a,b)=>a.t-b.t),T=topics(),mocks=(v.mocks||[]).slice().sort((a,b)=>a.t-b.t);
 const st=window.RTG_STUDIED?n=>RTG_STUDIED.is(n):null,now=Date.now();
 const cur=scoreAt(T,log,mocks,now+1,st);
 const d0=new Date();d0.setHours(0,0,0,0);const first=log.length?log[0].t:now,days=[];
 for(let i=HIST-1;i>=1;i--){const end=d0.getTime()-(i-1)*DAY;if(end<=first)continue;days.push({t:end-1,s:scoreAt(T,log,mocks,end,null).score})}
 days.push({t:now,s:cur.score});
 const wk=days.find(x=>x.t>=now-7*DAY-DAY/2)||days[0];
 /* where the next marks are: per study area, what moving each topic to 75% would add */
 const nD={clin:0,ebp:0,org:0};T.forEach(t=>nD[t.d]=(nD[t.d]||0)+1);const gain={};
 T.forEach(t=>{const g=W[t.d]/nD[t.d]*Math.max(0,.75-cur.mt[t.key])*100;const c=gain[t.cat]||(gain[t.cat]={id:t.cat,name:t.catName,col:t.col,g:0,n:0,u:0});c.g+=g;c.n++;if(!log.some(x=>norm(x.theme||x.tp)===t.key))c.u++});
 const gains=Object.values(gain).sort((a,b)=>b.g-a.g).slice(0,3);
 return {cur,days,T,nAns:log.filter(x=>!x.rv&&!x.g&&x.t>now-30*DAY).length,delta:days.length>1?Math.round((cur.score-wk.s)*10)/10:0,gains}}
function status(s){return s>=75?{k:"ok",t:"Ready",i:"✓",c:"var(--rr-good)"}:s>=PASS?{k:"ok",t:"In the pass zone",i:"✓",c:"var(--rr-good)"}:s>=60?{k:"warn",t:"Close to the pass line",i:"!",c:"var(--rr-warn)"}:{k:"bad",t:"Building",i:"↗",c:"var(--rr-bad)"}}
/* ---- drawing ---- */
function ring(sz,score,col,stroke){const r=(sz-stroke)/2-1,C=2*Math.PI*r,f=Math.max(0,Math.min(100,score))/100,pa=PASS/100*2*Math.PI-Math.PI/2,cx=sz/2;
 return `<svg width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}" aria-hidden="true"><circle cx="${cx}" cy="${cx}" r="${r}" fill="none" stroke="var(--rr-track)" stroke-width="${stroke}"/>
 <circle cx="${cx}" cy="${cx}" r="${r}" fill="none" stroke="${col}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${C*f} ${C}" transform="rotate(-90 ${cx} ${cx})" style="transition:stroke-dasharray .9s cubic-bezier(.2,.8,.2,1)"/>
 <line x1="${cx+(r-stroke/2-2)*Math.cos(pa)}" y1="${cx+(r-stroke/2-2)*Math.sin(pa)}" x2="${cx+(r+stroke/2+2)*Math.cos(pa)}" y2="${cx+(r+stroke/2+2)*Math.sin(pa)}" stroke="var(--rr-ink)" stroke-width="2" stroke-linecap="round"/></svg>`}
function spark(days,w,h){if(days.length<2)return `<svg width="${w}" height="${h}"></svg>`;const lo=Math.min(PASS-8,...days.map(d=>d.s))-2,hi=Math.max(PASS+5,...days.map(d=>d.s))+2,
 X=i=>2+i*(w-6)/(days.length-1),Y=s=>h-2-(s-lo)/(hi-lo)*(h-4),pts=days.map((d,i)=>`${X(i).toFixed(1)},${Y(d.s).toFixed(1)}`).join(" "),e=days[days.length-1];
 return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><line x1="0" x2="${w}" y1="${Y(PASS)}" y2="${Y(PASS)}" stroke="var(--rr-mut)" stroke-width="1" stroke-dasharray="3 3" opacity=".7"/>
 <polyline points="${pts}" fill="none" stroke="var(--rr-line)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${X(days.length-1)}" cy="${Y(e.s)}" r="3.5" fill="var(--rr-line)" stroke="var(--rr-card)" stroke-width="2"/></svg>`}
const fmtD=t=>new Date(t).toLocaleDateString("en-GB",{day:"numeric",month:"short"});
function chart(days,w=560,h=220,gid="p"){const L=36,R=44,T=14,Bm=26,pw=w-L-R,ph=h-T-Bm;
 const lo=Math.max(0,Math.floor((Math.min(PASS-15,...days.map(d=>d.s))-3)/10)*10),hi=Math.min(100,Math.ceil((Math.max(PASS+10,...days.map(d=>d.s))+3)/10)*10);
 const X=i=>L+(days.length<2?pw:i*pw/(days.length-1)),Y=s=>T+ph-(s-lo)/(hi-lo)*ph;let g="";
 for(let v=lo;v<=hi;v+=10)g+=`<line x1="${L}" x2="${L+pw}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--rr-grid)" stroke-width="1"/><text x="${L-8}" y="${Y(v)+4}" text-anchor="end" class="rr-ax">${v}</text>`;
 const pts=days.map((d,i)=>[X(i),Y(d.s)]),line=pts.map(p=>p.map(n=>n.toFixed(1)).join(",")).join(" "),area=`${L},${T+ph} ${line} ${X(days.length-1)},${T+ph}`;
 const xl=[0,Math.floor((days.length-1)/2),days.length-1].filter((v,i,a)=>a.indexOf(v)===i).map(i=>`<text x="${X(i)}" y="${h-6}" text-anchor="${i===0?"start":i===days.length-1?"end":"middle"}" class="rr-ax">${days.length<2?"Today":i===days.length-1?"Today":fmtD(days[i].t)}</text>`).join("");
 const e=days[days.length-1];
 return `<svg viewBox="0 0 ${w} ${h}" class="rr-chart" role="img" aria-label="Readiness over the last ${days.length} days, now ${e.s}%">
 <defs><linearGradient id="rrg-${gid}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--rr-line)" stop-opacity=".22"/><stop offset="1" stop-color="var(--rr-line)" stop-opacity="0"/></linearGradient></defs>
 ${g}<rect x="${L}" y="${T}" width="${pw}" height="${Math.max(0,Y(PASS)-T)}" fill="var(--rr-good)" opacity=".06"/>
 <line x1="${L}" x2="${L+pw}" y1="${Y(PASS)}" y2="${Y(PASS)}" stroke="var(--rr-ink)" stroke-width="1.5" stroke-dasharray="5 4" opacity=".75"/>
 <text x="${L+pw+6}" y="${Y(PASS)+4}" class="rr-ax" style="font-weight:700;fill:var(--rr-ink)">Pass</text>
 ${days.length>1?`<polygon points="${area}" fill="url(#rrg-${gid})"/><polyline points="${line}" fill="none" stroke="var(--rr-line)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`:""}
 <circle cx="${X(days.length-1)}" cy="${Y(e.s)}" r="5" fill="var(--rr-line)" stroke="var(--rr-card)" stroke-width="2"/>
 <text x="${X(days.length-1)+8}" y="${Y(e.s)-8}" class="rr-ax" style="font-weight:800;fill:var(--rr-ink);font-size:13px">${e.s.toFixed(0)}%</text>
 ${xl}<g class="rr-hv" style="display:none"><line y1="${T}" y2="${T+ph}" stroke="var(--rr-mut)" stroke-width="1"/><circle r="5" fill="var(--rr-line)" stroke="var(--rr-card)" stroke-width="2"/></g>
 <rect x="${L}" y="${T}" width="${pw}" height="${ph}" fill="transparent" class="rr-hit" data-l="${L}" data-pw="${pw}" data-t="${T}" data-ph="${ph}" data-lo="${lo}" data-hi="${hi}"/></svg>`}
const CSS=`
.rr{--rr-card:light-dark(#ffffff,#172128);--rr-ink:light-dark(#16212a,#e8eef0);--rr-mut:light-dark(#5c6a75,#9aabb4);--rr-line:light-dark(#0b5f86,#5cc1ec);--rr-track:light-dark(#e3e9ed,#2a3a44);--rr-grid:light-dark(#eef2f4,#22313a);
 --rr-good:light-dark(#0b8577,#3cc7b3);--rr-warn:light-dark(#b86e00,#f1aa45);--rr-bad:light-dark(#b3263a,#ff7385);color-scheme:light dark;font-family:"Atkinson Hyperlegible",system-ui,sans-serif}
.rr-chip{position:absolute;top:12px;right:64px;z-index:20;display:flex;align-items:center;gap:12px;padding:8px 14px 8px 8px;border-radius:18px;background:var(--rr-card);color:var(--rr-ink);
 border:1px solid color-mix(in srgb,var(--rr-mut) 25%,transparent);box-shadow:0 8px 28px rgba(10,30,45,.16),0 1px 3px rgba(10,30,45,.08);cursor:pointer;font:inherit;text-align:left;transition:transform .15s,box-shadow .15s}
.rr-chip:hover{transform:translateY(-1px);box-shadow:0 12px 34px rgba(10,30,45,.22)}
.rr-chip:focus-visible{outline:3px solid var(--rr-line);outline-offset:2px}
.rr-rg{position:relative;width:54px;height:54px;flex:none}.rr-rg b{position:absolute;inset:0;display:grid;place-items:center;font:800 17px "Bricolage Grotesque",system-ui,sans-serif;letter-spacing:-.02em}
.rr-tx{display:flex;flex-direction:column;line-height:1.2;min-width:0}.rr-tx small{font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--rr-mut);font-weight:700}
.rr-tx strong{font-size:14px;display:flex;align-items:center;gap:5px;white-space:nowrap}.rr-tx em{font-style:normal;font-size:12px;color:var(--rr-mut);white-space:nowrap}
.rr-ic{display:inline-grid;place-items:center;width:16px;height:16px;border-radius:50%;color:#fff;font-size:10px;font-weight:800}
.rr-back{position:fixed;inset:0;background:rgba(8,18,26,.45);z-index:9990;display:flex;align-items:flex-start;justify-content:flex-end;padding:12px;-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)}
.rr-pan{width:min(600px,100%);max-height:calc(100vh - 24px);overflow:auto;background:var(--rr-card);color:var(--rr-ink);border-radius:22px;box-shadow:0 24px 70px rgba(0,0,0,.35);padding:20px 22px;animation:rrIn .22s ease}
@keyframes rrIn{from{opacity:0;transform:translateY(-8px) scale(.98)}to{opacity:1;transform:none}}
.rr-hd{display:flex;gap:18px;align-items:center}.rr-hd .rr-rg{width:112px;height:112px}.rr-hd .rr-rg b{font-size:34px;flex-direction:column}.rr-hd .rr-rg b span{display:block;font:700 11px "Atkinson Hyperlegible",sans-serif;color:var(--rr-mut);letter-spacing:.06em;text-transform:uppercase;margin-top:-4px}
.rr-hd h2{font:800 22px "Bricolage Grotesque",system-ui,sans-serif;margin:0 0 4px}.rr-hd p{margin:0;font-size:14px;color:var(--rr-mut)}
.rr-st{display:inline-flex;align-items:center;gap:6px;font-weight:800;font-size:14px;margin:6px 0 4px;padding:3px 10px 3px 4px;border-radius:999px;background:color-mix(in srgb,var(--c) 12%,transparent);color:var(--rr-ink)}
.rr-x{margin-left:auto;align-self:flex-start;border:0;background:transparent;color:var(--rr-mut);font-size:24px;cursor:pointer;width:40px;height:40px;border-radius:50%}.rr-x:hover{background:var(--rr-grid)}
.rr-sec{margin-top:18px}.rr-sec h3{font:800 15px "Bricolage Grotesque",system-ui,sans-serif;margin:0 0 8px;letter-spacing:.01em}
.rr-chart{width:100%;height:auto;display:block;overflow:visible}.rr-ax{font-size:11.5px;fill:var(--rr-mut);font-family:"Atkinson Hyperlegible",system-ui,sans-serif}
.rr-cw{position:relative}.rr-tip{position:absolute;pointer-events:none;background:var(--rr-ink);color:var(--rr-card);font-size:12.5px;padding:5px 9px;border-radius:8px;white-space:nowrap;transform:translate(-50%,-115%);display:none}
.rr-bar{display:grid;grid-template-columns:minmax(0,1fr) 54px;gap:4px 10px;align-items:center;margin:0 0 10px}.rr-bar span{font-size:14px}.rr-bar span i{font-style:normal;color:var(--rr-mut);font-size:12.5px}
.rr-bar b{text-align:right;font-size:15px}.rr-trk{grid-column:1/-1;position:relative;height:10px;border-radius:5px;background:var(--rr-track)}
.rr-trk>i{position:absolute;left:0;top:0;bottom:0;border-radius:5px;background:var(--rr-line)}.rr-trk>s{position:absolute;top:-3px;bottom:-3px;width:2px;background:var(--rr-ink);border-radius:1px;opacity:.8}
.rr-kp{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.rr-kp div{background:var(--rr-grid);border-radius:12px;padding:10px 12px}.rr-kp b{display:block;font:800 20px "Bricolage Grotesque",sans-serif}.rr-kp span{font-size:12.5px;color:var(--rr-mut)}
.rr-gn{display:flex;flex-direction:column;gap:6px}.rr-gn a{display:grid;grid-template-columns:10px minmax(0,1fr) auto;gap:10px;align-items:center;text-decoration:none;color:inherit;padding:9px 12px;border-radius:12px;border:1px solid var(--rr-track)}
.rr-gn a:hover{border-color:var(--rr-line)}.rr-gn i{width:10px;height:10px;border-radius:50%}.rr-gn em{font-style:normal;font-size:12.5px;color:var(--rr-mut)}.rr-gn b{font-size:14px}
.rr-ft{font-size:12.5px;color:var(--rr-mut);margin-top:14px;line-height:1.45}
.rr-tbl{width:100%;border-collapse:collapse;font-size:13px;margin-top:6px}.rr-tbl td,.rr-tbl th{padding:3px 6px;border-bottom:1px solid var(--rr-track);text-align:left}
.rr-chip{padding:8px 18px 8px 8px;gap:14px}.rr-chip .rr-rg{width:76px;height:76px}.rr-chip .rr-rg b{font-size:26px}.rr-chip .rr-tx small{font-size:11.5px}.rr-chip .rr-tx strong{font-size:15.5px;margin:2px 0}.rr-chip .rr-tx em{font-size:13px}.rr-chip .rr-ic{width:18px;height:18px;font-size:11px}
.rr-gcard{background:var(--rr-card);color:var(--rr-ink);border:1px solid color-mix(in srgb,var(--rr-mut) 22%,transparent);border-radius:18px;padding:16px 18px 10px;margin:0 0 18px;box-shadow:0 1px 3px rgba(10,30,45,.06)}
.rr-gh{display:flex;justify-content:space-between;gap:10px 16px;align-items:flex-start;flex-wrap:wrap;margin-bottom:8px}.rr-gh h2{font:800 20px "Bricolage Grotesque",system-ui,sans-serif;margin:0}.rr-gh p{margin:3px 0 0;font-size:13.5px;color:var(--rr-mut)}
.rr-gv{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.rr-gv b{font:800 30px "Bricolage Grotesque",system-ui,sans-serif;letter-spacing:-.02em}
.rr-dl{font-size:13px;font-weight:700;padding:4px 10px;border-radius:999px;background:var(--rr-grid)}
.rr-more{font:inherit;font-size:13.5px;font-weight:700;border:1px solid var(--rr-track);background:transparent;color:inherit;border-radius:999px;padding:6px 14px;cursor:pointer}.rr-more:hover{border-color:var(--rr-line)}
.rr-gcard .rr-ax{font-size:13px}
.rr-chip.on-band{right:116px}
.band>.in.rr-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(380px,46%);grid-template-rows:auto 1fr;column-gap:28px;align-items:start}
.band>.in.rr-grid>*{grid-column:1}.band>.in.rr-grid>.rr-top{grid-column:2;grid-row:1/span 2;align-self:start}
.band>.in.rr-grid>#train{grid-column:1/-1}
.rr-top .rr-gcard{margin:0;box-shadow:0 10px 30px rgba(0,0,0,.25)}
.rr-gh{align-items:center;flex-wrap:nowrap;margin-bottom:4px}.rr-gh h2{font-size:18px;margin-right:auto}
.rr-ov{position:absolute;left:44px;top:6px;display:flex;align-items:center;gap:10px;padding:6px 14px 6px 6px;border-radius:16px;border:1px solid color-mix(in srgb,var(--rr-mut) 25%,transparent);
 background:color-mix(in srgb,var(--rr-card) 88%,transparent);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);box-shadow:0 6px 20px rgba(10,30,45,.14);color:var(--rr-ink);font:inherit;text-align:left;cursor:pointer;z-index:2}
.rr-ov:hover{border-color:var(--rr-line)}.rr-ov:focus-visible{outline:3px solid var(--rr-line);outline-offset:2px}
.rr-ov .rr-rg{width:66px;height:66px}.rr-ov .rr-rg svg{width:100%;height:100%}.rr-ov .rr-rg b{font-size:23px}.rr-ov .rr-tx strong{font-size:15px;margin:1px 0}.rr-ov .rr-tx small{font-size:11px}.rr-ov .rr-tx em{font-size:12px}.rr-ov .rr-ic{width:17px;height:17px;font-size:10.5px}
@media (min-width:1001px) and (max-width:1320px){.band>.in.rr-grid>.rr-top{margin-top:14px}}
.rr-gh h2,.rr-dl{white-space:nowrap}
@media (max-width:1000px){.band>.in.rr-grid{display:block}.band>.in.rr-grid>.rr-top{margin:18px 0}}
@media (max-width:520px){.rr-ov{left:8px;top:2px;padding:4px 10px 4px 4px}.rr-ov .rr-rg{width:52px;height:52px}.rr-ov .rr-rg b{font-size:18px}.rr-ov .rr-tx em{display:none}.rr-gh h2{font-size:16px}}.rr-chip.on-wrap{top:0;right:max(0px,calc(124px - (100vw - 1040px) / 2))}
@media (max-width:760px){.rr-chip,.rr-chip.on-band,.rr-chip.on-wrap{position:relative;top:auto;right:auto;margin:0 0 14px;width:calc(100% - 104px);box-sizing:border-box}.rr-chip.on-top{width:100%;margin:0}.rr-sp{display:none}.rr-hd .rr-rg{width:92px;height:92px}.rr-hd .rr-rg b{font-size:28px}.rr-kp{grid-template-columns:1fr 1fr}}
@media (prefers-reduced-motion:reduce){.rr-pan{animation:none}.rr-chip{transition:none}}`;
function chipHTML(R){const s=R.cur.score,st=status(s),d=R.delta;
 return `<span class="rr-rg">${ring(76,s,st.c,8)}<b>${Math.round(s)}</b></span><span class="rr-tx"><small>AKT readiness</small>
 <strong><span class="rr-ic" style="background:${st.c}">${st.i}</span>${st.t}</strong><em>${d>0?`▲ ${d.toFixed(1)}`:d<0?`▼ ${Math.abs(d).toFixed(1)}`:"No change"} this week · pass ${PASS}</em></span>`}
/* ---- the readiness graph on its own card (agreed 7 Dec 2026): big enough to read, sized to its box ---- */
function graphHTML(R,w,h){const d=R.delta,sc=R.cur.score,st=status(sc);
 return `<div class="rr-gh"><h2>AKT readiness</h2><span class="rr-dl">${d>0?`▲ ${d.toFixed(1)}`:d<0?`▼ ${Math.abs(d).toFixed(1)}`:"No change"} this week</span><button type="button" class="rr-more">Details</button></div>
 <div class="rr-cw">${chart(R.days,w,h,"g")}
  <button type="button" class="rr-ov" aria-label="AKT readiness ${Math.round(sc)} out of 100, ${st.t}. Open details"><span class="rr-rg">${ring(66,sc,st.c,7)}<b>${Math.round(sc)}</b></span>
  <span class="rr-tx"><small>Projected mark</small><strong><span class="rr-ic" style="background:${st.c}">${st.i}</span>${st.t}</strong><em>Pass ${PASS} · ${R.cur.seen} of ${R.T.length} topics tested</em></span></button>
  <div class="rr-tip"></div></div>`}
const cards=new Set();
function graphInto(host){if(!host)return;css();const card=document.createElement("section");card.className="rr rr-gcard";card.setAttribute("aria-label","AKT readiness graph");host.appendChild(card);cards.add(card);drawCard(card);return card}
/* In the Home header the card is exactly as tall as your title and search bar beside it, so nothing below gets pushed down */
function target(card){const top=card.closest(".rr-top");if(!top||innerWidth<=1000)return 0;const inn=top.parentElement,a=inn.querySelector(".hero"),b=inn.querySelector(".sbar")||a;
 return a?Math.round(b.getBoundingClientRect().bottom-card.getBoundingClientRect().top):0}
function drawCard(card,R){if(!card.isConnected){cards.delete(card);return}try{R=R||compute();const w=Math.max(300,Math.min(1100,Math.round(card.clientWidth-36)));
 const paint=h=>{card.innerHTML=graphHTML(R,w,h);bindChart(card,R.days);const o=()=>open(compute());card.querySelector(".rr-more").onclick=o;card.querySelector(".rr-ov").onclick=o};
 let h=Math.round(Math.max(210,Math.min(270,w*.3)));paint(h);
 const T=target(card);if(T){const svg=card.querySelector(".rr-chart"),extra=card.offsetHeight-svg.getBoundingClientRect().height,want=Math.max(150,Math.round((T-extra)*w/svg.getBoundingClientRect().width));if(Math.abs(want-h)>3)paint(want)}}catch(e){card.remove()}}
let rt=null;window.addEventListener("resize",()=>{clearTimeout(rt);rt=setTimeout(()=>cards.forEach(c=>drawCard(c)),150)});
function panel(R){const s=R.cur.score,st=status(s),T=R.T.length,early=R.cur.seen<T*.25;
 const doms=Object.keys(W).map(k=>`<div class="rr-bar"><span>${DN[k]} <i>· ${W[k]*100}% of the exam</i></span><b>${Math.round(R.cur.D[k]*100)}%</b><div class="rr-trk"><i style="width:${Math.min(100,R.cur.D[k]*100)}%"></i><s style="left:${PASS}%" title="Pass line"></s></div></div>`).join("");
 return `<div class="rr-pan" role="dialog" aria-modal="true" aria-labelledby="rr-h">
 <div class="rr-hd"><span class="rr-rg">${ring(112,s,st.c,10)}<b>${s.toFixed(0)}<span>of 100</span></b></span>
  <div><h2 id="rr-h">AKT readiness</h2><div class="rr-st" style="--c:${st.c}"><span class="rr-ic" style="background:${st.c};width:20px;height:20px;font-size:12px">${st.i}</span>${st.t}</div>
  <p>Your projected AKT mark is <b style="color:var(--rr-ink)">${s.toFixed(1)}%</b>. The pass line is ${PASS}% (112 of 160 in July 2026).${early?" <b style=\"color:var(--rr-ink)\">Early estimate</b>: most topics haven't been tested yet.":""}</p></div>
  <button class="rr-x" aria-label="Close">×</button></div>
 <div class="rr-sec"><h3>Your readiness over time</h3><div class="rr-cw">${chart(R.days)}<div class="rr-tip"></div></div></div>
 <div class="rr-sec rr-kp"><div><b>${R.cur.seen}<span style="font-size:14px;color:var(--rr-mut)"> / ${T}</span></b><span>topics tested</span></div><div><b>${R.nAns}</b><span>answers in 30 days</span></div><div><b>${R.cur.mock===null?"–":R.cur.mock+"%"}</b><span>${R.cur.mock===null?"no recent mock":"last mock (3 weeks)"}</span></div></div>
 <div class="rr-sec"><h3>By part of the exam</h3>${doms}</div>
 <div class="rr-sec"><h3>Where your next marks are</h3><div class="rr-gn">${R.gains.map(g=>`<a href="/${g.id}/"><i style="background:${g.col}"></i><span><b>${esc(g.name)}</b><br><em>${g.u?`${g.u} of ${g.n} topics untested`:`${g.n} topics, some below 75%`}</em></span><b>+${g.g.toFixed(1)}</b></a>`).join("")}</div>
  <p class="rr-ft" style="margin-top:6px">Points your projected mark would gain if every topic in that area reached 75%.</p></div>
 <details class="rr-sec"><summary style="cursor:pointer;font-size:14px;font-weight:700">Table view and how it's worked out</summary>
  <table class="rr-tbl"><thead><tr><th>Date</th><th>Readiness</th></tr></thead><tbody>${R.days.slice(-14).reverse().map(d=>`<tr><td>${fmtD(d.t)}</td><td>${d.s.toFixed(1)}%</td></tr>`).join("")}</tbody></table>
  <p class="rr-ft">Each topic gets a mark from your last ${WIN} answers on it, pulled towards a starting value: 40% if you've never answered it, 50% if you've studied it. "I guessed" answers count against you, and topics you haven't answered for 3 weeks slowly drift back (you forget). Topics are averaged within each part of the exam, then weighted 80/10/10 like the real AKT. A mock exam in the last 3 weeks counts for a quarter. Daily Review retries don't count. Recent pass marks have been 67.5–70%.</p></details></div>`}
function open(R){const bk=document.createElement("div");bk.className="rr rr-back";bk.innerHTML=panel(R);document.body.appendChild(bk);
 const close=()=>{bk.remove();document.removeEventListener("keydown",kd);},kd=e=>{if(e.key==="Escape")close()};
 bk.addEventListener("click",e=>{if(e.target===bk)close()});bk.querySelector(".rr-x").onclick=close;document.addEventListener("keydown",kd);bk.querySelector(".rr-x").focus();
 bindChart(bk,R.days)}
/* hover crosshair and tooltip on a drawn chart */
function bindChart(root,D){const hit=root.querySelector(".rr-hit"),svg=root.querySelector(".rr-chart"),hv=root.querySelector(".rr-hv"),tip=root.querySelector(".rr-tip");
 if(hit&&D.length>1){const L=+hit.dataset.l,pw=+hit.dataset.pw,T=+hit.dataset.t,ph=+hit.dataset.ph,lo=+hit.dataset.lo,hi=+hit.dataset.hi;
  const mv=e=>{const r=svg.getBoundingClientRect(),sx=r.width/svg.viewBox.baseVal.width,x=(e.clientX-r.left)/sx,i=Math.max(0,Math.min(D.length-1,Math.round((x-L)/pw*(D.length-1)))),
   X=L+i*pw/(D.length-1),Y=T+ph-(D[i].s-lo)/(hi-lo)*ph;hv.style.display="";hv.querySelector("line").setAttribute("x1",X);hv.querySelector("line").setAttribute("x2",X);
   hv.querySelector("circle").setAttribute("cx",X);hv.querySelector("circle").setAttribute("cy",Y);tip.style.display="block";tip.style.left=X*sx+"px";tip.style.top=Y*sx+"px";
   tip.innerHTML=`<b>${D[i].s.toFixed(1)}%</b> · ${i===D.length-1?"today":fmtD(D[i].t)}`};
  hit.addEventListener("pointermove",mv);hit.addEventListener("pointerleave",()=>{hv.style.display="none";tip.style.display="none"})}}
function css(){if(!document.getElementById("rr-css")){const st=document.createElement("style");st.id="rr-css";st.textContent=CSS;document.head.appendChild(st)}}
const redraw=()=>{let R=null;try{R=compute()}catch(e){}cards.forEach(c=>drawCard(c,R||undefined))};
window.addEventListener("storage",e=>{if(e.key==="cgn-v1")redraw()});document.addEventListener("visibilitychange",()=>{if(!document.hidden)redraw()});
window.RTG_READY={compute,graphInto,refresh:redraw,PASS};
/* Home: the graph, with your score on it, at the top of the site in the header beside your photo and title (under them on narrow screens).
   AKT practice: the page puts the same card under its title. (7 Dec 2026: score moved onto the graph; the separate badge is gone.) */
const auto=()=>{const inn=document.querySelector("header.band>.in"),hero=inn&&inn.querySelector(".hero");
 if(hero){css();inn.classList.add("rr-grid");const top=document.createElement("div");top.className="rr-top";hero.after(top);graphInto(top);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>redraw())}};
document.readyState==="loading"?document.addEventListener("DOMContentLoaded",auto):auto();
})();
