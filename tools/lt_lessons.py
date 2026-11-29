"""Core Long-Term Conditions and Cancer for General Practice lessons (topics 1–12).
Questions come from the guide's topic files (/home/claude/af/ltNN.py). Run from the site root:
python3 tools/ld_lessons.py [topic numbers]"""
import sys, re, importlib, json
sys.path.insert(0, "tools"); sys.path.insert(0, "/home/claude/af")
from make_lesson import build

COMMON = dict(cat_name="Long-Term Conditions and Cancer", guide="Core Long-Term Conditions and Cancer for General Practice",
              pdf="Core_Long_Term_Conditions_and_Cancer_for_General_Practice.pdf")
TAG = {1: "STEP 1 · THE IDEA", 2: "STEP 2 · THE DETAIL", 3: "STEP 3 · IN PRACTICE", 4: "STEP 4 · TRAPS AND AKT FACTS"}
TRAP = ["True", "Trap"]
plain = lambda s: re.sub(r"<[^>]+>", "", s).replace("&amp;", "and").replace("&lt;", "under ").replace("&gt;", "over ")

def qs(n):
    T = importlib.import_module(f"lt{n:02d}")
    return [{"s": q[0], "o": q[1], "a": "ABCDE".index(a[0]), "e": a[1].rstrip(".") + ". " + a[2]} for q, a in zip(T.Q, T.A)]

def recap(n, last):
    T = importlib.import_module(f"lt{n:02d}")
    items = re.findall(r'<div style="background:[^"]+"><b>(.*?)</b>(.*?)</div>', T.PAGES[3])
    out = [(plain(a), plain(b), f"{plain(b)}: {plain(a)}.") for a, b in items]
    a, b, s = out[-1]; out[-1] = (a, b, s + " " + last)
    return dict(kind="recap", items=out)

def cards(ch, h, cs, grid="g2"):
    return dict(kind="cards", ch=ch, h=h, grid=grid, cards=cs, say=[f"{c[0]}. " + ". ".join(plain(x).rstrip(".") for x in c[1]) + "." for c in cs])

def sorter(ch, h, opts, data, say="Sort each one, then press next."):
    return dict(kind="sorter", ch=ch, h=h, opts=opts, data=data, say=say)

def intro(n, title, items):
    return dict(kind="intro", h="What the exam tests", items=items,
                say=[f"Long-term conditions topic {n}: {title.lower()}."] + [plain(i).rstrip(".") + "." for i in items])

def trap(data):
    return sorter(4, "True, or exam trap?", TRAP, data, "True, or a trap? Then press next.")

SPEC = {}
def topic(n, file, title, sources, scenes):
    for sc in scenes:
        if sc.get("ch") in TAG: sc["tag"] = TAG[sc["ch"]]
    SPEC[n] = dict(COMMON, file="longterm/" + file, num=n, title=title, sources=sources, qs=qs(n),
                   scenes=scenes + [dict(kind="quiz"), recap(n, f"That's long-term conditions topic {n}.")])




topic(1, "type2-diabetes-medicines.html", "Type 2 diabetes: diagnosis and medicines", "HbA1c 48 · NG28 2026 · SGLT-2 safety", [
 intro(1, "Type 2 diabetes medicines", ["<b>Diagnostic</b> thresholds", "When HbA1c is <b>unreliable</b>", "<b>2026</b> first-line choices", "Drug-class <b>side effects</b>"]),
 sorter(1, "Diabetes, prediabetes or normal?", ["Diabetes", "Prediabetes", "Normal"], [["HbA1c 50", "Diabetes", ""], ["HbA1c 44", "Prediabetes", ""], ["Fasting glucose 7.4", "Diabetes", ""], ["HbA1c 38", "Normal", ""]], "Sort each, then press next."),
 sorter(2, "First line (NG28 2026)?", ["Met MR + SGLT2i", "Met MR + SGLT2i + semaglutide", "Metformin alone"], [["No comorbidity", "Met MR + SGLT2i", ""], ["Previous MI", "Met MR + SGLT2i + semaglutide", ""], ["Heart failure", "Met MR + SGLT2i", ""], ["Frailty makes SGLT2i unsuitable", "Metformin alone", ""]], "Match each, then press next."),
 sorter(3, "Which drug causes it?", ["SGLT-2 inhibitor", "Pioglitazone", "Sulfonylurea", "Metformin"], [["Euglycaemic DKA", "SGLT-2 inhibitor", ""], ["Heart failure", "Pioglitazone", ""], ["Hypoglycaemia", "Sulfonylurea", ""], ["B12 deficiency", "Metformin", ""]], "Match each, then press next."),
 trap([["HbA1c can diagnose diabetes in pregnancy", "Trap", "Use glucose"], ["Stop metformin if eGFR under 30", "True", ""], ["SGLT-2 DKA always has high glucose", "Trap", "Can be normal"], ["Prediabetes is 42–47", "True", ""]])])

