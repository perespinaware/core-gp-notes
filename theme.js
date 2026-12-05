/* Road to GP: colour theme. Loaded first in <head> on every page so the chosen theme applies before anything is drawn.
   Choices (saved on this device as cgn-theme): auto (follow the device setting), dark, light.
   A small round button at the top right of every page switches between them.
   PDF guides come in two versions (name.pdf and name_Dark.pdf). Links to a guide open the version that
   matches the current theme; next to each "Open the PDF guide" button a second link offers the other version. */
(function(){
"use strict";
var K="cgn-theme",root=document.documentElement;
function get(){try{var v=localStorage.getItem(K);return v==="dark"||v==="light"?v:"auto"}catch(e){return "auto"}}
function apply(v){if(v==="auto"){root.removeAttribute("data-theme");root.style.colorScheme=""}else{root.setAttribute("data-theme",v);root.style.colorScheme=v}}
apply(get());
var NEXT={auto:"dark",dark:"light",light:"auto"};
var LABEL={auto:"Theme: automatic (follows your device)",dark:"Theme: dark",light:"Theme: light"};
var ICON={
 auto:'<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/></svg>',
 dark:'<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="currentColor"/></svg>',
 light:'<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="currentColor"/><g stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></g></svg>'};
function button(){
 if(document.getElementById("rtg-theme"))return;
 var b=document.createElement("button");b.id="rtg-theme";b.type="button";
 b.style.cssText="position:fixed;top:12px;right:12px;z-index:98;width:40px;height:40px;border-radius:50%;border:1px solid rgba(127,140,150,.45);background:rgba(22,33,42,.82);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;box-shadow:0 2px 8px rgba(0,0,0,.2);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)";
 function draw(){var v=get();b.innerHTML=ICON[v];b.title=LABEL[v]+". Click to change.";b.setAttribute("aria-label",LABEL[v]+". Click to change.")}
 b.onclick=function(){var v=NEXT[get()];try{if(v==="auto")localStorage.removeItem(K);else localStorage.setItem(K,v)}catch(e){}apply(v);draw();pdfLinks();
  var t=document.getElementById("rtg-theme-tip")||document.createElement("div");t.id="rtg-theme-tip";t.textContent=LABEL[v];
  t.style.cssText="position:fixed;top:58px;right:12px;z-index:98;background:#16212a;color:#fff;padding:6px 10px;border-radius:8px;font:13px/1.3 system-ui,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.25)";
  document.body.appendChild(t);clearTimeout(t._h);t._h=setTimeout(function(){t.remove()},1600)};
 draw();document.body.appendChild(b)}

function isDark(){var v=get();return v==="dark"||(v==="auto"&&window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches)}
function variant(href,dark){var light=href.replace(/_Dark\.pdf(?=$|[?#])/,".pdf");return dark?light.replace(/\.pdf(?=$|[?#])/,"_Dark.pdf"):light}
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('a[href*="guides/"]');
 if(!a||!/\.pdf($|[?#])/.test(a.getAttribute("href"))||a.hasAttribute("data-keep"))return;a.href=variant(a.getAttribute("href"),isDark())},true);
function pdfLinks(){var bs=document.querySelectorAll("a.pdfbtn:not([data-keep])");for(var i=0;i<bs.length;i++){var b=bs[i];
 var alt=b.nextElementSibling&&b.nextElementSibling.classList.contains("pdfalt")?b.nextElementSibling:null;
 if(!alt){alt=document.createElement("a");alt.className="pdfalt";alt.target="_blank";alt.rel="noopener";alt.setAttribute("data-keep","");
  alt.style.cssText="display:inline-block;margin:16px 0 0 12px;color:inherit;opacity:.85;font-weight:700;font-size:15px";b.insertAdjacentElement("afterend",alt)}
 var d=!isDark();alt.href=variant(b.getAttribute("href"),d);alt.textContent=d?"Dark version of the PDF":"Light version of the PDF"}}
addEventListener("storage",function(e){if(e.key===K){apply(get());var b=document.getElementById("rtg-theme");if(b)b.innerHTML=ICON[get()]}});
function ready(){button();pdfLinks();
 /* site-wide search (search.js): a magnifier next to this button, "/" or Ctrl/⌘+K */
 if(!document.getElementById("rtg-search-js")){var sc=document.createElement("script");sc.id="rtg-search-js";sc.src="/search.js?v=4";sc.defer=true;document.head.appendChild(sc)}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",ready);else ready();
})();
