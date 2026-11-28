"""Core Children and Young People for General Practice lessons (topics 1–10).
Questions come from the guide's topic files (/home/claude/af/cyNN.py). Run from the site root:
python3 tools/ld_lessons.py [topic numbers]"""
import sys, re, importlib, json
sys.path.insert(0, "tools"); sys.path.insert(0, "/home/claude/af")
from make_lesson import build

COMMON = dict(cat_name="Children and Young People", guide="Core Children and Young People for General Practice",
              pdf="Core_Children_and_Young_People_for_General_Practice.pdf")
TAG = {1: "STEP 1 · THE IDEA", 2: "STEP 2 · THE DETAIL", 3: "STEP 3 · IN PRACTICE", 4: "STEP 4 · TRAPS AND AKT FACTS"}
TRAP = ["True", "Trap"]
plain = lambda s: re.sub(r"<[^>]+>", "", s).replace("&amp;", "and").replace("&lt;", "under ").replace("&gt;", "over ")

def qs(n):
    T = importlib.import_module(f"cy{n:02d}")
    return [{"s": q[0], "o": q[1], "a": "ABCDE".index(a[0]), "e": a[1].rstrip(".") + ". " + a[2]} for q, a in zip(T.Q, T.A)]

def recap(n, last):
    T = importlib.import_module(f"cy{n:02d}")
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
                say=[f"Children and young people topic {n}: {title.lower()}."] + [plain(i).rstrip(".") + "." for i in items])

def trap(data):
    return sorter(4, "True, or exam trap?", TRAP, data, "True, or a trap? Then press next.")

SPEC = {}
def topic(n, file, title, sources, scenes):
    for sc in scenes:
        if sc.get("ch") in TAG: sc["tag"] = TAG[sc["ch"]]
    SPEC[n] = dict(COMMON, file="children/" + file, num=n, title=title, sources=sources, qs=qs(n),
                   scenes=scenes + [dict(kind="quiz"), recap(n, f"That's children and young people topic {n}.")])




topic(1, "feverish-child.html", "The feverish child: traffic lights, sepsis and meningitis", "NG143 · benzylpenicillin · febrile seizures", [
 intro(1, "The feverish child", ["The <b>traffic light</b> system", "<b>Age thresholds</b> for temperature", "<b>Meningococcal</b> disease and benzylpenicillin", "<b>Febrile seizures</b> and safety-netting"]),
 sorter(1, "Green, amber or red?", ["Green", "Amber", "Red"], [
   ["Smiles, responds normally", "Green", ""], ["CRT 3 seconds", "Amber", ""], ["Grunting", "Red", ""], ["3–6 months, 39 °C", "Amber", ""], ["Under 3 months, 38 °C", "Red", ""]], "Sort each, then press next."),
 sorter(2, "Benzylpenicillin dose?", ["300 mg", "600 mg", "1.2 g"], [["8-month-old", "300 mg", ""], ["4-year-old", "600 mg", ""], ["12-year-old", "1.2 g", ""]], "Match each, then press next."),
 cards(3, "Febrile seizures and fever care", [("Age", ["6 months to 5 years"]), ("Simple", ["Generalised, under 15 minutes, no recurrence"], "teal"), ("Antipyretics", ["For distress only; don't prevent seizures"]), ("Safety-net", ["Fit, rash, 5 days of fever, dehydration"], "red")]),
 trap([["Height of fever over 6 months predicts serious illness", "Trap", "Not alone"], ["Fever 5 days or more is amber", "True", ""], ["Alternate antipyretics routinely", "Trap", "Only if distress persists"], ["Test urine in unexplained fever", "True", ""]])])

