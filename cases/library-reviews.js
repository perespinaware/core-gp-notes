/* Road to GP · clinical library: annual reviews (17 Dec 2026).
   Each: think, ask (plain-English review questions), list (checklist), targets, opt (optimise step by step), red flags.
   For revision; based on NICE and QOF at the time of writing: targets change, check current QOF and NICE. */
function A2(id,name,aka,o){E("rev",id,name,aka,o)}

A2("rev-htn","Hypertension review",["hypertension annual review","BP review"],{
 think:"Is BP at target, is the patient taking and tolerating treatment, and what's their overall cardiovascular risk?",
 ask:["How are you getting on with the tablets? Any side effects (ankle swelling, cough, dizziness)?","Are you taking them every day?","Do you check your BP at home?","Any chest pain, breathlessness, headaches or vision change?"],
 list:[["BP","Clinic and home readings"],["Bloods","U&E, HbA1c, lipids"],["Urine","ACR"],["Risk","QRISK3 (if no CVD); smoking, weight, alcohol"],["Medicines","Adherence, side effects"]],
 targets:[["Under 80","Clinic under 140/90 (home under 135/85)"],["80 and over","Clinic under 150/90 (home under 145/85)"],["Diabetes with CKD or ACR 70+","Per NICE (lower targets in CKD with ACR 70+)"]],
 opt:["Step 1: ACEi/ARB (under 55 or diabetes) or CCB (55+ or Black African/Caribbean)","Step 2: add the other, or thiazide-like diuretic (indapamide)","Step 3: ACEi/ARB + CCB + thiazide-like","Step 4: check adherence and K; spironolactone if K 4.5 or less, else alpha- or beta-blocker; refer if uncontrolled"],
 red:["BP 180/120+ with symptoms or retinal changes: same day"]});

A2("rev-af","Atrial fibrillation review",["AF review","anticoagulation review"],{
 think:"Stroke risk (CHA2DS2-VASc), bleeding risk (ORBIT), rate or rhythm control, anticoagulant dose and adherence.",
 ask:["Any palpitations, breathlessness or dizziness?","Any bleeding or bruising?","Are you taking your blood thinner every day?","Any falls?"],
 list:[["Rate","Pulse, ECG if needed"],["Anticoagulation","Indication, dose for weight/age/CrCl, adherence"],["Bloods","FBC, U&E, LFT"],["Risk factors","BP, alcohol, weight, sleep apnoea"]],
 targets:[["Resting heart rate","Under 110 (lower if symptomatic)"]],
 opt:["Anticoagulate if CHA2DS2-VASc 2+ (consider 1 in men): DOAC first line","Rate control: beta-blocker (bisoprolol) or rate-limiting CCB; digoxin if sedentary","Refer for rhythm control if symptomatic or heart failure"],red:["Fast AF with chest pain, breathlessness or syncope: same day"]});

A2("rev-chd","Coronary heart disease review",["CHD review","angina review","post-MI review"],{
 think:"Secondary prevention: antiplatelet, high-intensity statin, BP control, beta-blocker/ACEi after MI, lifestyle, cardiac rehab.",
 ask:["Any chest pain, and is it changing or happening at rest?","How far can you walk?","Using your GTN? How often?","Smoking, diet, exercise?"],
 list:[["Symptoms","Angina frequency, GTN use"],["BP, pulse",""],["Bloods","Lipids, HbA1c, U&E"],["Medicines","Aspirin/clopidogrel, statin, ACEi, beta-blocker"],["Lifestyle","Smoking, exercise, weight, flu vaccine"]],
 targets:[["Non-HDL","40% reduction; consider ezetimibe/inclisiran if not achieved (lipid targets per NICE)"],["BP","Under 140/90"]],
 opt:["Aspirin 75 mg (or clopidogrel)","Atorvastatin 80 mg","Post-MI: ACEi, beta-blocker (and dual antiplatelet 12 months)","Angina: beta-blocker or CCB, then add the other, then long-acting nitrate, ivabradine, nicorandil or ranolazine; refer if not controlled"],red:["New or worsening angina, rest pain: same day"]});

A2("rev-hf","Heart failure review",["heart failure review","HFrEF"],{
 think:"Optimise the four pillars in reduced ejection fraction, check fluid status and kidney function, and plan ahead.",
 ask:["Are you more breathless than usual? Can you lie flat?","Has your weight gone up quickly (2 kg in 3 days)?","Any swelling of ankles or tummy?","Dizzy or lightheaded?"],
 list:[["Symptoms","NYHA class"],["Weight, BP, pulse",""],["Bloods","U&E, FBC, ferritin"],["Medicines","Doses titrated?"],["Plans","Flu, pneumococcal, advance care planning"]],
 targets:[["Medicines","Maximum tolerated doses"]],
 opt:["HFrEF: ACEi/ARB or sacubitril-valsartan + beta-blocker (bisoprolol) + MRA (spironolactone) + SGLT2i (dapagliflozin)","Diuretic for fluid","Iron if deficient (IV)","Refer for device or specialist review"],red:["Weight up 2 kg in 3 days, breathless at rest: urgent"]});

