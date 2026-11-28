"""Core Evidence and Learning for General Practice lessons (topics 1–8).
Questions come from the guide's topic files (/home/claude/af/evNN.py). Run from the site root:
python3 tools/ev_lessons.py [topic numbers]"""
import sys, re, importlib, json
sys.path.insert(0, "tools"); sys.path.insert(0, "/home/claude/af")
from make_lesson import build

COMMON = dict(cat_name="Evidence and Learning", guide="Core Evidence and Learning for General Practice",
              pdf="Core_Evidence_and_Learning_for_General_Practice.pdf")
TAG = {1: "STEP 1 · THE IDEA", 2: "STEP 2 · THE DETAIL", 3: "STEP 3 · IN PRACTICE", 4: "STEP 4 · TRAPS AND AKT FACTS"}
TRAP = ["True", "Trap"]
plain = lambda s: re.sub(r"<[^>]+>", "", s).replace("&amp;", "and").replace("&lt;", "under ").replace("&gt;", "over ")

def qs(n):
    T = importlib.import_module(f"ev{n:02d}")
    return [{"s": q[0], "o": q[1], "a": "ABCDE".index(a[0]), "e": a[1].rstrip(".") + ". " + a[2]} for q, a in zip(T.Q, T.A)]

def recap(n, last):
    T = importlib.import_module(f"ev{n:02d}")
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
    SPEC[n] = dict(COMMON, file="evidence/" + file, num=n, title=title, sources=sources, qs=qs(n),
                   scenes=scenes + [dict(kind="quiz"), recap(n, f"That's evidence and learning topic {n}.")])


topic(1, "evidence-based-practice.html", "Evidence-based practice: asking and finding answers", "Sackett 1996 · 6S pyramid · information mastery", [
 intro(1, "Evidence-based practice", ["The <b>definition</b> and three parts", "The <b>5 As</b> and <b>PICO</b>", "The <b>6S</b> pyramid", "<b>POEMs</b> versus DOEs"]),
 cards(1, "The 5 As", [("Ask", ["A focused PICO question"]), ("Acquire", ["Best evidence"], "teal"), ("Appraise", ["Valid, results, relevant"]), ("Apply, assess", ["With the patient, then review"], "red")]),
 cards(2, "What matters", [("POEMs", ["Death, stroke, symptoms"]), ("DOEs", ["BP, HbA1c, cholesterol"], "teal"), ("6S top", ["Decision support systems"]), ("Usefulness", ["Relevance × validity ÷ work"], "red")]),
 sorter(3, "POEM or DOE?", ["POEM", "DOE"], [["Hip fracture", "POEM", ""], ["Bone density", "DOE", ""], ["Stroke", "POEM", ""], ["HbA1c", "DOE", ""], ["Quality of life", "POEM", ""]], "Sort each, then press next."),
 trap([["EBP is research evidence alone", "Trap", "Plus expertise and values"], ["The 5 As end with Assess", "True", ""], ["Systematic reviews top the 6S pyramid", "Trap", "Systems"], ["PICO: C is comparison", "True", ""]])])

topic(2, "grade-guidelines.html", "Levels of evidence, GRADE and how guidelines are made", "GRADE · NICE manual · AGREE II", [
 intro(2, "Evidence levels and guidelines", ["The <b>hierarchy</b>", "<b>GRADE</b> levels", "What rates evidence <b>down or up</b>", "NICE <b>wording</b> and TAs"]),
 cards(1, "GRADE", [("Levels", ["High, moderate, low, very low"]), ("Start", ["RCTs high", "Observational low"], "teal"), ("Rate down", ["Bias, inconsistency, indirectness, imprecision, publication bias"]), ("Rate up", ["Large effect, dose–response"], "red")]),
 cards(2, "NICE", [("Must", ["Legal duty"]), ("Offer", ["Strong"], "teal"), ("Consider", ["Weaker"]), ("TA", ["Fund within 3 months"], "red")]),
 sorter(3, "Which GRADE domain?", ["Inconsistency", "Imprecision", "Indirectness", "Risk of bias"], [
   ["Trials disagree", "Inconsistency", ""], ["Wide confidence interval", "Imprecision", ""], ["Young adults, applied to frail elderly", "Indirectness", ""], ["No blinding", "Risk of bias", ""]], "Match each, then press next."),
 trap([["Best prognosis design is an RCT", "Trap", "Cohort"], ["“Consider” is weaker than “offer”", "True", ""], ["NICE guidelines are legally binding", "Trap", "TAs carry funding"], ["AGREE II appraises guidelines", "True", ""]])])

