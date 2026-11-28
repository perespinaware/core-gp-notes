"""Core Equality, Diversity and Inclusion for General Practice lessons (topics 1–16).
Questions come from the guide's topic files (/home/claude/af/ediNN.py). Run from the site root:
python3 tools/edi_lessons.py [topic numbers]"""
import sys, re, importlib, json
sys.path.insert(0, "tools"); sys.path.insert(0, "/home/claude/af")
from make_lesson import build

COMMON = dict(cat_name="Equality and inclusion", guide="Core Equality, Diversity and Inclusion for General Practice",
              pdf="Core_Equality_Diversity_and_Inclusion_for_General_Practice.pdf")
TAG = {1: "STEP 1 · THE RULE", 2: "STEP 2 · THE EVIDENCE", 3: "STEP 3 · IN PRACTICE", 4: "STEP 4 · TRAPS AND AKT FACTS"}
TRAP = ["True", "Trap"]
plain = lambda s: re.sub(r"<[^>]+>", "", s).replace("&amp;", "and").replace("&lt;", "under ").replace("&gt;", "over ")

def qs(n):
    T = importlib.import_module(f"edi{n:02d}")
    return [{"s": q[0], "o": q[1], "a": "ABCDE".index(a[0]), "e": a[1].rstrip(".") + ". " + a[2]} for q, a in zip(T.Q, T.A)]

def recap(n, last):
    T = importlib.import_module(f"edi{n:02d}")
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
                say=[f"Equality topic {n}: {title.lower()}."] + [plain(i).rstrip(".") + "." for i in items])

def trap(data):
    return sorter(4, "True, or exam trap?", TRAP, data, "True, or a trap? Then press next.")

SPEC = {}
def topic(n, file, title, sources, scenes):
    for sc in scenes:
        if sc.get("ch") in TAG: sc["tag"] = TAG[sc["ch"]]
    SPEC[n] = dict(COMMON, file="equality/" + file, num=n, title=title, sources=sources, qs=qs(n),
                   scenes=scenes + [dict(kind="quiz"), recap(n, f"That's equality topic {n}.")])

topic(1, "equality-act.html", "The Equality Act 2010 and the protected characteristics", "Equality Act 2010 · EHRC 2026 code · UKSC 2025", [
 intro(1, "The Equality Act 2010", ["The <b>nine</b> protected characteristics", "The legal test for <b>disability</b>", "Which apply <b>outside work</b>", "The <b>public sector equality duty</b>"]),
 cards(1, "The nine characteristics", [("Personal", ["Age", "Disability", "Race", "Religion or belief"]), ("Sex and relationships", ["Sex (biological)", "Sexual orientation", "Gender reassignment"], "teal"),
   ("Life events", ["Pregnancy and maternity", "Marriage and civil partnership (work only)"]), ("Watch out", ["Age in services: over-18s only"], "red")]),
 cards(2, "Disability: the test", [("Impairment", ["Physical or mental"]), ("Substantial", ["More than minor or trivial"], "teal"), ("Long-term", ["12 months, or rest of life"]), ("Judged", ["Without treatment"], "red")]),
 sorter(3, "Which characteristic?", ["Race", "Disability", "Pregnancy and maternity", "Religion or belief", "Gender reassignment"], [
   ["Receptionist mocks a patient's nationality", "Race", ""], ["Breastfeeding mother asked to leave", "Pregnancy and maternity", ""],
   ["Refused registration for being Muslim", "Religion or belief", ""], ["Trans man refused registration", "Gender reassignment", ""], ["Well-controlled epilepsy", "Disability", "Judged without treatment"]], "Match each scenario, then press next."),
 trap([["Cancer counts as a disability from diagnosis", "True", ""], ["Marriage is protected for patients", "Trap", "Work only"], ["Alcohol addiction is a disability", "Trap", "Excluded"], ["The socio-economic duty applies in England", "Trap", "Scotland and Wales only"]])])

