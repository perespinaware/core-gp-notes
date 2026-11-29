"""Core Long-Term Conditions and Cancer for the GP AKT: lessons for topics 1–17 (clinical format).
Questions and recaps come from the guide's topic files (/home/claude/af/lcNN.py). Run from the site root:
python3 tools/lc_lessons.py [topic numbers]"""
import sys
sys.path.insert(0, "tools")
from clin_lessons_common import Gen, cards, sorter, trap

G = Gen("lc", "longterm", "longterm", "Long-Term Conditions and Cancer", "long-term conditions",
        "Core Long-Term Conditions and Cancer for the GP AKT", "Core_Long_Term_Conditions_and_Cancer_for_the_GP_AKT.pdf", "LONG-TERM")
T = G.topic

T(1, "type2-diabetes-medicines.html", "Type 2 diabetes: diagnosis and medicines", "HbA1c 48 · NG28 2026 · SGLT-2 safety",
 ["<b>Diagnostic</b> thresholds", "When HbA1c is <b>unreliable</b>", "<b>First-line</b> choices (2026)", "Drug class <b>side effects</b>"], [
 sorter(1, "Which type?", ["Type 1 / LADA", "MODY", "Type 2"], [["Slim 35-year-old, ketones, weight loss", "Type 1 / LADA", "Same day"],
   ["Diabetes in 3 generations, antibody negative", "MODY", ""], ["Overweight 58-year-old, found on routine bloods", "Type 2", ""]]),
 sorter(2, "Interpret", ["Diabetes", "Prediabetes", "Use glucose instead"], [["HbA1c 52 twice", "Diabetes", ""], ["HbA1c 45", "Prediabetes", "42–47"], ["Pregnant, 26 weeks", "Use glucose instead", "OGTT"]]),
 sorter(3, "First line (NG28 2026)", ["Metformin MR + SGLT-2i", "+ semaglutide", "Metformin alone"], [["No comorbidity", "Metformin MR + SGLT-2i", ""],
   ["Previous MI", "+ semaglutide", "Triple"], ["Frail, SGLT-2i unsuitable", "Metformin alone", ""]], "Match each, then press next."),
 cards(4, "Drug cautions", [("SGLT-2 inhibitors", ["Euglycaemic DKA", "Fournier's gangrene"], "red"), ("Metformin", ["Stop under eGFR 30", "Check B12"]),
   ("Pioglitazone", ["Avoid in heart failure"]), ("Sulfonylureas", ["Hypos, DVLA"], "teal")]),
 trap([["HbA1c is fine in pregnancy", "Trap", ""], ["SGLT-2 DKA can have a normal glucose", "True", ""], ["GLP-1 RA plus DPP-4i is a good combination", "Trap", ""], ["Remission is HbA1c under 48 for 3 months off drugs", "True", ""]])])

T(2, "diabetes-care.html", "Diabetes care: reviews, complications, hypos and sick days", "Care processes · feet · SADMANS",
 ["The <b>care processes</b>", "<b>Foot</b> risk and Charcot", "<b>Hypo</b> treatment", "<b>Sick day</b> rules"], [
 cards(1, "Complications", [("Charcot foot", ["Hot, swollen, intact skin, neuropathy"], "red"), ("Neuropathy", ["Stocking distribution"]),
   ("Retinopathy", ["Silent: screening"]), ("Autonomic", ["Gastroparesis, ED, postural drop"], "teal")]),
 sorter(2, "Foot risk", ["Low", "Moderate", "High", "Active"], [["Callus only", "Low", ""], ["Neuropathy", "Moderate", ""], ["Previous ulcer", "High", ""], ["Hot swollen foot", "Active", "1 working day"]]),
 cards(3, "Sick day rules: SADMANS", [("Pause", ["Sulfonylureas, ACEi, diuretics, metformin, ARBs, NSAIDs, SGLT-2i"], "teal"), ("Never stop", ["Insulin"], "red"),
   ("Restart", ["24–48 h after eating and drinking"]), ("Check", ["Glucose and ketones more often"])]),
 cards(4, "Hypos", [("Conscious", ["15–20 g fast glucose; recheck 15 min"], "teal"), ("Unconscious", ["Glucagon 1 mg IM; 999"], "red"),
   ("Sulfonylurea", ["Hypos can recur"]), ("Driving", ["5 to drive"])]),
 trap([["GP fundoscopy replaces eye screening", "Trap", ""], ["HbA1c target 53 if on a hypo-causing drug", "True", ""], ["CGM for all adults with type 1", "True", ""], ["Charcot is always painful", "Trap", ""]])])

