"""Core Older People and Palliative Care for the GP AKT: lessons for topics 1–18.
Topics 1–10 use the clinical format; 11–18 use The idea / The detail / In practice / Traps.
Questions and recaps come from the guide's topic files (/home/claude/af/opNN.py). Run from the site root:
python3 tools/op_lessons.py [topic numbers]"""
import sys
sys.path.insert(0, "tools")
from clin_lessons_common import Gen, cards, sorter, trap

G = Gen("op", "older", "older", "Older People and Palliative Care", "older people and palliative care",
        "Core Older People and Palliative Care for the GP AKT", "Core_Older_People_and_Palliative_Care_for_the_GP_AKT.pdf", "OLDER")
G.nonclin = set(range(11, 19))
T = G.topic

T(1, "frailty-cga.html", "Frailty and comprehensive geriatric assessment", "Rockwood CFS · eFI · CGA",
 ["The five <b>frailty syndromes</b>", "The <b>Clinical Frailty Scale</b>", "The <b>eFI</b> and the GP contract", "What a <b>CGA</b> covers"], [
 cards(1, "Frailty syndromes", [("Falls", ["Found on the floor"], "red"), ("Immobility", ["Gone off their legs"]),
   ("Delirium", ["Sudden confusion"]), ("Incontinence", ["New or worse"]), ("Drug side effects", ["Codeine confusion, falls on antihypertensives"], "teal")], "g3"),
 sorter(1, "Clinical Frailty Scale", ["4 Very mild", "5 Mild", "6 Moderate", "7 Severe"], [["Independent but slowed up", "4 Very mild", ""],
   ["Needs help with finances and transport", "5 Mild", ""], ["Needs help with bathing and all outside activities", "6 Moderate", ""], ["Dependent for personal care, stable", "7 Severe", ""]]),
 sorter(2, "Which tool says frail?", ["Suggests frailty", "Not frail"], [["eFI 0.30", "Suggests frailty", "Moderate"], ["Timed Up and Go 15 s", "Suggests frailty", "Over 12 s"],
   ["Gait speed 1.1 m/s", "Not frail", "Under 0.8 is slow"], ["PRISMA-7 score 4", "Suggests frailty", "3 or more"]]),
 cards(3, "Comprehensive geriatric assessment", [("Medical", ["Problem list, medicines review, nutrition"]), ("Function", ["ADLs, mobility, falls"], "teal"),
   ("Mental health", ["Cognition, mood"]), ("Social and environment", ["Carers, home, finances, what matters"])]),
 trap([["The eFI alone diagnoses frailty", "Trap", "Population tool"], ["Sudden deterioration is never 'just frailty'", "True", ""],
   ["Severe frailty: annual falls and medicines review", "True", ""], ["Frailty can't improve", "Trap", "Strength, nutrition"]])])

T(2, "falls-syncope.html", "Falls, syncope and postural hypotension", "NG249 · lying and standing BP · orthostatic",
 ["Fall, <b>faint</b> or fit?", "Measuring <b>postural BP</b>", "CG109 <b>red flags</b>", "Drugs, treatment and driving"], [
 sorter(1, "Which cause?", ["Vasovagal", "Orthostatic", "Cardiac", "Seizure"], [["Standing in a hot queue, sweaty first", "Vasovagal", ""],
   ["Light-headed on standing after starting doxazosin", "Orthostatic", ""], ["Collapse during exertion, murmur", "Cardiac", "24 h"], ["Lateral tongue bite, confused after", "Seizure", ""]]),
 cards(2, "Postural BP", [("Method", ["Lie 5 minutes", "Stand: measure at 1 and 3 minutes"], "teal"),
   ("Positive", ["Systolic fall 20 or more", "Or diastolic fall 10 or more"], "red"), ("Also", ["Note symptoms", "Repeat if suspicion high"])]),
 sorter(3, "Same-day cardiology (within 24 h)?", ["Yes", "No"], [["TLoC with abnormal ECG", "Yes", ""], ["TLoC on exertion", "Yes", ""],
   ["Family history of sudden death under 40", "Yes", ""], ["Classic faint at a blood test, normal ECG", "No", ""]]),
 cards(4, "Treat postural hypotension", [("First", ["Stop or reduce culprit drugs", "Fluids, rise slowly, stockings"], "teal"),
   ("Then", ["Fludrocortisone", "Midodrine (specialist)"]), ("Carotid sinus", ["Falls on turning the head", "Pacemaker if cardioinhibitory"], "red")]),
 trap([["Can't remember falling: treat as possible syncope", "True", ""], ["Measure standing BP at 10 seconds only", "Trap", "1 and 3 minutes"],
   ["Every TLoC needs a 12-lead ECG", "True", ""], ["Alpha-blockers can cause postural hypotension", "True", ""]])])