A2("rev-stroke","Stroke or TIA review",["stroke review","TIA review","secondary prevention"],{
 think:"Secondary prevention (antiplatelet or anticoagulant, statin, BP), recovery, mood, cognition, driving and carers.",
 ask:["Any new weakness, speech or vision problems?","How is your mood?","How are you managing at home?","Are you driving?"],
 list:[["BP",""],["Bloods","Lipids, HbA1c, U&E"],["Medicines","Clopidogrel 75 mg (non-AF) or DOAC (AF); atorvastatin 80 mg"],["Rehab","Function, mood, cognition, swallowing"],["Carers","Support"]],
 targets:[["BP","Under 130/80 (if tolerated)"],["Lipids","Non-HDL 40% reduction"]],
 opt:["Antiplatelet or anticoagulant","High-intensity statin","BP treatment","Smoking cessation"],red:["New neurological symptoms: 999"]});

A2("rev-pad","Peripheral arterial disease review",["PAD review","claudication review"],{
 think:"Cardiovascular secondary prevention plus foot care and symptom review.",
 ask:["How far can you walk before pain?","Any rest pain, sores or colour change in your feet?","Smoking?"],
 list:[["Symptoms","Walking distance, rest pain"],["Feet","Ulcers, pulses"],["Bloods","Lipids, HbA1c"],["Medicines","Clopidogrel, statin"]],
 targets:[["Lipids","Non-HDL 40% reduction"]],opt:["Stop smoking","Supervised exercise","Clopidogrel 75 mg, atorvastatin 80 mg","Refer if lifestyle-limiting or critical"],red:["Rest pain, ulcers, gangrene: urgent vascular"]});

A2("rev-t2dm","Type 2 diabetes review (9 care processes)",["diabetes review","T2DM annual review","9 care processes"],{
 think:"The 9 care processes, individual targets, cardiovascular and renal protection, hypoglycaemia, and patient priorities.",
 ask:["How are you finding managing your diabetes?","Any low sugar episodes?","Any problems with your feet, eyes, or passing urine?","Thirst, tiredness, infections?","Driving: do you check before driving (if on insulin/sulfonylurea)?"],
 list:[["1 HbA1c",""],["2 BP",""],["3 Cholesterol",""],["4 Creatinine (eGFR)",""],["5 Urine ACR",""],["6 Foot check","Risk category"],["7 BMI",""],["8 Smoking",""],["9 Eye screening","Annual retinal"],["Also","Mood, erectile function, sick day rules, education"]],
 targets:[["HbA1c","48 (lifestyle/one drug without hypo risk); 53 if on hypo-causing drugs or after intensifying"],["BP","Under 140/90 (130/80 if ACR 70+)"],["Statin","Atorvastatin 20 mg if QRISK 10%+"]],
 opt:["Metformin (modified release if GI upset)","Add SGLT2i if CVD, heart failure or high risk (QRISK 10%+) or CKD","Then DPP-4i, pioglitazone, sulfonylurea or GLP-1 per NICE","Insulin if needed"],red:["Ketones or very high glucose unwell: same day","Active foot problem: foot team within 1 working day"]});

A2("rev-t1dm","Type 1 diabetes review",["type 1 review","T1DM"],{
 think:"Usually specialist-led; GP checks care processes, hypos, technology, mood, contraception and pre-conception, and sick day rules.",
 ask:["Any hypos, and do you still feel them coming?","Any DKA or hospital admissions?","How is your mood?","Contraception or pregnancy plans?"],
 list:[["9 care processes",""],["Hypo awareness","Gold score"],["Injection sites","Lipohypertrophy"],["Driving","DVLA rules"]],targets:[["HbA1c","48 or lower if achievable without hypos"]],opt:["Refer to specialist for technology (CGM, pump)"],red:["DKA symptoms: same day"]});

