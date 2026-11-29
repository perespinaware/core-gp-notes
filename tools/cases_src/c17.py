from _h import case, step, G
C = []
L = "../longterm/"
K = "longterm"

def q(s, right, wrong, e, why, solo, bad=None):
    assert len(wrong) == 4 and len(why) == 4, s
    return step(s, [right] + wrong, 0, e, [""] + why, solo, bad=bad)

C.append(case("ltdm", "Type 2 diabetes: diagnosis and medicines", K, "The new diagnosis",
 "Results review", "Patient: “The nurse said my sugar test was high. What happens now?”",
 [G("HbA1c", "56 and 58 mmol/mol, 2 weeks apart.", 1, "Diabetes"), G("History", "MI 3 years ago.", 1, "ASCVD"),
  G("eGFR", "72; ACR 1.", 0, "No CKD"), G("BMI", "31.", 1, "Weight matters"),
  G("Work", "Delivery driver.", 1, "Avoid hypo-causing drugs"), G("Hobby", "Fishing.", 0, "Not relevant")],
 [q("Is diabetes confirmed?", "Yes: two HbA1c results of 48 mmol/mol or more", ["No: needs an OGTT", "No: needs fasting glucose", "Only if symptomatic", "Only if over 65"],
    "Two results confirm in an asymptomatic person.", ["Not needed.", "Not needed.", "Not required.", "No age rule."], "Diagnosis?"),
  q("What does NG28 (2026) recommend as first-line treatment for him?", "Metformin MR, an SGLT-2 inhibitor and subcutaneous semaglutide", ["Metformin alone", "Metformin and gliclazide", "Insulin", "Pioglitazone"],
    "Triple therapy for established ASCVD.", ["Outdated.", "Hypos; no CV benefit.", "Not first line.", "Not first line."], "Treatment?"),
  q("What safety advice must go with the SGLT-2 inhibitor?", "Pause it if acutely unwell and check ketones even if glucose is normal", ["Take with alcohol", "Double dose when ill", "No advice needed", "Stop driving"],
    "Euglycaemic DKA risk.", ["Wrong.", "Dangerous.", "Unsafe.", "No hypo risk alone."], "Safety?")],
 L + "type2-diabetes-medicines.html", ["Two HbA1c ≥ 48", "ASCVD: add semaglutide", "Sick day and ketones"], mins=3))

C.append(case("ltdcare", "Diabetes care: reviews, complications, hypos and sick days", K, "The red foot",
 "Diabetes review", "Patient: “My foot's been swollen for a week but it doesn't hurt much.”",
 [G("Foot", "Hot, red, swollen midfoot; skin intact.", 1, "Charcot"), G("Sensation", "Absent to monofilament.", 1, "Neuropathy"),
  G("Temperature", "36.8 °C.", 1, "Not cellulitis"), G("HbA1c", "71.", 0, "Context"),
  G("Medicines", "Metformin, gliclazide, ramipril.", 1, "SADMANS"), G("Shoes", "New boots.", 0, "Possible trigger")],
 [q("What is the most likely diagnosis?", "Acute Charcot neuroarthropathy", ["Cellulitis", "Gout", "DVT", "Sprain"],
    "Hot swollen neuropathic foot with intact skin.", ["No fever, intact skin.", "Possible but think Charcot.", "Foot, not calf.", "Unlikely."], "Diagnosis?"),
  q("What is the right action?", "Refer to the multidisciplinary foot service within 1 working day and offload", ["Antibiotics and review in 2 weeks", "Routine podiatry", "Ibuprofen", "X-ray in 6 weeks"],
    "Delay causes collapse and deformity.", ["Wrong.", "Too slow.", "Not treatment.", "Too slow."], "Action?"),
  q("He gets diarrhoea and vomiting next month. Which medicines should he pause?", "Metformin, gliclazide and ramipril", ["None", "Only ramipril", "Only metformin", "All, permanently"],
    "SADMANS while dehydrated; restart 24–48 h after recovery.", ["Unsafe.", "Not enough.", "Not enough.", "Temporarily only."], "Sick day?")],
 L + "diabetes-care.html", ["Charcot", "1 working day", "SADMANS"], mins=3))