T(3, "dementia.html", "Dementia", "NG97 · AChE inhibitors · antipsychotic limits",
 ["Dementia or a <b>look-alike</b>?", "The <b>types</b> and their clues", "<b>Bloods</b> and referral", "AChEIs, memantine, <b>antipsychotics</b>"], [
 sorter(1, "Which type?", ["Alzheimer's", "Vascular", "Lewy body", "Frontotemporal"], [["Gradual memory loss first", "Alzheimer's", ""],
   ["Stepwise decline after TIAs", "Vascular", ""], ["Fluctuation, visual hallucinations, parkinsonism", "Lewy body", ""], ["Age 58, disinhibited, memory preserved", "Frontotemporal", ""]]),
 sorter(1, "What is it?", ["Delirium", "Depression", "Dementia"], [["Confused since yesterday, drowsy", "Delirium", ""], ["'Don't know' answers, low mood", "Depression", ""],
   ["Losing track of bills over 2 years", "Dementia", ""]]),
 cards(2, "Before referral (NG97)", [("Bloods", ["FBC, U&E, calcium, LFTs", "TFTs, B12, folate, HbA1c"], "teal"),
   ("Review", ["Anticholinergic burden", "Hearing and vision"]), ("Rule", ["A normal cognitive test doesn't exclude dementia"], "red")]),
 cards(3, "Treatment", [("AChE inhibitors", ["Donepezil, galantamine, rivastigmine", "Mild to moderate Alzheimer's", "Bradycardia, syncope"], "teal"),
   ("Memantine", ["Moderate (if AChEI unsuitable) or severe"]), ("Antipsychotics", ["Only if risk of harm or severe distress", "Lowest dose, review at 6 weeks"], "red"),
   ("Lewy body", ["Avoid antipsychotics where possible"], "red")]),
 trap([["Lecanemab is available on the NHS", "Trap", "Not recommended"], ["Refer young-onset dementia", "True", ""],
   ["Donepezil can cause bradycardia", "True", ""], ["Haloperidol is safe in Lewy body dementia", "Trap", ""]])])

T(4, "delirium.html", "Delirium", "4AT · PINCH ME · haloperidol limits",
 ["Acute, fluctuating, <b>inattentive</b>", "The <b>4AT</b>", "Causes: <b>PINCH ME</b>", "Non-drug care first"], [
 sorter(1, "Which type?", ["Hyperactive", "Hypoactive", "Mixed"], [["Agitated, pulling at lines", "Hyperactive", ""],
   ["Quiet, drowsy, not eating", "Hypoactive", "Most often missed"], ["Swings between agitation and drowsiness", "Mixed", ""]]),
 sorter(2, "4AT result", ["Possible delirium", "Possible cognitive impairment", "Unlikely"], [["Score 6", "Possible delirium", "4 or more"],
   ["Score 2", "Possible cognitive impairment", "1–3"], ["Score 0", "Unlikely", ""]]),
 cards(2, "PINCH ME", [("P and I", ["Pain, infection"], "red"), ("N and C", ["Nutrition, constipation, retention"]),
   ("H", ["Hydration, sodium, calcium"]), ("M and E", ["Medication, environment"], "teal")]),
 cards(3, "Manage", [("Non-drug", ["Reorientate, glasses and hearing aids", "Sleep, mobility, familiar faces"], "teal"),
   ("Drug", ["Short-term haloperidol only if distressed or risk", "Avoid in Parkinson's and Lewy body"], "red"), ("Treat", ["The underlying cause"])]),
 trap([["Positive dipstick over 65 means UTI", "Trap", ""], ["Delirium is a medical emergency", "True", ""],
   ["Benzodiazepines are first line", "Trap", "Except alcohol withdrawal"], ["Check for urinary retention", "True", ""]])])