topic(3, "appraisal-checklists.html", "Critical appraisal tools and reporting checklists", "EQUATOR · CASP · RoB 2 · QUADAS-2", [
 intro(3, "Appraisal and checklists", ["Three <b>appraisal questions</b>", "Matching <b>checklists</b> to studies", "<b>Risk-of-bias</b> tools", "<b>Integrity</b> problems"]),
 sorter(1, "Which checklist?", ["CONSORT", "PRISMA", "STROBE", "STARD", "CHEERS"], [
   ["RCT", "CONSORT", ""], ["Meta-analysis", "PRISMA", ""], ["Cohort study", "STROBE", ""], ["Diagnostic accuracy", "STARD", ""], ["Economic evaluation", "CHEERS", ""]], "Match each, then press next."),
 cards(2, "Appraisal tools", [("RoB 2", ["Randomised trials"]), ("QUADAS-2", ["Diagnostic studies"], "teal"), ("AMSTAR 2", ["Systematic reviews"]), ("CASP", ["Journal club checklists"], "red")]),
 cards(3, "Three questions", [("Valid?", ["Design and bias"]), ("Results?", ["Size and precision"], "teal"), ("Applicable?", ["My patients, outcomes, harms"]), ("Integrity", ["Registration, no outcome switching"], "red")]),
 trap([["CONSORT is a quality score", "Trap", "Reporting checklist"], ["TRIPOD is for prediction models", "True", ""], ["Asymmetric funnel plot suggests publication bias", "True", ""], ["Judge results before validity", "Trap", "Validity first"]])])

topic(4, "using-evidence-wisely.html", "Using evidence wisely: implementation, overdiagnosis and conflicts of interest", "Morris 2011 · Choosing Wisely · ABPI Code", [
 intro(4, "Using evidence wisely", ["The <b>17-year</b> gap", "<b>Implementation</b> strategies", "<b>Overdiagnosis</b> and quaternary prevention", "<b>Conflicts of interest</b>"]),
 cards(1, "Closing the gap", [("Gap", ["About 17 years"]), ("Audit and feedback", ["Compare with peers"], "teal"), ("Prompts", ["Decision support"]), ("Decision aids", ["Shared choice"], "red")]),
 cards(2, "Too much medicine", [("Overdiagnosis", ["Correct but unhelpful diagnosis"]), ("Quaternary", ["Protect from overmedicalisation"], "teal"), ("Choosing Wisely", ["BRAN questions"]), ("Headlines", ["Ask for absolute risk"], "red")]),
 sorter(3, "Best response?", ["Decline", "Declare", "Absolute risk", "Explain overdiagnosis"], [
   ["Lavish dinner from a rep", "Decline", ""], ["You own shares in the service", "Declare", ""], ["“Doubles your risk” headline", "Absolute risk", ""], ["Request for a full-body scan", "Explain overdiagnosis", ""]], "Choose each, then press next."),
 trap([["Overdiagnosis means a wrong diagnosis", "Trap", "Correct but unhelpful"], ["PMCPA enforces the ABPI Code", "True", ""], ["Disclosure UK lists industry payments", "True", ""], ["Choosing Wisely UK came from NICE", "Trap", "AoMRC"]])])

topic(5, "research-ethics.html", "Research ethics, governance and consent", "Helsinki 2024 · HRA · CT regulations 2026", [
 intro(5, "Research ethics", ["The <b>codes</b>: Nuremberg, Helsinki", "<b>Research or audit</b>?", "Approvals: <b>HRA, REC, MHRA</b>", "Consent and <b>capacity</b>"]),
 cards(1, "The codes", [("Nuremberg 1947", ["Voluntary consent essential"]), ("Helsinki 1964", ["Revised October 2024"], "teal"), ("GCP", ["ICH E6(R3)"]), ("Equipoise", ["Genuine uncertainty"], "red")]),
 sorter(2, "Needs a REC?", ["Yes", "No"], [["Randomising two inhalers", "Yes", "Research"], ["Comparing care with NICE targets", "No", "Audit"], ["Describing a new service's results", "No", "Service evaluation"], ["Trial of a new drug", "Yes", "Plus MHRA"]], "Decide each, then press next."),
 cards(3, "Consent and integrity", [("Consent", ["Informed, written, can withdraw"]), ("No capacity", ["MCA ss30–34, consultee"], "teal"), ("Data", ["Section 251 via CAG"]), ("Misconduct", ["Fabricate, falsify, plagiarise"], "red")]),
 trap([["Audit needs ethics approval", "Trap", "No"], ["Drug trials need the MHRA", "True", ""], ["Withdrawal can affect NHS care", "Trap", "Never"], ["New trial regulations from 28 April 2026", "True", ""]])])