topic(2, "breathing-asthma.html", "Breathing problems: bronchiolitis, croup, wheeze and asthma", "NG9 · dexamethasone · NG245 FeNO and MART", [
 intro(2, "Breathing problems", ["<b>Bronchiolitis</b> referral rules", "<b>Croup</b> and epiglottitis", "<b>Asthma</b> diagnosis with FeNO", "The <b>5–11</b> pathway and acute attacks"]),
 sorter(1, "Which diagnosis?", ["Bronchiolitis", "Croup", "Epiglottitis", "Foreign body"], [
   ["Coryza then crackles, 4 months old", "Bronchiolitis", ""], ["Barking cough and stridor", "Croup", ""], ["Drooling, toxic, sitting forward", "Epiglottitis", ""], ["Sudden choking, one-sided wheeze", "Foreign body", ""]], "Match each, then press next."),
 cards(2, "Treatment", [("Bronchiolitis", ["Supportive only"]), ("Croup", ["Dexamethasone 0.15 mg/kg once"], "teal"), ("Asthma 5–11 step 1", ["Paediatric low-dose ICS + SABA"]), ("If uncontrolled", ["Paediatric low-dose MART"], "red")]),
 sorter(3, "How severe is the attack?", ["Moderate", "Severe", "Life-threatening"], [["Talking, sats 94%", "Moderate", ""], ["Can't finish sentences, sats 91%", "Severe", ""], ["Silent chest", "Life-threatening", ""]], "Match each, then press next."),
 trap([["Salbutamol helps bronchiolitis", "Trap", "Not recommended"], ["FeNO 35 ppb supports asthma in children", "True", ""], ["Examine the throat in epiglottitis", "Trap", "Never"], ["Apnoea in bronchiolitis needs 999", "True", ""]])])

topic(3, "ears-throats-uti.html", "Common infections: ears, throats and urinary tract infection", "FeverPAIN · NG224 UTI imaging", [
 intro(3, "Common infections", ["When <b>otitis media</b> needs antibiotics", "<b>FeverPAIN</b>", "<b>UTI</b> by age", "<b>Imaging</b> after UTI"]),
 sorter(1, "Antibiotic for AOM?", ["Consider antibiotic", "No antibiotic"], [["Under 2, bilateral", "Consider antibiotic", ""], ["Ear discharge", "Consider antibiotic", ""], ["Well 4-year-old, day 1", "No antibiotic", ""], ["Glue ear", "No antibiotic", ""]], "Sort each, then press next."),
 sorter(2, "UTI by age", ["Refer immediately", "Microscopy and culture", "Dipstick"], [["Under 3 months", "Refer immediately", ""], ["18 months", "Microscopy and culture", ""], ["5 years", "Dipstick", ""]], "Match each, then press next."),
 cards(3, "Key facts", [("FeverPAIN 4–5", ["Antibiotic or back-up"]), ("Sore throat drug", ["Phenoxymethylpenicillin"], "teal"), ("Lower UTI", ["3 days"]), ("Atypical UTI", ["No response in 48 h, septic, mass"], "red")]),
 trap([["Amoxicillin is fine in glandular fever", "Trap", "Rash"], ["First typical UTI over 6 months: no imaging", "True", ""], ["Glue ear needs antibiotics", "Trap", "Observe 3 months"], ["Scarlet fever: 10 days of penicillin", "True", ""]])])

