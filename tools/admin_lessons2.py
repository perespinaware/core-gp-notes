"""Core Admin and Management lessons for topics 3–16 (topics 1–2 are in admin_lessons.py / hand-built).
Questions come from the guide's topic files (/home/claude/af/adminNN.py). Run from the site root:
python3 tools/admin_lessons2.py [topic numbers]"""
import sys, re, importlib
sys.path.insert(0, "tools"); sys.path.insert(0, "/home/claude/af")
from make_lesson import build

COMMON = dict(cat_name="Admin and Management", guide="Core Admin and Management for the GP AKT", pdf="Core_Admin_and_Management_for_the_GP_AKT.pdf")
TAG = {1: "STEP 1 · THE RULE", 2: "STEP 2 · WHO AND WHEN", 3: "STEP 3 · THE PROCESS", 4: "STEP 4 · TRAPS AND EXCEPTIONS"}
TRAP = ["True", "Trap"]
plain = lambda s: re.sub(r"<[^>]+>", "", s).replace("&amp;", "and").replace("&lt;", "under ").replace("&gt;", "over ")

def qs(n):
    T = importlib.import_module(f"admin{n:02d}")
    return [{"s": q[0], "o": q[1], "a": "ABCDE".index(a[0]), "e": a[1].rstrip(".") + ". " + a[2]} for q, a in zip(T.Q, T.A)]

def recap(n, last):
    T = importlib.import_module(f"admin{n:02d}")
    items = re.findall(r'<div style="background:[^"]+"><b>(.*?)</b>(.*?)</div>', T.PAGES[3])
    out = [(plain(a), plain(b), f"{plain(b)}: {plain(a)}.") for a, b in items]
    a, b, s = out[-1]; out[-1] = (a, b, s + " " + last)
    return dict(kind="recap", items=out)

def cards(ch, h, cs, grid="g2"):
    return dict(kind="cards", ch=ch, h=h, grid=grid, cards=cs, say=[f"{c[0]}. " + ". ".join(plain(x).rstrip(".") for x in c[1]) + "." for c in cs])

def sorter(ch, h, opts, data, say="Sort each one, then press next."):
    return dict(kind="sorter", ch=ch, h=h, opts=opts, data=data, say=say)

def picker(ch, h, q, opts, say):
    return dict(kind="picker", ch=ch, h=h, q=q, opts=opts, say=say)

def intro(n, title, items):
    return dict(kind="intro", h="What examiners test", items=items,
                say=[f"Admin topic {n}: {title.lower()}."] + [plain(i).rstrip(".") + "." for i in items])

SPEC = {}
def topic(n, file, title, sources, scenes):
    for sc in scenes:
        if sc.get("ch") in TAG: sc["tag"] = TAG[sc["ch"]]
    SPEC[n] = dict(COMMON, file="admin/" + file, num=n, title=title, sources=sources, qs=qs(n),
                   scenes=scenes + [dict(kind="quiz"), recap(n, f"That's admin topic {n}.")])

topic(3, "confidentiality-disclosure.html", "Confidentiality and disclosure", "GMC 2017 · FGM Act · Caldicott", [
 intro(3, "Confidentiality and disclosure", ["Three routes: <b>consent</b>, <b>law</b>, <b>public interest</b>", "<b>Statutory duties</b>: notifiable diseases, FGM", "<b>Police</b>, <b>DVLA</b>, relatives", "Disclose the <b>minimum</b> and record it"]),
 sorter(1, "Must, may or must not?", ["Must disclose", "May disclose", "Must not"], [
   ["Suspected measles", "Must disclose", "Notifiable"], ["15-year-old discloses FGM", "Must disclose", "Police, personally"],
   ["Patient with seizures still driving despite advice", "May disclose", "DVLA, public interest"], ["Police ask about a shoplifter, no consent", "Must not", ""],
   ["Wife asks for husband's diagnosis", "Must not", "Need his consent"]], "Sort each request, then press next."),
 cards(2, "Statutory duties", [("Notifiable disease", ["On <b>suspicion</b>", "Within 3 days; phone if urgent"], "red"), ("FGM under 18", ["<b>Personal</b> duty", "Police via 101"]),
   ("Knife or gun wound", ["Tell the police quickly"]), ("Abortion", ["HSA4 to CMO within 14 days"], "teal")]),
 picker(3, "Patient driving against advice", "Which step?", [
   ("a", "Step 1", "Advise", "Explain the duty to tell the DVLA; record it", "teal"), ("b", "Step 2", "Persuade", "If they keep driving, try again"),
   ("c", "Step 3", "Disclose", "To the DVLA medical adviser; tell the patient", "red")],
   [("a", "First, advise and document."), ("b", "If they still drive, try to persuade them."), ("c", "Finally, tell the DVLA medical adviser, letting the patient know."), (None, "Press next.")]),
 sorter(4, "True, or exam trap?", TRAP, [["The police have a general right to records", "Trap", ""], ["Confidentiality continues after death", "True", ""],
   ["Chlamydia is notifiable", "Trap", ""], ["There are eight Caldicott principles", "True", ""]])])