topic(2, "diabetes-care.html", "Diabetes care: reviews, complications, hypos and sick days", "Care processes · feet · SADMANS", [
 intro(2, "Diabetes care", ["The <b>care processes</b> and targets", "<b>Foot</b> risk", "<b>Hypos</b>", "<b>Sick day</b> rules and type 1 tech"]),
 cards(1, "Targets", [("HbA1c", ["48, or 53 on hypo-causing drugs"]), ("BP", ["Under 140/90; 130/80 if ACR 70+"], "teal"), ("Statin", ["Atorvastatin 20 mg"]), ("Eyes", ["Annual, or 2-yearly if two clear screens"], "red")]),
 sorter(2, "Foot risk?", ["Low", "Moderate", "High", "Active"], [["Callus only", "Low", ""], ["Neuropathy", "Moderate", ""], ["Previous ulcer", "High", ""], ["Hot swollen Charcot foot", "Active", ""]], "Match each, then press next."),
 cards(3, "Hypos and sick days", [("Hypo", ["15–20 g sugar; recheck at 15 min"]), ("Unconscious", ["Glucagon 1 mg IM"], "teal"), ("SADMANS", ["Pause when dehydrated"]), ("Insulin", ["Never stop"], "red")]),
 trap([["Stop insulin if not eating", "Trap", "Never stop"], ["Active foot: refer within 1 working day", "True", ""], ["Offer CGM to all adults with type 1", "True", ""], ["Tight targets suit frail people", "Trap", "Relax"]])])

topic(3, "chronic-kidney-disease.html", "Chronic kidney disease", "G and A · KFRE · ACEi and SGLT-2", [
 intro(3, "Chronic kidney disease", ["<b>G and A</b> staging", "Who to <b>test</b>", "<b>Referral</b> and KFRE", "<b>ACE inhibitors</b> and SGLT-2 inhibitors"]),
 sorter(1, "Which G category?", ["G3a", "G3b", "G4", "G5"], [["eGFR 50", "G3a", ""], ["eGFR 35", "G3b", ""], ["eGFR 20", "G4", ""], ["eGFR 12", "G5", ""]], "Match each, then press next."),
 cards(2, "Refer if", [("KFRE", ["Over 5% in 5 years"]), ("ACR", ["70 or more"], "teal"), ("Decline", ["25% with category change, or 15/year"]), ("BP", ["Uncontrolled on 4 drugs"], "red")]),
 sorter(3, "After ACEi: continue or stop?", ["Continue", "Stop or review"], [["Creatinine up 15%", "Continue", ""], ["Creatinine up 40%", "Stop or review", ""], ["Potassium 6.3", "Stop or review", ""], ["eGFR down 10%", "Continue", ""]], "Sort each, then press next."),
 trap([["Combine ACEi and ARB", "Trap", "Never"], ["SGLT2i for T2DM with ACR 30+", "True", ""], ["One low eGFR = CKD", "Trap", "Repeat; 3 months"], ["Atorvastatin 20 mg in CKD", "True", ""]])])

