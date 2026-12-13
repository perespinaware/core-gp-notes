/* CKS in 5 Steps: the management of each NICE Clinical Knowledge Summary (CKS) topic in five steps, in our own words.
   Read from cks.nice.org.uk (Management sections only) on 13 Dec 2026; rev is the CKS "last revised" date at that time.
   Grouped by CKS specialty (sp). Not copied text: always check the current CKS topic. Shown in NICE in 5 Steps with a NICE / CKS switch.
   Add specialties in batches; keep each step short (about 15–25 words). Plain-English explainers for each step live in cks-explain.js. */
const CKS=[
 {id:"cks-gilberts",lesson:"../endocrine/abnormal-liver-function-tests.html",sp:"Endocrine and metabolic",topic:"Gilbert's syndrome",rev:"November 2025",url:"https://cks.nice.org.uk/topics/gilberts-syndrome/",kw:"unconjugated bilirubin jaundice fasting benign",steps:[
  "Reassure: no treatment or monitoring needed; can't cause chronic liver disease; jaundice episodes are brief and harmless",
  "Explain triggers: fasting or dieting, dehydration, illness, surgery, alcohol, heavy exertion, poor sleep",
  "Tell other clinicians about the diagnosis to avoid needless repeat investigations",
  "Seek advice if jaundice is worse or longer than usual: another liver problem can coexist",
  "Drugs: avoid gemfibrozil (and never with a statin); monitor statins more closely; pregnancy usually uncomplicated"]},
 {id:"cks-tatt",lesson:"../endocrine/tiredness-weight-change-endocrine.html",sp:"Endocrine and metabolic",topic:"Tiredness/fatigue in adults",rev:"June 2025",url:"https://cks.nice.org.uk/topics/tiredness-fatigue-in-adults/",kw:"TATT tired all the time fatigue",steps:[
  "Treat any underlying or contributing cause found on assessment; refer if it can't be managed in primary care",
  "Suspected drug cause: reduce, stop or switch the drug if appropriate",
  "Agree stepwise, realistic goals: regular sleep routine, healthy eating, more daytime activity, shift-work advice",
  "Address stress, anxiety or depression: consider CBT, counselling, stress management",
  "Review the response; reassess for a cause if symptoms progress or new ones appear"]},
 {id:"cks-pancreatitis-acute",lesson:"../gastro/gallstones-pancreatitis-diverticular-hernias.html",sp:"Endocrine and metabolic",topic:"Pancreatitis - acute",rev:"May 2021",url:"https://cks.nice.org.uk/topics/pancreatitis-acute/",kw:"amylase lipase gallstones alcohol epigastric pain",steps:[
  "Suspected acute pancreatitis: emergency admission; don't delay for blood tests or imaging",
  "Hospital care: IV fluids, oxygen, analgesia, early nutrition; antibiotics only for infected necrosis or cholangitis",
  "Hospital tests: lipase or amylase, LFTs, U&E, CRP; ultrasound for gallstones; CT or MRI as needed",
  "Gallstone cause: ERCP if cholangitis or obstruction; cholecystectomy in the same admission if mild",
  "After discharge: tackle recurrence risks: alcohol, smoking, hypercalcaemia, high triglycerides"]},
 {id:"cks-jaundice-adults",lesson:"../endocrine/abnormal-liver-function-tests.html",sp:"Endocrine and metabolic",topic:"Jaundice in adults",rev:"June 2025",url:"https://cks.nice.org.uk/topics/jaundice-in-adults/",kw:"bilirubin cholestatic hepatitic pancreatic cancer 2WW encephalopathy",steps:[
  "Same-day admission: encephalopathy, bleeding or bruising, sepsis or cholangitis, dehydration, bilirubin over 100, abnormal clotting, paracetamol overdose, frail or pregnant",
  "All unexplained jaundice needs prompt referral (rapid-access jaundice clinic where available)",
  "40 or over: suspected cancer pathway (2 weeks) to exclude pancreatic cancer",
  "Cholestatic LFTs: upper GI surgery, gastroenterology or liver clinic; hepatitic LFTs: urgent liver clinic",
  "Primary care only if well with Gilbert's syndrome or serologically confirmed hepatitis A"]},
 {id:"cks-hyponatraemia",lesson:"../endocrine/hyponatraemia-siadh.html",sp:"Endocrine and metabolic",topic:"Hyponatraemia",rev:"October 2025",url:"https://cks.nice.org.uk/topics/hyponatraemia/",kw:"sodium SIADH SIAD thiazide SSRI fluid restriction",steps:[
  "Emergency admission if acute onset, severe, symptomatic or hypovolaemic; discuss moderate asymptomatic cases with endocrinology",
  "Mild and asymptomatic: repeat sodium, ideally within 24 hours, to exclude a rapid fall",
  "Stop or reduce a causative drug and recheck in 2 weeks; avoid thiazides again if they caused it; seek advice if the drug can't stop",
  "Treat intercurrent illness and recheck in 2 weeks; dietitian if malnutrition contributes",
  "Refer: suspected malignant SIAD (cancer pathway), unclear cause or other endocrine cause; SIAD is treated with fluid restriction"]},
 {id:"cks-hypokalaemia",lesson:"../endocrine/hypokalaemia-magnesium-phosphate.html",sp:"Endocrine and metabolic",topic:"Hypokalaemia",rev:"May 2026",url:"https://cks.nice.org.uk/topics/hypokalaemia/",kw:"potassium diuretic magnesium oral potassium chloride",steps:[
  "Admit: potassium under 2.5, symptoms (arrhythmia, paralysis, severe weakness), DKA/HHS, or severe magnesium under 0.5",
  "Moderate (2.5–2.9) and well: discuss with a specialist; extra caution with heart, kidney or liver disease",
  "Repeat to exclude a spurious result; treat the cause; stop or switch causative drugs (e.g. to amiloride or spironolactone)",
  "Oral potassium chloride if needed; recheck in 3–4 days and titrate; aim above 3.5",
  "Correct low magnesium too, or potassium won't correct; recheck after 2 weeks"]},
 {id:"cks-neonatal-jaundice",lesson:"../children/neonatal-jaundice.html",sp:"Endocrine and metabolic",topic:"Jaundice in the newborn",rev:"May 2025",url:"https://cks.nice.org.uk/topics/jaundice-in-the-newborn/",kw:"neonatal bilirubin phototherapy prolonged jaundice breastfeeding",steps:[
  "Every baby with visible jaundice needs a bilirubin measurement: usually same-day referral",
  "999 if the baby is unwell or has signs of bilirubin encephalopathy (sleepy, poor feeding, irritable, abnormal tone)",
  "Jaundice in the first 24 hours: admit to the neonatal or paediatric unit within 2 hours",
  "Otherwise arrange bilirubin measurement urgently per local pathway; hospital may use phototherapy or exchange transfusion",
  "Reassure parents it's usually harmless; continue frequent breastfeeding and offer feeding support"]},
 {id:"cks-pancreatitis-chronic",lesson:"../gastro/gallstones-pancreatitis-diverticular-hernias.html",sp:"Endocrine and metabolic",topic:"Pancreatitis - chronic",rev:"June 2021",url:"https://cks.nice.org.uk/topics/pancreatitis-chronic/",kw:"creon pancreatic enzyme alcohol malabsorption steatorrhoea diabetes",steps:[
  "Suspected chronic pancreatitis: routine referral to gastroenterology or a pancreatic centre; admit if acute attack",
  "Treat risk factors: alcohol, smoking, hypercalcaemia, high triglycerides",
  "Pain: paracetamol or an NSAID first, then add a weak opioid; refer if uncontrolled",
  "Malabsorption: pancreatic enzymes with meals and snacks; monitor weight; fat-soluble vitamins; dietitian",
  "Screen: HbA1c every 6 months (pancreatogenic diabetes), DXA for osteoporosis; 2-week referral if cancer suspected"]},
 {id:"cks-hepatitis-b",lesson:"../infection/blood-borne-viruses-hepatitis.html",sp:"Endocrine and metabolic",topic:"Hepatitis B",rev:"September 2024",url:"https://cks.nice.org.uk/topics/hepatitis-b/",kw:"HBsAg vaccination notification pregnancy contacts",steps:[
  "Vaccinate those at risk (accelerated 0, 1, 2, 12 months; very rapid 0, 7, 21 days); test contacts with the first dose",
  "Admit if severely unwell (vomiting, dehydration, liver decompensation)",
  "Refer everyone HBsAg positive to hepatology, gastroenterology or ID; notify health protection",
  "Advise: no alcohol, reduce transmission; vaccinate close contacts; hepatitis A vaccine if not immune",
  "Repeat serology at 6 months to confirm chronic infection; pregnancy: baby vaccinated at birth, breastfeeding safe"]},
 {id:"cks-cushings",lesson:"../endocrine/cushings-long-term-steroids.html",sp:"Endocrine and metabolic",topic:"Cushing's syndrome",rev:"December 2024",url:"https://cks.nice.org.uk/topics/cushings-syndrome/",kw:"cortisol steroids dexamethasone suppression adrenal adenoma ACTH",steps:[
  "Admit if life-threatening complications: sepsis, PE, MI or stroke",
  "Steroid-induced (exogenous): reduce and withdraw steroids gradually, case by case; never stop abruptly (adrenal suppression)",
  "Suspected endogenous: refer to endocrinology if any screening test is abnormal, or if suspicion stays high despite normal tests",
  "Suspected malignant cause: suspected cancer pathway; children or pregnant women: urgent specialist referral; adrenal incidentaloma: endocrinology",
  "Long-term follow-up for complications: diabetes, hypertension, osteoporosis, cardiovascular risk"]},
 {id:"cks-hepatitis-a",lesson:"../infection/blood-borne-viruses-hepatitis.html",sp:"Endocrine and metabolic",topic:"Hepatitis A",rev:"June 2024",url:"https://cks.nice.org.uk/topics/hepatitis-a/",kw:"travel vaccine notification exclusion food handler",steps:[
  "Vaccinate those at high risk (travel age 1+, MSM, injecting drug use, chronic liver disease): one dose, booster at 6–12 months if ongoing risk",
  "Admit if severely unwell: vomiting, dehydration, liver decompensation; otherwise rest, fluids, cautious analgesia",
  "Notify health protection promptly (immediately if food handler, care staff or outbreak); contacts: phone health protection for vaccine or immunoglobulin",
  "Advise: no alcohol; off work, school or nursery until 7 days after jaundice (or symptom) onset; strict hand hygiene",
  "Review every 1–2 weeks with LFTs until normal (usually 4–12 weeks); specialist advice if worsening or clotting abnormal"]},
 {id:"cks-hepatitis-c",lesson:"../infection/blood-borne-viruses-hepatitis.html",sp:"Endocrine and metabolic",topic:"Hepatitis C",rev:"May 2025",url:"https://cks.nice.org.uk/topics/hepatitis-c/",kw:"HCV direct-acting antivirals DAA notification curable",steps:[
  "Refer everyone with hepatitis C to hepatology: same day if acute; urgent if new chronic infection",
  "Notify health protection for suspected acute viral hepatitis",
  "Baseline bloods while waiting: FBC, U&E, LFTs, clotting, HbA1c and other screening",
  "Reassure it's curable with specialist direct-acting antivirals; on treatment watch glucose (hypos in diabetes) and INR",
  "Advise: stop smoking, cut alcohol, healthy weight; don't share razors or needles or donate blood; vaccinate against hepatitis A and B"]},
 {id:"cks-hypothyroidism",lesson:"../endocrine/hypothyroidism.html",sp:"Endocrine and metabolic",topic:"Hypothyroidism",rev:"November 2024",url:"https://cks.nice.org.uk/topics/hypothyroidism/",kw:"levothyroxine TSH subclinical myxoedema pregnancy postpartum thyroiditis",steps:[
  "Admit if myxoedema coma; urgent endocrinology if secondary (pituitary) cause; refer goitre, nodule, subacute thyroiditis, possible Addison's (steroid before thyroxine)",
  "Overt primary: levothyroxine alone, on an empty stomach in the morning; no liothyronine or thyroid extract in primary care",
  "Subclinical: treat if TSH over 10 twice, 3 months apart; under 65 with symptoms and TSH raised but under 10: 6-month trial",
  "Not controlled: check adherence and interactions (separate by 4 hours); refer if TSH stays high or symptoms persist despite adequate dose",
  "Planning pregnancy or pregnant: check TFTs and refer to endocrinology; postpartum: usually back to pre-pregnancy dose, TSH at 6 weeks"]},
 {id:"cks-neck-lump",lesson:"../endocrine/thyroid-nodules-goitre-cancer.html",sp:"Endocrine and metabolic",topic:"Neck lump",rev:"May 2025",url:"https://cks.nice.org.uk/topics/neck-lump/",kw:"lymphadenopathy thyroid lump salivary 2WW ultrasound lymphoma",steps:[
  "Admit if stridor, superior vena cava obstruction or dysphagia with aspiration (or suspected Kawasaki disease in a child)",
  "Unexplained neck lump at 45+, or a persistent unexplained lump at any age: consider suspected cancer pathway",
  "Growing unexplained lump: urgent neck ultrasound (within 48 hours if under 25)",
  "Thyroid lump: cancer pathway if unexplained, hoarseness, nodes or rapid growth; otherwise TFTs and routine endocrinology",
  "Lymph nodes: FBC within 48 hours if generalised; consider lymphoma pathway; persistent salivary gland swelling: ENT within 2 weeks"]},
 {id:"cks-ckd",lesson:"../renal/chronic-kidney-disease.html",sp:"Endocrine and metabolic",topic:"Chronic kidney disease",rev:"May 2026",url:"https://cks.nice.org.uk/topics/chronic-kidney-disease/",kw:"eGFR ACR SGLT2 dapagliflozin ACE inhibitor KFRE nephrology",steps:[
  "Monitor eGFR and ACR by CKD stage; FBC from G3 (renal anaemia), bone profile only at G4–G5",
  "Refer nephrology: KFRE 5-year risk over 5%, eGFR fall of 25% plus stage change (or 15 or more) in 12 months, ACR 70+, uncontrolled BP on 4 drugs",
  "ACR over 30 with hypertension (or 3+ with diabetes): ACE inhibitor or ARB at the highest tolerated dose, never both; BP under 140/90 (under 130/80 if ACR 70+)",
  "Atorvastatin 20 mg for all; add an SGLT2 inhibitor when criteria are met (eGFR 20–45, or 45–90 with ACR 22.6+ or type 2 diabetes)",
  "Avoid NSAIDs and supplements; sick-day advice for AKI; flu and pneumococcal vaccines; lifestyle"]},
 {id:"cks-hypercalcaemia",lesson:"../endocrine/hypercalcaemia-hyperparathyroidism.html",sp:"Endocrine and metabolic",topic:"Hypercalcaemia",rev:"June 2026",url:"https://cks.nice.org.uk/topics/hypercalcaemia/",kw:"calcium PTH hyperparathyroidism malignancy thiazide parathyroidectomy",steps:[
  "Corrected calcium over 3.5 or severe symptoms: emergency admission (IV fluids, IV bisphosphonate)",
  "3.0–3.5 or symptomatic: consider same-day hospital assessment or urgent specialist advice",
  "Mild (2.6–3.0) and well: assess and investigate the cause; on a thiazide, stop it and recheck in 3 weeks",
  "Refer everyone unless a reversible cause is found and calcium normalises; primary hyperparathyroidism: parathyroidectomy usually considered",
  "Known cancer: discuss whether to treat (end of life); follow-up of untreated hyperparathyroidism: yearly calcium, vitamin D, eGFR, DXA every 2 years"]},
 {id:"cks-gout",lesson:"../msk/gout-pseudogout.html",sp:"Endocrine and metabolic",topic:"Gout",rev:"June 2023",url:"https://cks.nice.org.uk/topics/gout/",kw:"urate allopurinol febuxostat colchicine NSAID flare treat to target",steps:[
  "Flare: treat early with a full-dose NSAID (plus PPI), colchicine or short oral steroid; joint injection if these fail; ice, rest; continue any ULT",
  "Septic arthritis possible: refer immediately; seek advice if under 30, pregnant, systemic disease, CKD 3b+ or transplant",
  "At 4–6 weeks: check urate and explain gout and its risk factors (weight, alcohol, drugs, CKD)",
  "Offer ULT if multiple flares, tophi, chronic arthritis, CKD 3–5 or diuretics (discuss after any flare): start 2–4 weeks after a flare, low dose, titrate monthly",
  "Target urate under 360 (under 300 with tophi or ongoing flares); allopurinol or febuxostat (allopurinol if major CVD); colchicine cover; then annual urate and renal checks"]},
 {id:"cks-fh",lesson:"../endocrine/familial-hypercholesterolaemia-triglycerides.html",sp:"Endocrine and metabolic",topic:"Hypercholesterolaemia - familial",rev:"May 2025",url:"https://cks.nice.org.uk/topics/hypercholesterolaemia-familial/",kw:"FH LDL statin ezetimibe PCSK9 cascade Simon Broome",steps:[
  "Don't use QRISK or other risk tools: FH is already high risk",
  "Refer to an FH specialist if very high risk: established CHD, premature CHD in the family, or 2+ other CVD risk factors; children and homozygous FH: specialist only",
  "Baseline CK, LFTs, renal function, HbA1c, TSH; consider ECG; tackle smoking, BP, weight; dietitian",
  "High-intensity statin (atorvastatin 20 mg or rosuvastatin 10 mg), titrated to cut LDL by more than 50%; add ezetimibe if needed or if statins contraindicated",
  "Lipids and LFTs at 2–3 months (LFTs again at 12 months); annual structured review; stop statin if CK 5× normal or intolerable muscle symptoms"]},
 {id:"cks-vitd-adults",lesson:"../endocrine/hypocalcaemia-vitamin-d-osteomalacia.html",sp:"Endocrine and metabolic",topic:"Vitamin D deficiency in adults",rev:"August 2026",url:"https://cks.nice.org.uk/topics/vitamin-d-deficiency-in-adults/",kw:"colecalciferol loading dose 300000 calcium osteomalacia",steps:[
  "Treat confirmed deficiency; treat insufficiency if fracture or osteoporosis, on antiresorptives, symptomatic, or with risk factors or drugs",
  "Specialist advice first if sarcoidosis, TB, bone metastases, lymphoma, hyperparathyroidism or malabsorption",
  "Rapid correction (symptoms, before zoledronate or denosumab): loading ~300,000 IU over 6–10 weeks, then maintenance 800–2,000 IU daily from a month later",
  "Less urgent (or with oral antiresorptives): maintenance alone; check dietary calcium (700 mg a day or more)",
  "Check adjusted calcium within 1 month of loading; no routine vitamin D rechecks; prevention: 400 IU daily (all year if at risk)"]},
 {id:"cks-vitd-children",lesson:"../children/vitamin-d-rickets.html",sp:"Endocrine and metabolic",topic:"Vitamin D deficiency in children",rev:"September 2026",url:"https://cks.nice.org.uk/topics/vitamin-d-deficiency-in-children/",kw:"rickets Healthy Start drops infant supplement",steps:[
  "Refer to paediatrics if rickets; specialist advice if hypocalcaemia or a condition predisposing to hypercalcaemia or malabsorption",
  "Deficiency with symptoms (rapid correction): fixed loading dose for 8–12 weeks, then maintenance 400–600 IU daily from a month later",
  "Insufficiency: long-term maintenance 400–600 IU daily without loading; check dietary calcium for age",
  "After loading: check 25(OH)D and bone profile; refer if still under 50 or bone profile abnormal",
  "Prevention: drops 8.5–10 micrograms daily from birth if breastfed (or under 500 mL formula), 10 micrograms age 1–4 (Healthy Start)"]},
 {id:"cks-hyperthyroidism",lesson:"../endocrine/hyperthyroidism-thyroid-eye-disease.html",sp:"Endocrine and metabolic",topic:"Hyperthyroidism",rev:"January 2025",url:"https://cks.nice.org.uk/topics/hyperthyroidism/",kw:"Graves carbimazole radioiodine propylthiouracil agranulocytosis thyroid eye disease",steps:[
  "Admit if thyroid storm; refer all new hyperthyroidism to endocrinology (urgent if pituitary cause; cancer pathway if suspicious nodule)",
  "While waiting: beta-blocker for symptoms, titrated, then tapered once euthyroid",
  "Specialist treatment: carbimazole (PTU in early pregnancy), radioiodine first-line definitive for Graves' and toxic goitre (no pregnancy for 6 months), or surgery",
  "On antithyroid drugs: sore throat, fever or mouth ulcers → stop and urgent FBC; carbimazole pancreatitis; PTU liver injury",
  "Subclinical: refer if TSH under 0.1 twice, 3 months apart, with thyroid disease or symptoms; eye disease: same day if sight threatened, stop smoking, lubricants"]},
 {id:"cks-addisons",lesson:"../endocrine/adrenal-insufficiency-steroid-emergency.html",sp:"Endocrine and metabolic",topic:"Addison's disease",rev:"September 2025",url:"https://cks.nice.org.uk/topics/addisons-disease/",kw:"adrenal insufficiency hydrocortisone fludrocortisone adrenal crisis sick day steroid card",steps:[
  "Adrenal crisis: hydrocortisone 100 mg IM or IV at once (child under 1: 25 mg; 1–5: 50 mg), 1 L saline if available, 999; don't delay for tests",
  "Maintenance (specialist-started): hydrocortisone 15–25 mg a day in 2–4 doses, largest on waking; fludrocortisone 50–200 micrograms; no salt restriction",
  "Sick days: hydrocortisone at least 40 mg a day in 2–4 doses (or prednisolone 10 mg+) until recovered; IM if vomiting; 2–3 emergency kits and a steroid card",
  "Procedures: tell the team; minor surgery or dental work needs extra oral doses around it; hospital covers major surgery",
  "Review: under- or over-replacement signs, lying and standing BP, electrolytes, HbA1c, renin; screen for thyroid, B12, type 1 diabetes; DXA within 5 years"]},
 {id:"cks-obesity",lesson:"../endocrine/obesity-assessment-management.html",sp:"Endocrine and metabolic",topic:"Obesity",rev:"June 2026",url:"https://cks.nice.org.uk/topics/obesity/",kw:"BMI waist-to-height semaglutide tirzepatide bariatric surgery weight management",steps:[
  "Ask permission, use non-stigmatising language; BMI plus waist-to-height ratio (if BMI under 35); lower thresholds for at-risk ethnic groups",
  "Manage comorbidities straight away: don't wait for weight loss",
  "Energy-deficit diet with support (low-energy 800–1,200 kcal only within a specialist or diabetes service, max 12 weeks); 150 min moderate activity a week",
  "Consider weight-loss medicines after lifestyle measures have been tried, alongside diet and activity, within their criteria",
  "Specialist service if complex or other measures failed; bariatric assessment at BMI 40+, or 35–40 with comorbidity; expedite if type 2 diabetes under 10 years"]},
 {id:"cks-lipids",lesson:"../cardiology/qrisk-lipids-statins.html",sp:"Endocrine and metabolic",topic:"Lipid modification - CVD prevention",rev:"October 2026",url:"https://cks.nice.org.uk/topics/lipid-modification-cvd-prevention/",kw:"statin QRISK3 atorvastatin ezetimibe inclisiran non-HDL primary secondary prevention",steps:[
  "Primary prevention (QRISK3 10%+, type 1 diabetes, CKD, 85+): lifestyle first, then atorvastatin 20 mg after shared decision",
  "Secondary prevention: atorvastatin 80 mg straight away (20 mg if CKD, interactions or higher side-effect risk); ezetimibe if statins not tolerated",
  "Before: lipids, ALT (start if under 3× normal), HbA1c, U&E, TSH if symptoms; CK only if unexplained muscle symptoms",
  "At 2–3 months: lipids and ALT (ALT again at 12 months); targets: non-HDL fall over 40% (primary), LDL 2.0 or less or non-HDL 2.6 or less (secondary)",
  "Not at target: check adherence, increase atorvastatin to 80 mg, then add ezetimibe (secondary: icosapent ethyl or injectables like inclisiran); no fibrates or omega-3 for prevention"]},
 {id:"cks-t2dm",lesson:"../endocrine/t2dm-choosing-medicines.html",sp:"Endocrine and metabolic",topic:"Diabetes - type 2",rev:"September 2026",url:"https://cks.nice.org.uk/topics/diabetes-type-2/",kw:"metformin SGLT2 DPP-4 semaglutide tirzepatide HbA1c target sick day rules foot screening",steps:[
  "Care plan, structured education (e.g. DESMOND), lifestyle and 5–10% weight loss; flu and pneumococcal vaccines; HbA1c 3–6-monthly until stable, then 6-monthly",
  "HbA1c target 48 (diet or metformin alone) or 53 (drugs causing hypos); intensify at 58 or more; relax if frail, falls risk, hypos or driving",
  "First line for most: modified-release metformin plus an SGLT2 inhibitor (SGLT2i alone if no metformin); start drugs one at a time",
  "Then by comorbidity: DPP-4 inhibitor next (no CVD); add semaglutide if atherosclerotic CVD; GLP-1 RA or tirzepatide if obesity or onset under 40; eGFR under 30 or frail: adjust; then sulfonylurea, pioglitazone or insulin",
  "Sick-day rules (pause SADMANS drugs); admit if ketones or HHS risk; annual eye screening, foot risk check, ACR and eGFR"]},
 {id:"cks-t1dm",lesson:"../endocrine/type-1-diabetes-adults.html",sp:"Endocrine and metabolic",topic:"Diabetes - type 1",rev:"November 2026",url:"https://cks.nice.org.uk/topics/diabetes-type-1/",kw:"DAFNE insulin ketones DKA sick day rules HbA1c 48 statin ACE inhibitor",steps:[
  "Specialist team sets the care plan and insulin; structured education (e.g. DAFNE) at 6–12 months; flu and pneumococcal vaccines",
  "HbA1c every 3–6 months; aim 48 or lower without problem hypos (individualised)",
  "Suspected DKA: emergency admission; admit if moderate ketones (urine 2+ or blood 1.5–2.9) and can't eat or drink",
  "Sick-day rules: never stop insulin; glucose every 1–2 hours and ketones every 3–4 hours; 3 L of fluids; urgent advice if ketones over 3 or vomiting",
  "Annual review: no QRISK (atorvastatin 20 mg if over 40, 10+ years' duration, CKD or other risk); ACE inhibitor for hypertension or albuminuria; eyes, kidneys, feet, mood and disordered eating"]},
 {id:"cks-insulin-t2",lesson:"../endocrine/insulin-type-2-diabetes.html",sp:"Endocrine and metabolic",topic:"Insulin therapy in type 2 diabetes",rev:"June 2026",url:"https://cks.nice.org.uk/topics/insulin-therapy-in-type-2-diabetes/",kw:"basal insulin premixed biphasic injection technique lipohypertrophy DVLA Ramadan",steps:[
  "Consider insulin if marked symptoms (thirst, polyuria, weight loss), poor control despite maximum other drugs, or high complication risk; started by trained staff",
  "Start basal insulin once or twice daily; consider adding short-acting or premixed if HbA1c 75 or more; cheapest suitable option",
  "Continue metformin; stop other drugs used only for glucose; discuss keeping cardiorenal or weight drugs",
  "Structured education: injection technique, rotate sites (avoid lipohypertrophy), self-monitoring, hypo treatment, glucagon and gel, storage",
  "Poor control: check adherence, injection sites and technique first; DVLA and insurer must be told; plan for fasting, shift work and travel"]},
 {id:"cks-insulin-t1",lesson:"../endocrine/hypoglycaemia.html",sp:"Endocrine and metabolic",topic:"Insulin therapy in type 1 diabetes",rev:"July 2025",url:"https://cks.nice.org.uk/topics/insulin-therapy-in-type-1-diabetes/",kw:"basal-bolus detemir glargine pump hybrid closed loop hypoglycaemia glucagon awareness",steps:[
  "Started and managed by the specialist team; prescribe insulin by brand name",
  "Adults: multiple daily injection basal-bolus first line (twice-daily detemir, or glargine once daily); pump if disabling hypos or HbA1c 69+; hybrid closed loop if HbA1c 58+ or disabling hypos",
  "Hypo (under 3.9; under 3.0 is significant): 10–20 g fast carbohydrate if able to swallow; unconscious: IM glucagon 1 mg (500 micrograms if under 8 or under 25 kg) and 999",
  "Recurrent or night hypos, or impaired awareness: review regimen, food, alcohol, exercise; check at each annual review; refer for CGM or pump",
  "Check sites for lipohypertrophy; sick-day rules; tell the DVLA; interactions (steroids raise, alcohol lowers glucose)"]}
];