topic(4, "death-certification.html", "Death certification, the coroner and cremation", "2024 reforms · medical examiners", [
 intro(4, "Death certification, the coroner and cremation", ["Any doctor who attended <b>in life</b> can write the MCCD", "<b>Medical examiner</b> reviews every non-coronial death", "Which deaths go to the <b>coroner</b>", "<b>Cremation 4</b> has gone"]),
 cards(1, "The new system", [("Attending practitioner", ["Saw the patient <b>at any time</b> in life"]), ("Medical examiner", ["Scrutinises, <b>speaks to family</b>"], "teal"),
   ("Registrar", ["Within <b>5 days</b>"]), ("Gone", ["The 28-day rule", "Form Cremation 4"], "red")]),
 sorter(2, "Coroner or medical examiner?", ["Coroner", "Medical examiner"], [
   ["Pneumonia 3 weeks after a hip fracture from a fall", "Coroner", "Injury"], ["Expected death from lung cancer, GP saw her 3 months ago", "Medical examiner", "No 28-day rule"],
   ["Mesothelioma in a former shipyard worker", "Coroner", "Industrial disease"], ["Death while detained under section 3", "Coroner", "State detention"],
   ["Heart failure death, DoLS in place", "Medical examiner", "DoLS isn't state detention"]], "Where does each death go? Then press next."),
 cards(3, "Practical points", [("Pacemaker", ["List on the MCCD", "Removed before cremation"], "red"), ("Stillbirth", ["24 weeks+: doctor or midwife certificate"]),
   ("Organ donation", ["Opt-out since 2020"]), ("Unsure?", ["Ask the medical examiner or coroner"], "teal")]),
 sorter(4, "True, or exam trap?", TRAP, [["A GP who hasn't seen a patient for 6 weeks can't certify", "Trap", "Attended in life is enough"], ["Nurses can verify death", "True", ""],
   ["The medical examiner speaks to the bereaved", "True", ""], ["The GP decides on a post-mortem", "Trap", "The coroner does"]])])

topic(5, "fitness-to-drive.html", "Fitness to drive and the DVLA", "DVLA medical standards · GMC", [
 intro(5, "Fitness to drive and the DVLA", ["<b>Seizures</b>: 6 and 12 months", "<b>TIA</b> 1 month; <b>PCI</b> 1 week", "<b>Insulin</b>: hypo rules, five to drive", "The <b>patient</b> tells the DVLA"]),
 sorter(1, "How long off? (Group 1)", ["1 week", "1 month", "6 months", "12 months"], [
   ["First unprovoked seizure, normal tests", "6 months", "Tell DVLA"], ["TIA, fully recovered", "1 month", "No need to tell DVLA"],
   ["ACS treated by angioplasty, good LV", "1 week", ""], ["Epilepsy: must be seizure-free for", "12 months", ""], ["Unexplained blackout, no cause found", "6 months", ""]], "Choose the period, then press next."),
 cards(2, "Diabetes and sleep", [("Insulin", ["Tell the DVLA", "Glucose within 2 h before driving"]), ("Severe hypos", ["More than 1 awake in 12 months: stop, tell DVLA"], "red"),
   ("Five to drive", ["Above 5 mmol/L", "4 or below: don't drive"], "teal"), ("OSA with sleepiness", ["Stop until controlled; tell DVLA"])]),
 picker(3, "Group 1 vs Group 2", "First unprovoked seizure in a…", [("car", "Car driver", "6 months", "Group 1", "teal"), ("bus", "Bus or lorry driver", "5 years", "Group 2", "red")],
   [("car", "A car driver stops for six months."), ("bus", "A bus or lorry driver stops for five years: Group 2 is much stricter."), (None, "Press next.")]),
 sorter(4, "True, or exam trap?", TRAP, [["A simple faint needs DVLA notification", "Trap", "No restriction"], ["The licence holder must tell the DVLA", "True", ""],
   ["Stop driving during antiepileptic withdrawal and 6 months after", "True", ""], ["Tablet-treated diabetes always needs notification", "Trap", ""]])])