T(5, "continence.html", "Continence in older people", "Stress vs urge · mirabegron · catheters",
 ["Which <b>type</b> of incontinence?", "Simple <b>assessment</b>", "First-line <b>non-drug</b> treatment", "Drugs: anticholinergic harm, <b>mirabegron</b>"], [
 sorter(1, "Which type?", ["Stress", "Urge", "Overflow", "Functional"], [["Leaks when she coughs", "Stress", ""], ["Can't reach the toilet in time, sudden urgency", "Urge", ""],
   ["Dribbling, palpable bladder", "Overflow", ""], ["Can't get to the toilet: dementia, mobility", "Functional", ""]]),
 cards(2, "Assess", [("Bladder diary", ["At least 3 days"], "teal"), ("Examine", ["Abdomen, DRE, vaginal exam"]),
   ("Bladder scan", ["If retention suspected"]), ("Red flags", ["Visible haematuria 45+", "Cauda equina signs"], "red")]),
 cards(3, "First line", [("Stress", ["Supervised pelvic floor training: 3 months"], "teal"), ("Urge", ["Bladder training: 6 weeks"], "teal"),
   ("Both", ["Reduce caffeine, weight loss, manage constipation"]), ("Avoid", ["Routine catheters for incontinence"], "red")]),
 cards(4, "Drugs for OAB", [("Anticholinergics", ["Avoid oxybutynin in frail older people", "Confusion, falls"], "red"),
   ("Mirabegron", ["Check BP; avoid in severe uncontrolled hypertension"]), ("Vaginal oestrogen", ["Atrophy, urgency"], "teal")]),
 trap([["Oxybutynin is fine in dementia", "Trap", ""], ["Treat the predominant type first in mixed", "True", ""],
   ["Overflow can be caused by constipation", "True", ""], ["Mirabegron needs BP monitoring", "True", ""]])])

T(6, "palliative-pain.html", "Pain control in palliative care", "Morphine first · opioid conversions · patches",
 ["The <b>type</b> of pain", "<b>Conversions</b> and breakthrough doses", "Opioid <b>toxicity</b> and renal impairment", "<b>Patches</b> and co-analgesics"], [
 sorter(1, "Match the pain", ["Neuropathic", "Bone", "Colic", "Liver capsule"], [["Burning, shooting, dermatomal", "Neuropathic", "Gabapentinoid or amitriptyline"],
   ["Worse on weight bearing", "Bone", "NSAID, radiotherapy"], ["Cramping waves, obstruction", "Colic", "Hyoscine butylbromide"], ["Right upper quadrant, hepatomegaly", "Liver capsule", "Dexamethasone"]]),
 cards(2, "Conversions", [("Oral morphine to SC morphine", ["Divide by 2"], "teal"), ("Oral morphine to SC diamorphine", ["Divide by 3"], "teal"),
   ("Oral morphine to oral oxycodone", ["Divide by 1.5–2"]), ("Breakthrough", ["One-sixth of the 24-hour dose"], "red")]),
 sorter(2, "Total 24-hour oral morphine", ["100 mg", "60 mg", "40 mg"], [["MR 30 mg bd + 4 × 10 mg breakthrough", "100 mg", "New MR 50 mg bd"],
   ["MR 30 mg bd, no extra doses", "60 mg", ""], ["MR 15 mg bd + 2 × 5 mg breakthrough", "40 mg", ""]]),
 cards(3, "Toxicity and kidneys", [("Toxicity", ["Drowsy, confused, jerks, pinpoint pupils"], "red"), ("Common trigger", ["AKI or dehydration"]),
   ("Renal impairment", ["Avoid morphine if eGFR low", "Oxycodone with care; fentanyl, alfentanil (specialist)"], "teal")]),
 cards(4, "Patches", [("Fentanyl 12", ["About 30–45 mg oral morphine a day"]), ("Buprenorphine 5", ["About 10–12 mg a day"]),
   ("Safety", ["Not for unstable pain", "Heat increases absorption"], "red"), ("Laxative", ["Always with a regular opioid"], "teal")]),
 trap([["Start a fentanyl patch in opioid-naive unstable pain", "Trap", ""], ["Prescribe a laxative with a regular opioid", "True", ""],
   ["New back pain in cancer: think spinal cord compression", "True", ""], ["Codeine is about one-tenth as potent as morphine", "True", ""]])])

