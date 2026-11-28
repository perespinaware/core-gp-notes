"""Core Quality and Safety for General Practice lessons (topics 1–8).
Questions come from the guide's topic files (/home/claude/af/qsNN.py). Run from the site root:
python3 tools/qs_lessons.py [topic numbers]"""
import sys, re, importlib, json
sys.path.insert(0, "tools"); sys.path.insert(0, "/home/claude/af")
from make_lesson import build

COMMON = dict(cat_name="Quality and Safety", guide="Core Quality and Safety for General Practice",
              pdf="Core_Quality_and_Safety_for_General_Practice.pdf")
TAG = {1: "STEP 1 · THE IDEA", 2: "STEP 2 · THE DETAIL", 3: "STEP 3 · IN PRACTICE", 4: "STEP 4 · TRAPS AND AKT FACTS"}
TRAP = ["True", "Trap"]
plain = lambda s: re.sub(r"<[^>]+>", "", s).replace("&amp;", "and").replace("&lt;", "under ").replace("&gt;", "over ")

def qs(n):
    T = importlib.import_module(f"qs{n:02d}")
    return [{"s": q[0], "o": q[1], "a": "ABCDE".index(a[0]), "e": a[1].rstrip(".") + ". " + a[2]} for q, a in zip(T.Q, T.A)]

def recap(n, last):
    T = importlib.import_module(f"qs{n:02d}")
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
                say=[f"Evidence and Learning topic {n}: {title.lower()}."] + [plain(i).rstrip(".") + "." for i in items])

def trap(data):
    return sorter(4, "True, or exam trap?", TRAP, data, "True, or a trap? Then press next.")

SPEC = {}
def topic(n, file, title, sources, scenes):
    for sc in scenes:
        if sc.get("ch") in TAG: sc["tag"] = TAG[sc["ch"]]
    SPEC[n] = dict(COMMON, file="quality/" + file, num=n, title=title, sources=sources, qs=qs(n),
                   scenes=scenes + [dict(kind="quiz"), recap(n, f"That's quality and safety topic {n}.")])



topic(1, "continuity-of-care.html", "Continuity of care", "Haggerty 2003 · Pereira Gray 2018 · 2026/27 contract", [
 intro(1, "Continuity of care", ["The <b>three types</b>", "The <b>evidence</b> on mortality", "<b>Measuring</b> continuity", "The <b>2026/27</b> contract"]),
 sorter(1, "Which type?", ["Relational", "Informational", "Management"], [
   ["Same GP for 15 years", "Relational", ""], ["Summary care record in A&E", "Informational", ""], ["Shared care protocol", "Management", ""], ["Personal list", "Relational", ""]], "Sort each, then press next."),
 cards(2, "Evidence and measures", [("Mortality", ["Lower with continuity (2018 review)"]), ("UPC", ["Share of visits with usual GP"], "teal"), ("SLICC", ["St Leonard's Index"]), ("Trend", ["Falling in England"], "red")]),
 cards(3, "In practice", [("Identify", ["Risk-stratify cohorts"]), ("Organise", ["Personal lists, micro-teams"], "teal"), ("Book", ["Offer to wait for own GP"]), ("Measure", ["Feed back"], "red")]),
 trap([["A named GP means good continuity", "Trap", "Must actually see them"], ["Continuity linked to lower mortality", "True", ""], ["2026/27: PCNs prioritise cohorts", "True", ""], ["Informational = same doctor", "Trap", "That's relational"]])])

topic(2, "quality-frameworks-cqc.html", "What is quality? Frameworks, measures and the CQC", "Donabedian · IOM · Maxwell · CQC", [
 intro(2, "Quality frameworks", ["<b>Donabedian</b>", "<b>IOM</b> and <b>Maxwell</b>", "<b>Darzi</b>", "The <b>CQC</b>"]),
 sorter(1, "Structure, process or outcome?", ["Structure", "Process", "Outcome"], [
   ["Defibrillator on site", "Structure", ""], ["% with annual foot check", "Process", ""], ["Amputation rate", "Outcome", ""], ["GPs per 1,000 patients", "Structure", ""]], "Sort each, then press next."),
 cards(2, "Frameworks", [("IOM (6)", ["Safe, timely, effective, efficient, equitable, patient-centred"]), ("Maxwell (6)", ["Access, relevance, effectiveness, equity, acceptability, efficiency"], "teal"), ("Darzi (3)", ["Safety, effectiveness, experience"]), ("CQC", ["5 questions, 4 ratings"], "red")]),
 sorter(3, "Which CQC key question?", ["Safe", "Effective", "Caring", "Responsive", "Well-led"], [
   ["Vaccine fridge too warm", "Safe", ""], ["Reviews follow NICE", "Effective", ""], ["Kind, dignified care", "Caring", ""], ["Same-day urgent access", "Responsive", ""], ["Clear governance", "Well-led", ""]], "Match each, then press next."),
 trap([["Donabedian's third part is output", "Trap", "Outcome"], ["Duty of candour is regulation 20", "True", ""], ["CQC is dropping the key questions", "Trap", "They stay"], ["Gaming is a risk of targets", "True", ""]])])

