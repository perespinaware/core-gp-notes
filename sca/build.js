/* Road to GP · builds SCA clinic cases from one template-format spec.
   Each spec is written once in Dr Pinaware's SCA consultation template (tpl), and this fills in:
   the clinic teaching view (teach), the voiced model consultation (model), and SCA Live (live: role-player brief,
   examiner marking points, tags, clues and hints). Load after cases.js and template-cases.js. */
function SCA_ADD(s){
 const T=s.tpl,G=T.gather,E=T.explain,P=T.plan,C=T.close,B=T.before;
 const key=(p,i)=>p+(i+1);
 const teach={why:s.why,twist:s.twist,
  ice:[`Ideas: ${G.ice.i}`,`Concerns: ${G.ice.c}`,`Expectations: ${G.ice.e}`],
  gather:[...G.hyp.flatMap(([h,q])=>q),...G.psycho,`Background: ${G.bg}`,`Examination: ${G.exam}`],
  flags:G.red.slice(),manage:s.manage.slice(),
  phrases:[E.link,...E.chunk,...(s.phrases||[])],
  safety:C.sn+(C.fu?` Follow-up: ${C.fu}`:""),pitfalls:s.pit,src:s.src};
 const dg={},cm={},bad={},hints={};
 G.hyp.forEach(([h,q],i)=>{dg[key("hyp",i)]=`Tested: ${h}`;hints[key("hyp",i)]=q[0]});
 dg.red_flags="Asked the key red flags";hints.red_flags=G.red[0];
 dg.psychosocial="Explored psychosocial impact";hints.psychosocial=G.psycho[0];
 P.options.forEach((o,i)=>{cm[key("opt",i)]=`Offered: ${o[0]}`;hints[key("opt",i)]=`Option: ${o[0]}?`});
 cm.cant_meet="Handled the expectation that can't be met";hints.cant_meet=P.cantmeet;
 cm.specific_safety_net="Specific, time-bound safety-net";cm.follow_up="Clear follow-up";
 [...(s.pit.dg||[]),...(s.pit.cm||[]),...(s.pit.rto||[])].slice(0,6).forEach((x,i)=>bad[key("err",i)]=x);
 const L=s.live,exam=`CASE: ${s.title}. ${s.who}. ${B.notes} Hidden: ${s.twist}
WHAT EARNS MARKS:
Data gathering and diagnosis: open start; hypothesis-driven questions separating ${G.hyp.map(h=>h[0]).join("; ")}; red flags (${G.red.join("; ")}); ideas, concerns and expectations; psychosocial impact; working diagnosis: ${E.dx}
Clinical management (weighted more heavily): options offered with pros and cons (${P.options.map(o=>o[0]).join("; ")}); handling the expectation that can't be met (${P.cantmeet}); health promotion (${P.hp}); safety-net: ${C.sn} Follow-up: ${C.fu}
Relating to others: ${T.ro.map(r=>r[1]).join("; ")}; explanation linked to their ICE; plain language; shared decision; teach-back.
Common errors: ${[...(s.pit.dg||[]),...(s.pit.cm||[]),...(s.pit.rto||[])].join("; ")}.`;
 SCA_CASES[s.id]={g:s.g,title:s.title,mode:s.mode,pt:s.pt,voice:s.voice,who:s.who,teach,model:s.model,
  live:{opening:L.opening,notes:L.notes,brief:L.brief,dg,cm,bad,clues:L.clues,hints,hyp:"e.g. "+B.hyp.map(h=>h[0]).join("? ")+"?",exam}};
 SCA_TPL[s.id]=T;
}