T(7, "symptom-control.html", "Symptom control: nausea, breathlessness, bowels and more", "Antiemetic by cause · laxatives · secretions",
 ["Find the <b>cause</b> of nausea", "<b>Breathlessness</b> beyond oxygen", "Malignant <b>bowel obstruction</b>", "Mouth, itch, hiccups, mood"], [
 sorter(1, "Antiemetic by cause", ["Metoclopramide", "Haloperidol", "Cyclizine", "Dexamethasone"], [["Gastric stasis, early fullness", "Metoclopramide", ""],
   ["Chemical: hypercalcaemia, opioids", "Haloperidol", ""], ["Vestibular or bowel obstruction with colic", "Cyclizine", ""], ["Raised intracranial pressure", "Dexamethasone", "With cyclizine"]]),
 cards(2, "Breathlessness", [("Treat the cause", ["Effusion, anaemia, infection, PE"], "teal"), ("Non-drug", ["Hand-held fan, positioning, breathing techniques"]),
   ("Drugs", ["Low-dose oral morphine", "Benzodiazepine for panic"]), ("Oxygen", ["Only if hypoxic"], "red")]),
 cards(3, "Bowel obstruction", [("Complete or colic", ["Stop metoclopramide and stimulant laxatives"], "red"), ("Use", ["Hyoscine butylbromide", "Octreotide for secretions"], "teal"),
   ("Antiemetic", ["Cyclizine or haloperidol"]), ("Route", ["SC syringe driver"])]),
 cards(4, "Other symptoms", [("Mouth", ["Candida: treat; mouth care"]), ("Itch", ["Cholestasis, uraemia, opioids"]),
   ("Constipation", ["Check rectum; softener + stimulant"], "teal"), ("Mood", ["Don't dismiss low mood"], "red")]),
 trap([["Oxygen helps all breathless palliative patients", "Trap", ""], ["Metoclopramide in complete obstruction with colic", "Trap", ""],
   ["A fan can help breathlessness", "True", ""], ["Cyclizine and metoclopramide work well together", "Trap", "Opposing actions"]])])

T(8, "palliative-emergencies.html", "Palliative emergencies", "MSCC · hypercalcaemia · SVCO · bleeds",
 ["Six <b>emergencies</b> to spot", "MSCC <b>timings</b>", "<b>Hypercalcaemia</b> and neutropenic sepsis", "Is treatment right for <b>this</b> person?"], [
 sorter(1, "Which emergency?", ["MSCC", "Hypercalcaemia", "SVCO", "Neutropenic sepsis"], [["Band-like thoracic pain, worse lying flat", "MSCC", ""],
   ["Thirsty, constipated, confused, myeloma", "Hypercalcaemia", ""], ["Swollen face and arms, lung cancer", "SVCO", ""], ["Chemo 10 days ago, feels unwell", "Neutropenic sepsis", "Even without fever"]]),
 sorter(2, "How fast?", ["MRI within 24 h", "MRI within 1 week"], [["Back pain plus leg weakness", "MRI within 24 h", "Immediate referral"],
   ["Suspected spinal metastasis pain, no neuro signs", "MRI within 1 week", ""]]),
 cards(3, "Act", [("MSCC", ["Dexamethasone 16 mg", "Acute oncology same day"], "red"), ("Hypercalcaemia", ["IV fluids and bisphosphonate (hospital)"]),
   ("Neutropenic sepsis", ["Don't wait for bloods", "IV antibiotics within 1 hour"], "red"), ("Catastrophic bleed", ["Dark towels; midazolam; stay with them"], "teal")]),
 cards(4, "First question", [("Check", ["ReSPECT, ADRT, wishes"], "teal"), ("Even near the end", ["Simple measures may relieve suffering"]),
   ("If dying", ["Focus on comfort"])]),
 trap([["Wait for a blood count before sending possible neutropenic sepsis", "Trap", ""], ["Corrected calcium over 2.6 is raised", "True", ""],
   ["Hypercalcaemia can recur", "True", ""], ["MSCC causes urinary symptoms late", "True", ""]])])