topic(6, "fit-notes-certificates.html", "Fit notes, certificates and benefits", "DWP fit note guidance · SSP 2026", [
 intro(6, "Fit notes, certificates and benefits", ["<b>Fit notes</b> after 7 days", "<b>Five professions</b> can issue them", "<b>SR1</b>, <b>MATB1</b>, what's free", "<b>SSP</b> from day one (April 2026)"]),
 cards(1, "The fit note", [("When", ["After <b>7 days</b> (self-certify before)"]), ("Who", ["Doctor, nurse, pharmacist, OT, physio"], "teal"),
   ("Options", ["Not fit", "<b>May be fit</b>: phased, hours, duties, adaptations"]), ("Never", ["No “fit for work” box"], "red")]),
 sorter(2, "Which form?", ["Fit note", "SR1", "MATB1", "Self-certify"], [
   ["Off work 12 days with back pain", "Fit note", ""], ["Off work 4 days with flu", "Self-certify", ""], ["Prognosis about 9 months, claiming benefits", "SR1", "12 months or less"],
   ["26 weeks pregnant, needs maternity pay evidence", "MATB1", ""]], "Choose the form, then press next."),
 sorter(3, "Free or chargeable?", ["Free", "Can charge"], [["Fit note after day 7", "Free", ""], ["SR1", "Free", ""], ["Fitness to travel letter", "Can charge", ""],
   ["Private note for day 3", "Can charge", ""], ["MATB1", "Free", ""]], "Sort each one, then press next."),
 sorter(4, "True, or exam trap?", TRAP, [["SSP now starts on day 4", "Trap", "Day 1 since April 2026"], ["Paramedics can issue fit notes", "Trap", ""],
   ["Attendance Allowance is for over state pension age", "True", ""], ["Patients can return before a fit note ends", "True", ""]])])

topic(7, "safeguarding.html", "Safeguarding children and adults", "Working Together 2023 · Care Act 2014", [
 intro(7, "Safeguarding children and adults", ["<b>Children Act</b> vs <b>Care Act</b>", "Categories of <b>abuse</b>", "<b>Who</b> to refer to, and when", "Sharing <b>without consent</b>"]),
 cards(1, "Two frameworks", [("Children", ["Children Acts 1989, 2004", "<b>Section 47</b>: significant harm"]), ("Adults at risk", ["Care Act 2014", "<b>Section 42</b> enquiry", "Care and support needs"], "teal"),
   ("Consent", ["Child at risk: not needed"], "red"), ("Adult with capacity", ["Respect wishes unless others at risk or crime"])]),
 sorter(2, "Who do you contact?", ["Children's social care", "MARAC", "LADO", "Police 101"], [
   ["4-month-old with unexplained bruise", "Children's social care", "Plus same-day paediatrics"], ["DASH score 16", "MARAC", ""],
   ["Youth worker grooming concerns", "LADO", ""], ["FGM disclosed by a 14-year-old", "Police 101", "Personal duty"]], "Choose the route, then press next."),
 cards(3, "Red flags", [("Non-mobile baby bruise", ["Refer the same day"], "red"), ("Under 13 and sexually active", ["Always refer"]),
   ("Was not brought", ["Possible neglect"]), ("Money going missing", ["Financial abuse of an adult"], "teal")]),
 sorter(4, "True, or exam trap?", TRAP, [["Parental consent is needed to refer", "Trap", ""], ["GPs need level 3 training", "True", ""],
   ["GDPR blocks safeguarding sharing", "Trap", ""], ["Adults must consent to NRM referral", "True", ""]])])