topic(6, "learning-theories.html", "How doctors learn: learning theories and assessment", "Knowles · Kolb · Miller · Dreyfus", [
 intro(6, "Learning theories", ["Who said what: <b>Knowles, Kolb, Vygotsky</b>", "<b>Miller's</b> pyramid", "Stages of <b>skill</b>", "<b>Assessment</b> basics"]),
 sorter(1, "Who said it?", ["Knowles", "Kolb", "Vygotsky", "Miller", "Dreyfus"], [
   ["Andragogy", "Knowles", ""], ["Experiential cycle", "Kolb", ""], ["Zone of proximal development", "Vygotsky", ""], ["Knows to does", "Miller", ""], ["Novice to expert", "Dreyfus", ""]], "Match each, then press next."),
 cards(2, "Miller and GP exams", [("Knows / knows how", ["AKT"]), ("Shows how", ["SCA"], "teal"), ("Does", ["WPBA"]), ("Bloom's top", ["Create"], "red")]),
 cards(3, "Assessment", [("Formative", ["For learning"]), ("Summative", ["Of learning"], "teal"), ("Valid", ["Measures the right thing"]), ("Reliable", ["Consistent"], "red")]),
 trap([["Kolb starts with reflection", "Trap", "Concrete experience"], ["Matching learning styles has strong evidence", "Trap", "Weak"], ["Conscious incompetence is a good time to teach", "True", ""], ["Miller's top level is “does”", "True", ""]])])

topic(7, "teaching-feedback.html", "Teaching methods, feedback and supervision", "Pendleton · SET-GO · Peyton · Tuckman", [
 intro(7, "Teaching and feedback", ["<b>Pendleton</b> and <b>SET-GO</b>", "The <b>one-minute preceptor</b>", "<b>Peyton</b> and SNAPPS", "<b>Tuckman</b>, Johari, PUNs and DENs"]),
 cards(1, "Feedback models", [("Pendleton", ["Learner first: good, then better"]), ("SET-GO", ["Saw, else, think, goal, offer"], "teal"), ("Good feedback", ["Timely, specific, behaviour"]), ("Always", ["An action plan"], "red")]),
 cards(2, "Teaching in clinic", [("1-minute preceptor", ["Get a commitment first"]), ("SNAPPS", ["Learner-led"], "teal"), ("Peyton", ["Demonstrate, deconstruct, comprehend, perform"]), ("Avoid", ["See one, do one, teach one"], "red")]),
 sorter(3, "Name the model", ["Tuckman", "Johari", "PUNs and DENs", "Peyton"], [
   ["Forming, storming, norming, performing", "Tuckman", ""], ["Open, blind, hidden, unknown", "Johari", ""], ["Patient's unmet needs show learning needs", "PUNs and DENs", ""], ["Four steps to teach a skill", "Peyton", ""]], "Match each, then press next."),
 trap([["Pendleton starts with the teacher", "Trap", "Learner"], ["Feedback shrinks the blind area", "True", ""], ["Peyton step 1 has commentary", "Trap", "Silent demonstration"], ["Storming is conflict", "True", ""]])])

topic(8, "reflection-appraisal.html", "Reflection, appraisal and lifelong learning", "Gibbs · Schön · GMC revalidation", [
 intro(8, "Reflection and appraisal", ["<b>Reflective</b> models", "<b>Revalidation</b> and appraisal", "Six types of <b>supporting information</b>", "<b>Burnout</b> and support"]),
 cards(1, "Reflection", [("Gibbs", ["Six stages, ends with action plan"]), ("Schön", ["In action, on action"], "teal"), ("Rolfe", ["What? So what? Now what?"]), ("2018 guidance", ["GMC won't ask for reflections"], "red")]),
 cards(2, "Revalidation", [("Cycle", ["Every 5 years"]), ("Appraisal", ["Every year"], "teal"), ("Recommends", ["Responsible officer"]), ("Feedback", ["Patients and colleagues once per cycle"], "red")]),
 sorter(3, "Supporting information?", ["Yes", "No"], [["Significant events", "Yes", ""], ["Annual income", "No", ""], ["Quality improvement", "Yes", ""], ["Compliments and complaints", "Yes", ""], ["List size", "No", ""]], "Sort each, then press next."),
 trap([["GPs need exactly 50 CPD credits", "Trap", "No fixed number"], ["Appraisal decides revalidation", "Trap", "RO recommends, GMC decides"], ["Depersonalisation is part of burnout", "True", ""], ["Anonymise reflections", "True", ""]])])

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
        h = h.replace(f'tag:"TOPIC {spec["num"]}"', f'tag:"EVIDENCE {spec["num"]:02d}"')
        open(out, "w").write(h)
        print("built", out)
    Y = json.load(open("tools/yield.json"))["evidence"]
    rows = ",".join(json.dumps([t, s, SPEC[n]["file"].split("/")[1], Y[str(n)]], ensure_ascii=False) for n, t, s in L)
    js = open("lessons.js").read()
    js = re.sub(r'(\{id:"evidence",[^\n]*lessons:\[)\n[^\n]*\]\}', lambda m: m.group(1) + "\n  " + rows + "]}", js, count=1)
    open("lessons.js", "w").write(js)