topic(4, "copd.html", "Chronic obstructive pulmonary disease", "Inhaler pathway · rehab · LTOT", [
 intro(4, "COPD", ["<b>Spirometry</b> diagnosis", "The <b>inhaler pathway</b>", "<b>Exacerbations</b>", "<b>Rehab</b> and <b>oxygen</b>"]),
 sorter(1, "Severity by FEV1?", ["Mild", "Moderate", "Severe", "Very severe"], [["FEV1 85%", "Mild", ""], ["FEV1 60%", "Moderate", ""], ["FEV1 40%", "Severe", ""], ["FEV1 25%", "Very severe", ""]], "Match each, then press next."),
 sorter(2, "Next inhaler step?", ["LABA + LAMA", "LABA + ICS"], [["No asthmatic features", "LABA + LAMA", ""], ["Raised eosinophils", "LABA + ICS", ""], ["Previous asthma", "LABA + ICS", ""], ["Never atopic, low eosinophils", "LABA + LAMA", ""]], "Sort each, then press next."),
 cards(3, "Key numbers", [("Exacerbation", ["Prednisolone 30 mg × 5 days"]), ("Rehab", ["MRC 3+; within 1 month of discharge"], "teal"), ("LTOT", ["PaO₂ under 7.3; 15 h/day"]), ("Smoking", ["Excludes LTOT"], "red")]),
 trap([["Antibiotics for every exacerbation", "Trap", "Purulent sputum or pneumonia"], ["FEV1/FVC under 0.7 post-bronchodilator", "True", ""], ["ICS raises pneumonia risk", "True", ""], ["Rehab only for FEV1 under 30%", "Trap", "MRC 3+"]])])

topic(5, "thyroid-adrenal.html", "Thyroid disease and adrenal insufficiency", "Levothyroxine · carbimazole · steroid card", [
 intro(5, "Thyroid and adrenal", ["<b>TFT</b> patterns", "<b>Levothyroxine</b> dosing", "<b>Carbimazole</b> safety", "<b>Steroid</b> sick day rules"]),
 sorter(1, "What do the TFTs show?", ["Hypothyroid", "Subclinical hypo", "Hyperthyroid", "Pituitary"], [["TSH high, T4 low", "Hypothyroid", ""], ["TSH high, T4 normal", "Subclinical hypo", ""], ["TSH low, T4 high", "Hyperthyroid", ""], ["TSH low, T4 low", "Pituitary", ""]], "Match each, then press next."),
 cards(2, "Treatment rules", [("Levothyroxine", ["1.6 mcg/kg; start low if old or cardiac"]), ("Pregnant", ["Increase dose now"], "teal"), ("Carbimazole", ["Sore throat: stop, FBC"]), ("Radioiodine", ["No pregnancy for 6 months"], "red")]),
 cards(3, "Steroids", [("Card", ["Prednisolone 5 mg+ for 4+ weeks"]), ("Ill", ["Double the dose"], "teal"), ("Vomiting", ["IM hydrocortisone 100 mg, 999"]), ("Addison's", ["Low Na, high K, pigmentation"], "red")]),
 trap([["Take levothyroxine with iron", "Trap", "Separate by 4 hours"], ["Treat subclinical if TSH 10+ twice", "True", ""], ["Stop steroids when ill", "Trap", "Double"], ["Amiodarone can cause hypo or hyper", "True", ""]])])

