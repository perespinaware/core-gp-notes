/* Road to GP · training calendar. Events are saved in localStorage "cgn-calendar" (synced privately by sync.js):
   {ev:{id:{id,t,ty,d,e,tm,loc,n,rem:[days before],m}}, del:{id:time deleted}}.
   ESR and ARCP dates from the WPBA page are added automatically (read-only) when wpba/data.js is loaded.
   Reminders: a banner on the home page while an event is inside its reminder window, an optional device
   notification (once per reminder, when the site is open), and .ics export so a phone calendar can alert too. */
(function(){
"use strict";
const K="cgn-calendar",DAY=864e5;
const TYPES={course:["Course or teaching","#1f6fb2"],exam:["Exam","#b3263a"],deadline:["Deadline","#c27a00"],review:["ESR, ARCP or review","#3d6b45"],
 placement:["Placement or rota","#0e7490"],leave:["Leave","#7b46c7"],other:["Other","#566573"]};
const REM=[[0,"On the day"],[1,"1 day before"],[3,"3 days before"],[7,"1 week before"],[14,"2 weeks before"],[28,"4 weeks before"]];
const get=()=>{try{const d=JSON.parse(localStorage.getItem(K));return d&&typeof d==="object"?{ev:d.ev||{},del:d.del||{},sent:d.sent||{}}:{ev:{},del:{},sent:{}}}catch(e){return {ev:{},del:{},sent:{}}}};
const put=d=>{try{localStorage.setItem(K,JSON.stringify(d))}catch(e){}};
const iso=x=>{const d=new Date(x);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const day0=s=>new Date(s+"T00:00:00");
const today=()=>iso(new Date());
const daysTo=s=>Math.round((day0(s)-day0(today()))/DAY);

function save(e){const d=get();e.id=e.id||("e"+Date.now().toString(36)+Math.random().toString(36).slice(2,6));e.m=Date.now();d.ev[e.id]=e;delete d.del[e.id];put(d);return e}
function remove(id){const d=get();delete d.ev[id];d.del[id]=Date.now();put(d)}

/* automatic events from the WPBA page */
function auto(){const out=[];try{if(typeof wpbaESRs!=="function"||typeof wpbaYear!=="function")return out;const w=JSON.parse(localStorage.getItem("cgn-wpba")||"{}"),y=wpbaYear();
 for(let st=y.st;st<=Math.min(3,y.st+1);st++)wpbaESRs(w,st).forEach(e=>{if(e.date&&!e.done)out.push({id:"auto-esr-"+st+"-"+e.k,t:"ST"+st+" "+e.label,ty:"review",d:e.date,rem:[28,7],auto:"wpba"})});
 if(w.arcp)out.push({id:"auto-arcp",t:"ARCP",ty:"review",d:w.arcp,rem:[28,7,1],auto:"wpba"})}catch(e){}return out}

function all(){const d=get();return [...Object.values(d.ev),...auto()].filter(e=>e&&e.d).sort((a,b)=>(a.d+(a.tm||"")).localeCompare(b.d+(b.tm||"")))}
const end=e=>e.e&&e.e>=e.d?e.e:e.d;
/* on a given date? */
const on=(e,s)=>s>=e.d&&s<=end(e);
/* events to flag now: happening today/ongoing, or inside their reminder window */
function due(){const t=today();return all().filter(e=>{if(on(e,t))return true;const n=daysTo(e.d);const r=(e.rem&&e.rem.length)?Math.max(...e.rem):0;return n>0&&n<=r})}
function when(e){const n=daysTo(e.d),t=today();if(on(e,t))return e.e&&e.e>e.d?"on now, until "+fmt(end(e)):"today"+(e.tm?" at "+e.tm:"");
 return n===1?"tomorrow"+(e.tm?" at "+e.tm:""):n<0?Math.abs(n)+" days ago":"in "+n+" days"}
const fmt=s=>day0(s).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:day0(s).getFullYear()!==new Date().getFullYear()?"numeric":undefined});

/* device notifications: once per event per reminder step, only while a page of the site is open */
function notify(){try{if(!("Notification" in window)||Notification.permission!=="granted"||localStorage.getItem("cgn-cal-notify")!=="1")return;
 const d=get(),t=today();let changed=false;
 due().forEach(e=>{const n=daysTo(e.d),step=on(e,t)?"day":String((e.rem||[]).filter(r=>r>=n).sort((a,b)=>a-b)[0]);const key=e.id+"|"+e.d+"|"+step;
  if(d.sent[key])return;d.sent[key]=Date.now();changed=true;
  new Notification(e.t,{body:(TYPES[e.ty]||TYPES.other)[0]+" · "+fmt(e.d)+" ("+when(e)+")"+(e.loc?" · "+e.loc:""),tag:key})});
 if(changed){for(const k in d.sent)if(Date.now()-d.sent[k]>120*DAY)delete d.sent[k];put(d)}}catch(e){}}

/* .ics export with alarms, for a phone or computer calendar */
function ics(list){const esc=s=>String(s||"").replace(/\\/g,"\\\\").replace(/[,;]/g,m=>"\\"+m).replace(/\n/g,"\\n");
 const ymd=s=>s.replace(/-/g,""),stamp=new Date().toISOString().replace(/[-:]/g,"").replace(/\.\d+/,"");
 const L=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Road to GP//Training calendar//EN","CALSCALE:GREGORIAN"];
 list.forEach(e=>{L.push("BEGIN:VEVENT","UID:"+e.id+"@gp.pinaware.com","DTSTAMP:"+stamp);
  if(e.tm){const [h,mi]=e.tm.split(":");L.push("DTSTART:"+ymd(e.d)+"T"+h+mi+"00");const en=new Date(day0(end(e)).getTime());en.setHours(+h+1,+mi);L.push("DTEND:"+ymd(iso(en))+"T"+String(en.getHours()).padStart(2,"0")+String(en.getMinutes()).padStart(2,"0")+"00")}
  else{L.push("DTSTART;VALUE=DATE:"+ymd(e.d),"DTEND;VALUE=DATE:"+ymd(iso(day0(end(e)).getTime()+DAY+3600e3)))}
  L.push("SUMMARY:"+esc(e.t));if(e.loc)L.push("LOCATION:"+esc(e.loc));L.push("DESCRIPTION:"+esc(((TYPES[e.ty]||TYPES.other)[0])+(e.n?"\n"+e.n:"")));
  (e.rem&&e.rem.length?e.rem:[1]).forEach(r=>L.push("BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:"+esc(e.t),e.tm?"TRIGGER:-P"+r+"D":r?"TRIGGER:-P"+(r-1)+"DT15H":"TRIGGER:PT9H","END:VALARM"));
  L.push("END:VEVENT")});
 L.push("END:VCALENDAR");return L.join("\r\n")}
function download(list,name){const b=new Blob([ics(list)],{type:"text/calendar"}),a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=name||"road-to-gp.ics";document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}

window.RTG_CAL={K,TYPES,REM,get,save,remove,all,auto,due,on,end,when,fmt,iso,today,daysTo,notify,ics,download};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",notify);else notify();
})();