topic(8, "mental-health-act.html", "The Mental Health Act in practice", "MHA 1983 · MHA 2025", [
 intro(8, "The Mental Health Act in practice", ["<b>Sections 2, 3, 4</b>", "Holding powers <b>5(2)</b> and <b>5(4)</b>", "Police powers <b>135</b> and <b>136</b>", "<b>MHA 2025</b>: what will change"]),
 sorter(1, "Which section?", ["S2", "S3", "S4", "5(2)", "136"], [
   ["First psychosis, diagnosis unclear", "S2", "Assessment 28 days"], ["Known schizophrenia relapse, treatment plan clear", "S3", "6 months"],
   ["Emergency, only one doctor available", "S4", "72 h"], ["Informal inpatient trying to leave", "5(2)", "72 h"], ["Police find a man in crisis on a bridge", "136", "Public place"]], "Choose the section, then press next."),
 cards(2, "Who's who", [("AMHP", ["Usually applies"], "teal"), ("Two doctors", ["One section 12 approved", "One who knows the patient (often the GP)"]),
   ("Nearest relative", ["To become a chosen <b>nominated person</b> (2025 Act)"]), ("Not grounds", ["Alcohol or drug dependence alone"], "red")]),
 sorter(3, "MHA or MCA?", ["MHA", "MCA"], [["Psychotic and refusing admission", "MHA", ""], ["Dementia, lacks capacity for antibiotics", "MCA", ""],
   ["Detained patient refusing antipsychotic", "MHA", "Up to 3 months, then SOAD"], ["Learning disability, needs dental treatment, lacks capacity", "MCA", ""]], "Choose the law, then press next."),
 sorter(4, "True, or exam trap?", TRAP, [["Section 2 can be renewed", "Trap", "Use section 3"], ["Section 117 aftercare is free", "True", ""],
   ["5(2) can be used in A&E", "Trap", "Inpatients only"], ["Most 2025 Act changes aren't yet in force", "True", ""]])])

topic(9, "records-data-protection.html", "Medical records, reports and data protection", "UK GDPR · AHRA 1990 · AMRA 1988", [
 intro(9, "Medical records, reports and data protection", ["<b>Subject access</b>: 1 month, free", "<b>Deceased</b>: Access to Health Records Act", "<b>Reports</b>: 21 days to see first", "Withholding, correction, <b>breaches</b>"]),
 sorter(1, "Which law?", ["UK GDPR (SAR)", "AHRA 1990", "AMRA 1988"], [
   ["Patient wants her own records", "UK GDPR (SAR)", "1 month, free"], ["Widow wants her late husband's records", "AHRA 1990", ""],
   ["Insurer wants a GP report", "AMRA 1988", "21 days to see"], ["Solicitor with patient's consent", "UK GDPR (SAR)", ""]], "Choose the law, then press next."),
 cards(2, "Numbers", [("SAR", ["<b>1 month</b>; free"], "teal"), ("AMRA", ["<b>21 days</b> to arrange to see", "Copy kept <b>6 months</b>"]),
   ("Breach", ["ICO within <b>72 hours</b>"], "red"), ("GP records", ["Kept <b>10 years</b> after death"])]),
 sorter(3, "Disclose or withhold?", ["Disclose", "Withhold"], [["Letter from his sister about his drinking", "Withhold", "Third party, no consent"], ["Hospital discharge letter", "Disclose", ""],
   ["Entry likely to cause serious harm", "Withhold", ""], ["Locum's consultation notes", "Disclose", "Health professionals aren't third parties"]], "Sort each item, then press next."),
 sorter(4, "True, or exam trap?", TRAP, [["SARs cost £50", "Trap", "Free"], ["Clinical opinions are deleted on request", "Trap", "Add the patient's view"],
   ["The data opt-out stops direct care sharing", "Trap", "Only research and planning"], ["Patients needn't give a reason for a SAR", "True", ""]])])