C.append(case("ltckd", "Chronic kidney disease", K, "The falling eGFR",
 "Results review", "Pharmacist: “Mr Ali's eGFR has dropped. Can you look?”",
 [G("Type 2 diabetes", "On metformin and ramipril 10 mg.", 1, "SGLT2i"), G("eGFR", "54 (was 61 last year).", 1, "G3a"),
  G("ACR", "45 mg/mmol.", 1, "A3"), G("BP", "136/84.", 1, "Under 140/90"),
  G("KFRE", "2.1% at 5 years.", 1, "Under 5%"), G("Diet", "Eats a lot of meat.", 0, "Timing of test")],
 [q("How is his CKD classified?", "G3a A3", ["G2 A2", "G3b A3", "G3a A2", "G4 A3"],
    "eGFR 45–59 and ACR over 30.", ["Wrong.", "eGFR too high.", "ACR over 30.", "Wrong."], "Stage?"),
  q("What should be added?", "An SGLT-2 inhibitor", ["Losartan", "Gliclazide", "Spironolactone", "Nothing"],
    "Type 2 diabetes with ACR 30 or more on maximal ACE inhibitor.", ["Dual RAS blockade harmful.", "No renal benefit.", "Specialist.", "Missed benefit."], "Add?"),
  q("Does he need nephrology referral?", "Not currently: KFRE under 5% and ACR under 70", ["Yes, all A3", "Yes, any eGFR fall", "Yes, because of diabetes", "Only if over 80"],
    "Recheck regularly; refer if criteria are met.", ["Not a criterion.", "Fall not large enough.", "Not alone.", "No age rule."], "Refer?")],
 L + "chronic-kidney-disease.html", ["G and A staging", "SGLT2i for ACR 30+", "KFRE"], mins=3))

C.append(case("ltcopd", "Chronic obstructive pulmonary disease", K, "Breathless at the bus stop",
 "COPD review", "Patient: “I can't walk to the bus stop without stopping now.”",
 [G("Spirometry", "FEV1/FVC 0.58, FEV1 46%.", 1, "Severe"), G("MRC", "Grade 4.", 1, "Rehab"),
  G("Inhalers", "SABA only.", 1, "Step up"), G("Eosinophils", "0.1 × 10⁹/L; no asthma history.", 1, "LABA+LAMA"),
  G("Smoking", "Stopped last year.", 0, "Good"), G("Sats", "95%.", 0, "No oxygen needed")],
 [q("What is the next inhaler step?", "LABA + LAMA", ["LABA + ICS", "Triple therapy straight away", "Oral theophylline", "Nebulised salbutamol"],
    "No asthmatic or steroid-responsive features.", ["Needs asthma features.", "Not yet.", "Not first.", "Not indicated."], "Inhaler?"),
  q("What non-drug treatment will help his breathlessness most?", "Pulmonary rehabilitation", ["Home oxygen", "Bed rest", "Antibiotics", "Long-term steroids"],
    "MRC 3 or more.", ["Sats normal.", "Harmful.", "Not indicated.", "Harmful."], "Non-drug?"),
  q("He later has an exacerbation with purulent sputum. What treatment?", "Prednisolone 30 mg for 5 days and amoxicillin for 5 days", ["Antibiotic only", "Prednisolone 40 mg for 14 days", "Oxygen at home", "Nothing"],
    "NICE NG115 and NG114.", ["Steroid helps.", "Too long.", "Not indicated.", "Undertreats."], "Exacerbation?")],
 L + "copd.html", ["LABA + LAMA", "Rehab", "Pred 30 × 5"], mins=3))

C.append(case("ltthyroid", "Thyroid disease and adrenal insufficiency", K, "Tired and pregnant",
 "Telephone call", "Patient: “I've just found out I'm pregnant. I take levothyroxine.”",
 [G("Dose", "Levothyroxine 100 micrograms.", 1, "Increase"), G("Last TSH", "2.1, 4 months ago.", 0, "Stable"),
  G("Iron", "Takes ferrous sulfate with it.", 1, "Interaction"), G("Pregnancy", "6 weeks.", 1, "Early increase"),
  G("Partner", "Also on prednisolone 10 mg for 6 months.", 1, "Steroid card"), G("Cat", "New kitten.", 0, "Not relevant")],
 [q("What should happen to her levothyroxine?", "Increase the dose now and check TSH", ["No change until 20 weeks", "Stop it", "Halve it", "Switch to liothyronine"],
    "Requirements rise early in pregnancy.", ["Too late.", "Harmful.", "Wrong.", "Not used."], "Dose?"),
  q("What advice about her iron tablets?", "Take them at least 4 hours apart from levothyroxine", ["Take together", "Stop iron", "Take iron first then levothyroxine immediately", "Double levothyroxine instead"],
    "Iron reduces absorption.", ["Interaction.", "May need iron.", "Too close.", "Not needed."], "Iron?"),
  q("Her partner on prednisolone 10 mg gets flu. What steroid advice is correct?", "Double the dose while unwell and carry a steroid emergency card", ["Stop it", "Halve it", "No change", "Switch to inhaled steroid"],
    "Sick day rule 1.", ["Crisis risk.", "Crisis risk.", "Undertreats.", "Wrong."], "Steroids?")],
 L + "thyroid-adrenal.html", ["Increase in pregnancy", "Separate iron", "Double steroids"], mins=3))