A2("rev-ckd","Chronic kidney disease review",["CKD review"],{
 think:"Slow progression and reduce cardiovascular risk: BP, ACR, ACEi/ARB, SGLT2i, statin; check medicines and refer when needed.",
 ask:["Any swelling, breathlessness or frothy urine?","Any new tablets, especially painkillers?","Do you know the sick day rules?"],
 list:[["eGFR and ACR","Stage (G and A)"],["BP",""],["Bloods","FBC (anaemia), potassium, bicarbonate"],["Medicines","Dose adjustments; avoid NSAIDs"]],
 targets:[["BP","Under 140/90 (120 to 139 / under 90 if ACR 70+)"]],
 opt:["ACEi/ARB if ACR 30+ (3+ with diabetes)","SGLT2i (dapagliflozin) per NICE","Atorvastatin 20 mg","Refer: eGFR under 30, ACR 70+, rapid decline, 5-year KFRE over 5%"],red:["Potassium 6.5+, rapid fall: same day"]});

A2("rev-asthma","Asthma review",["asthma review"],{
 think:"Control, inhaler technique, adherence, triggers, personalised action plan, and step up or down.",
 ask:["In the last month: any night waking, daytime symptoms, or use of your reliever?","Any attacks needing steroids or hospital?","Show me how you use your inhaler.","Do you have an action plan?"],
 list:[["Control","RCP 3 questions or ACT"],["Peak flow","Best and current"],["Technique and adherence","Prescription records"],["Triggers, smoking",""],["Action plan","Written"]],
 targets:[["Control","No symptoms, no limitation, no attacks"]],
 opt:["AIR: as-needed ICS-formoterol (budesonide-formoterol)","MART: regular low-dose ICS-formoterol","Moderate dose MART","Check FeNO/eosinophils; refer specialist"],red:["SABA over 3 canisters a year, recent oral steroids or admission: high risk"]});

A2("rev-copd","COPD review",["COPD review"],{
 think:"Symptoms, exacerbations, smoking, inhaler technique, pulmonary rehab, vaccinations, rescue pack and oxygen needs.",
 ask:["How breathless are you (MRC scale)?","How many flare-ups in the last year?","Still smoking?","Show me your inhaler technique."],
 list:[["MRC dyspnoea score",""],["Exacerbations",""],["Sats","Refer for oxygen if 92% or less"],["BMI",""],["Vaccines","Flu, pneumococcal, RSV, COVID"],["Rehab","MRC 3+"]],
 targets:[["Smoking","Stop"]],
 opt:["SABA or SAMA as needed","LAMA + LABA","Add ICS (triple) if asthmatic features or frequent exacerbations","Rescue pack, self-management plan"],red:["Sats 92% or less, cor pulmonale signs"]});

A2("rev-hypothyroid","Hypothyroidism review",["thyroid review"],{
 think:"Annual TSH, symptoms, adherence, how they take it.",
 ask:["How are you feeling: tired, cold, weight change?","How do you take your tablet?","Any palpitations?"],
 list:[["TSH",""],["Medicines","Iron, calcium timing"]],targets:[["TSH","Within reference range"]],opt:["Adjust by 25 micrograms"],red:[]});

A2("rev-epilepsy","Epilepsy review",["epilepsy review"],{
 think:"Seizure control, side effects, adherence, driving, contraception and pregnancy (valproate), mood, and SUDEP risk.",
 ask:["Any seizures since your last review?","Any side effects?","Are you driving?","Contraception and pregnancy plans?","How is your mood?"],
 list:[["Seizure frequency",""],["Driving","DVLA"],["Contraception","Interactions"],["Valproate","PPP form"],["Mood",""]],targets:[["Seizures","Seizure-free"]],opt:["Refer if uncontrolled or planning pregnancy"],red:["Status, new seizure type"]});

A2("rev-smi","Severe mental illness physical health check",["SMI health check","serious mental illness"],{
 think:"People with SMI die 15 to 20 years earlier, mostly from physical illness. Six core checks plus screening and medicines.",
 ask:["How have you been in yourself?","Do you smoke, drink or use drugs?","Any weight gain, thirst or sexual problems on medicines?"],
 list:[["Weight/BMI",""],["BP and pulse",""],["Glucose (HbA1c)",""],["Lipids",""],["Smoking",""],["Alcohol and drugs",""],["Also","Screening, vaccines, dental, lithium/antipsychotic bloods"]],targets:[],opt:["Treat risks; refer stop smoking and weight services"],red:[]});

A2("rev-depression","Depression review",["depression follow-up","antidepressant review"],{
 think:"Response, side effects, risk, and when to continue or stop (continue 6 months after remission; 2 years if recurrent).",
 ask:["How has your mood been?","Any thoughts of harming yourself?","Any side effects?","Are you taking it every day?"],
 list:[["PHQ-9",""],["Risk",""],["Side effects",""],["Therapy",""]],targets:[["PHQ-9","Remission"]],
 opt:["No response at 4 weeks (full dose): increase or switch","Combine with therapy","Taper slowly over weeks when stopping"],red:["Suicidal intent: same day"]});