T(9, "last-days-of-life.html", "The last days of life", "NG31 · anticipatory medicines · syringe driver",
 ["Is this person <b>dying</b>?", "The <b>five priorities</b> of care", "Stop and keep: <b>medicines</b>", "<b>Anticipatory</b> medicines"], [
 cards(1, "Signs death may be days away", [("Function", ["Bed-bound, drowsy most of the time"]), ("Intake", ["Little food or fluid; can't swallow tablets"]),
   ("Breathing", ["Cheyne–Stokes; noisy secretions"], "teal"), ("Reversible?", ["Infection, hypercalcaemia, opioid toxicity, AKI"], "red")]),
 cards(2, "Five priorities (2014)", [("Recognise", ["And communicate"]), ("Communicate", ["Sensitively"]), ("Involve", ["As much as they want"]),
   ("Support", ["The family"]), ("Plan and do", ["Individual plan of care"], "teal")], "g3"),
 sorter(3, "Stop or keep?", ["Stop", "Keep (switch route)"], [["Statin", "Stop", ""], ["Bisphosphonate", "Stop", ""],
   ["Anticonvulsant", "Keep (switch route)", "Midazolam SC"], ["Parkinson's medicine", "Keep (switch route)", "Rotigotine patch"]]),
 sorter(4, "Anticipatory medicine", ["Morphine", "Midazolam", "Hyoscine butylbromide", "Levomepromazine or haloperidol"], [["Pain or breathlessness", "Morphine", ""],
   ["Agitation or anxiety", "Midazolam", ""], ["Respiratory secretions", "Hyoscine butylbromide", ""], ["Nausea and vomiting", "Levomepromazine or haloperidol", ""]]),
 trap([["The Liverpool Care Pathway is current practice", "Trap", "Phased out 2014"], ["Deactivate ICD shocks", "True", "Pacing continues"],
   ["Routine bloods at the end of life", "Trap", ""], ["Offer help to drink if they want to", "True", ""]])])

T(10, "non-cancer-palliative.html", "Palliative care in non-cancer conditions", "Heart failure · COPD · renal · dementia",
 ["Illness <b>trajectories</b>", "<b>Indicators</b> of advanced disease", "Condition by condition", "Planning ahead"], [
 sorter(1, "Which trajectory?", ["Steep decline", "Intermittent episodes", "Prolonged dwindling"], [["Cancer", "Steep decline", ""],
   ["Heart failure, COPD", "Intermittent episodes", ""], ["Frailty, dementia", "Prolonged dwindling", ""]]),
 sorter(2, "Advanced disease indicator?", ["Yes", "No"], [["COPD with FEV1 under 30% and LTOT", "Yes", ""], ["NYHA III–IV, repeated admissions", "Yes", ""],
   ["Dementia: can't dress, walk or eat without help", "Yes", ""], ["Heart failure, NYHA I", "No", ""]]),
 cards(3, "By condition", [("Heart failure", ["Opioids for breathlessness", "Discuss ICD deactivation"], "teal"), ("COPD", ["Low-dose morphine", "Decisions on NIV"]),
   ("Kidney", ["Conservative management is valid", "Avoid morphine"], "red"), ("Dementia", ["No routine tube feeding", "PAINAD or Abbey"])]),
 cards(4, "Plan", [("Identify", ["Surprise question, SPICT"]), ("Talk", ["Advance care planning"], "teal"), ("Share", ["EPaCCS, ReSPECT"])]),
 trap([["Palliative care is only for cancer", "Trap", ""], ["Stopping dialysis often means death within days to weeks", "True", ""],
   ["Tube feeding improves survival in advanced dementia", "Trap", ""], ["Avoid NSAIDs in heart failure", "True", ""]])])

T(11, "polypharmacy-deprescribing.html", "Polypharmacy, anticholinergic burden and deprescribing", "STOPP/START · ACB · structured review",
 ["<b>Problematic</b> polypharmacy", "<b>Prescribing cascades</b>", "STOPP/START and <b>anticholinergic burden</b>", "How to <b>deprescribe</b>"], [
 cards(1, "Why older people are at risk", [("Body", ["Less renal and hepatic clearance"]), ("Brain", ["More sensitive; delirium"], "red"),
   ("System", ["Many prescribers; poor handover"]), ("Aim", ["The right medicines for this person now"], "teal")]),
 sorter(2, "Spot the cascade", ["Amlodipine", "Donepezil", "Thiazide", "Metoclopramide"], [["Ankle oedema treated with furosemide", "Amlodipine", ""],
   ["Incontinence treated with oxybutynin", "Donepezil", ""], ["Gout treated with allopurinol", "Thiazide", ""], ["Parkinsonism treated with levodopa", "Metoclopramide", ""]]),
 sorter(2, "STOPP or START?", ["STOPP", "START"], [["Benzodiazepine in someone who falls", "STOPP", ""], ["Anticoagulant in AF", "START", ""],
   ["Aspirin for primary prevention", "STOPP", ""], ["Bone protection on long-term steroids", "START", ""]]),
 cards(3, "Deprescribing", [("Review", ["Structured medication review", "What matters to the person"], "teal"), ("Taper", ["Benzodiazepines 10–25% every 2 weeks"]),
   ("Antipsychotics in dementia", ["Review at 6 weeks, reduce and stop"], "red"), ("Follow up", ["Watch for withdrawal or relapse"])]),
 trap([["Anticholinergic burden of 3 or more is linked with confusion and falls", "True", ""], ["Polypharmacy is always inappropriate", "Trap", ""],
   ["Triple whammy: ACEi + diuretic + NSAID", "True", "AKI"], ["Oxybutynin is low anticholinergic burden", "Trap", ""]])])