topic(6, "osteoporosis-falls.html", "Osteoporosis, fragility fractures and falls", "FRAX · bisphosphonates · NG249", [
 intro(6, "Bones and falls", ["Who to <b>assess</b>", "<b>Bisphosphonates</b> and denosumab", "<b>Steroid</b> bone protection", "<b>Falls</b> (NG249)"]),
 sorter(1, "DEXA result?", ["Normal", "Osteopenia", "Osteoporosis"], [["T −0.5", "Normal", ""], ["T −1.8", "Osteopenia", ""], ["T −2.7", "Osteoporosis", ""]], "Match each, then press next."),
 cards(2, "Drug rules", [("Alendronate", ["Empty stomach, upright 30 min"]), ("Review", ["5 years oral; 3 years IV"], "teal"), ("Denosumab", ["Never just stop"]), ("Steroids", ["7.5 mg for 3 months: protect now"], "red")]),
 sorter(3, "Helps prevent falls?", ["Helps", "Doesn't help alone"], [["Strength and balance exercise", "Helps", ""], ["Home hazard assessment", "Helps", ""], ["Vitamin D alone", "Doesn't help alone", ""], ["Medication review", "Helps", ""]], "Sort each, then press next."),
 trap([["Assess women from 65, men from 75", "True", ""], ["Wait for DEXA before steroid bone protection", "Trap", "Start now"], ["Thigh pain on alendronate: atypical fracture", "True", ""], ["Denosumab can be stopped any time", "Trap", "Rebound fractures"]])])

topic(7, "arthritis.html", "Arthritis: rheumatoid, gout, osteoarthritis, PMR and GCA", "Methotrexate · urate · NG226", [
 intro(7, "Arthritis", ["Early <b>RA</b> referral", "<b>Methotrexate</b> safety", "<b>Gout</b> treat-to-target", "<b>OA</b>, <b>PMR</b> and <b>GCA</b>"]),
 sorter(1, "Which diagnosis?", ["RA", "Gout", "OA", "PMR", "GCA"], [["Swollen MCPs, long morning stiffness", "RA", ""], ["Hot 1st MTP overnight", "Gout", ""], ["Knee pain on walking, age 65", "OA", ""], ["Shoulder and hip girdle stiffness, ESR high", "PMR", ""], ["Jaw claudication", "GCA", ""]], "Match each, then press next."),
 cards(2, "Drugs", [("Methotrexate", ["Weekly; no trimethoprim"]), ("Allopurinol", ["Low start, monthly titration"], "teal"), ("Urate target", ["Under 360; under 300 if tophi"]), ("OA", ["Exercise; topical NSAID"], "red")]),
 cards(3, "Steroid doses", [("PMR", ["Prednisolone 15 mg"]), ("GCA", ["40–60 mg same day"], "teal"), ("Visual loss", ["Emergency"]), ("Bones", ["Protect on long courses"], "red")]),
 trap([["RF negative excludes RA", "Trap", "Refer synovitis anyway"], ["Paracetamol first line for OA", "Trap", "Not routinely"], ["Start GCA steroids before biopsy", "True", ""], ["Don't stop allopurinol during a flare", "True", ""]])])

topic(8, "neurological-conditions.html", "Neurological conditions: epilepsy, Parkinson's, MS and MND", "Valproate · PD drugs · MS relapse", [
 intro(8, "Neurological conditions", ["<b>First seizure</b> and drug choice", "<b>Valproate</b> and contraception", "<b>Parkinson's</b> drug safety", "<b>MS</b> and <b>MND</b>"]),
 cards(1, "Epilepsy", [("First seizure", ["Specialist within 2 weeks"]), ("Valproate", ["Under 55: two specialists"], "teal"), ("Inducers", ["Use IUD, IUS or injection"]), ("Pregnancy", ["Lamotrigine, levetiracetam; folic acid 5 mg"], "red")]),
 sorter(2, "Safe in Parkinson's?", ["Safe", "Avoid"], [["Domperidone", "Safe", ""], ["Metoclopramide", "Avoid", ""], ["Haloperidol", "Avoid", ""], ["Quetiapine (specialist)", "Safe", ""]], "Sort each, then press next."),
 sorter(3, "Which condition?", ["MS", "MND", "Parkinson's"], [["Lhermitte's sign", "MS", ""], ["Fasciculations, no sensory loss", "MND", ""], ["Resting tremor and bradykinesia", "Parkinson's", ""], ["Optic neuritis", "MS", ""]], "Match each, then press next."),
 trap([["GP starts antiseizure drugs after a first fit", "Trap", "Specialist"], ["Dopamine agonists can cause gambling", "True", ""], ["Stop levodopa suddenly if unwell", "Trap", "Never"], ["Check for UTI in an MS relapse", "True", ""]])])