topic(2, "discrimination-adjustments.html", "Discrimination, harassment and reasonable adjustments", "Equality Act 2010 ss13–27", [
 intro(2, "Discrimination and adjustments", ["Six types of <b>prohibited conduct</b>", "Which can be <b>justified</b>", "Three kinds of <b>reasonable adjustment</b>", "Vicarious <b>liability</b>"]),
 sorter(1, "Which type?", ["Direct", "Indirect", "Arising from disability", "Victimisation", "Harassment"], [
   ["Refused because her son is autistic", "Direct", "By association"], ["Photo ID rule excludes asylum seekers", "Indirect", ""],
   ["Removed after seizure-related missed appointments", "Arising from disability", ""], ["Removed after a discrimination complaint", "Victimisation", ""], ["Repeated jokes about a wheelchair", "Harassment", ""]], "Name each type, then press next."),
 cards(2, "Reasonable adjustments", [("How things are done", ["Double appointments", "Text booking"]), ("Physical features", ["Ramps", "Ground-floor room"], "teal"),
   ("Auxiliary aids", ["BSL interpreter", "Hearing loop", "Easy read"]), ("Never", ["Charge the patient"], "red")]),
 cards(3, "When someone says “that's discrimination”", [("Listen", ["Acknowledge without defending"]), ("Meet the need", ["Fix it now"], "teal"), ("Investigate", ["Complaints process"]), ("Learn", ["Change the policy"], "red")]),
 trap([["Direct discrimination can be justified", "Trap", "Only age"], ["Indirect can be justified if proportionate", "True", ""], ["The services duty to adjust is anticipatory", "True", ""], ["Intention is needed for discrimination", "Trap", "Irrelevant"]])])

topic(3, "health-inequalities.html", "Health inequalities: causes, models and evidence", "Tudor Hart · Marmot · Black · IMD", [
 intro(3, "Health inequalities", ["The <b>authors and models</b>", "The <b>reports</b>", "The <b>social gradient</b>", "Measuring <b>deprivation</b>"]),
 sorter(1, "Who said it?", ["Tudor Hart", "Marmot", "Rose", "Dahlgren and Whitehead", "Crenshaw"], [
   ["Inverse care law", "Tudor Hart", "1971"], ["Proportionate universalism", "Marmot", "2010"], ["Prevention paradox", "Rose", ""],
   ["Rainbow model", "Dahlgren and Whitehead", "1991"], ["Intersectionality", "Crenshaw", "1989"]], "Match each idea, then press next."),
 cards(2, "The gaps in England", [("Life expectancy", ["About 10 years (men)", "About 8 years (women)"]), ("Healthy life expectancy", ["Nearly 20 years"], "teal"),
   ("Marmot 2020", ["Improvement had stalled"]), ("IMD", ["Seven domains, by small area"], "red")]),
 sorter(3, "Name the concept", ["Prevention paradox", "Proportionate universalism", "Inverse care law", "Social gradient"], [
   ["Most strokes from moderately raised BP", "Prevention paradox", ""], ["Health visiting for all, more for those in need", "Proportionate universalism", ""],
   ["Fewest GPs where illness is highest", "Inverse care law", ""], ["Health worsens at each step down", "Social gradient", ""]], "Name each one, then press next."),
 trap([["The inverse care law was Marmot's", "Trap", "Tudor Hart"], ["The gradient affects everyone, not just the poorest", "True", ""], ["IMD includes ethnicity", "Trap", "Seven domains, no ethnicity"], ["Black Report (1980) was about social class", "True", ""]])])

topic(4, "core20plus5-access.html", "Reducing inequalities in practice: Core20PLUS5 and fair access", "NHS England Core20PLUS5 · GP contract 2026/27", [
 intro(4, "Core20PLUS5 and fair access", ["What <b>Core20</b> and <b>PLUS</b> mean", "The adult and children's <b>five</b>", "Registration and <b>digital</b> access", "An equity <b>QI project</b>"]),
 cards(1, "Core20PLUS5", [("Core20", ["Most deprived 20% nationally"]), ("PLUS", ["Chosen locally by ICBs"], "teal"),
   ("Adult 5", ["Maternity, SMI, respiratory, cancer, hypertension"]), ("Children's 5", ["Asthma, diabetes, epilepsy, oral health, mental health"], "red")]),
 cards(2, "Fair access", [("Registration", ["No ID, address or status needed"]), ("Online", ["Open all core hours", "No capping"], "teal"), ("Parity", ["Phone and walk-in equal"]), ("Urgent", ["Same day"], "red")]),
 sorter(3, "Best response?", ["Do it", "Don't"], [["Register a homeless man at the practice address", "Do it", ""], ["Online-only booking after 10am", "Don't", "Keep parity"],
   ["Equality impact assessment before a new form", "Do it", ""], ["Ask patients to call back tomorrow", "Don't", "Contract breach"]], "Decide each, then press next."),
 trap([["Core20 is the most deprived 20% locally", "Trap", "Nationally"], ["Early cancer target: 75% at stage 1 or 2", "True", ""], ["ICBs have a legal inequalities duty", "True", "2022 Act"], ["SMI checks include spirometry", "Trap", "Six parts, no spirometry"]])])