T(3, "chronic-kidney-disease.html", "Chronic kidney disease", "G and A · KFRE · ACEi and SGLT-2",
 ["<b>G and A</b> staging", "<b>Referral</b> criteria (KFRE)", "<b>ACE inhibitor</b> and SGLT-2i", "Creatinine rise rules"], [
 sorter(1, "AKI or CKD?", ["AKI", "CKD"], [["Creatinine doubled over 3 days with vomiting", "AKI", ""], ["eGFR 48 for 6 months", "CKD", ""]]),
 sorter(2, "Stage it", ["G3a A2", "G3b A1", "Not CKD"], [["eGFR 52, ACR 12", "G3a A2", ""], ["eGFR 38, ACR 2", "G3b A1", ""], ["eGFR 75, ACR 1, normal urine", "Not CKD", ""]]),
 sorter(3, "After starting ramipril", ["Continue", "Stop or reduce"], [["Creatinine up 20%", "Continue", ""], ["eGFR down 30%", "Stop or reduce", ""], ["Potassium 6.2", "Stop or reduce", ""]]),
 cards(4, "Refer to nephrology", [("KFRE", ["Over 5% in 5 years"], "red"), ("ACR", ["70 or more; 30+ with haematuria"]),
   ("Decline", ["25% with category change, or 15 a year"]), ("BP", ["Uncontrolled on 4 drugs"], "teal")]),
 trap([["ACE inhibitor plus ARB is recommended", "Trap", ""], ["Avoid meat 12 hours before eGFR", "True", ""], ["T2DM and ACR 30+: add SGLT-2i", "True", ""], ["G2 alone is CKD", "Trap", ""]])])

T(4, "copd.html", "Chronic obstructive pulmonary disease", "Inhaler pathway · rehab · LTOT",
 ["<b>Spirometry</b> diagnosis", "<b>Inhaler</b> pathway", "<b>Exacerbations</b>", "<b>Rehab</b> and oxygen"], [
 sorter(1, "COPD or asthma?", ["COPD", "Asthma"], [["60-year-old smoker, persistent breathlessness", "COPD", ""], ["25-year-old, night cough, variable", "Asthma", ""]]),
 sorter(2, "Interpret", ["COPD", "Not COPD"], [["Post-BD FEV1/FVC 0.62", "COPD", ""], ["Pre-BD 0.68, post-BD 0.76", "Not COPD", "Reversible"]]),
 sorter(3, "Next inhaler", ["LABA + LAMA", "LABA + ICS"], [["No asthmatic features", "LABA + LAMA", ""], ["Raised eosinophils", "LABA + ICS", ""]]),
 cards(4, "Prescribe", [("Exacerbation", ["Prednisolone 30 mg × 5 days", "Antibiotic only if purulent sputum"], "red"), ("Rehab", ["MRC 3 or more; within 1 month of discharge"], "teal"),
   ("LTOT", ["PaO₂ under 7.3; not if smoking"]), ("Azithromycin", ["Specialist; ECG and LFTs first"])]),
 trap([["Spirometry must be post-bronchodilator", "True", ""], ["ICS raises pneumonia risk", "True", ""], ["Smokers can have home oxygen", "Trap", ""], ["Everyone with COPD needs antibiotics in a flare", "Trap", ""]])])