T(12, "results-older-people.html", "Interpreting blood and urine results in older people", "Hyponatraemia · eGFR · urine dipstick",
 ["Normal ranges <b>shift</b> with age", "<b>Hyponatraemia</b> and potassium", "Calcium, ALP, <b>macrocytosis</b>", "The <b>dipstick</b> trap"], [
 sorter(1, "What changes with age?", ["Rises with age", "Not a normal part of ageing"], [["ESR", "Rises with age", ""], ["D-dimer", "Rises with age", "Age × 10"],
   ["TSH (slightly)", "Rises with age", ""], ["Anaemia", "Not a normal part of ageing", ""]]),
 sorter(2, "Common cause", ["Thiazide or SSRI", "ACEi or trimethoprim", "PTH raised", "Alcohol or B12"], [["Hyponatraemia", "Thiazide or SSRI", ""],
   ["Hyperkalaemia", "ACEi or trimethoprim", ""], ["Hypercalcaemia: hyperparathyroidism", "PTH raised", ""], ["Macrocytosis", "Alcohol or B12", ""]]),
 cards(3, "Actions", [("Sodium", ["Under 125 or symptoms: urgent", "Under 120 or neuro signs: admit"], "red"), ("Potassium", ["6.5 or more or ECG changes: emergency"], "red"),
   ("ALP raised", ["GGT raised = liver; normal = bone"], "teal"), ("Iron deficiency", ["FIT and GI referral"])]),
 cards(4, "Kidneys and urine", [("Frail, low muscle", ["Creatinine looks normal; function may be poor"]), ("Drug doses", ["Use Cockcroft–Gault creatinine clearance for DOACs"], "teal"),
   ("Dipstick over 65", ["Don't use to diagnose UTI"], "red")]),
 trap([["Positive dipstick in a confused 80-year-old means UTI", "Trap", ""], ["Mild raised TSH in over-80s often needn't be treated", "True", ""],
   ["MGUS is common over 70", "True", ""], ["Anaemia is normal in older people", "Trap", ""]])])

T(13, "vaccines-older-adults.html", "Vaccines for older adults", "Shingrix · RSV 75+ · PCV20 · COVID 75+",
 ["<b>Who gets what</b>", "<b>Shingrix</b>: non-live, two doses", "<b>RSV</b> from April 2026", "Contraindications and practice"], [
 sorter(1, "Eligible?", ["Yes", "No"], [["Woman turning 65: Shingrix", "Yes", ""], ["Man aged 84: RSV vaccine", "Yes", "Since April 2026"],
   ["Woman aged 68, not immunosuppressed: autumn 2026 COVID", "No", "75+ only"], ["Man aged 77, no shingles vaccine yet", "Yes", "Until 80th birthday"]]),
 sorter(2, "How many doses?", ["One", "Two", "Every year"], [["Shingrix", "Two", "8 weeks to 6 months apart"], ["RSV (Abrysvo)", "One", ""],
   ["Pneumococcal at 65", "One", "PCV20"], ["Flu", "Every year", "Adjuvanted for 65+"]]),
 cards(2, "Live or non-live?", [("Shingrix", ["Non-live: fine in immunosuppression"], "teal"), ("Zostavax", ["Live; withdrawn"], "red"),
   ("Flu for 65+", ["Inactivated, adjuvanted"]), ("Live vaccines", ["Avoid with high-dose steroids or biologics"], "red")]),
 cards(3, "In practice", [("Co-administer", ["Flu, COVID-19, RSV, pneumococcal together"], "teal"), ("Anticoagulants", ["IM is fine: firm pressure 2 minutes"]),
   ("Capacity", ["Best interests if lacking; no covert vaccination"]), ("Reactions", ["Yellow Card"], "red")]),
 trap([["Shingrix can't be given on methotrexate", "Trap", "Non-live"], ["RSV has no upper age limit now", "True", ""],
   ["All 65+ get autumn 2026 COVID vaccine", "Trap", ""], ["Severely immunosuppressed 18+ can have Shingrix", "True", ""]])])