topic(4, "newborn-infant.html", "The newborn and young infant: jaundice, checks and feeding", "Jaundice · NIPE · CMPA", [
 intro(4, "The newborn", ["<b>Jaundice</b> red flags", "The <b>NIPE</b> check", "<b>DDH</b> and testes", "<b>Reflux, colic and CMPA</b>"]),
 sorter(1, "Jaundice: what now?", ["Same-day review", "Urgent referral", "Prolonged jaundice screen"], [["Jaundiced at 18 hours", "Same-day review", ""], ["Pale stools, dark urine", "Urgent referral", ""], ["Still yellow at 16 days, well", "Prolonged jaundice screen", ""]], "Match each, then press next."),
 cards(2, "The NIPE four", [("Eyes", ["Red reflex: retinoblastoma, cataract"]), ("Heart", ["Murmur, femoral pulses"], "teal"), ("Hips", ["Ultrasound by 6 weeks if breech or family history"]), ("Testes", ["Refer by 3 months if undescended"], "red")]),
 sorter(3, "Which feeding problem?", ["Reflux", "Colic", "CMPA", "Pyloric stenosis", "Malrotation"], [
   ["Thriving, effortless posseting", "Reflux", ""], ["Evening crying, well baby", "Colic", ""], ["Eczema, mucus in stools", "CMPA", ""], ["Projectile vomiting, 5 weeks", "Pyloric stenosis", ""], ["Green vomit", "Malrotation", ""]], "Match each, then press next."),
 trap([["Jaundice in the first day can be normal", "Trap", "Always pathological"], ["Extensively hydrolysed formula for CMPA", "True", ""], ["PPI for thriving regurgitation", "Trap", "No"], ["Biliary atresia surgery best before 8 weeks", "True", ""]])])

topic(5, "growth-development.html", "Growth, development and puberty", "Milestones · NG75 · puberty", [
 intro(5, "Growth and development", ["<b>Milestones</b> and red flags", "<b>Faltering growth</b>", "<b>Short stature</b>", "<b>Puberty</b> timing"]),
 sorter(1, "Typical age?", ["6 weeks", "6–8 months", "10–12 months", "12 months", "2 years"], [
   ["Social smile", "6 weeks", ""], ["Sits unsupported", "6–8 months", ""], ["Pincer grip", "10–12 months", ""], ["Walks", "12 months", ""], ["Two-word phrases", "2 years", ""]], "Match each, then press next."),
 cards(2, "Red flags", [("Not walking", ["18 months (check CK in boys)"]), ("No words", ["18 months: test hearing"], "teal"), ("Hand preference", ["Before 1 year"]), ("Regression", ["Any age: urgent"], "red")]),
 cards(3, "Growth and puberty", [("Faltering", ["Below 2nd centile or crossing 2 spaces"]), ("Short stature", ["Compare mid-parental height"], "teal"), ("Precocious", ["Girls under 8, boys under 9"]), ("Delayed", ["Girls 13, boys 14"], "red")]),
 trap([["Use chronological age for milestones in preterm babies", "Trap", "Corrected until 2"], ["First puberty sign in boys is testicular enlargement", "True", ""], ["Hand preference at 9 months is normal", "Trap", "Red flag"], ["Think Turner in a short girl", "True", ""]])])

topic(6, "limp-joints.html", "The limping child, joints and bones", "Perthes · SUFE · Kocher · NAI", [
 intro(6, "The limping child", ["Causes by <b>age</b>", "<b>Septic arthritis</b> and Kocher", "Who needs <b>same-day</b> review", "<b>Non-accidental injury</b>"]),
 sorter(1, "Which hip condition?", ["Transient synovitis", "Perthes", "SUFE", "Septic arthritis"], [
   ["5-year-old after a cold, well", "Transient synovitis", ""], ["6-year-old boy, gradual limp", "Perthes", ""], ["Overweight 13-year-old, knee pain", "SUFE", ""], ["Febrile, won't weight bear", "Septic arthritis", ""]], "Match each, then press next."),
 cards(2, "Kocher criteria", [("1", ["Non-weight bearing"]), ("2", ["Fever over 38.5 °C"], "teal"), ("3", ["ESR over 40"]), ("4", ["WCC over 12"], "red")]),
 sorter(3, "Worrying or benign?", ["Worrying", "Benign"], [["Night pain with a bony swelling", "Worrying", ""], ["Bilateral evening leg aches, normal exam", "Benign", ""], ["Rib fractures in a baby", "Worrying", ""], ["Tibial tuberosity lump in a footballer", "Benign", ""]], "Sort each, then press next."),
 trap([["Knee pain can come from the hip", "True", ""], ["Acute limp in a 2-year-old can wait a week", "Trap", "Same day"], ["Growing pains affect joints", "Trap", "Never"], ["SUFE: frog-leg lateral X-ray", "True", ""]])])