topic(5, "ethnicity-clinical-practice.html", "Ethnicity in clinical practice", "NICE NG136 · NG203 · PH46 · PH38", [
 intro(5, "Ethnicity in clinical practice", ["<b>Blood pressure</b> drug choices", "Why <b>eGFR</b> isn't adjusted", "<b>BMI</b> and diabetes thresholds", "Skin signs and <b>oximeters</b>"]),
 cards(1, "Where ethnicity changes the rule", [("Hypertension", ["CCB first in Black patients", "Then an ARB"]), ("eGFR", ["No race adjustment"], "teal"),
   ("BMI", ["Overweight 23", "Obesity 27.5"]), ("Diabetes risk", ["From 25 in South Asian and Chinese adults"], "red")]),
 cards(2, "Examination and inherited conditions", [("Skin", ["Check palms, soles, conjunctivae"]), ("Oximeters", ["May read falsely high"], "teal"), ("Thalassaemia", ["Microcytosis, normal ferritin"]), ("G6PD", ["Avoid primaquine, nitrofurantoin"], "red")]),
 sorter(3, "What next?", ["CCB", "ARB", "Haemoglobinopathy screen", "Risk assessment now"], [
   ["Black man, 45, new hypertension", "CCB", ""], ["Black woman on amlodipine, still high", "ARB", ""],
   ["Hb 102, MCV 63, ferritin normal", "Haemoglobinopathy screen", ""], ["Indian man, 28, family history of diabetes", "Risk assessment now", ""]], "Choose each, then press next."),
 trap([["Adjust eGFR for Black patients", "Trap", "NG203: don't"], ["Waist-to-height 0.5 applies to all", "True", ""], ["Oximeters underestimate in darker skin", "Trap", "Overestimate"], ["Dark skin: vitamin D all year", "True", ""]])])

topic(6, "bias-racism-cultural-safety.html", "Bias, racism and cultural safety in the consultation", "Macpherson · Kleinman · MBRRACE · PCREF", [
 intro(6, "Bias and cultural safety", ["Types of <b>bias</b> and racism", "Where <b>outcomes differ</b>", "<b>Explanatory models</b> and LEARN", "When patients are <b>racist</b> to staff"]),
 sorter(1, "Name it", ["Institutional racism", "Explanatory model", "Cultural safety", "Diagnostic overshadowing"], [
   ["Organisation's collective failure (Macpherson)", "Institutional racism", ""], ["Patient's account of cause and meaning (Kleinman)", "Explanatory model", ""],
   ["Care judged safe by the patient", "Cultural safety", ""], ["Symptoms put down to a known label", "Diagnostic overshadowing", ""]], "Name each, then press next."),
 cards(2, "Where outcomes differ", [("Maternal deaths", ["Black women nearly 3×"]), ("Mental Health Act", ["Black people about 4×"], "teal"), ("Pain", ["Underestimated"]), ("PCREF", ["Race equality in mental health trusts"], "red")]),
 cards(3, "LEARN", [("Listen", ["To their view"]), ("Explain", ["Your view"], "teal"), ("Acknowledge", ["Differences"]), ("Recommend, negotiate", ["A shared plan"], "red")]),
 trap([["Change clinician because of a GP's race", "Trap", "Not accommodated"], ["Same-sex clinician for intimate care", "True", "Where possible"], ["“Non-compliant” explains the problem", "Trap", "Explore barriers"], ["Kleinman described explanatory models", "True", ""]])])

