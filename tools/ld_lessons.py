"""Core Leadership and Management for General Practice lessons (topics 1–8).
Questions come from the guide's topic files (/home/claude/af/ldNN.py). Run from the site root:
python3 tools/ld_lessons.py [topic numbers]"""
import sys, re, importlib, json
sys.path.insert(0, "tools"); sys.path.insert(0, "/home/claude/af")
from make_lesson import build

COMMON = dict(cat_name="Leadership and Management", guide="Core Leadership and Management for General Practice",
              pdf="Core_Leadership_and_Management_for_General_Practice.pdf")
TAG = {1: "STEP 1 · THE IDEA", 2: "STEP 2 · THE DETAIL", 3: "STEP 3 · IN PRACTICE", 4: "STEP 4 · TRAPS AND AKT FACTS"}
TRAP = ["True", "Trap"]
plain = lambda s: re.sub(r"<[^>]+>", "", s).replace("&amp;", "and").replace("&lt;", "under ").replace("&gt;", "over ")

def qs(n):
    T = importlib.import_module(f"ld{n:02d}")
    return [{"s": q[0], "o": q[1], "a": "ABCDE".index(a[0]), "e": a[1].rstrip(".") + ". " + a[2]} for q, a in zip(T.Q, T.A)]

def recap(n, last):
    T = importlib.import_module(f"ld{n:02d}")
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
                say=[f"Leadership and Management topic {n}: {title.lower()}."] + [plain(i).rstrip(".") + "." for i in items])

def trap(data):
    return sorter(4, "True, or exam trap?", TRAP, data, "True, or a trap? Then press next.")

SPEC = {}
def topic(n, file, title, sources, scenes):
    for sc in scenes:
        if sc.get("ch") in TAG: sc["tag"] = TAG[sc["ch"]]
    SPEC[n] = dict(COMMON, file="leadership/" + file, num=n, title=title, sources=sources, qs=qs(n),
                   scenes=scenes + [dict(kind="quiz"), recap(n, f"That's leadership and management topic {n}.")])




topic(1, "leadership-styles.html", "Leadership: models, styles and frameworks", "Goleman · Hersey–Blanchard · HLM", [
 intro(1, "Leadership", ["<b>Goleman's</b> six styles", "<b>Transformational</b> and <b>situational</b>", "<b>Emotional intelligence</b>", "NHS <b>frameworks</b>"]),
 sorter(1, "Which Goleman style?", ["Coercive", "Authoritative", "Affiliative", "Democratic", "Coaching"], [
   ["“Everyone out now!”", "Coercive", ""], ["“Come with me”", "Authoritative", ""], ["“People come first”", "Affiliative", ""], ["“What do you think?”", "Democratic", ""], ["“Try this”", "Coaching", ""]], "Match each, then press next."),
 cards(2, "Theories", [("Transformational", ["Vision; Bass's four Is"]), ("Transactional", ["Rewards and sanctions"], "teal"), ("Situational", ["Direct → coach → support → delegate"]), ("Servant", ["Serve the team first"], "red")]),
 cards(3, "EI and frameworks", [("Emotional intelligence", ["Self-awareness, self-regulation, motivation, empathy, social skill"]), ("HLM", ["9 dimensions"], "teal"), ("MLCF", ["5 domains"]), ("Kotter", ["Leadership = change; management = complexity"], "red")]),
 trap([["Authoritative = authoritarian", "Trap", "Visionary"], ["Situational style matches the follower", "True", ""], ["Pacesetting suits every team", "Trap", "Exhausts others"], ["HLM has nine dimensions", "True", ""]])])

topic(2, "teams-motivation.html", "Teams and motivation", "Belbin · Adair · Herzberg · Lencioni", [
 intro(2, "Teams and motivation", ["<b>Belbin's</b> roles", "<b>Adair</b>", "<b>Herzberg</b>, Maslow, McGregor", "<b>Lencioni</b>"]),
 sorter(1, "Which Belbin role?", ["Plant", "Completer finisher", "Co-ordinator", "Implementer", "Shaper"], [
   ["Creative, misses details", "Plant", ""], ["Checks every error", "Completer finisher", ""], ["Calm chair, delegates", "Co-ordinator", ""], ["Turns ideas into plans", "Implementer", ""], ["Drives under pressure", "Shaper", ""]], "Match each, then press next."),
 sorter(2, "Hygiene or motivator?", ["Hygiene", "Motivator"], [["Pay", "Hygiene", ""], ["Recognition", "Motivator", ""], ["Working conditions", "Hygiene", ""], ["Responsibility", "Motivator", ""], ["Job security", "Hygiene", ""]], "Sort each, then press next."),
 cards(3, "Other models", [("Adair", ["Task, team, individual"]), ("Maslow", ["Self-actualisation at the top"], "teal"), ("McGregor", ["X: control; Y: self-motivated"]), ("Lencioni", ["Absence of trust at the base"], "red")]),
 trap([["Pay is a motivator (Herzberg)", "Trap", "Hygiene"], ["Belbin has nine roles", "True", ""], ["Theory Y = self-motivated", "True", ""], ["Lencioni's base is results", "Trap", "Trust"]])])

