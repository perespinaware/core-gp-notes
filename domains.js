/* Road to GP · which part of the AKT each topic belongs to.
   RCGP: about 80% clinical knowledge, 10% evidence-based practice (shown here as "Stats"), 10% primary care organisation and management ("Admin").
   RTG_DOMAIN(cat, file) → "clin" | "ebp" | "org". Defaults by guide; listed topics override. Used by guide pages, the Exam map, Daily Practice and the mock exam. */
(function(){
const DEF={statistics:"ebp",admin:"org",leadership:"org",quality:"org",evidence:"ebp",calculations:"clin",equality:"clin",population:"clin",consulting:"clin",prescribing:"clin",
 cardiology:"clin",dermatology:"clin",children:"clin",longterm:"clin",older:"clin",endoflife:"clin",mentalhealth:"clin",allergy:"clin",respiratory:"clin"};
const OVR={
 "statistics/audit-quality-improvement.html":"org",
 "evidence/learning-theories.html":"org","evidence/teaching-feedback.html":"org","evidence/reflection-appraisal.html":"org",
 "calculations/two-by-two-table.html":"ebp","calculations/likelihood-ratios.html":"ebp","calculations/risk-treatment-effect.html":"ebp","calculations/distributions-data.html":"ebp",
 "equality/equality-act.html":"org","equality/discrimination-adjustments.html":"org","equality/core20plus5-access.html":"org","equality/workplace-edi.html":"org","equality/health-inequalities.html":"ebp",
 "population/public-health-prevention.html":"ebp","population/climate-planetary-health.html":"org",
 "consulting/communicating-risk.html":"ebp","consulting/third-parties-interpreters.html":"org","consulting/professional-dilemmas.html":"org",
 "prescribing/safe-prescribing-controlled-drugs.html":"org",
 "cardiology/fitness-to-drive.html":"org","children/young-people.html":"org",
 "older/capacity-lpa-dols.html":"org","endoflife/end-of-life-ethics.html":"org","endoflife/death-certification.html":"org","older/adult-safeguarding.html":"org"};
const NAME={clin:"Clinical",ebp:"Stats",org:"Admin"},LONG={clin:"Clinical knowledge (80%)",ebp:"Statistics and evidence (10%)",org:"Admin and management (10%)"};
function dom(cat,file){file=String(file||"").split("/").pop().split("#")[0];return OVR[cat+"/"+file]||DEF[cat]||"clin"}
/* from a page path such as "/older/dementia.html" or "../older/dementia.html" */
function fromPath(p){const m=/([a-z]+)\/([a-z0-9-]+\.html)/.exec(String(p||""));return m?dom(m[1],m[2]):null}
window.RTG_DOMAIN=dom;window.RTG_DOMAIN_PATH=fromPath;window.RTG_DOMAIN_NAME=NAME;window.RTG_DOMAIN_LONG=LONG;
})();