topic(7, "learning-disability-autism.html", "Learning disability and autism", "LeDeR 2024 · STOMP · Oliver McGowan code 2025", [
 intro(7, "Learning disability and autism", ["The <b>definition</b>", "Annual <b>health checks</b> from 14", "<b>LeDeR</b> and avoidable deaths", "<b>STOMP</b> and adjustments"]),
 cards(1, "Duties", [("Register", ["Learning disability register"]), ("Health check", ["From 14", "Health action plan"], "teal"), ("Training", ["Oliver McGowan, Health and Care Act 2022"]), ("Adjust", ["Flag, longer appointments"], "red")]),
 cards(2, "LeDeR 2024", [("Median age at death", ["62.8 years", "General: 81.8"]), ("Avoidable deaths", ["39%"], "teal"), ("Causes", ["Aspiration pneumonia", "Constipation", "Epilepsy"]), ("DNACPR", ["Never for learning disability alone"], "red")]),
 sorter(3, "What first?", ["Look for pain", "Thyroid tests", "STOMP review", "Notify LeDeR"], [
   ["New aggression in a man with learning disability", "Look for pain", ""], ["Down syndrome, weight gain, tired", "Thyroid tests", ""],
   ["Risperidone for 8 years, no psychosis", "STOMP review", ""], ["Death from aspiration pneumonia", "Notify LeDeR", ""]], "Choose each, then press next."),
 trap([["Health checks start at 18", "Trap", "14"], ["Dyslexia is a learning disability", "Trap", "Learning difficulty"], ["LeDeR includes autistic people", "True", "Since 2022"], ["Assume capacity", "True", ""]])])

topic(8, "sensory-disability-accessible-information.html", "Physical and sensory disability, and accessible information", "AIS 2025 · BSL Act 2022 · health literacy", [
 intro(8, "Accessible information", ["The <b>six AIS steps</b>", "The <b>social model</b>", "<b>Interpreting</b> rules", "<b>Health literacy</b>"]),
 cards(1, "Accessible Information Standard", [("1–3", ["Identify", "Record", "Flag"]), ("4–6", ["Share", "Meet", "Review (new 2025)"], "teal"), ("Scope", ["Disability and sensory loss"]), ("Not", ["Language alone"], "red")]),
 cards(2, "Models and literacy", [("Social model", ["Barriers disable people"]), ("Health literacy", ["About 4 in 10 struggle"], "teal"), ("Teach-back", ["Explain it back"]), ("Interpreters", ["Free; never children"], "red")]),
 sorter(3, "Best response?", ["BSL interpreter", "Email or audio", "Allow the dog in", "Teach-back"], [
   ["Deaf woman brings her 12-year-old to interpret", "BSL interpreter", ""], ["Blind man sent standard letters", "Email or audio", ""],
   ["Guide dog refused at reception", "Allow the dog in", ""], ["Nods along, can't explain the inhaler", "Teach-back", ""]], "Choose each, then press next."),
 trap([["GPs complete the CVI", "Trap", "Ophthalmologist"], ["Review is the new sixth step", "True", ""], ["Lip-reading is an adequate adjustment", "Trap", "Ask preferences"], ["BSL is a legal language since 2022", "True", ""]])])

topic(9, "sex-gender-trans-health.html", "Sex, gender identity and trans health", "UKSC 2025 · EHRC code 2026 · Cass 2024", [
 intro(9, "Sex, gender identity and trans health", ["The <b>law and terms</b>", "Changing the <b>record</b>", "<b>Screening</b> gaps", "Rules on <b>puberty blockers</b>"]),
 cards(1, "The law", [("Protected", ["Gender reassignment, no treatment needed"]), ("Sex", ["Biological (UKSC April 2025)"], "teal"), ("Services code", ["In force 5 August 2026"]), ("Blockers", ["Research only for under-18s"], "red")]),
 cards(2, "Records and screening", [("New NHS number", ["Usually on marker change"]), ("Trans men registered male", ["Arrange cervical screening"], "teal"), ("Trans women registered female", ["Arrange AAA screening"]), ("Ask", ["Which organs are present"], "red")]),
 sorter(3, "Best response?", ["Arrange screening", "Non-oestrogen contraception", "Assess for VTE", "Refer to NHS service"], [
   ["Trans man with a cervix, registered male", "Arrange screening", ""], ["Trans man on testosterone wants contraception", "Non-oestrogen contraception", ""],
   ["Trans woman on oestrogen, swollen calf", "Assess for VTE", ""], ["15-year-old asks for blockers", "Refer to NHS service", ""]], "Choose each, then press next."),
 trap([["A GRC is needed for protection", "Trap", "No"], ["Testosterone is contraceptive", "Trap", "Teratogenic, not contraceptive"], ["Gender incongruence is a mental disorder in ICD-11", "Trap", "Sexual health chapter"], ["Screening follows the recorded gender", "True", ""]])])