topic(9, "suspected-cancer.html", "Suspected cancer in adults: recognition and referral", "NG12 2025–26 · FIT · 28 days", [
 intro(9, "Suspected cancer", ["The <b>NG12</b> age thresholds", "<b>FIT</b> for bowel symptoms", "The <b>2025–26</b> updates", "Making a <b>good referral</b>"]),
 sorter(1, "Age threshold?", ["Any age", "30+", "40+", "45+", "55+"], [["Dysphagia", "Any age", ""], ["Breast lump", "30+", ""], ["Haemoptysis", "40+", ""], ["Visible haematuria", "45+", ""], ["Weight loss with dyspepsia", "55+", ""]], "Match each, then press next."),
 cards(2, "Key tests", [("Bowel", ["FIT; refer if 10 or more"]), ("Ovary", ["CA125 (age-based since 2026)"], "teal"), ("Myeloma", ["Electrophoresis, free light chains"]), ("Pancreas", ["CT if 60+ with new diabetes and weight loss"], "red")]),
 cards(3, "Process", [("Weight loss", ["60+, over 5% in 6 months"]), ("NSS pathway", ["Vague symptoms, gut feeling"], "teal"), ("FDS", ["Diagnosed or ruled out in 28 days"]), ("Safety-net", ["Tell them why; follow up"], "red")]),
 trap([["Refer bowel symptoms without FIT", "Trap", "FIT first for most"], ["Basal cell carcinoma usually routine", "True", ""], ["Mouth ulcer over 3 weeks: refer", "True", ""], ["Breast lump at 25: suspected cancer pathway", "Trap", "Consider non-urgent"]])])

topic(10, "cancer-survivorship.html", "Living with and beyond cancer, and oncological emergencies", "Late effects · MSCC · neutropenic sepsis", [
 intro(10, "Living with cancer", ["The <b>cancer care review</b>", "<b>Late effects</b>", "<b>Hormone</b> therapies", "<b>Emergencies</b>"]),
 sorter(1, "Which emergency?", ["Neutropenic sepsis", "MSCC", "Hypercalcaemia", "SVCO", "Immune colitis"], [
   ["Fever 9 days after chemo", "Neutropenic sepsis", ""], ["Back pain and leg weakness", "MSCC", ""], ["Thirst and confusion", "Hypercalcaemia", ""], ["Facial swelling, neck veins", "SVCO", ""], ["Diarrhoea on pembrolizumab", "Immune colitis", ""]], "Match each, then press next."),
 cards(2, "Hormone therapy", [("Tamoxifen", ["VTE, endometrial cancer"]), ("Avoid with tamoxifen", ["Paroxetine, fluoxetine"], "teal"), ("Aromatase inhibitors", ["Bone loss"]), ("ADT", ["Diabetes, CVD, bones"], "red")]),
 cards(3, "Survivorship", [("Review", ["Within 12 months"]), ("Neck radiotherapy", ["Check TFTs"], "teal"), ("Anthracyclines", ["Heart failure"]), ("Vaccines", ["No live during chemo"], "red")]),
 trap([["GP FBC first in suspected neutropenic sepsis", "Trap", "Hospital now"], ["Back pain in known cancer: think MSCC", "True", ""], ["Immunotherapy effects can be late", "True", ""], ["Paroxetine is fine with tamoxifen", "Trap", "Avoid"]])])