topic(10, "gmc-revalidation.html", "GMC duties, revalidation and professional regulation", "GMP 2024 · GMC revalidation", [
 intro(10, "GMC duties, revalidation and professional regulation", ["<b>Good medical practice 2024</b>", "Annual <b>appraisal</b>, 5-yearly <b>revalidation</b>", "<b>Fitness to practise</b> outcomes", "Family, gifts, beliefs, <b>raising concerns</b>"]),
 cards(1, "GMP 2024", [("Domains", ["Knowledge and skills", "Patients and communication", "Colleagues, culture, safety", "Trust and professionalism"]),
   ("New emphasis", ["Bullying and harassment", "Inclusive culture", "Sustainability"], "teal"), ("PAs", ["GMC-regulated since Dec 2024"]), ("Family", ["Avoid treating", "CDs only in emergency"], "red")]),
 sorter(2, "Undertakings, conditions, suspension or erasure?", ["Undertakings", "Conditions", "Suspension", "Erasure"], [
   ["Agreed restrictions without a hearing", "Undertakings", ""], ["Restrictions imposed by a tribunal", "Conditions", ""],
   ["Off the register for up to 12 months", "Suspension", ""], ["Name removed", "Erasure", ""]], "Match each outcome, then press next."),
 cards(3, "Raising a concern", [("Immediate risk", ["Protect patients now"], "red"), ("Locally first", ["Partner, RO, Freedom to Speak Up"]),
   ("Escalate", ["GMC if local routes fail"]), ("Protected", ["Public Interest Disclosure Act"], "teal")]),
 sorter(4, "True, or exam trap?", TRAP, [["Revalidation is every 3 years", "Trap", "5"], ["The MPTS holds hearings", "True", ""],
   ["Conscientious objection applies in emergencies", "Trap", ""], ["Self-report criminal charges to the GMC", "True", ""]])])

topic(11, "complaints-claims-safety.html", "Complaints, claims and patient safety systems", "NHS Complaints Regs 2009 · PHSO · MHRA", [
 intro(11, "Complaints, claims and patient safety systems", ["<b>12 months</b> to complain", "<b>3 working days</b> to acknowledge", "<b>PHSO</b> next", "<b>Bolam</b>, limitation and Yellow Card"]),
 cards(1, "The complaints timetable", [("Complain", ["Within <b>12 months</b> of event or awareness"]), ("Acknowledge", ["<b>3 working days</b>"], "teal"),
   ("Where", ["Practice <b>or</b> ICB, not both"]), ("Escalate", ["<b>Ombudsman</b> (PHSO)"], "red")]),
 sorter(2, "Time limit", ["12 months", "3 years", "Until age 21"], [["Making an NHS complaint", "12 months", ""], ["Adult negligence claim", "3 years", ""],
   ["Claim for a birth injury", "Until age 21", ""]], "Match each limit, then press next."),
 cards(3, "Negligence and safety", [("Bolam", ["Responsible body of peers"]), ("Bolitho", ["Opinion must be logical"]),
   ("Yellow Card", ["All ▼ reactions", "All reactions in children"], "teal"), ("Apology", ["Not an admission of liability"], "red")]),
 sorter(4, "True, or exam trap?", TRAP, [["The CQC investigates individual complaints", "Trap", "PHSO"], ["An apology admits liability", "Trap", ""],
   ["NHS Resolution handles GP claims", "True", "CNSGP"], ["You can't remove a patient for complaining", "True", ""]])])

topic(12, "equality-access.html", "Equality, access and the doctor–patient relationship", "Equality Act 2010 · AIS · GMS regs", [
 intro(12, "Equality, access and the doctor–patient relationship", ["<b>Nine</b> protected characteristics", "<b>Reasonable adjustments</b> and the AIS", "<b>Registration</b> without ID", "<b>Removal</b> and the violent patient scheme"]),
 sorter(1, "Protected characteristic?", ["Protected", "Not protected"], [["Pregnancy and maternity", "Protected", ""], ["Socioeconomic status", "Not protected", ""],
   ["Gender reassignment", "Protected", ""], ["Smoking", "Not protected", ""], ["Religion or belief", "Protected", ""]], "Sort each one, then press next."),
 cards(2, "Access", [("Registration", ["No ID, address or immigration proof needed"], "teal"), ("Interpreters", ["Professional; never children"], "red"),
   ("LD", ["Annual health check from <b>14</b>"]), ("AIS", ["Identify, record, flag, share, meet"])]),
 picker(3, "Removing a patient", "Why?", [
   ("v", "Violence", "Immediate", "Police report; Special Allocation Scheme", "red"), ("b", "Breakdown", "8th day", "Warning in last 12 months", ""),
   ("c", "Complaint", "Not allowed", "Never a reason to remove", "teal")],
   [("v", "After violence reported to the police, removal is immediate and the patient goes to the Special Allocation Scheme."), ("b", "For a breakdown, a warning within twelve months is usually needed."), ("c", "Complaining is never grounds for removal."), (None, "Press next.")]),
 sorter(4, "True, or exam trap?", TRAP, [["Reasonable adjustments are anticipatory", "True", ""], ["Asylum seekers pay for GP care", "Trap", "Free"],
   ["A complaint justifies removal", "Trap", ""], ["Online-only booking may be indirect discrimination", "True", ""]])])

