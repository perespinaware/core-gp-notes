/* Road to GP · Presentation library: what patients bring to the GP, and how a GP thinks it through.
   Each presentation: id, name, area, red flags, and 5 differentials (hypotheses):
   [name, kind, ask (history that rules it in), against (history that points away), exam, tests, action]
   kind: 0 = common / likely, 1 = must not miss. Up to 3 must-not-miss; fewer where there genuinely aren't three.
   Written for GP training and AKT/SCA revision from NICE, CKS, NG12 (April 2026 update), SIGN, BNF and RCGP sources.
   Personal educational resource: not a substitute for clinical judgement or current guidance. */
const PL_AREAS=[
 ["gen","General and non-specific"],["cvs","Heart and circulation"],["resp","Respiratory"],["ent","Ear, nose, throat and mouth"],["eye","Eyes"],
 ["gi","Gut and liver"],["uro","Kidney and urology"],["men","Men's health"],["wom","Women's health and breast"],["preg","Pregnancy and after birth"],
 ["sex","Sexual health"],["old","Older adults"],["neuro","Neurology"],["mh","Mental health"],["drug","Alcohol and drugs"],["msk","Muscles, bones and joints"],
 ["skin","Skin"],["endo","Hormones and metabolism"],["haem","Blood"],["inf","Infection and travel"],["eol","Palliative and end of life"],
 ["c-gen","Children: fever and general"],["c-resp","Children: breathing, ENT and eyes"],["c-gi","Children: feeding and gut"],["c-neuro","Children: development, behaviour and neurology"],
 ["c-skin","Children: skin, bruising and safeguarding"],["c-msk","Children: limbs, joints and growth"],["c-uro","Children: urine, genitals and puberty"],["c-mh","Young people: mental health"]];
const PL=[];
