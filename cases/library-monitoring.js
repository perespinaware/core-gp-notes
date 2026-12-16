/* Road to GP · clinical library: drug monitoring and review (17 Dec 2026).
   Each: think, checks (what and when), act (result → action), warn (what to ask and warn about), inter, shared.
   For revision; based on BNF, NICE CKS and typical shared-care protocols at the time of writing: always follow your local shared-care agreement. */
function M(id,name,aka,o){E("mon",id,name,aka,o)}

M("mon-warfarin","Warfarin and INR",["warfarin","INR","anticoagulation clinic"],{
 think:"Know the indication, target INR (usually 2.5; 3.5 for some mechanical valves) and duration. INR swings come from interacting drugs, alcohol, diet, illness and missed doses.",
 checks:[["Starting","Daily to twice weekly until stable"],["Stable","Every 4 to 12 weeks"],["New interacting drug or illness","Within 3 to 7 days"]],
 act:[["INR 5 to 8, no bleeding","Withhold 1 to 2 doses, reduce maintenance"],["INR over 8, no bleeding","Stop; oral vitamin K 1 to 5 mg; recheck next day"],["Any major bleeding","Stop; 999 / same-day"],["Persistently unstable","Consider switching to a DOAC if suitable"]],
 warn:["Any bleeding, black stools, blood in urine, or unusual bruising?","Any new medicines, including over-the-counter or herbal (St John's wort)?","Alcohol, diet changes (green vegetables), illness?","Carry the yellow book/alert card; avoid NSAIDs"],
 inter:["Raises INR: antibiotics (clarithromycin, metronidazole, co-trimoxazole), fluconazole, amiodarone","Lowers INR: carbamazepine, rifampicin, St John's wort"],shared:""});

M("mon-doac","DOACs (apixaban, rivaroxaban, edoxaban, dabigatran)",["DOAC","apixaban","rivaroxaban","edoxaban","dabigatran"],{
 think:"Dose depends on indication, age, weight and kidney function (use creatinine clearance, Cockcroft–Gault). Check adherence and bleeding at each review.",
 checks:[["Baseline","FBC, U&E with CrCl, LFT, weight"],["Every 12 months","FBC, U&E, LFT"],["CrCl 30 to 60, over 75, or frail","Every 6 months"],["CrCl 15 to 30","Every 3 months"]],
 act:[["CrCl falls","Recalculate dose; dabigatran contraindicated under 30"],["Bleeding","Assess severity; same-day if major"],["Weight under 60 kg, age 80+, creatinine 133+ (apixaban in AF)","Two of three: dose 2.5 mg twice daily"]],
 warn:["Any bleeding or bruising?","Are you taking it every day? (no INR safety net)","Avoid NSAIDs","Tell the dentist and any surgeon"],
 inter:["Avoid with strong CYP3A4/P-gp inhibitors or inducers (e.g. carbamazepine, rifampicin, some antifungals)"],shared:""});

M("mon-methotrexate","Methotrexate",["methotrexate","DMARD"],{
 think:"Once WEEKLY dose, with folic acid on a different day. Serious risks: marrow suppression, liver toxicity, pneumonitis, infection. Monitor bloods per shared care.",
 checks:[["Baseline","FBC, U&E, LFT, CXR (if indicated), hepatitis B/C, HIV, VZV status"],["First 6 weeks","FBC, U&E, LFT every 2 weeks"],["Dose stable","Monthly for 3 months, then every 3 months"],["After dose increase","Every 2 weeks for 6 weeks"]],
 act:[["WCC under 3.5, neutrophils under 1.6, platelets under 140","Withhold; discuss with specialist"],["ALT or AST over 100 (or over 3x ULN)","Withhold; discuss"],["Creatinine rise over 30% or eGFR under 60","Reduce or withhold; discuss"],["New cough or breathlessness","Stop; same-day assessment (pneumonitis)"]],
 warn:["Take ONCE A WEEK on the same day","Any sore throat, mouth ulcers, fever, bruising, bleeding, breathlessness or cough? Report immediately","Avoid trimethoprim and co-trimoxazole; limit alcohol","Contraception needed (men and women); stop 3 to 6 months before conception","Annual flu, pneumococcal, shingles (non-live) vaccines; no live vaccines"],
 inter:["Trimethoprim, co-trimoxazole: marrow toxicity (avoid)","NSAIDs, PPIs: can raise levels"],shared:"Prescribed by GP under shared care with rheumatology/dermatology; record weekly dose clearly on the prescription."});