C.append(case("ltbone", "Osteoporosis, fragility fractures and falls", K, "After the wrist fracture",
 "Follow-up", "Patient: “I just tripped on the step. The fracture clinic said see you about my bones.”",
 [G("Age", "71, woman.", 1, "Assess"), G("Fracture", "Distal radius, fall from standing.", 1, "Fragility"),
  G("Falls", "Two falls this year.", 1, "Falls assessment"), G("Medicines", "Zopiclone, doxazosin.", 1, "Falls risk"),
  G("Teeth", "Needs dental work.", 1, "ONJ"), G("Garden", "Loves gardening.", 0, "Context")],
 [q("What should happen about her bones?", "Assess with FRAX and offer treatment, usually alendronate", ["Nothing: it was a trip", "DEXA in 5 years", "Calcium only", "HRT"],
    "Fragility fracture.", ["Fragility fracture.", "Too slow.", "Not enough.", "Not first line at 71."], "Bones?"),
  q("What should she do before starting alendronate?", "Have a dental check-up", ["Nothing", "Stop all medicines", "Have an MRI", "Start denosumab instead"],
    "Reduces osteonecrosis of the jaw risk.", ["Risk.", "Wrong.", "Not needed.", "Not automatically."], "Before starting?"),
  q("What will most reduce her falls?", "Strength and balance exercise plus a review of zopiclone and doxazosin", ["Vitamin D alone", "Walking stick", "Bed rails", "Calcium"],
    "NICE NG249 multifactorial approach.", ["Not alone.", "Not alone.", "Not this.", "No."], "Falls?")],
 L + "osteoporosis-falls.html", ["Fragility fracture: treat", "Dental check", "Strength and balance"], mins=3))

C.append(case("ltarth", "Arthritis: rheumatoid, gout, osteoarthritis, PMR and GCA", K, "The new headache",
 "Urgent appointment", "Patient: “I've had a headache on one side for a week and it hurts to chew.”",
 [G("Age", "73.", 1, "Over 50"), G("Scalp", "Tender over the temple.", 1, "GCA"),
  G("Jaw", "Pain when chewing.", 1, "Jaw claudication"), G("Vision", "Brief blurring yesterday.", 1, "Emergency"),
  G("Shoulders", "Stiff for a month.", 1, "PMR overlap"), G("BP", "138/80.", 0, "Not relevant")],
 [q("What is the most likely diagnosis?", "Giant cell arteritis", ["Migraine", "Temporomandibular joint disorder", "Tension headache", "Sinusitis"],
    "Age, new headache, scalp tenderness, jaw claudication.", ["No.", "No.", "No.", "No."], "Diagnosis?"),
  q("What is the immediate action, given the visual symptoms?", "Same-day emergency assessment for high-dose steroids (IV methylprednisolone if visual loss)", ["Prednisolone 15 mg", "ESR and review next week", "Routine ophthalmology", "Ibuprofen"],
    "Risk of permanent blindness.", ["Too low.", "Too slow.", "Too slow.", "Wrong."], "Action?"),
  q("When should the temporal artery biopsy or ultrasound happen relative to steroids?", "Steroids first; tests soon after", ["Biopsy before any steroid", "Only if steroids fail", "Never", "After 6 months"],
    "Never delay treatment for tests.", ["Dangerous.", "Wrong.", "Wrong.", "Too late."], "Timing?")],
 L + "arthritis.html", ["GCA features", "Same day", "Steroids before biopsy"], mins=3))