T(5, "asthma-adults.html", "Asthma in adults", "NG245 · FeNO 50 · AIR and MART",
 ["<b>Diagnostic</b> sequence", "<b>AIR</b> then <b>MART</b>", "<b>Acute</b> severity", "Occupational asthma, montelukast"], [
 sorter(1, "Severity", ["Moderate", "Acute severe", "Life-threatening"], [["PEF 60%, talking well", "Moderate", ""], ["PEF 40%, RR 28", "Acute severe", ""], ["SpO₂ 90%", "Life-threatening", ""]]),
 cards(2, "Diagnose (NG245)", [("Step 1", ["Eosinophils raised or FeNO 50+"], "teal"), ("Step 2", ["Reversibility: 12% and 200 ml"]),
   ("Step 3", ["PEF variability over 20%"]), ("Step 4", ["Bronchial challenge (refer)"], "red")]),
 sorter(3, "Treatment step", ["AIR", "Low-dose MART", "Moderate-dose MART"], [["New diagnosis, mild", "AIR", ""], ["Uncontrolled on AIR", "Low-dose MART", ""], ["Uncontrolled on low-dose MART", "Moderate-dose MART", ""]], "Match each, then press next."),
 cards(4, "Prescribe", [("Attack", ["Prednisolone 40–50 mg, 5 days"], "red"), ("Review", ["Within 2 working days"]),
   ("Montelukast", ["Neuropsychiatric warning"]), ("Occupational", ["Serial PEF; refer"], "teal")]),
 trap([["SABA alone is fine for mild adult asthma", "Trap", "AIR"], ["Over 12 SABA a year is a danger sign", "True", ""], ["Beta-blocker eye drops are safe in asthma", "Trap", ""], ["Smoking lowers FeNO", "True", ""]])])

T(6, "thyroid-adrenal.html", "Thyroid disease and adrenal insufficiency", "Levothyroxine · carbimazole · steroid card",
 ["Reading <b>TFTs</b>", "<b>Levothyroxine</b>", "<b>Carbimazole</b> safety", "<b>Steroid</b> sick day rules"], [
 sorter(1, "Read the TFTs", ["Primary hypo", "Subclinical hypo", "Hyperthyroid", "Pituitary"], [["TSH high, T4 low", "Primary hypo", ""], ["TSH high, T4 normal", "Subclinical hypo", ""],
   ["TSH low, T4 high", "Hyperthyroid", ""], ["TSH low, T4 low", "Pituitary", "Or sick euthyroid"]]),
 cards(2, "Hyperthyroid causes", [("Graves'", ["Eye disease, TRAb"], "red"), ("Toxic nodule", ["Older, nodules"]), ("Thyroiditis", ["Painful after a virus, or postpartum"]), ("Drugs", ["Amiodarone, lithium"], "teal")]),
 cards(3, "Manage", [("Levothyroxine", ["1.6 mcg/kg; start low if old or cardiac"], "teal"), ("Pregnant", ["Increase dose now"], "red"),
   ("Subclinical", ["Treat if TSH 10+ twice"]), ("Steroids", ["Double when ill; IM 100 mg if vomiting"], "red")]),
 trap([["Take levothyroxine with iron", "Trap", "4 hours apart"], ["Carbimazole + sore throat = same-day FBC", "True", ""], ["Radioiodine: avoid pregnancy 6 months", "True", ""], ["Stop steroids suddenly", "Trap", ""]])])