topic(3, "patient-safety-science.html", "Patient safety science: human factors, error and just culture", "Reason · Hollnagel · LFPSE · PSIRF", [
 intro(3, "Patient safety science", ["<b>Reason's</b> error types", "The <b>Swiss cheese</b> model", "<b>Just culture</b> and Safety-II", "<b>LFPSE</b> and <b>PSIRF</b>"]),
 sorter(1, "Which error type?", ["Slip", "Lapse", "Mistake", "Violation"], [
   ["Wrong drug clicked in a list", "Slip", ""], ["Forgot to send a referral", "Lapse", ""], ["Used an outdated dose rule", "Mistake", ""], ["Skipped a check deliberately", "Violation", ""]], "Name each, then press next."),
 cards(2, "Safety thinking", [("Swiss cheese", ["Latent conditions + active failures"]), ("Just culture", ["Substitution test"], "teal"), ("Safety-II", ["Learn from what goes right"]), ("HALT", ["Hungry, angry, late, tired"], "red")]),
 cards(3, "National systems", [("LFPSE", ["Replaced NRLS"]), ("PSIRF", ["Learning-focused responses"], "teal"), ("Candour", ["Open with the patient"]), ("SEIPS", ["Systems review"], "red")]),
 trap([["Blame reduces repeat errors", "Trap", "Drives under-reporting"], ["Latent conditions sit in the system", "True", ""], ["PSIRF is about discipline", "Trap", "Learning"], ["SBAR structures handover", "True", ""]])])

topic(4, "diagnostic-error-results.html", "Diagnostic error, cognitive bias and test results", "Croskerry · Kahneman · MDO guidance", [
 intro(4, "Diagnostic error", ["<b>System 1 and 2</b>", "Named <b>biases</b>", "<b>Debiasing</b>", "<b>Test result</b> responsibility"]),
 sorter(1, "Name the bias", ["Anchoring", "Availability", "Premature closure", "Diagnosis momentum"], [
   ["Sticking with “gastritis” despite weight loss", "Anchoring", ""], ["Recent meningitis case drives referrals", "Availability", ""],
   ["Found a UTI, stopped looking", "Premature closure", ""], ["“Health anxiety” label carried forward", "Diagnosis momentum", ""]], "Name each, then press next."),
 cards(2, "Thinking", [("System 1", ["Fast, intuitive"]), ("System 2", ["Slow, analytical"], "teal"), ("Time-out", ["What else could it be?"]), ("Claims", ["Missed diagnosis leads"], "red")]),
 cards(3, "Test results", [("Requester", ["Responsible for follow-up"]), ("Patients", ["Know how to get results"], "teal"), ("Buddy", ["Covers absence"]), ("Hospital tests", ["Hospital tells patient"], "red")]),
 trap([["“No news is good news” is safe", "Trap", "Unsafe"], ["System 2 is slow and analytical", "True", ""], ["Ignore abnormal hospital results", "Trap", "Act if harm likely"], ["Experts rely mostly on System 1", "True", ""]])])

topic(5, "interface-shared-care.html", "The primary–secondary care interface: referrals, discharge and shared care", "NHS Standard Contract · NHS England 2018 · NICE NG5", [
 intro(5, "The interface", ["<b>Hospital duties</b>", "<b>Shared care</b> responsibility", "<b>Medicines reconciliation</b>", "<b>Cancer pathway</b> standards"]),
 cards(1, "Hospital duties", [("Discharge summary", ["Within 24 hours"]), ("Results", ["Hospital tells patient"], "teal"), ("Onward referral", ["No GP re-referral"]), ("Fit notes", ["Hospital issues"], "red")]),
 sorter(2, "Which list?", ["Red", "Amber", "Green"], [["Specialist-only biologic", "Red", ""], ["Methotrexate for RA", "Amber", "Shared care"], ["Ramipril", "Green", ""], ["Azathioprine", "Amber", ""]], "Sort each, then press next."),
 cards(3, "Key numbers", [("Reconcile", ["Within 1 week, before prescribing"]), ("FDS", ["28 days"], "teal"), ("Responsibility", ["Prescriber who signs"]), ("A&G", ["In 2026/27 contract"], "red")]),
 trap([["GPs must accept all shared care", "Trap", "Can decline"], ["Discharge summaries within 24 hours", "True", ""], ["GP must chase hospital results", "Trap", "Hospital's job"], ["FDS is 28 days", "True", ""]])])