M("mon-azathioprine","Azathioprine",["azathioprine","TPMT"],{
 think:"Check TPMT before starting. Main risks: marrow suppression, hepatotoxicity, infection, skin cancer.",
 checks:[["Baseline","TPMT, FBC, U&E, LFT"],["First 6 weeks","FBC and LFT every 2 weeks"],["Stable","Monthly for 3 months, then every 3 months"]],
 act:[["WCC under 3.5, neutrophils under 1.6, platelets under 140","Withhold; discuss"],["ALT over 100","Withhold; discuss"],["MCV over 105","Check B12, folate, TFT; discuss"]],
 warn:["Any sore throat, fever, bruising, mouth ulcers?","Sun protection; check skin","No live vaccines"],
 inter:["Allopurinol or febuxostat: major interaction (reduce azathioprine to a quarter or avoid)"],shared:"Shared care with specialist."});

M("mon-leflunomide","Leflunomide",["leflunomide"],{
 think:"Risks: hepatotoxicity, marrow suppression, hypertension, weight loss, teratogenic (long washout).",
 checks:[["Baseline","FBC, LFT, U&E, BP, weight"],["First 6 months","FBC, LFT every 2 weeks; then monthly"],["Stable","Every 3 months; BP and weight each visit"]],
 act:[["ALT 2 to 3x ULN","Reduce dose; recheck"],["ALT over 3x ULN","Stop; washout; discuss"],["BP over 140/90","Treat or discuss"]],
 warn:["Contraception during and for 2 years after (or washout)","Report sore throat, bruising, cough"],inter:[],shared:"Shared care."});

M("mon-sulfasalazine","Sulfasalazine",["sulfasalazine"],{
 think:"Risks: marrow suppression (mostly first 3 months), hepatotoxicity, rash. Turns urine and tears orange.",
 checks:[["Baseline","FBC, LFT, U&E"],["First 3 months","FBC and LFT every 2 weeks for 6 weeks, then monthly"],["After 12 months stable","Monitoring may stop per local protocol"]],
 act:[["WCC under 3.5, neutrophils under 1.6, platelets under 140","Withhold; discuss"]],warn:["Sore throat, fever, rash, bruising? Report","Orange urine, stained contact lenses"],inter:[],shared:"Shared care."});

M("mon-hcq","Hydroxychloroquine",["hydroxychloroquine","Plaquenil"],{
 think:"Main risk is retinopathy with long-term use. No routine blood monitoring needed. Max dose 5 mg/kg/day actual body weight.",
 checks:[["Baseline","Ask about vision; consider baseline eye check if risk factors"],["After 5 years (1 year if risk factors: tamoxifen, eGFR under 60, over 5 mg/kg)","Annual retinal screening (OCT and visual fields)"]],
 act:[["Visual symptoms","Stop and refer ophthalmology"]],warn:["Report any vision changes"],inter:[],shared:""});

M("mon-lithium","Lithium",["lithium","Priadel","lithium level"],{
 think:"Narrow therapeutic range (usually 0.4 to 1.0 mmol/L; 12 hours post-dose). Toxicity with dehydration, NSAIDs, ACEi/ARB, diuretics. Long-term: kidney, thyroid, calcium.",
 checks:[["After start or dose change","Level weekly until stable"],["Stable","Level every 3 months (first year), then every 6 months"],["Every 6 months","U&E, eGFR, TFT, calcium; weight"]],
 act:[["Level over 1.5, or toxicity symptoms","Stop; same-day (toxicity)"],["eGFR falling","Discuss with psychiatry"],["High TSH","Levothyroxine; continue lithium"],["High calcium","Check PTH"]],
 warn:["Signs of toxicity: coarse tremor, vomiting, diarrhoea, confusion, unsteadiness: stop and seek help","Keep well hydrated; stop if vomiting/diarrhoea (sick day)","Avoid NSAIDs","Pregnancy: plan with specialist"],
 inter:["NSAIDs, ACEi, ARB, thiazides: raise levels"],shared:"Shared care with psychiatry; same brand."});