topic(3, "leading-change.html", "Leading change", "Lewin · Kotter · Rogers", [
 intro(3, "Leading change", ["<b>Lewin</b> and force field", "<b>Kotter's</b> eight steps", "<b>Rogers'</b> adopters", "<b>SWOT, PESTLE</b>, stakeholders"]),
 cards(1, "Models", [("Lewin", ["Unfreeze, change, refreeze"]), ("Kotter step 1", ["Create urgency"], "teal"), ("Kotter step 6", ["Short-term wins"]), ("Bridges", ["Ending, neutral zone, new beginning"], "red")]),
 sorter(2, "Rogers' share", ["2.5%", "13.5%", "34%", "16%"], [["Innovators", "2.5%", ""], ["Early adopters", "13.5%", ""], ["Early majority", "34%", ""], ["Laggards", "16%", ""]], "Match each, then press next."),
 sorter(3, "Power–interest grid", ["Manage closely", "Keep satisfied", "Keep informed", "Monitor"], [
   ["High power, high interest", "Manage closely", ""], ["High power, low interest", "Keep satisfied", ""], ["Low power, high interest", "Keep informed", ""], ["Low power, low interest", "Monitor", ""]], "Match each, then press next."),
 trap([["Kotter starts with vision", "Trap", "Urgency"], ["SWOT strengths are internal", "True", ""], ["PESTLE is internal", "Trap", "External"], ["Win early adopters first", "True", ""]])])

topic(4, "conflict-colleagues.html", "Conflict, negotiation and concerns about colleagues", "Thomas–Kilmann · Fisher and Ury · GMC", [
 intro(4, "Conflict and colleagues", ["Five <b>conflict modes</b>", "<b>Principled negotiation</b> and BATNA", "<b>Drama triangle</b> and TA", "A <b>struggling colleague</b>"]),
 sorter(1, "Which conflict mode?", ["Competing", "Collaborating", "Compromising", "Avoiding", "Accommodating"], [
   ["Fire alarm: insist everyone leaves", "Competing", ""], ["Win–win rota solution", "Collaborating", ""], ["Split the difference", "Compromising", ""], ["Leave a trivial issue", "Avoiding", ""], ["Give way: matters more to them", "Accommodating", ""]], "Match each, then press next."),
 cards(2, "Negotiation and patterns", [("Fisher and Ury", ["Interests, not positions"]), ("BATNA", ["Your best fallback"], "teal"), ("Karpman", ["Persecutor, victim, rescuer"]), ("Berne", ["Adult-to-adult"], "red")]),
 cards(3, "A struggling colleague", [("Immediate risk", ["Stop them; escalate now"]), ("Advice", ["Practitioner Performance Advice"], "teal"), ("Lists", ["Performers list, RO"]), ("Regulator", ["GMC if fitness to practise"], "red")]),
 trap([["Wait to see if an intoxicated GP improves", "Trap", "Act now"], ["PPA was formerly NCAS", "True", ""], ["Negotiate on positions", "Trap", "Interests"], ["Whistleblowers protected by PIDA 1998", "True", ""]])])

topic(5, "practice-business.html", "The business of general practice: partnerships, income and pensions", "Partnership Act 1890 · NHSBSA 2026/27", [
 intro(5, "The practice business", ["<b>Partnership</b> law", "<b>Income</b> streams", "<b>Private fees</b> and dispensing", "The <b>NHS pension</b>"]),
 cards(1, "Partnership", [("Law", ["Partnership Act 1890"]), ("No agreement", ["Partnership at will"], "teal"), ("Liability", ["Joint and several"]), ("Salaried GPs", ["BMA model contract terms"], "red")]),
 cards(2, "Money", [("Global sum", ["Carr–Hill weighted"]), ("Biggest cost", ["Staff"], "teal"), ("Dispensing", ["More than 1.6 km from a pharmacy"]), ("Pension", ["2015 CARE; 1/54; allowance £60,000"], "red")]),
 sorter(3, "Can a GP charge?", ["Yes", "No"], [["HGV medical", "Yes", ""], ["Chest infection treatment", "No", ""], ["Insurance report", "Yes", ""], ["NHS asthma review", "No", ""]], "Decide each, then press next."),
 trap([["Partners are employees", "Trap", "Self-employed"], ["Lifetime allowance was abolished in 2024", "True", ""], ["Premises are never reimbursed", "Trap", "Rent or notional rent"], ["McCloud covers 2015–2022 service", "True", ""]])])