topic(11, "palliative-care.html", "Palliative care: identifying, planning and controlling symptoms", "Opioids · antiemetics · JIC · SR1", [
 intro(11, "Palliative care", ["<b>Identifying</b> and planning", "<b>Opioid</b> doses", "<b>Antiemetics</b> by cause", "<b>Last days</b> of life"]),
 cards(1, "Opioid rules", [("Start", ["IR 2.5–5 mg 4-hourly or MR 10–15 mg bd"]), ("Breakthrough", ["1/6 of 24 h dose"], "teal"), ("Oral → SC", ["Divide by 2"]), ("Always", ["Laxative"], "red")]),
 sorter(2, "Which antiemetic?", ["Haloperidol", "Metoclopramide", "Cyclizine", "Levomepromazine"], [["Opioid or hypercalcaemia", "Haloperidol", ""], ["Gastric stasis", "Metoclopramide", ""], ["Raised ICP", "Cyclizine", ""], ["Unclear cause", "Levomepromazine", ""]], "Match each, then press next."),
 sorter(3, "Just-in-case drug?", ["Morphine", "Midazolam", "Glycopyrronium", "Levomepromazine"], [["Pain", "Morphine", ""], ["Agitation", "Midazolam", ""], ["Secretions", "Glycopyrronium", ""], ["Nausea", "Levomepromazine", ""]], "Match each, then press next."),
 trap([["SR1 covers 12 months' prognosis", "True", ""], ["Oxygen for all breathless patients", "Trap", "Only if hypoxic"], ["Morphine is fine in severe CKD", "Trap", "Avoid"], ["Metoclopramide in complete obstruction with colic", "Trap", "Avoid"]])])

topic(12, "chronic-pain.html", "Chronic pain: primary, secondary and neuropathic", "NG193 · neuropathic · tapering", [
 intro(12, "Chronic pain", ["<b>Primary</b> or secondary", "What <b>helps</b> chronic primary pain", "<b>Neuropathic</b> pain drugs", "<b>Opioid</b> tapering"]),
 sorter(1, "Primary or secondary?", ["Primary", "Secondary"], [["Fibromyalgia", "Primary", ""], ["Knee OA", "Secondary", ""], ["Endometriosis", "Secondary", ""], ["Chronic widespread pain", "Primary", ""]], "Sort each, then press next."),
 sorter(2, "NG193 for chronic primary pain?", ["Offer or consider", "Don't start"], [["Group exercise", "Offer or consider", ""], ["ACT or CBT", "Offer or consider", ""], ["Duloxetine", "Offer or consider", ""], ["Pregabalin", "Don't start", ""], ["Codeine", "Don't start", ""]], "Sort each, then press next."),
 cards(3, "Neuropathic and opioids", [("First line", ["Amitriptyline, duloxetine, gabapentin, pregabalin"]), ("Trigeminal", ["Carbamazepine"], "teal"), ("Opioid harm", ["Over 120 mg OME/day"]), ("Taper", ["About 10% every 1–2 weeks"], "red")]),
 trap([["Antidepressants need depression to be used", "Trap", "Not for pain"], ["Gabapentinoids are controlled drugs", "True", ""], ["Tramadol first line for neuropathic pain", "Trap", "Rescue only"], ["No gabapentinoids for sciatica", "True", ""]])])

L = [(n, SPEC[n]["title"], SPEC[n]["sources"]) for n in range(1, 13)]

if __name__ == "__main__":
    want = set(sys.argv[1:])
    CH = 'const CH=["Intro","1 The idea","2 The detail","3 In practice","4 Traps","5 Quiz","Recap"];'
    for n, spec in SPEC.items():
        if want and str(n) not in want: continue
        order = {"intro": 0, "quiz": 5, "recap": 6}
        spec["scenes"].sort(key=lambda x: order.get(x["kind"], x.get("ch", 0)))
        out = build(spec, spec["file"])
        h = open(out).read()
        h = re.sub(r'const CH=\[[^\]]*\];', CH, h, count=1)
        h = h.replace(f'tag:"TOPIC {spec["num"]}"', f'tag:"LONG-TERM {spec["num"]:02d}"')
        open(out, "w").write(h)
        print("built", out)
    Y = json.load(open("tools/yield.json"))["longterm"]
    rows = ",".join(json.dumps([t, s, SPEC[n]["file"].split("/")[1], Y[str(n)]], ensure_ascii=False) for n, t, s in L)
    js = open("lessons.js").read()
    js = re.sub(r'(\{id:"longterm",[^\n]*lessons:\[)\n[^\n]*\]\}', lambda m: m.group(1) + "\n  " + rows + "]}", js, count=1)
    open("lessons.js", "w").write(js)