T(7, "osteoporosis.html", "Osteoporosis and fragility fractures", "FRAX · bisphosphonates · denosumab",
 ["<b>Fragility fractures</b>", "<b>FRAX</b> and DEXA", "<b>Alendronate</b> technique", "<b>Denosumab</b> and steroids"], [
 sorter(1, "T-score", ["Normal", "Osteopenia", "Osteoporosis"], [["−0.5", "Normal", ""], ["−1.8", "Osteopenia", ""], ["−2.7", "Osteoporosis", ""]]),
 cards(2, "Who to assess", [("Everyone", ["Women 65+, men 75+"], "teal"), ("Younger", ["Fracture, steroids, low BMI, family history"]),
   ("Low Z-score", ["Look for secondary causes"], "red"), ("Myeloma", ["Back pain, anaemia, high calcium"])]),
 cards(3, "Steroids and review", [("Prednisolone 7.5 mg × 3 months", ["Start bone protection now"], "red"), ("Alendronate", ["Review at 5 years"]),
   ("Zoledronate", ["Review at 3 years"]), ("Very high risk", ["Anabolic first"], "teal")]),
 cards(4, "Prescribe safely", [("Alendronate", ["Plain water, upright 30 min, empty stomach"], "teal"), ("Before", ["Dental check; vitamin D"]),
   ("Denosumab", ["Never stop or delay"], "red"), ("Thigh pain", ["Atypical femoral fracture"])]),
 trap([["Osteoporosis blood tests are usually normal", "True", ""], ["Denosumab can just be stopped", "Trap", "Rebound fractures"], ["Wait for DEXA before steroid bone protection", "Trap", ""], ["Thigh pain on alendronate needs X-ray", "True", ""]])])

T(8, "falls-frailty.html", "Falls and frailty", "NG249 · postural drop · CT within 8 h",
 ["<b>Who</b> to assess (NG249)", "<b>Mechanical</b> vs syncope", "<b>Interventions</b> that work", "Head injury on <b>anticoagulants</b>"], [
 sorter(1, "What kind of fall?", ["Mechanical", "Postural hypotension", "Cardiac syncope"], [["Tripped on a rug, remembers it", "Mechanical", ""],
   ["Dizzy standing, new doxazosin", "Postural hypotension", ""], ["Collapsed on stairs, no warning", "Cardiac syncope", "Urgent ECG"]]),
 cards(2, "Multifactorial assessment", [("Trigger", ["2+ falls, injury, gait problem, fear"], "teal"), ("Check", ["Gait, meds, postural BP, vision, cognition"]),
   ("Postural drop", ["20 systolic or 10 diastolic"]), ("Home", ["OT hazard assessment"], "red")]),
 cards(3, "Urgent", [("Anticoagulant + head injury", ["CT within 8 hours"], "red"), ("Long lie", ["CK and U&E"]), ("Hip pain, can't stand", ["999"], "red"), ("LOC, no warning", ["Syncope pathway"])]),
 sorter(4, "Deprescribe?", ["Yes", "Usually keep"], [["Zopiclone", "Yes", ""], ["Doxazosin with postural drop", "Yes", ""], ["Levothyroxine", "Usually keep", ""]]),
 trap([["Vitamin D alone prevents falls", "Trap", ""], ["Strength and balance has the best evidence", "True", ""], ["NG249 includes 50–64 at higher risk", "True", ""], ["Urine dip all fallers", "Trap", ""]])])