T(14, "capacity-lpa-dols.html", "Consent, capacity, LPA and deprivation of liberty", "MCA · ADRT · DoLS 2026",
 ["The <b>five principles</b>", "The <b>functional test</b>", "<b>LPA</b> and <b>ADRT</b> rules", "<b>DoLS</b> and the 2026 ruling"], [
 cards(1, "Five principles", [("1", ["Assume capacity"]), ("2", ["Help them decide"]), ("3", ["Unwise is not incapable"], "red"),
   ("4", ["Best interests"]), ("5", ["Least restrictive"], "teal")], "g3"),
 sorter(1, "Can he decide?", ["Has capacity", "Lacks capacity"], [["Understands, weighs, refuses admission to stay with wife", "Has capacity", "Unwise ≠ incapable"],
   ["Can't retain the information for even a minute", "Lacks capacity", ""], ["Disagrees with the doctor but explains why", "Has capacity", ""]]),
 sorter(2, "Who decides?", ["The patient", "The attorney", "Best interests (clinician)"], [["She has capacity; daughter holds H&W LPA", "The patient", ""],
   ["She lacks capacity; registered H&W LPA", "The attorney", ""], ["He lacks capacity; wife is 'next of kin', no LPA", "Best interests (clinician)", "Consult wife"]]),
 cards(3, "DoLS", [("Where", ["Hospitals and care homes"]), ("Urgent", ["Up to 7 days (+7)"], "red"), ("Standard", ["Assessed within 21 days; up to 1 year"]),
   ("2026", ["Supreme Court: restrictions against the person's will"], "teal")]),
 trap([["ADRT refusing ventilation, unwitnessed, is valid", "Trap", "Written, signed, witnessed"], ["H&W LPA works only once capacity is lost", "True", ""],
   ["Next of kin can consent for an adult", "Trap", ""], ["IMCA if no one to consult about serious treatment", "True", ""]])])

T(15, "end-of-life-ethics.html", "Ethics at the end of life", "Tracey · double effect · assisted dying law",
 ["<b>DNACPR</b> case law", "<b>ReSPECT</b>", "Double effect and <b>CANH</b>", "The law on <b>assisted dying</b>"], [
 cards(1, "DNACPR cases", [("Tracey 2014", ["Must discuss with the patient", "Unless it would cause harm"], "red"), ("Winspear 2015", ["Consult family if lacking capacity"]),
   ("Futile CPR", ["Can't be demanded; offer second opinion"], "teal"), ("Blanket decisions", ["Unlawful"], "red")]),
 sorter(2, "Binding?", ["Legally binding", "Not binding"], [["Valid ADRT refusing CPR", "Legally binding", ""], ["ReSPECT form", "Not binding", ""],
   ["Advance statement of wishes", "Not binding", ""], ["Family demand for futile CPR", "Not binding", ""]]),
 cards(3, "Treatment decisions", [("Double effect", ["Relief is the intent; proportionate dose"], "teal"), ("Withhold = withdraw", ["Ethically and legally equivalent"]),
   ("CANH", ["Medical treatment (Bland)", "Court only if disagreement (Re Y)"])]),
 cards(4, "Assisted dying (England and Wales)", [("Law", ["Suicide Act 1961: up to 14 years", "Euthanasia is murder"], "red"), ("Bill", ["Fell in the Lords, April 2026"]),
   ("Request to die", ["Explore why; assess depression; palliative care"], "teal")]),
 trap([["DNACPR means do not treat", "Trap", ""], ["Morphine that may shorten life can be lawful", "True", ""],
   ["Assisted dying became legal in 2025", "Trap", ""], ["Organ donation in England is opt-out", "True", "Since May 2020"]])])

T(16, "advance-care-planning.html", "Advance care planning and the last year of life", "Surprise question · SR1 · CHC fast track",
 ["<b>Identifying</b> the last year", "What goes in an <b>ACP</b>", "<b>Funding</b>, benefits and carers", "Breaking bad news: <b>SPIKES</b>"], [
 cards(1, "Identify", [("Surprise question", ["Would you be surprised if they died in 12 months?"], "teal"), ("SPICT / GSF", ["General and disease indicators"]),
   ("Then", ["Palliative care register and MDT"]), ("Share", ["EPaCCS"])]),
 sorter(2, "Which form or route?", ["SR1", "CHC fast track", "Carer's assessment"], [["Faster benefits, prognosis 9 months", "SR1", "12 months rule"],
   ["Rapid decline, wants to die at home, needs care", "CHC fast track", ""], ["Exhausted wife caring for husband", "Carer's assessment", "Care Act"]]),
 cards(3, "ACP contents", [("What matters", ["Values, fears, preferred place of death"], "teal"), ("Advance statement", ["Not binding"]),
   ("ADRT", ["Binding refusals"], "red"), ("LPA and ReSPECT", ["Who decides; emergency plan"])]),
 cards(4, "SPIKES", [("S and P", ["Setting; perception"]), ("I and K", ["Invitation; knowledge with a warning shot"], "teal"),
   ("E and S", ["Emotions; summary and strategy"])]),
 trap([["SR1 special rules now cover 12 months", "True", ""], ["CHC fast track is means tested", "Trap", ""],
   ["Advance statements are binding", "Trap", ""], ["Carer's Allowance needs 35+ hours of care a week", "True", ""]])])