A2("rev-dementia","Dementia review",["dementia annual review"],{
 think:"Function, safety, carer support, medicines, advance care planning, LPA and driving.",
 ask:["(Patient and carer) How are things at home?","Any falls, wandering, or changes in behaviour?","How are you coping as a carer?"],
 list:[["Cognition and function",""],["Safety","Falls, cooking, driving"],["Medicines","Anticholinergic burden, cholinesterase inhibitor"],["Carer","Assessment"],["Plans","ACP, LPA"]],targets:[],opt:["Review medicines; social care; carer support"],red:["Sudden deterioration: delirium"]});

A2("rev-ld","Learning disability annual health check",["LD health check"],{
 think:"Annual check from 14. Physical examination, screening, medicines (STOMP), communication, health action plan.",
 ask:["(With carer) Any changes in health, behaviour, weight, bowels, sleep?","Any pain?","Any seizures?"],
 list:[["Physical exam",""],["Weight, BP",""],["Screening","Cancer screening, vaccines"],["Medicines","Antipsychotic review (STOMP)"],["Epilepsy, dental, vision, hearing",""],["Health action plan",""]],targets:[],opt:["Reasonable adjustments"],red:["Weight loss, swallowing problems"]});

A2("rev-ra","Rheumatoid arthritis review",["RA review"],{
 think:"Disease activity, DMARD monitoring, cardiovascular risk (raised in RA), osteoporosis, mood, function.",
 ask:["How many joints are swollen or painful?","Morning stiffness?","Any infections or side effects?"],
 list:[["Disease activity",""],["DMARD bloods",""],["CV risk","QRISK (x1.5 adjusted in RA in QRISK3)"],["Bone health","FRAX"],["Vaccines",""]],targets:[],opt:["Flare: discuss with rheumatology"],red:["Infection on DMARDs"]});

A2("rev-osteoporosis","Osteoporosis review",["osteoporosis review","fragility fracture"],{
 think:"Fracture risk, treatment adherence, calcium and vitamin D, falls prevention, drug holiday review.",
 ask:["Any falls or new fractures?","Taking your tablet correctly?","Any heartburn, thigh pain or jaw problems?"],
 list:[["Falls risk",""],["Treatment","Adherence, technique"],["Calcium/vitamin D",""]],targets:[],opt:["Bisphosphonate holiday review at 5 years (oral)"],red:["Thigh pain, jaw osteonecrosis"]});

A2("rev-cancer","Cancer care review",["cancer review"],{
 think:"Within 12 months of diagnosis: physical, emotional, practical and financial needs, late effects, and who to contact.",
 ask:["How are you coping?","Any new or worrying symptoms?","Any problems with work, money or relationships?","Do you know who to contact if worried?"],
 list:[["Holistic needs",""],["Late effects","Fatigue, lymphoedema, bone health"],["Safety-netting",""],["Support services","Macmillan"]],targets:[],opt:[],red:["Symptoms of recurrence"]});

A2("rev-frailty","Frailty review",["frailty","eFI","comprehensive geriatric assessment"],{
 think:"Moderate to severe frailty: falls, medicines, continence, cognition, nutrition, social support, advance care planning.",
 ask:["Any falls?","Any problems with memory, continence, eating?","Who helps you?","What matters most to you?"],
 list:[["Falls",""],["Medicines","SMR"],["Nutrition","Weight"],["Cognition",""],["ACP",""]],targets:[],opt:["Refer falls service, social care"],red:[]});

A2("rev-healthcheck","NHS Health Check",["health check 40-74"],{
 think:"Ages 40 to 74 without existing CVD, diabetes or CKD, every 5 years: cardiovascular risk and lifestyle.",
 ask:["Do you smoke, drink, exercise?","Family history?"],
 list:[["BP, BMI",""],["Cholesterol, HbA1c",""],["QRISK3",""],["Alcohol (AUDIT-C), activity",""],["Dementia awareness (65+)",""]],targets:[],opt:["Statin if QRISK 10%+","Refer lifestyle services"],red:[]});

A2("rev-pill","Contraceptive pill check",["pill check","COC review"],{
 think:"UKMEC: BP, BMI, smoking, migraine with aura, VTE risk factors, drug interactions, bleeding pattern.",
 ask:["Any migraine with aura?","Smoking? Age 35+?","Any clots in you or family?","Any bleeding problems?","Any new medicines?"],
 list:[["BP","COC: UKMEC 3 if 140+/90+, 4 if 160+/100+"],["BMI","UKMEC 3 if 35+"],["Smoking","35+ and smoking: UKMEC 4 (15+/day)"],["Migraine","With aura: UKMEC 4"]],targets:[],opt:["Switch to progestogen-only or LARC if contraindications"],red:["Calf swelling, chest pain, new aura: stop"]});