M("mon-antipsychotic","Antipsychotic physical health monitoring",["antipsychotic","olanzapine","quetiapine","risperidone","clozapine","aripiprazole"],{
 think:"Metabolic side effects (weight, glucose, lipids), prolactin, QT, movement disorders. Clozapine: specialist FBC monitoring and constipation risk.",
 checks:[["Baseline","Weight, BMI, waist, BP, HbA1c, lipids, prolactin, ECG (if risk), FBC, U&E, LFT"],["Weekly for 6 weeks","Weight"],["12 weeks","Weight, BP, HbA1c, lipids"],["Annually","Full physical health check"]],
 act:[["Weight gain over 7%, or high glucose or lipids","Lifestyle; review drug with psychiatry; consider metformin"],["QTc over 470/450","Review with psychiatry"],["Clozapine: constipation, fever, sore throat","Same-day (ileus, neutropenia, myocarditis)"]],
 warn:["Any weight gain, thirst, sexual problems, breast changes, stiffness or restlessness?","Smoking changes alter clozapine and olanzapine levels"],inter:["QT-prolonging drugs"],shared:"Shared care with mental health team."});

M("mon-adhd","ADHD medicines under shared care",["methylphenidate","lisdexamfetamine","atomoxetine","ADHD shared care"],{
 think:"Prescribed under shared care only after specialist titration. Monitor BP, pulse, weight (children: height), mood, sleep, misuse.",
 checks:[["Every 6 months (more often after dose change)","BP, pulse, weight (and height in children)"],["Annually","Specialist review"]],
 act:[["Sustained BP rise or tachycardia","Discuss with specialist"],["Weight loss or growth faltering","Discuss"],["Psychosis, mania, suicidal thoughts","Stop; urgent"]],
 warn:["Appetite, sleep, mood, palpitations?","Controlled drug (stimulants): safe storage; diversion"],inter:["MAOIs","Clonidine (BP)"],shared:"Only under a formal shared-care agreement; private diagnoses: follow local policy before accepting."});

M("mon-acei","ACE inhibitors and ARBs: starting or increasing",["ramipril","lisinopril","losartan","candesartan","ACE inhibitor"],{
 think:"Check U&E before and 1 to 2 weeks after starting or each dose increase. A small creatinine rise is expected.",
 checks:[["Baseline","U&E (creatinine, potassium), BP"],["1 to 2 weeks after start or dose increase","U&E"],["Stable","Annually"]],
 act:[["Creatinine rise up to 30% (eGFR fall up to 25%)","Continue; recheck"],["Creatinine rise over 30%","Stop or reduce; look for cause (renal artery stenosis, NSAIDs, dehydration)"],["Potassium 6.0 or more","Stop; repeat urgently"]],
 warn:["Dry cough (ACEi): switch to ARB","Face or tongue swelling: stop, seek help","Sick day rules: stop if vomiting or diarrhoea"],inter:["NSAIDs, potassium-sparing diuretics, trimethoprim: raise K"],shared:""});

M("mon-spironolactone","Spironolactone and potassium-sparing drugs",["spironolactone","eplerenone","amiloride"],{
 think:"Risk of hyperkalaemia and kidney impairment, especially with ACEi/ARB, older age, CKD.",
 checks:[["Baseline","U&E"],["1 week, 4 weeks after start or increase","U&E"],["Then","Monthly for 3 months, then every 3 to 6 months"]],
 act:[["K 5.5 to 5.9","Halve dose; recheck"],["K 6.0 or more, or creatinine rise over 30%","Stop; repeat urgently"]],warn:["Breast tenderness or enlargement","Sick day rules"],inter:["ACEi, ARB, trimethoprim"],shared:""});

M("mon-amiodarone","Amiodarone",["amiodarone"],{
 think:"Toxicity: thyroid (hypo or hyper), liver, lungs, eyes, skin (photosensitivity), nerves. Many interactions (warfarin, digoxin, statins).",
 checks:[["Baseline","TFT, LFT, U&E, CXR, ECG"],["Every 6 months","TFT, LFT"],["Annually","ECG; eye check if symptoms"]],
 act:[["New cough or breathlessness","CXR; same-day if acute (pneumonitis)"],["Abnormal TFT","Discuss with cardiology"]],warn:["Sun protection","Breathlessness, cough, vision change?"],inter:["Warfarin (halve dose), digoxin (halve), simvastatin (max 20 mg)"],shared:"Shared care with cardiology."});

M("mon-digoxin","Digoxin",["digoxin"],{
 think:"Toxicity risk with renal impairment, hypokalaemia, older age, interacting drugs.",
 checks:[["Routinely","U&E, potassium; level only if toxicity suspected or adherence query (6 hours post-dose)"]],
 act:[["Nausea, vomiting, confusion, visual disturbance (yellow vision), bradycardia","Check level, U&E, ECG; same-day if unwell"]],warn:["Report nausea, vision changes, slow pulse"],inter:["Amiodarone, verapamil, macrolides raise levels; diuretics lower K"],shared:""});