topic(10, "lgbtq-health.html", "Sexual orientation and LGBTQ+ health", "SOM standard · NICE NG60 · BHIVA PrEP", [
 intro(10, "LGBTQ+ health", ["Recording <b>orientation</b>", "<b>HIV testing</b> and PrEP", "<b>Vaccines</b> for GBMSM", "<b>Screening</b> myths"]),
 cards(1, "Prevention", [("PrEP", ["Sexual health services"]), ("HPV", ["GBMSM up to 45"], "teal"), ("HIV test", ["At registration if 2 per 1,000+"]), ("U = U", ["Undetectable = untransmittable"], "red")]),
 cards(2, "Risks to know", [("Mental health", ["Minority stress"]), ("Chemsex", ["GHB withdrawal can kill"], "teal"), ("Screening", ["WSW need smears"]), ("Older LGBTQ+", ["Isolation"], "red")]),
 sorter(3, "Inclusive or not?", ["Inclusive", "Assuming"], [["“Do you have sex with men, women or both?”", "Inclusive", ""], ["“How is your wife?”", "Assuming", ""],
   ["“Do you have a partner?”", "Inclusive", ""], ["“You're straight, aren't you?”", "Assuming", ""]], "Sort each, then press next."),
 trap([["Lesbian women don't need smears", "Trap", "They do"], ["PrEP is prescribed by GPs", "Trap", "Sexual health services"], ["Orientation recorded from 16, optional", "True", ""], ["Event-based PrEP suits vaginal sex", "Trap", "Not recommended"]])])

topic(11, "religion-belief-culture.html", "Religion, belief and culture in healthcare", "GMC beliefs 2020 · IDF-DAR · Green Book", [
 intro(11, "Religion, belief and culture", ["<b>Your</b> beliefs: GMC rules", "<b>Gelatin</b> in vaccines", "<b>Ramadan</b> and diabetes", "<b>Blood</b> refusal and burial"]),
 cards(1, "GMC personal beliefs", [("May object", ["Abortion, some fertility treatment"]), ("Must", ["Tell the patient", "Ensure access"], "teal"), ("Never", ["In an emergency"]), ("Don't", ["Judge or impose beliefs"], "red")]),
 cards(2, "Facts the AKT tests", [("Nasal flu", ["Porcine gelatin: offer injection"]), ("MMR", ["Priorix is gelatin-free"], "teal"), ("Break the fast", ["Under 3.9 or over 16.7"]), ("JW refusal", ["“Even if life is at risk”"], "red")]),
 sorter(3, "Best response?", ["Injectable flu vaccine", "Reduce suhoor dose", "Break the fast", "Respect the refusal"], [
   ["Parents decline nasal flu for gelatin", "Injectable flu vaccine", ""], ["On gliclazide, plans to fast", "Reduce suhoor dose", ""],
   ["Glucose 3.5 while fasting", "Break the fast", ""], ["Capacitous JW refuses transfusion", "Respect the refusal", ""]], "Choose each, then press next."),
 trap([["Checking glucose breaks the fast", "Trap", "It doesn't"], ["Metformin is low hypo risk", "True", ""], ["Conscientious objection allowed in emergencies", "Trap", "Never"], ["Medical examiners can prioritise burial", "True", ""]])])

topic(12, "migrants-refugees.html", "Migrants, refugees and asylum seekers", "Charging regulations 2015 · UKHSA migrant health guide", [
 intro(12, "Migrants and refugees", ["<b>Registration</b> rights", "<b>Charging</b> exemptions", "New-arrival <b>health checks</b>", "<b>Trafficking</b> and the NRM"]),
 cards(1, "Free for everyone", [("Primary care", ["GP and nurse"]), ("A&E", ["Until admitted"], "teal"), ("Infections", ["TB, HIV, STIs"]), ("Urgent care", ["Never withheld"], "red")]),
 cards(2, "New arrivals", [("Latent TB", ["16–35, within 5 years"]), ("Vaccines", ["No records: assume unimmunised"], "teal"), ("Eosinophilia", ["Strongyloides before steroids"]), ("Fever", ["Same-day malaria films"], "red")]),
 sorter(3, "Best response?", ["Register", "Same-day films", "Test strongyloides", "See her alone"], [
   ["Woman with no documents wants to register", "Register", ""], ["Fever 2 months after leaving Nigeria", "Same-day films", ""],
   ["Eosinophilia, needs prednisolone", "Test strongyloides", ""], ["Man speaks for her, bruises seen", "See her alone", "With interpreter"]], "Choose each, then press next."),
 trap([["Practices should check visas", "Trap", "Never"], ["Termination is in the family planning exemption", "Trap", "Not included"], ["Adult NRM referral needs consent", "True", ""], ["HC2 is applied for on HC1", "True", ""]])])