T(9, "rheumatoid-spondyloarthritis.html", "Rheumatoid arthritis and spondyloarthritis", "Methotrexate · NG65 · biologics",
 ["<b>Synovitis</b>: refer urgently", "<b>Anti-CCP</b>", "<b>Methotrexate</b> safety", "<b>Axial SpA</b> criteria"], [
 sorter(1, "Name it", ["RA", "Psoriatic arthritis", "Axial SpA", "Reactive arthritis"], [["Symmetrical MCP swelling, 1 h stiffness", "RA", ""],
   ["DIP swelling, dactylitis, nail pits", "Psoriatic arthritis", ""], ["Night back pain, better with exercise, 28", "Axial SpA", ""], ["Knee swelling after chlamydia", "Reactive arthritis", ""]]),
 cards(2, "Tests", [("Anti-CCP", ["Most specific"], "teal"), ("RF", ["Negative in ~30% of RA"]), ("HLA-B27", ["3 NG65 criteria: test, refer if positive"]), ("Don't wait", ["Refer synovitis anyway"], "red")]),
 cards(3, "Methotrexate", [("Weekly", ["Same day each week; folic acid another day"], "teal"), ("Avoid", ["Trimethoprim, co-trimoxazole"], "red"),
   ("Stop if", ["Sore throat, ulcers, cough (pneumonitis)"]), ("Pregnancy", ["Teratogenic; HCQ and sulfasalazine OK"])]),
 cards(4, "Biologics and monitoring", [("Before biologics", ["Screen TB, hepatitis, HIV"], "red"), ("Vaccines", ["No live vaccines"]),
   ("Hydroxychloroquine", ["Annual eye checks after 5 years"], "teal"), ("Uveitis", ["Same-day ophthalmology"])]),
 trap([["RF negative excludes RA", "Trap", ""], ["Methotrexate daily", "Trap", "Weekly"], ["Exercise is core for axial SpA", "True", ""], ["Screen psoriasis with PEST", "True", ""]])])

T(10, "gout-osteoarthritis.html", "Gout and osteoarthritis", "Urate targets · allopurinol · NG226",
 ["<b>Gout</b> diagnosis", "When to start <b>ULT</b>", "<b>Allopurinol</b> and interactions", "<b>OA</b>: exercise first"], [
 sorter(1, "Crystals", ["Gout", "Pseudogout"], [["Needle, negatively birefringent", "Gout", ""], ["Rhomboid, positively birefringent", "Pseudogout", ""]]),
 cards(2, "Diagnose", [("Gout", ["Clinical; urate 360+ supports", "Repeat 2 weeks after a flare"], "teal"), ("OA", ["45+, activity pain, stiffness 30 min or less: no X-ray"]),
   ("Septic joint", ["Fever or prosthesis: same day"], "red"), ("Hand OA", ["Heberden's DIP, Bouchard's PIP"])]),
 cards(3, "Gout ULT", [("Offer if", ["Recurrent flares, CKD, diuretics, tophi"], "teal"), ("Start", ["2–4 weeks after a flare"]),
   ("Target", ["Under 360; under 300 with tophi"]), ("Flare on ULT", ["Keep taking it"], "red")]),
 cards(4, "Interactions", [("Colchicine", ["Avoid with clarithromycin"], "red"), ("Allopurinol", ["Avoid with azathioprine"], "red"),
   ("Febuxostat", ["Caution in CV disease"]), ("OA", ["Topical NSAID; no routine paracetamol"], "teal")]),
 trap([["Stop allopurinol in a flare", "Trap", ""], ["Glucosamine is recommended for OA", "Trap", ""], ["Thiazides raise urate", "True", ""], ["BMI excludes joint replacement", "Trap", ""]])])

T(11, "pmr-gca.html", "Polymyalgia rheumatica and giant cell arteritis", "Pred 15 mg · GCA same day",
 ["<b>PMR</b> features and mimics", "<b>Prednisolone 15 mg</b> and taper", "<b>GCA</b> same day", "<b>Visual loss</b>"], [
 sorter(1, "PMR or GCA?", ["PMR", "GCA"], [["Bilateral shoulder stiffness, 70", "PMR", ""], ["Temple headache, jaw pain chewing", "GCA", ""], ["Scalp tender combing hair", "GCA", ""], ["Can't get out of bed, hip girdle ache", "PMR", ""]]),
 cards(2, "Before steroids (PMR)", [("Bloods", ["ESR/CRP, FBC, U&E, LFTs, bone"], "teal"), ("Exclude myeloma", ["Protein electrophoresis"], "red"),
   ("Others", ["TSH, CK, anti-CCP"]), ("Atypical", ["Under 60, arthritis, no response: refer"])]),
 sorter(3, "Prednisolone dose", ["15 mg", "40–60 mg", "IV methylprednisolone"], [["PMR", "15 mg", ""], ["GCA, no visual symptoms", "40–60 mg", ""], ["GCA with visual loss", "IV methylprednisolone", ""]], "Match each, then press next."),
 cards(4, "Protect", [("Bones", ["Alendronate, calcium, vitamin D"], "teal"), ("Steroid card", ["Sick day rules"]), ("GI", ["PPI if risk"]), ("Relapsing GCA", ["Tocilizumab (specialist)"], "red")]),
 trap([["Wait for biopsy before steroids", "Trap", ""], ["Normal ESR excludes GCA", "Trap", ""], ["No PMR response in a week: rethink", "True", ""], ["PMR taper takes 1–2 years", "True", ""]])])