topic(7, "tummies-gastro.html", "Tummies: gastroenteritis, constipation and abdominal pain", "ORS · Movicol · intussusception", [
 intro(7, "Tummy problems", ["<b>Dehydration</b> and ORS", "<b>Constipation</b> and disimpaction", "<b>Surgical</b> causes not to miss", "<b>Coeliac</b> and functional pain"]),
 sorter(1, "How dehydrated?", ["None", "Clinical dehydration", "Shock"], [["Alert, normal urine", "None", ""], ["Sunken eyes, fewer wet nappies", "Clinical dehydration", ""], ["Mottled, prolonged CRT, drowsy", "Shock", ""]], "Match each, then press next."),
 cards(2, "Constipation", [("Disimpaction", ["Escalating PEG (Movicol Paediatric)"]), ("Maintenance", ["Continue weeks after regular, then wean"], "teal"), ("Red flag", ["Meconium after 48 h: Hirschsprung"]), ("Lifestyle", ["Fluids, toilet after meals, rewards"], "red")]),
 sorter(3, "Which emergency?", ["Intussusception", "Malrotation", "Torsion", "Appendicitis"], [["Screaming spells, redcurrant jelly stool", "Intussusception", ""], ["Bilious vomiting in a baby", "Malrotation", ""], ["Boy with lower abdominal pain and tender testis", "Torsion", ""], ["Pain moving to the right iliac fossa", "Appendicitis", ""]], "Match each, then press next."),
 trap([["Loperamide for toddler diarrhoea", "Trap", "No antidiarrhoeals"], ["ORS 50 ml/kg over 4 hours", "True", ""], ["Stop laxatives once stools soften", "Trap", "Continue, then wean"], ["Eat gluten for 6 weeks before coeliac tests", "True", ""]])])

topic(8, "rashes-infections.html", "Rashes and childhood infections", "Exanthems · Kawasaki · HSP · eczema", [
 intro(8, "Rashes", ["The <b>exanthems</b>", "<b>Kawasaki</b> disease", "<b>HSP</b> and non-blanching rashes", "<b>Eczema</b> treatment"]),
 sorter(1, "Which exanthem?", ["Measles", "Roseola", "Parvovirus", "Hand, foot and mouth", "Rubella"], [
   ["Koplik spots", "Measles", ""], ["Rash after 3–5 days of fever", "Roseola", ""], ["Slapped cheeks", "Parvovirus", ""], ["Vesicles on palms and soles", "Hand, foot and mouth", ""], ["Post-auricular nodes", "Rubella", ""]], "Match each, then press next."),
 cards(2, "Serious rashes", [("Kawasaki", ["Fever 5 days + CRASH; IVIG and aspirin"]), ("HSP", ["Palpable purpura; urine and BP for 6 months"], "teal"), ("Meningococcal", ["Non-blanching + fever: BenPen, 999"]), ("Leukaemia", ["Petechiae + pallor: urgent"], "red")]),
 cards(3, "Eczema", [("Always", ["Lots of emollient"]), ("Mild flare", ["Hydrocortisone 1%"], "teal"), ("Moderate flare", ["Clobetasone butyrate"]), ("Herpeticum", ["Same day; aciclovir"], "red")]),
 trap([["Ibuprofen is fine in chickenpox", "Trap", "Avoid NSAIDs"], ["HSP platelets are normal", "True", ""], ["Potent steroids on a baby's face", "Trap", "No"], ["Kawasaki risks coronary aneurysm", "True", ""]])])