topic(13, "inclusion-health.html", "Inclusion health: homelessness, Travellers, sex workers and prison leavers", "NICE NG214 · Homelessness Reduction Act 2017", [
 intro(13, "Inclusion health", ["Who the <b>groups</b> are", "<b>Registration</b> and the duty to refer", "<b>Prison release</b> risk", "<b>Gypsy, Roma and Traveller</b> health"]),
 cards(1, "Key facts", [("Homeless deaths", ["Mid-40s"]), ("Tri-morbidity", ["Physical, mental, substance"], "teal"), ("GRT", ["Recognised ethnic groups"]), ("Prison release", ["Overdose risk first 2 weeks"], "red")]),
 cards(2, "Law", [("Register", ["Practice or hostel address"]), ("Duty to refer", ["A&E, hospitals, prisons"], "teal"), ("GP practices", ["Not named; refer with consent"]), ("Prison care", ["Equivalence"], "red")]),
 sorter(3, "Best response?", ["Naloxone", "Practice address", "Sputum for TB", "Walk-in slots"], [
   ["Leaving prison tomorrow, on methadone", "Naloxone", "Plus bridging and registration"], ["Rough sleeper wants to register", "Practice address", ""],
   ["Hostel resident, cough 6 weeks", "Sputum for TB", ""], ["Keeps missing booked appointments", "Walk-in slots", ""]], "Choose each, then press next."),
 trap([["GPs are named in the duty to refer", "Trap", "Not named"], ["Irish Travellers are protected under race", "True", ""], ["Remove patients who miss appointments", "Trap", "Adjust access"], ["Duty to refer needs consent", "True", ""]])])

topic(14, "age-carers-veterans.html", "Age, carers and armed forces veterans", "Care Act 2014 · Carer's Leave Act 2023 · Armed Forces Act 2021", [
 intro(14, "Age, carers and veterans", ["<b>Age</b> discrimination rules", "<b>Carers'</b> rights", "<b>Young carers</b>", "<b>Veterans'</b> NHS services"]),
 cards(1, "Age", [("Services", ["Adults 18+, since 2012"]), ("Lawful", ["Age-based screening"], "teal"), ("Unlawful", ["Treatment refused for age alone"]), ("Capacity", ["Never judged on age"], "red")]),
 cards(2, "Carers", [("Assessment", ["Care Act: regardless of finances"]), ("Leave", ["1 week unpaid, day one"], "teal"), ("Allowance", ["35 hours a week"]), ("Young carers", ["Needs assessment"], "red")]),
 sorter(3, "Which service?", ["Op COURAGE", "Op RESTORE", "Young carer's assessment", "Safeguarding"], [
   ["Veteran with nightmares and flashbacks", "Op COURAGE", ""], ["Veteran with complex service injury", "Op RESTORE", ""],
   ["Boy missing school to care for his mum", "Young carer's assessment", ""], ["Financial abuse of an older man", "Safeguarding", ""]], "Choose each, then press next."),
 trap([["Under-18s are protected from age discrimination in services", "Trap", "Adults only"], ["Carers are eligible for flu vaccine", "True", ""], ["Serving personnel see NHS GPs", "Trap", "Defence Medical Services"], ["Carer's leave is paid", "Trap", "Unpaid"]])])