topic(6, "prescribing-systems.html", "Safe prescribing systems: repeats, errors and reviews", "PRACtICe 2012 · PINCER · NICE NG5", [
 intro(6, "Prescribing systems", ["How common are <b>errors</b>?", "<b>PINCER</b>", "Safe <b>repeat</b> prescribing", "<b>Medication reviews</b>"]),
 cards(1, "PRACtICe (2012)", [("Items with error", ["1 in 20"]), ("Patients affected", ["1 in 8"], "teal"), ("Severe errors", ["1 in 550 items"]), ("PINCER", ["Pharmacist + IT searches"], "red")]),
 cards(2, "Repeat controls", [("Authorise", ["Prescriber only"]), ("Review date", ["And number of issues"], "teal"), ("Monitoring", ["Linked to repeat"]), ("eRD", ["Stable patients"], "red")]),
 sorter(3, "Best response?", ["Check level first", "Prescriber authorises", "SMR", "Yellow Card"], [
   ["Lithium level 9 months ago", "Check level first", ""], ["Receptionist adding a drug to repeat", "Prescriber authorises", ""],
   ["Care home resident on 14 drugs", "SMR", ""], ["Suspected adverse reaction", "Yellow Card", ""]], "Choose each, then press next."),
 trap([["1 in 20 items have an error", "True", ""], ["Signing in bulk is fine", "Trap", "Signer responsible"], ["eRD is for unstable patients", "Trap", "Stable"], ["Alert fatigue causes missed warnings", "True", ""]])])

topic(7, "qi-tools.html", "Quality improvement tools in practice", "Model for Improvement · IHI · SPC", [
 intro(7, "QI tools", ["The <b>Model for Improvement</b>", "<b>PDSA</b>", "<b>Run chart</b> rules and SPC", "The <b>toolkit</b>"]),
 cards(1, "Model for Improvement", [("Aim", ["What are we trying to accomplish?"]), ("Measures", ["How will we know?"], "teal"), ("Changes", ["What can we change?"]), ("PDSA", ["Plan, Do, Study, Act"], "red")]),
 cards(2, "Variation", [("Shift", ["6+ points one side"]), ("Trend", ["5+ points rising or falling"], "teal"), ("Common cause", ["Noise"]), ("Special cause", ["Signal: investigate"], "red")]),
 sorter(3, "Which tool?", ["Fishbone", "Pareto", "Process map", "Driver diagram"], [
   ["Group causes into categories", "Fishbone", ""], ["80/20 rule", "Pareto", ""], ["Draw each step to find delays", "Process map", ""], ["Link aim to change ideas", "Driver diagram", ""]], "Match each, then press next."),
 trap([["PDSA's S is Solve", "Trap", "Study"], ["Balancing measures catch side effects", "True", ""], ["One before-after number proves a change", "Trap", "Plot over time"], ["Six Sigma reduces variation", "True", ""]])])

topic(8, "teams-delegation.html", "Teams, delegation and safe workload", "GMC GMP 2024 · Leng 2025 · CNSGP", [
 intro(8, "Teams and delegation", ["GMC <b>delegation</b> rules", "<b>ARRS</b> roles and the <b>Leng</b> review", "<b>Indemnity</b>: CNSGP", "<b>Safe workload</b>"]),
 cards(1, "Delegation", [("Competent", ["Knowledge and skills"]), ("Informed", ["Enough patient information"], "teal"), ("Supervised", ["Escalation route"]), ("You remain", ["Responsible for the decision"], "red")]),
 cards(2, "Leng and indemnity", [("PAs", ["Now physician assistants"]), ("Not", ["Triage or undifferentiated patients"], "teal"), ("CNSGP", ["NHS negligence, from 2019"]), ("MDO", ["GMC, complaints, private"], "red")]),
 sorter(3, "Who covers it?", ["CNSGP", "MDO"], [["NHS clinical negligence claim", "CNSGP", ""], ["GMC hearing", "MDO", ""], ["Private medical report", "MDO", ""], ["Inquest support", "MDO", ""]], "Sort each, then press next."),
 trap([["Delegating transfers all responsibility", "Trap", "You keep the decision"], ["PAs can triage after Leng", "Trap", "No"], ["Psychological safety helps speaking up", "True", ""], ["About 25 contacts a day is a safe guide", "True", "BMA"]])])

L = [(n, SPEC[n]["title"], SPEC[n]["sources"]) for n in range(1, 9)]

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
        h = h.replace(f'tag:"TOPIC {spec["num"]}"', f'tag:"QUALITY {spec["num"]:02d}"')
        open(out, "w").write(h)
        print("built", out)
    Y = json.load(open("tools/yield.json"))["quality"]
    rows = ",".join(json.dumps([t, s, SPEC[n]["file"].split("/")[1], Y[str(n)]], ensure_ascii=False) for n, t, s in L)
    js = open("lessons.js").read()
    js = re.sub(r'(\{id:"quality",[^\n]*lessons:\[)\n[^\n]*\]\}', lambda m: m.group(1) + "\n  " + rows + "]}", js, count=1)
    open("lessons.js", "w").write(js)