T(12, "epilepsy-adults.html", "Epilepsy in adults", "First seizure · valproate · DVLA",
 ["Seizure vs <b>syncope</b>", "<b>First seizure</b>", "<b>DVLA</b> rules", "<b>Valproate</b>, topiramate, contraception"], [
 sorter(1, "Seizure or syncope?", ["Seizure", "Syncope"], [["Lateral tongue bite, confused 30 min", "Seizure", ""], ["Pale, sweaty, in a queue, quick recovery", "Syncope", ""], ["Brief jerks after fainting", "Syncope", "Common"]]),
 cards(2, "First seizure", [("Refer", ["Specialist within 2 weeks"], "teal"), ("Do", ["ECG; bloods; eyewitness video"]), ("Don't", ["Start drugs in primary care"], "red"), ("Advise", ["Stop driving; showers not baths"])]),
 sorter(3, "Driving (car)", ["6 months", "12 months"], [["First unprovoked seizure, low risk", "6 months", ""], ["Epilepsy", "12 months", "Seizure-free"]]),
 cards(4, "Prescribing", [("Valproate under 55", ["Two specialists"], "red"), ("Enzyme inducers", ["Copper IUD, IUS or DMPA"]),
   ("Lamotrigine", ["Rash: stop; oestrogen lowers levels"], "teal"), ("Carbamazepine", ["Hyponatraemia; same brand"])]),
 trap([["Incontinence proves a seizure", "Trap", ""], ["Topiramate has a PPP", "True", ""], ["Buccal midazolam at 5 minutes", "True", ""], ["Switch carbamazepine brands freely", "Trap", ""]])])

T(13, "parkinsons-ms-mnd.html", "Parkinson's disease, multiple sclerosis and motor neurone disease", "Domperidone · MS relapse · MND",
 ["<b>Parkinson's</b>: refer untreated", "<b>Drugs</b> to avoid", "<b>MS</b> signs and relapse", "<b>MND</b> mixed signs"], [
 sorter(1, "Name it", ["Parkinson's", "Essential tremor", "MS", "MND"], [["Asymmetric resting tremor, slow", "Parkinson's", ""], ["Postural tremor better with alcohol", "Essential tremor", ""],
   ["Lhermitte's sign, 30-year-old", "MS", ""], ["Fasciculations, brisk reflexes, no sensory loss", "MND", ""]]),
 cards(2, "Refer", [("Parkinson's", ["Quickly and untreated"], "teal"), ("Optic neuritis", ["Same-day ophthalmology"], "red"), ("MS", ["Neurology"]), ("MND", ["Urgent neurology"], "red")]),
 cards(3, "Manage", [("PD medicines", ["Time-critical; never stop abruptly"], "red"), ("MS relapse", ["Exclude UTI; methylpred 500 mg × 5 days"]),
   ("MND", ["Early advance care planning; NIV, gastrostomy"], "teal"), ("Dopamine agonists", ["Impulse control, sudden sleep"])]),
 sorter(4, "Use in Parkinson's?", ["Avoid", "Use"], [["Metoclopramide", "Avoid", ""], ["Domperidone", "Use", ""], ["Haloperidol", "Avoid", ""], ["Quetiapine (specialist)", "Use", ""]]),
 trap([["Start levodopa before referral", "Trap", ""], ["Riluzole prolongs survival in MND", "True", ""], ["Uhthoff's: worse with heat", "True", ""], ["MND causes sensory loss", "Trap", ""]])])