topic(6, "employment-law.html", "Employment law and HR in a practice", "Employment Rights Act 2025 · Acas Code", [
 intro(6, "Employment law", ["<b>Recruitment</b> checks", "<b>Working time</b>", "<b>Sick pay</b> from 2026", "<b>Dismissal</b> from 2027"]),
 cards(1, "Recruiting", [("Right to work", ["Before starting"]), ("Written statement", ["Day one"], "teal"), ("Checks", ["DBS, registration, references"]), ("CQC", ["Regulation 19"], "red")]),
 cards(2, "Key changes", [("SSP (Apr 2026)", ["Day one; 80% or £123.25"]), ("Tribunal (Oct 2026)", ["6-month time limit"], "teal"), ("Unfair dismissal (Jan 2027)", ["6-month qualifying period"]), ("Compensation", ["Cap removed"], "red")]),
 sorter(3, "Fair reason for dismissal?", ["Fair reason", "Unlawful reason"], [["Gross misconduct", "Fair reason", ""], ["Pregnancy", "Unlawful reason", ""], ["Redundancy", "Fair reason", ""], ["Whistleblowing", "Unlawful reason", ""], ["Capability", "Fair reason", ""]], "Sort each, then press next."),
 trap([["Holiday entitlement is 4 weeks", "Trap", "5.6 weeks"], ["Discrimination claims need 2 years' service", "Trap", "None"], ["Right to be accompanied at hearings", "True", ""], ["48-hour average week", "True", ""]])])

topic(7, "health-safety-waste.html", "Health and safety, premises and clinical waste", "HSWA 1974 · RIDDOR · HTM 07-01", [
 intro(7, "Health and safety", ["Which <b>law</b> covers what", "<b>RIDDOR</b>", "<b>Waste</b> colours", "<b>Cold chain</b> and continuity"]),
 cards(1, "Laws", [("HSWA 1974", ["Reasonably practicable"]), ("Management Regs", ["Record if 5+ staff"], "teal"), ("RIDDOR", ["Over 7 days: report in 15"]), ("COSHH", ["Hazardous substances"], "red")]),
 sorter(2, "Which bin?", ["Purple lid", "Orange lid", "Tiger bag", "Blue", "Yellow"], [
   ["Methotrexate syringe", "Purple lid", ""], ["Venepuncture needle", "Orange lid", ""], ["Non-infectious pad", "Tiger bag", ""], ["Returned tablets", "Blue", ""], ["Infectious waste with medicines", "Yellow", ""]], "Choose each, then press next."),
 cards(3, "Readiness", [("Cold chain", ["2–8 °C; quarantine after breach"]), ("Emergency kit", ["Defibrillator, oxygen, anaphylaxis"], "teal"), ("Fire", ["Risk assessment, drills"]), ("BCP", ["IT, power, building, staff"], "red")]),
 trap([["Discard vaccines straight after a breach", "Trap", "Quarantine, seek advice"], ["RIDDOR goes to the HSE", "True", ""], ["Orange lid for medicine-contaminated sharps", "Trap", "Yellow lid"], ["Purple = cytotoxic", "True", ""]])])

topic(8, "governance-risk.html", "Clinical governance, risk management and practice roles", "Scally and Donaldson 1998 · Caldicott 2020", [
 intro(8, "Governance and risk", ["What <b>clinical governance</b> is", "The <b>risk matrix</b>", "The <b>four Ts</b>", "Named <b>roles</b>"]),
 cards(1, "Governance", [("Defined", ["Scally and Donaldson, 1998"]), ("Components", ["Effectiveness, audit, risk, training, patients, IT, staff"], "teal"), ("Tools", ["Policies, audits, SEAs"]), ("Register", ["Owner, actions, review date"], "red")]),
 sorter(2, "Which T?", ["Treat", "Tolerate", "Transfer", "Terminate"], [["Add a second results checker", "Treat", ""], ["Accept a tiny risk", "Tolerate", ""], ["Buy insurance", "Transfer", ""], ["Stop the risky service", "Terminate", ""]], "Match each, then press next."),
 cards(3, "Roles", [("Caldicott guardian", ["Required since 2021"]), ("DPO", ["Required by UK GDPR"], "teal"), ("SIRO", ["Owns information risk"]), ("CD accountable officer", ["NHS England or ICB"], "red")]),
 trap([["Risk score = likelihood + consequence", "Trap", "Multiply"], ["There are eight Caldicott principles", "True", ""], ["CD accountable officer is in each practice", "Trap", "ICB or NHS England"], ["Max risk score is 25", "True", ""]])])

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
        h = h.replace(f'tag:"TOPIC {spec["num"]}"', f'tag:"LEADERSHIP {spec["num"]:02d}"')
        open(out, "w").write(h)
        print("built", out)
    Y = json.load(open("tools/yield.json"))["leadership"]
    rows = ",".join(json.dumps([t, s, SPEC[n]["file"].split("/")[1], Y[str(n)]], ensure_ascii=False) for n, t, s in L)
    js = open("lessons.js").read()
    js = re.sub(r'(\{id:"leadership",[^\n]*lessons:\[)\n[^\n]*\]\}', lambda m: m.group(1) + "\n  " + rows + "]}", js, count=1)
    open("lessons.js", "w").write(js)