topic(15, "womens-health-fgm.html", "Sex equity: women's health, maternity and FGM", "FGM Act 2003 · Serious Crime Act 2015 · MBRRACE", [
 intro(15, "Women's health and FGM", ["<b>FGM</b> types and law", "<b>Mandatory reporting</b>", "<b>MBRRACE</b> findings", "Menopause and <b>diagnostic delay</b>"]),
 cards(1, "FGM reporting", [("Who", ["Girls under 18"]), ("What", ["Known: told or seen"], "teal"), ("To whom", ["Police, 101, yourself"]), ("Adults", ["Record; protect daughters"], "red")]),
 cards(2, "Evidence", [("Maternal deaths", ["Black women nearly 3×"]), ("Leading cause", ["Thrombosis"], "teal"), ("Endometriosis", ["About 8 years to diagnosis"]), ("Menopause", ["Clinical diagnosis over 45"], "red")]),
 sorter(3, "Best response?", ["Report to police", "Assess daughters' risk", "Assess for PE", "Refer for endometriosis"], [
   ["Girl, 15, says she was cut aged 8", "Report to police", "Plus safeguarding"], ["Woman, 32, FGM, two young daughters", "Assess daughters' risk", ""],
   ["Black woman 10 days postpartum, breathless", "Assess for PE", ""], ["Painful periods for 8 years, normal scans", "Refer for endometriosis", ""]], "Choose each, then press next."),
 trap([["Adult FGM must be reported to police", "Trap", "Under 18 only"], ["Type 3 is infibulation", "True", ""], ["Need FSH to diagnose menopause at 48", "Trap", "Clinical"], ["You can delegate the FGM report", "Trap", "Report yourself"]])])

topic(16, "workplace-edi.html", "EDI in the workplace and in training", "GMP 2024 · Employment Rights Act 2025 · WRES · WDES", [
 intro(16, "EDI at work", ["<b>GMP 2024</b> duties", "The <b>sexual harassment</b> duty", "<b>WRES</b>, WDES and pay gaps", "<b>Differential attainment</b>"]),
 cards(1, "Duties", [("GMP 2024", ["Act on harassment"]), ("Oct 2024", ["Reasonable steps"], "teal"), ("30 Oct 2026", ["All reasonable steps", "Third-party liability"]), ("Charter", ["NHS Sexual Safety Charter"], "red")]),
 cards(2, "Standards and fairness", [("WRES", ["Race, 2015"]), ("WDES", ["Disability, 2019"], "teal"), ("BAPIO 2014", ["CSA lawful, gap needs action"]), ("Flexible work", ["Day-one request"], "red")]),
 sorter(3, "The 5 Ds of bystanding", ["Direct", "Distract", "Delegate", "Delay", "Document"], [
   ["“That comment isn't OK”", "Direct", ""], ["Interrupt with a question", "Distract", ""], ["Ask the senior partner to step in", "Delegate", ""],
   ["Check on her afterwards", "Delay", ""], ["Write down what happened", "Document", ""]], "Match each action, then press next."),
 trap([["Flexible working is an automatic right", "Trap", "Right to request"], ["Positive action tie-break is lawful", "True", ""], ["WRES applies to GMS practices", "Trap", "Standard Contract providers"], ["Gender pay gap reporting at 250+ staff", "True", ""]])])

L = [(n, SPEC[n]["title"], SPEC[n]["sources"]) for n in range(1, 17)]

if __name__ == "__main__":
    want = set(sys.argv[1:])
    CH = 'const CH=["Intro","1 The rule","2 The evidence","3 In practice","4 Traps","5 Quiz","Recap"];'
    for n, spec in SPEC.items():
        if want and str(n) not in want: continue
        order = {"intro": 0, "quiz": 5, "recap": 6}
        spec["scenes"].sort(key=lambda x: order.get(x["kind"], x.get("ch", 0)))
        out = build(spec, spec["file"])
        h = open(out).read()
        h = re.sub(r'const CH=\[[^\]]*\];', CH, h, count=1)
        h = h.replace(f'tag:"TOPIC {spec["num"]}"', f'tag:"EDI {spec["num"]:02d}"')
        open(out, "w").write(h)
        print("built", out)
    Y = json.load(open("tools/yield.json"))["equality"]
    rows = ",".join(json.dumps([t, s, SPEC[n]["file"].split("/")[1], Y[str(n)]], ensure_ascii=False) for n, t, s in L)
    js = open("lessons.js").read()
    js = re.sub(r'(\{id:"equality",[^\n]*lessons:\[)\n[^\n]*\]\}', lambda m: m.group(1) + "\n  " + rows + "]}", js, count=1)
    open("lessons.js", "w").write(js)