T(14, "suspected-cancer.html", "Suspected cancer in adults: recognition and referral", "NG12 2025–26 · FIT · 28 days",
 ["NG12 <b>age thresholds</b>", "<b>FIT</b> first", "<b>Which test</b>", "<b>28-day</b> standard"], [
 sorter(1, "Refer?", ["Suspected cancer pathway", "Test first"], [["Dysphagia, 35", "Suspected cancer pathway", "Any age"], ["Change in bowel habit, 60", "Test first", "FIT"],
   ["Breast lump, 32", "Suspected cancer pathway", ""], ["Bloating, 58-year-old woman", "Test first", "CA125"]]),
 cards(2, "Test first", [("FIT", ["Refer if 10 µg Hb/g or more"], "teal"), ("CXR", ["40+ with unexplained respiratory symptoms"]),
   ("Myeloma screen", ["60+ with bone pain"]), ("CT pancreas", ["60+ weight loss + new diabetes"], "red")]),
 cards(3, "A good referral", [("Explain", ["Ruling out cancer; most don't have it"], "teal"), ("Check", ["Can attend in 2 weeks"]),
   ("Safety-net", ["Call if no appointment"]), ("Re-attendance", ["A red flag itself"], "red")]),
 trap([["Haematuria referral: visible at 45+", "True", ""], ["Most BCCs need urgent referral", "Trap", "Routine"], ["Weight loss over 5% in 6 months at 60+", "True", ""], ["Recent screening excludes cancer", "Trap", ""]])])

T(15, "cancer-survivorship.html", "Living with and beyond cancer, and oncological emergencies", "Late effects · MSCC · neutropenic sepsis",
 ["<b>Emergencies</b>", "<b>Late effects</b>", "<b>Hormone</b> therapy", "<b>Cancer care review</b>"], [
 sorter(1, "Name the emergency", ["Neutropenic sepsis", "MSCC", "Hypercalcaemia", "SVCO"], [["Day 10 of chemo, 38.4 °C", "Neutropenic sepsis", ""],
   ["Prostate cancer, band-like back pain, weak legs", "MSCC", ""], ["Myeloma, thirsty, confused", "Hypercalcaemia", ""], ["Lung cancer, swollen face", "SVCO", ""]]),
 cards(2, "Don't wait", [("Neutropenic sepsis", ["24-hour helpline or 999; no GP FBC"], "red"), ("MSCC + signs", ["MRI within 24 hours"], "red"),
   ("Calcium", ["Same-day bloods"]), ("Immunotherapy", ["Oncology same day"], "teal")]),
 cards(3, "Cancer care review", [("When", ["Within 12 months"], "teal"), ("Ask", ["Mood, work, benefits, late effects"]), ("Actions", ["TFTs, DEXA, CV risk"]), ("Vaccines", ["No live vaccines"], "red")]),
 cards(4, "Hormone therapy", [("Tamoxifen", ["No paroxetine or fluoxetine; PMB: refer"], "red"), ("Aromatase inhibitors", ["Bone loss: DEXA"]),
   ("ADT", ["Diabetes, CVD, osteoporosis"]), ("Hot flushes", ["Venlafaxine"], "teal")]),
 trap([["Normal temperature excludes neutropenic sepsis", "Trap", ""], ["Dexamethasone 16 mg in MSCC with signs", "True", ""], ["Immunotherapy effects can appear months later", "True", ""], ["Cancer patients pay for prescriptions", "Trap", ""]])])