topic(9, "cancer-headache-gu.html", "Childhood cancer red flags, headaches and genitourinary problems", "NG12 · HeadSmart · testes · enuresis", [
 intro(9, "Red flags and boys' problems", ["<b>NG12</b> for children", "<b>Headache</b> red flags", "<b>Testes</b>, hernias and foreskins", "<b>Bedwetting</b>"]),
 sorter(1, "How fast?", ["Immediate", "Very urgent (48 h)", "Urgent"], [["Petechiae and hepatosplenomegaly", "Immediate", ""], ["Abdominal mass", "Very urgent (48 h)", ""], ["Absent red reflex", "Urgent", ""], ["Unexplained bone pain: X-ray", "Very urgent (48 h)", ""]], "Match each, then press next."),
 cards(2, "Headache red flags", [("Timing", ["Wakes from sleep, worse on waking"]), ("Vomiting", ["Morning or persistent"], "teal"), ("Eyes", ["Squint, papilloedema, visual change"]), ("Behaviour", ["Change, ataxia, regression"], "red")]),
 sorter(3, "Refer or reassure?", ["Refer", "Reassure"], [["Undescended testis at 3 months", "Refer", ""], ["Ballooning foreskin, good stream", "Reassure", ""], ["Hypospadias", "Refer", ""], ["Hydrocele in a newborn", "Reassure", ""], ["Inguinal hernia in a baby", "Refer", ""]], "Sort each, then press next."),
 trap([["Circumcise a baby with hypospadias", "Trap", "Never before repair"], ["Enuresis alarm is first line", "True", ""], ["Wait for ultrasound in suspected torsion", "Trap", "Surgery within 6 h"], ["Leukaemia is the commonest childhood cancer", "True", ""]])])

topic(10, "young-people.html", "Young people: confidentiality, sexual health and mental health", "Fraser · NG134 · NG225 · MEED", [
 intro(10, "Young people", ["<b>Gillick</b> and <b>Fraser</b>", "<b>Confidentiality</b> and the under-13 rule", "<b>Depression</b> and self-harm", "<b>Eating disorders</b>"]),
 cards(1, "Consent", [("Gillick", ["Understanding and maturity for treatment"]), ("Fraser", ["Contraception without parents"], "teal"), ("16–17", ["Presumed capacity"]), ("Under 13", ["Always safeguarding"], "red")]),
 sorter(2, "First step?", ["Watchful waiting", "CAMHS referral", "Same-day medical review"], [["Mild low mood, 3 weeks", "Watchful waiting", ""], ["Moderate–severe depression", "CAMHS referral", ""], ["Rapid weight loss, dizzy, slow pulse", "Same-day medical review", ""]], "Match each, then press next."),
 cards(3, "The consultation", [("HEEADSSS", ["Home, education, eating, activities, drugs, sex, suicide, safety"]), ("Confidentiality", ["Explain limits at the start"], "teal"), ("Self-harm", ["No risk scales; psychosocial assessment"]), ("Medication", ["Fluoxetine with therapy"], "red")]),
 trap([["Asking about suicide plants the idea", "Trap", "It doesn't"], ["Fraser is for contraception", "True", ""], ["Use a risk score to decide referral after self-harm", "Trap", "NICE says no"], ["SCOFF screens for eating disorders", "True", ""]])])

L = [(n, SPEC[n]["title"], SPEC[n]["sources"]) for n in range(1, 11)]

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
        h = h.replace(f'tag:"TOPIC {spec["num"]}"', f'tag:"CHILDREN {spec["num"]:02d}"')
        open(out, "w").write(h)
        print("built", out)
    Y = json.load(open("tools/yield.json"))["children"]
    rows = ",".join(json.dumps([t, s, SPEC[n]["file"].split("/")[1], Y[str(n)]], ensure_ascii=False) for n, t, s in L)
    js = open("lessons.js").read()
    js = re.sub(r'(\{id:"children",[^\n]*lessons:\[)\n[^\n]*\]\}', lambda m: m.group(1) + "\n  " + rows + "]}", js, count=1)
    open("lessons.js", "w").write(js)