M("mon-statin","Statins",["atorvastatin","simvastatin","rosuvastatin","statin"],{
 think:"Check lipids and ALT at 3 months; aim for 40% non-HDL reduction. Muscle symptoms: check CK, consider dose reduction or switch; most patients can tolerate a statin.",
 checks:[["Baseline","Lipids, ALT, TFT, HbA1c, U&E; CK if muscle pain"],["3 months","Lipids, ALT"],["12 months","ALT"],["Annually","Lipids (review adherence)"]],
 act:[["ALT over 3x ULN","Stop; recheck"],["CK over 5x ULN with symptoms","Stop"],["Non-HDL not down 40%","Check adherence; increase dose; ezetimibe"]],warn:["Muscle pain or weakness, dark urine?"],inter:["Clarithromycin (stop simvastatin), amiodarone, diltiazem, grapefruit (simvastatin)"],shared:""});

M("mon-metformin-sglt2","Metformin and SGLT2 inhibitors",["metformin","dapagliflozin","empagliflozin","SGLT2"],{
 think:"Kidney function thresholds, sick day rules, and SGLT2 side effects (genital thrush, DKA, Fournier's).",
 checks:[["Annually (more often if eGFR falling)","U&E, HbA1c, B12 (metformin, if symptoms)"]],
 act:[["eGFR 30 to 45 (metformin)","Review; reduce dose"],["eGFR under 30 (metformin)","Stop"],["SGLT2 with DKA symptoms (even normal glucose)","Stop; same-day ketones"],["Perineal pain/swelling on SGLT2","Stop; same-day (Fournier's)"]],
 warn:["Sick day rules: stop both if vomiting, diarrhoea or not eating; restart 24 to 48 hours after eating","SGLT2: genital hygiene, thrush; stop before surgery"],inter:["Iodinated contrast: withhold metformin"],shared:""});

M("mon-glp1","GLP-1 receptor agonists",["semaglutide","liraglutide","tirzepatide","Ozempic","Mounjaro","Wegovy"],{
 think:"Common: nausea, vomiting, constipation. Risks: dehydration and AKI, pancreatitis, gallstones, hypoglycaemia with insulin or sulfonylurea, retinopathy worsening. Contraception needed (and tirzepatide reduces oral pill effectiveness).",
 checks:[["Baseline","HbA1c, U&E, weight; eyes if retinopathy"],["3 to 6 months","Weight and HbA1c response"]],
 act:[["Severe abdominal pain","Stop; same-day (pancreatitis)"],["Not enough response at 6 months (NICE criteria)","Stop"],["Hypoglycaemia","Reduce insulin/sulfonylurea"]],warn:["Pregnancy: stop; contraception (barrier for 4 weeks after tirzepatide start/increase)","Stay hydrated"],inter:["Oral contraceptives (tirzepatide)"],shared:""});

M("mon-levothyroxine","Levothyroxine dose changes",["levothyroxine","thyroxine"],{
 think:"Check TSH 6 to 8 weeks after any dose change, then annually once stable. Take on an empty stomach, away from iron and calcium.",
 checks:[["6 to 8 weeks after change","TSH (and FT4)"],["Stable","Annually"],["Pregnancy","Increase dose as soon as pregnant (typically 25 to 50 micrograms); TSH each trimester"]],
 act:[["TSH high","Increase by 25 micrograms"],["TSH suppressed","Reduce (AF and osteoporosis risk)"]],warn:["Palpitations, tremor (too much); tiredness, weight gain (too little)","Take 30 to 60 minutes before breakfast, separate from iron and calcium"],inter:["Iron, calcium, PPIs reduce absorption"],shared:""});

M("mon-aed","Anti-epileptic drugs (valproate, carbamazepine and others)",["valproate","sodium valproate","carbamazepine","lamotrigine","levetiracetam","Pregnancy Prevention Programme"],{
 think:"Valproate must not be used in women and girls who could become pregnant unless the Pregnancy Prevention Programme is in place (and new MHRA rules apply to men too). Carbamazepine: low sodium, enzyme induction. Lamotrigine: rash (SJS). Routine levels not needed unless toxicity or adherence.",
 checks:[["Valproate (women of childbearing potential)","Annual specialist review, signed risk acknowledgement form, highly effective contraception"],["Carbamazepine","Sodium if symptoms or older"],["All","Seizure control, side effects, mood, driving"]],
 act:[["Pregnant on valproate","Do not stop abruptly; urgent specialist review"],["Lamotrigine rash","Stop; same-day"],["Sodium under 125","Review"]],
 warn:["Contraception (enzyme inducers reduce pill effectiveness)","Mood changes or suicidal thoughts","DVLA rules after seizures","Don't stop suddenly"],inter:["Carbamazepine reduces contraceptive, DOAC and warfarin effect"],shared:"Specialist-led."});