topic(13, "notifiable-infection-occupational.html", "Notifiable diseases, infection control and occupational health", "UKHSA · RIDDOR · Green Book", [
 intro(13, "Notifiable diseases, infection control and occupational health", ["Notify on <b>suspicion</b>", "<b>Needlestick</b> steps and PEP", "<b>Staff</b> immunity and <b>cold chain</b>", "<b>RIDDOR</b> and waste"]),
 sorter(1, "Notifiable?", ["Notifiable", "Not notifiable"], [["Scarlet fever", "Notifiable", ""], ["Chickenpox", "Not notifiable", ""], ["Measles", "Notifiable", ""],
   ["HIV", "Not notifiable", ""], ["Whooping cough", "Notifiable", ""]], "Sort each one, then press next."),
 cards(2, "Needlestick", [("First aid", ["Bleed, wash; don't scrub or suck"]), ("Report", ["Occupational health or A&E"], "teal"),
   ("HIV PEP", ["ASAP, up to <b>72 h</b>"], "red"), ("Hep B / C", ["Hep B: booster ± HBIG", "Hep C: no PEP"])]),
 sorter(3, "Which waste stream?", ["Yellow", "Orange", "Purple", "Tiger"], [["Cytotoxic sharps", "Purple", ""], ["Infectious dressings", "Orange", ""],
   ["Incontinence pads, non-infectious", "Tiger", ""], ["Medicinally contaminated waste", "Yellow", ""]], "Sort each item, then press next."),
 sorter(4, "True, or exam trap?", TRAP, [["Wait for lab confirmation before notifying", "Trap", ""], ["Vaccines stored at 2–8 °C", "True", ""],
   ["Over-7-day injuries are RIDDOR reportable", "True", ""], ["Hepatitis C has PEP", "Trap", ""]])])

topic(14, "nhs-structure.html", "NHS structure, commissioning and regulators", "Health and Care Act 2022 · Health Bill", [
 intro(14, "NHS structure, commissioning and regulators", ["<b>ICBs</b> commission; <b>PCNs</b> collaborate", "<b>Local authorities</b> run public health", "<b>NHS England</b> is being abolished", "Which <b>regulator</b> for which problem"]),
 sorter(1, "Who commissions it?", ["ICB", "Local authority"], [["GP contract", "ICB", ""], ["Stop smoking service", "Local authority", ""], ["Sexual health clinic", "Local authority", ""],
   ["Community nursing", "ICB", ""], ["NHS Health Check", "Local authority", ""]], "Sort each service, then press next."),
 sorter(2, "Which body?", ["CQC", "GMC", "MHRA", "UKHSA", "PHSO"], [["Inspects and rates practices", "CQC", ""], ["A doctor's fitness to practise", "GMC", ""],
   ["Faulty glucose meter", "MHRA", ""], ["Measles outbreak", "UKHSA", ""], ["Unresolved complaint", "PHSO", ""]], "Match each, then press next."),
 cards(3, "Key structures", [("ICS", ["ICB + ICP + providers"]), ("PCN", ["30,000–50,000 patients", "ARRS roles"], "teal"),
   ("NHS England", ["Being merged into DHSC"], "red"), ("CQC questions", ["Safe, effective, caring, responsive, well-led"])]),
 sorter(4, "True, or exam trap?", TRAP, [["PCNs hold the core GP contract", "Trap", ""], ["Continuing healthcare is means-tested", "Trap", ""],
   ["Patients have a right to NICE-approved drugs", "True", ""], ["Public health sits with local authorities", "True", ""]])])