T(16, "palliative-care.html", "Palliative care: identifying, planning and controlling symptoms", "Opioids · antiemetics · JIC · SR1",
 ["<b>Identifying</b> the last year", "<b>Opioid</b> doses", "<b>Antiemetic</b> by cause", "<b>Anticipatory</b> medicines"], [
 cards(1, "Recognise", [("Surprise question", ["Would you be surprised by death in 12 months?"], "teal"), ("Dying", ["Bed-bound, drowsy, can't swallow"]),
   ("Opioid toxicity", ["Jerks, pinpoint pupils, drowsy"], "red"), ("Agitation", ["Check retention, pain"])]),
 sorter(2, "Antiemetic", ["Haloperidol", "Metoclopramide", "Cyclizine", "Levomepromazine"], [["Opioid or hypercalcaemia", "Haloperidol", ""], ["Gastric stasis", "Metoclopramide", ""],
   ["Raised ICP", "Cyclizine", "+ dexamethasone"], ["Unclear cause", "Levomepromazine", ""]], "Match each, then press next."),
 cards(3, "Anticipatory medicines", [("Pain", ["Morphine SC"], "teal"), ("Nausea", ["Levomepromazine, haloperidol"]), ("Agitation", ["Midazolam"]), ("Secretions", ["Glycopyrronium"], "red")]),
 cards(4, "Opioid maths", [("Breakthrough", ["1/6 of the 24-hour dose"], "teal"), ("Oral → SC morphine", ["÷ 2"]),
   ("Start", ["MR 10–15 mg bd, or IR 2.5–5 mg 4-hourly"]), ("Always", ["Laxative"], "red")]),
 trap([["Oxygen helps all breathless patients", "Trap", "Only if hypoxic"], ["SR1 covers 12 months", "True", ""], ["Morphine is fine in severe CKD", "Trap", ""], ["Metoclopramide in complete obstruction with colic", "Trap", ""]])])

T(17, "chronic-pain.html", "Chronic pain: primary, secondary and neuropathic", "NG193 · neuropathic · tapering",
 ["<b>Primary</b> vs secondary pain", "What <b>NG193</b> offers", "<b>Neuropathic</b> drugs", "<b>Opioid</b> tapering"], [
 sorter(1, "Type of pain", ["Chronic primary", "Chronic secondary", "Neuropathic"], [["Fibromyalgia", "Chronic primary", ""], ["Knee OA", "Chronic secondary", ""], ["Burning feet in diabetes", "Neuropathic", ""]]),
 cards(2, "Back pain red flags", [("Cauda equina", ["Saddle numbness, retention: same-day MRI"], "red"), ("Cancer", ["History, weight loss, night pain"]),
   ("Infection", ["Fever, IVDU"]), ("Fracture", ["Osteoporosis, steroids"], "teal")]),
 sorter(3, "NG193 for primary pain", ["Offer or consider", "Don't start"], [["Supervised group exercise", "Offer or consider", ""], ["CBT or ACT", "Offer or consider", ""],
   ["Duloxetine", "Offer or consider", ""], ["Pregabalin", "Don't start", ""], ["Codeine", "Don't start", ""]]),
 cards(4, "Prescribe", [("Neuropathic", ["Amitriptyline, duloxetine, gabapentin, pregabalin"], "teal"), ("Trigeminal neuralgia", ["Carbamazepine"]),
   ("Opioids", ["Harms rise above 120 mg OME"], "red"), ("Taper", ["About 10% every 1–2 weeks"])]),
 trap([["Gabapentinoids are controlled drugs", "True", ""], ["Pregabalin for sciatica", "Trap", ""], ["Tramadol as rescue only in neuropathic pain", "True", ""], ["Stop high-dose opioids abruptly", "Trap", ""]])])

if __name__ == "__main__":
    G.run(sys.argv[1:])