C.append(case("ltneuro", "Neurological conditions: epilepsy, Parkinson's, MS and MND", K, "The tremor and the pill",
 "Two patients, one clinic", "Nurse: “Can you check two medication questions?”",
 [G("Patient A", "Woman, 26, on carbamazepine, wants contraception.", 1, "Enzyme inducer"), G("Patient B", "Man, 70, new resting tremor, slow.", 1, "Parkinson's"),
  G("Patient B nausea", "Offered metoclopramide by A&E.", 1, "Avoid"), G("Patient A plans", "Pregnancy in 2 years.", 1, "Folic acid 5 mg"),
  G("Patient B mood", "Low.", 0, "Non-motor"), G("Weather", "Cold.", 0, "Not relevant")],
 [q("Best contraception for Patient A?", "Copper IUD or levonorgestrel IUS (or DMPA)", ["Combined pill", "Implant", "Progestogen-only pill", "Patch"],
    "Carbamazepine induces enzymes.", ["Reduced efficacy.", "Reduced efficacy.", "Reduced efficacy.", "Reduced efficacy."], "Contraception?"),
  q("What should happen with Patient B's suspected Parkinson's?", "Refer untreated to a specialist quickly", ["Start levodopa now", "Start ropinirole", "Watch and wait 1 year", "Prescribe propranolol"],
    "NICE NG71.", ["Specialist first.", "Specialist first.", "Too slow.", "Essential tremor drug."], "Plan?"),
  q("Which antiemetic is safe for Patient B?", "Domperidone", ["Metoclopramide", "Prochlorperazine", "Haloperidol", "Cyclizine high dose"],
    "Doesn't cross into the brain.", ["Worsens PD.", "Worsens PD.", "Worsens PD.", "Caution."], "Antiemetic?")],
 L + "neurological-conditions.html", ["Enzyme inducers: IUD/IUS", "Refer PD untreated", "Domperidone"], mins=3))

C.append(case("ltcancer", "Suspected cancer in adults: recognition and referral", K, "Changes in bowel habit",
 "Morning surgery", "Patient: “My bowels have been looser for 2 months and I've lost a bit of weight.”",
 [G("Age", "61.", 0, "Context"), G("Bowels", "Looser for 8 weeks.", 1, "FIT"),
  G("Weight", "Lost 6% in 5 months.", 1, "60+ weight loss"), G("Bloods", "Iron-deficiency anaemia.", 1, "FIT and refer"),
  G("Exam", "No mass.", 0, "No direct referral"), G("Diet", "Vegetarian.", 0, "Red herring")],
 [q("What is the key first test for bowel cancer?", "Quantitative FIT", ["Colonoscopy request routinely", "CEA", "CT abdomen first", "Stool culture"],
    "FIT guides suspected cancer referral.", ["Not routinely.", "Not for diagnosis.", "Not first.", "Not relevant."], "Test?"),
  q("His FIT is 34 µg Hb/g. What next?", "Suspected cancer pathway referral", ["Repeat FIT in 3 months", "Routine referral", "Iron and review", "No action"],
    "10 or more.", ["Delay.", "Too slow.", "Misses cancer.", "Unsafe."], "FIT 34?"),
  q("What should you tell him?", "That you're referring to rule out cancer, most referred people don't have it, and to call if he hasn't heard", ["Nothing about cancer", "That he definitely has cancer", "Wait for the hospital to explain", "Only send a letter"],
    "Honest explanation improves attendance.", ["Poor practice.", "Untrue.", "Poor practice.", "Not enough."], "Communication?")],
 L + "suspected-cancer.html", ["FIT first", "≥ 10: refer", "Explain and safety-net"], mins=3))

C.append(case("ltsurv", "Living with and beyond cancer, and oncological emergencies", K, "The phone call on Friday",
 "Duty doctor", "Daughter: “Mum's had her chemo last week and now she's shivery and hot.”",
 [G("Chemo", "Day 8 after cycle 2.", 1, "Neutropenic risk"), G("Temperature", "38.6 °C.", 1, "Sepsis"),
  G("Cancer", "Breast cancer, on tamoxifen before.", 0, "Context"), G("Card", "Has a 24-hour helpline card.", 1, "Use it"),
  G("Back", "Some back ache for 2 weeks.", 1, "Ask about MSCC"), G("Pets", "Two dogs.", 0, "Not relevant")],
 [q("What is the immediate concern?", "Neutropenic sepsis", ["Viral infection", "Tamoxifen side effect", "Anxiety", "Hot flushes"],
    "Fever within 6 weeks of chemo.", ["Can't assume.", "No.", "No.", "No."], "Concern?"),
  q("What should happen?", "Call the oncology helpline or 999 for immediate hospital assessment", ["Book a GP FBC on Monday", "Paracetamol and fluids", "Oral antibiotics at home", "Wait 24 hours"],
    "IV antibiotics within 1 hour.", ["Dangerous delay.", "Masks fever.", "Inadequate.", "Dangerous."], "Action?"),
  q("What should you also ask about her back pain?", "Leg weakness, numbness, bladder or bowel change (spinal cord compression)", ["Nothing", "Only posture", "Mattress type", "Shoe size"],
    "Back pain in cancer is MSCC until proven otherwise.", ["Missed.", "Not enough.", "No.", "No."], "Back pain?")],
 L + "cancer-survivorship.html", ["Neutropenic sepsis", "Helpline / 999", "Ask about MSCC"], mins=3))