T(17, "death-certification.html", "Verification, certification and care after death", "Medical examiner · coroner · cremation",
 ["<b>Verifying</b> death", "The <b>MCCD</b> and medical examiner", "<b>Coroner</b> referral", "Bereavement and <b>grief</b>"], [
 cards(1, "Verification", [("Who", ["Doctor, registered nurse or paramedic"]), ("Observe", ["At least 5 minutes"], "teal"),
   ("Confirm", ["No pulse, heart or breath sounds", "Fixed pupils, no corneal reflex"])]),
 cards(2, "Since 9 September 2024", [("Attending practitioner", ["Any doctor who attended in life"], "teal"), ("Medical examiner", ["Reviews every non-coroner death"]),
   ("Registration", ["Within 5 days of the registrar receiving the MCCD"]), ("Cremation", ["Forms 4 and 5 gone; devices on the MCCD"], "red")]),
 sorter(3, "MCCD or coroner?", ["GP MCCD", "Coroner"], [["Expected cancer death at home", "GP MCCD", ""], ["Died 3 weeks after a hip fracture", "Coroner", "Injury"],
   ["Mesothelioma, ex-shipyard worker", "Coroner", "Industrial disease"], ["Unexpected death, no known cause", "Coroner", ""]]),
 cards(4, "Bereavement", [("Normal grief", ["Waves, yearning, guilt"]), ("Prolonged grief", ["6+ months, impaired function"], "red"),
   ("Practical", ["Tell Us Once; faith timescales"], "teal"), ("Avoid", ["Routine benzodiazepines"], "red")]),
 trap([["The 14-day rule still applies", "Trap", ""], ["Every death is reviewed by an ME or coroner", "True", ""],
   ["Cremation Form 4 is still needed", "Trap", ""], ["Registered nurses can verify an expected death", "True", ""]])])

T(18, "adult-safeguarding.html", "Elder abuse and adult safeguarding", "Care Act s42 · OPG · covert meds",
 ["<b>Section 42</b> criteria", "The <b>six principles</b>", "<b>Sharing</b> without consent", "Attorneys, covert medicines, domestic abuse"], [
 cards(1, "Section 42 enquiry", [("Who", ["18+ with care and support needs"]), ("Risk", ["Experiencing or at risk of abuse or neglect"]),
   ("Can't protect", ["Because of those needs"], "red"), ("Leads", ["Local authority"], "teal")]),
 sorter(1, "Which type?", ["Financial", "Organisational", "Self-neglect", "Domestic"], [["Savings drained by son with LPA", "Financial", "OPG"],
   ["Many residents with pressure ulcers in one home", "Organisational", "CQC"], ["Hoarded, unsafe home, refusing help", "Self-neglect", ""], ["Husband controls her money and contact", "Domestic", ""]]),
 sorter(2, "Share without consent?", ["Yes", "Usually no"], [["Other residents at risk", "Yes", ""], ["Lacks capacity; sharing is in best interests", "Yes", ""],
   ["Capacious adult, risk only to self, low risk", "Usually no", "Keep in contact"], ["Serious crime", "Yes", ""]]),
 cards(3, "Special situations", [("Attorney misuse", ["Report to the OPG"], "red"), ("Covert medicines", ["Lacks capacity; best interests; pharmacist; review"]),
   ("Domestic Abuse Act 2021", ["16+; includes economic abuse"], "teal"), ("Ask", ["What do you want to happen?"])]),
 trap([["Capacity is needed for a s42 duty", "Trap", ""], ["Self-neglect is a Care Act category", "True", ""],
   ["Covert medicines for a capacious adult who refuses", "Trap", ""], ["Proportionality is a safeguarding principle", "True", ""]])])

if __name__ == "__main__":
    G.run(sys.argv[1:])