topic(15, "end-of-life-ethics.html", "Ethics and the law at the end of life", "GMC 2022 · Tracey · Abortion Act", [
 intro(15, "Ethics and the law at the end of life", ["The <b>four principles</b> and double effect", "<b>Assisted dying</b>: still illegal", "<b>DNACPR</b> and Tracey", "<b>Abortion</b> and <b>organ donation</b> law"]),
 sorter(1, "Lawful or unlawful?", ["Lawful", "Unlawful"], [["Euthanasia", "Unlawful", ""], ["Withdrawing treatment not in best interests", "Lawful", ""],
   ["Assisting suicide", "Unlawful", "Bill fell April 2026"], ["Morphine for pain that may shorten life", "Lawful", "Double effect"], ["Respecting a capacitous refusal", "Lawful", ""]], "Sort each act, then press next."),
 cards(2, "DNACPR", [("Discuss", ["With the patient unless it would cause harm (Tracey)"], "red"), ("Demand?", ["Patients can't demand CPR"]),
   ("Refuse?", ["Yes, if capacitous or valid ADRT"], "teal"), ("Scope", ["CPR only; other treatment continues"])]),
 cards(3, "Abortion and donation", [("Abortion Act", ["Two doctors", "Ground C under 24 weeks"]), ("Notify", ["HSA4 within 14 days"], "teal"),
   ("Home EMA", ["Up to 9+6 weeks"]), ("Organ donation", ["Opt-out since May 2020"], "red")]),
 sorter(4, "True, or exam trap?", TRAP, [["Withholding and withdrawing differ in law", "Trap", ""], ["Families can demand CPR", "Trap", ""],
   ["An advance decision can refuse life-sustaining treatment", "True", "If valid"], ["CANH withdrawal always needs court", "Trap", "Re Y 2018"]])])

topic(16, "leadership-digital-sustainability.html", "Leadership, digital practice and sustainability", "Greener NHS · DSPT · DCB0160", [
 intro(16, "Leadership, digital practice and sustainability", ["Net zero <b>2040</b> and <b>2045</b>", "<b>Inhalers</b>: the biggest GP lever", "<b>Cyber security</b> and AI scribes", "<b>Teams</b> and <b>change</b>"]),
 cards(1, "Greener NHS", [("2040", ["Direct emissions net zero"], "teal"), ("2045", ["Including supply chain"]),
   ("Inhalers", ["pMDI → DPI where clinically right"], "red"), ("Duty", ["Statutory since 2022"])]),
 sorter(2, "Which standard or tool?", ["DSPT", "DCB0160", "SNOMED CT", "Cyber Essentials"], [
   ["Annual data security self-assessment", "DSPT", ""], ["Safely deploying new clinical software", "DCB0160", ""],
   ["Coding in GP records", "SNOMED CT", ""], ["Basic cyber security certification", "Cyber Essentials", ""]], "Match each, then press next."),
 sorter(3, "Which Tuckman stage?", ["Forming", "Storming", "Norming", "Performing"], [["Polite and unsure", "Forming", ""], ["Arguments about roles", "Storming", ""],
   ["Agreed ways of working", "Norming", ""], ["Effective and self-directed", "Performing", ""]], "Name each stage, then press next."),
 sorter(4, "True, or exam trap?", TRAP, [["The AI supplier is responsible for the note", "Trap", "The clinician is"], ["Report phishing; don't click", "True", ""],
   ["Switch all inhalers regardless of control", "Trap", ""], ["Kotter starts with urgency", "True", ""]])])

if __name__ == "__main__":
    want = set(sys.argv[1:])
    CH = 'const CH=["Intro","1 The rule","2 Who and when","3 The process","4 Traps","5 Quiz","Recap"];'
    for n, spec in SPEC.items():
        if want and str(n) not in want: continue
        order = {"intro": 0, "quiz": 5, "recap": 6}
        spec["scenes"].sort(key=lambda x: order.get(x["kind"], x.get("ch", 0)))
        out = build(spec, spec["file"])
        h = open(out).read()
        h = re.sub(r'const CH=\[[^\]]*\];', CH, h, count=1)
        h = h.replace(f'tag:"TOPIC {spec["num"]}"', f'tag:"ADMIN {spec["num"]:02d}"')
        open(out, "w").write(h)
        print("built", out)