C.append(case("ltpall", "Palliative care: identifying, planning and controlling symptoms", K, "The home visit",
 "Home visit, advanced pancreatic cancer", "Husband: “She's in pain and sick, and she says she wants to stay at home.”",
 [G("Opioid", "MR morphine 30 mg bd; using IR 10 mg four times a day.", 1, "Titrate"), G("Nausea", "Constant, worse since morphine increased.", 1, "Haloperidol"),
  G("Bowels", "Not opened for 5 days.", 1, "Laxative"), G("Wishes", "To die at home.", 1, "Plan"),
  G("Swallow", "Still swallowing tablets.", 0, "Oral route OK for now"), G("Kidney", "eGFR 70.", 0, "Morphine OK")],
 [q("What should the new regular MR morphine dose be?", "50 mg twice daily (100 mg/day total)", ["30 mg twice daily", "100 mg twice daily", "40 mg twice daily", "Stop morphine"],
    "60 mg regular + 40 mg breakthrough = 100 mg/day.", ["No change.", "Too high.", "Underestimates.", "Wrong."], "New dose?"),
  q("Which antiemetic is first choice?", "Haloperidol", ["Metoclopramide", "Cyclizine", "Ondansetron", "Hyoscine hydrobromide"],
    "Chemical (opioid) nausea.", ["Stasis.", "ICP or vestibular.", "Constipating.", "Not first."], "Antiemetic?"),
  q("What else should be put in place now?", "Anticipatory medicines, an advance care plan with preferred place of death, and a laxative", ["Nothing until she stops swallowing", "Hospital admission", "Stop all medicines", "Oxygen"],
    "Plan ahead for the last days.", ["Too late.", "Against her wishes.", "Wrong.", "Not indicated."], "Plan?")],
 L + "palliative-care.html", ["Titrate by 24-h total", "Haloperidol", "Plan and JIC"], mins=3))

C.append(case("ltpain", "Chronic pain: primary, secondary and neuropathic", K, "Pain everywhere",
 "Review", "Patient: “I hurt all over, every day. The tramadol and pregabalin don't help.”",
 [G("Duration", "4 years.", 1, "Chronic"), G("Tests", "Normal bloods and examination.", 1, "Primary pain"),
  G("Medicines", "Tramadol 400 mg/day, pregabalin 300 mg/day.", 1, "Taper"), G("Sleep", "Poor; low mood.", 1, "Antidepressant"),
  G("Work", "Off sick 3 months.", 1, "Function goals"), G("Car", "Automatic.", 0, "Not relevant")],
 [q("How should her pain be classified?", "Chronic primary pain", ["Chronic secondary pain", "Acute pain", "Cancer pain", "Neuropathic pain only"],
    "Not explained by another condition.", ["No condition found.", "Over 3 months.", "No cancer.", "No neuropathic cause."], "Type?"),
  q("What does NICE recommend?", "Exercise, ACT or CBT, and consider an antidepressant such as duloxetine", ["Increase tramadol", "Add morphine", "Add diazepam", "Add naproxen"],
    "NG193.", ["Don't escalate.", "Don't start.", "Don't start.", "Don't start."], "Plan?"),
  q("What about the tramadol and pregabalin?", "Agree a gradual shared tapering plan; don't stop abruptly", ["Stop both today", "Continue unchanged forever", "Double both", "Switch to oxycodone"],
    "Harms outweigh benefits; withdrawal risk.", ["Withdrawal.", "Harm.", "Harm.", "Harm."], "Existing drugs?")],
 L + "chronic-pain.html", ["Chronic primary pain", "Exercise, ACT/CBT, antidepressant", "Taper safely"], mins=3))