M("mon-allopurinol","Allopurinol to urate target",["allopurinol","febuxostat","gout prevention"],{
 think:"Treat to target: urate under 360 (under 300 with tophi or frequent attacks). Start low (100 mg, 50 mg in CKD), increase every 4 weeks. Give colchicine cover for the first months.",
 checks:[["Every 4 weeks while titrating","Urate, U&E"],["At target","Annually"]],
 act:[["Above target","Increase by 100 mg"],["Rash","Stop (risk of SJS, DRESS)"]],warn:["Flares may increase at first: keep taking it","Report rash immediately"],inter:["Azathioprine: major interaction"],shared:""});

M("mon-bisphosphonate","Bisphosphonates and the drug holiday review",["alendronate","risedronate","zoledronic acid","bisphosphonate"],{
 think:"Review after 5 years (oral) or 3 years (IV zoledronate): consider a drug holiday if low risk. Check calcium, vitamin D, renal function and dental health before starting.",
 checks:[["Baseline","Calcium, vitamin D, U&E; dental check"],["5 years oral / 3 years IV","Reassess fracture risk (FRAX, DXA)"]],
 act:[["High risk (75+, prior hip/vertebral fracture, steroids, T-score -2.5 or lower)","Continue up to 10 years"],["Lower risk","Drug holiday 18 months to 3 years, then reassess"],["Thigh or groin pain","X-ray for atypical femoral fracture"],["Jaw pain or exposed bone","Dental referral (osteonecrosis)"]],
 warn:["Take alendronate on an empty stomach with a full glass of water, stay upright 30 minutes","Report heartburn, swallowing pain, thigh pain"],inter:["Calcium and iron reduce absorption"],shared:""});

M("mon-testosterone-hrt","Testosterone and HRT reviews",["HRT review","testosterone replacement"],{
 think:"HRT: review at 3 months then annually; bleeding pattern, BP, breast awareness, risks vs benefits. Testosterone (men): haematocrit, PSA, symptoms; (women, off-licence): levels and androgenic side effects.",
 checks:[["HRT 3 months, then yearly","Symptoms, bleeding pattern, BP, weight, screening up to date"],["Testosterone (men) 3, 6, 12 months then yearly","Haematocrit, PSA, testosterone level"]],
 act:[["Unscheduled bleeding on HRT","BMS guidance"],["Haematocrit over 0.54","Stop or reduce testosterone"]],warn:["Breast awareness; report calf swelling, chest pain"],inter:[],shared:""});

M("mon-opioid","Opioid and gabapentinoid review",["opioids","codeine","tramadol","gabapentin","pregabalin","chronic pain medicines"],{
 think:"Long-term opioids rarely help chronic non-cancer pain, and doses over 120 mg oral morphine equivalent a day increase harm without more benefit. Gabapentinoids are controlled drugs with misuse and respiratory depression risk (especially with opioids).",
 checks:[["Every 3 months (or more often)","Pain and function goals, dose, side effects, early requests, mood"]],
 act:[["Not helping meet goals","Agree a slow taper (e.g. 10% every 2 to 4 weeks)"],["Combination with benzodiazepines or gabapentinoids","Review and reduce (respiratory depression)"],["Signs of misuse","Discuss; refer to drug services"]],
 warn:["Drowsiness, constipation; don't drive if impaired","Driving law (drug driving)","Naloxone if high risk"],inter:["Benzodiazepines, alcohol, gabapentinoids"],shared:""});

M("mon-smr","Structured medication review (polypharmacy)",["medication review","polypharmacy","deprescribing","STOPP START"],{
 think:"Check each drug: is it still needed, is it working, is it safe, can the patient take it? Use STOPP/START, the anticholinergic burden score, and the patient's own goals.",
 checks:[["Annually (and after admission or falls)","Full medicine list including OTC; U&E, LFT as needed"]],
 act:[["High anticholinergic burden in older person","Reduce (e.g. amitriptyline, oxybutynin)"],["No clear indication","Stop, with a plan"],["Falls","Review sedatives, antihypertensives"]],
 warn:["What do you take each day, and why?","Any side effects or tablets you don't take?","What matters most to you?"],inter:[],shared:""});
