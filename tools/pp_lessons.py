"""Core Population and Planetary Health for General Practice lessons (topics 1–8).
Questions come from the guide's topic files (/home/claude/af/ppNN.py). Run from the site root:
python3 tools/ld_lessons.py [topic numbers]"""
import sys, re, importlib, json
sys.path.insert(0, "tools"); sys.path.insert(0, "/home/claude/af")
from make_lesson import build

COMMON = dict(cat_name="Population and Planetary Health", guide="Core Population and Planetary Health for General Practice",
              pdf="Core_Population_and_Planetary_Health_for_General_Practice.pdf")
TAG = {1: "STEP 1 · THE IDEA", 2: "STEP 2 · THE DETAIL", 3: "STEP 3 · IN PRACTICE", 4: "STEP 4 · TRAPS AND AKT FACTS"}
TRAP = ["True", "Trap"]
plain = lambda s: re.sub(r"<[^>]+>", "", s).replace("&amp;", "and").replace("&lt;", "under ").replace("&gt;", "over ")

def qs(n):
    T = importlib.import_module(f"pp{n:02d}")
    return [{"s": q[0], "o": q[1], "a": "ABCDE".index(a[0]), "e": a[1].rstrip(".") + ". " + a[2]} for q, a in zip(T.Q, T.A)]

def recap(n, last):
    T = importlib.import_module(f"pp{n:02d}")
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
                say=[f"Population health topic {n}: {title.lower()}."] + [plain(i).rstrip(".") + "." for i in items])

def trap(data):
    return sorter(4, "True, or exam trap?", TRAP, data, "True, or a trap? Then press next.")

SPEC = {}
def topic(n, file, title, sources, scenes):
    for sc in scenes:
        if sc.get("ch") in TAG: sc["tag"] = TAG[sc["ch"]]
    SPEC[n] = dict(COMMON, file="population/" + file, num=n, title=title, sources=sources, qs=qs(n),
                   scenes=scenes + [dict(kind="quiz"), recap(n, f"That's population health topic {n}.")])




topic(1, "public-health-prevention.html", "Public health principles: prevention and populations", "Rose · Bradshaw · Ottawa · JSNA", [
 intro(1, "Public health principles", ["Three <b>domains</b> of public health", "Five <b>levels of prevention</b>", "Rose's <b>prevention paradox</b>", "<b>Needs</b> and who does what"]),
 sorter(1, "Which level of prevention?", ["Primordial", "Primary", "Secondary", "Tertiary", "Quaternary"], [
   ["Smoke-free laws", "Primordial", ""], ["MMR vaccine", "Primary", ""], ["Bowel screening", "Secondary", ""], ["Cardiac rehab", "Tertiary", ""], ["Deprescribing in frailty", "Quaternary", ""]], "Match each, then press next."),
 sorter(2, "Bradshaw: which need?", ["Normative", "Felt", "Expressed", "Comparative"], [
   ["Guideline says all need a foot check", "Normative", ""], ["Patients want a weekend clinic", "Felt", ""], ["Long waiting list", "Expressed", ""], ["Uptake below the ICB average", "Comparative", ""]], "Match each, then press next."),
 cards(3, "Who does what", [("Local authority", ["Stop smoking, sexual health, Health Checks"]), ("Health and Wellbeing Board", ["Writes the JSNA"], "teal"), ("UKHSA", ["Health protection"]), ("JCVI and UK NSC", ["Vaccine and screening advice"], "red")]),
 trap([["Screening is primary prevention", "Trap", "Secondary"], ["Most cases come from the many at low risk", "True", ""], ["Quaternary = avoiding overmedicalisation", "True", ""], ["Public health sits in the NHS since 2013", "Trap", "Local authorities"]])])

topic(2, "childhood-immunisation.html", "The routine childhood and pregnancy immunisation schedule", "18-month visit · MMRV · pertussis · RSV", [
 intro(2, "The childhood schedule", ["The <b>2026 schedule</b>", "The new <b>18-month</b> visit and <b>MMRV</b>", "<b>Rotavirus</b> and <b>MenB</b> rules", "<b>Pregnancy</b> vaccines"]),
 sorter(1, "Which age?", ["8 weeks", "16 weeks", "1 year", "18 months", "3 years 4 months"], [
   ["6-in-1, MenB, rotavirus (first)", "8 weeks", ""], ["6-in-1 and first PCV", "16 weeks", ""], ["PCV, MMRV, MenB boosters", "1 year", ""], ["6-in-1 and second MMRV", "18 months", ""], ["4-in-1 pre-school booster", "3 years 4 months", ""]], "Match each, then press next."),
 cards(2, "Key rules", [("Rotavirus", ["First by 15 weeks; last by 24 weeks"]), ("MenB", ["Paracetamol with infant doses"], "teal"), ("Pertussis", ["From 16 weeks of pregnancy"]), ("RSV", ["From 28 weeks of pregnancy"], "red")]),
 cards(3, "In practice", [("Prematurity", ["Chronological age"]), ("Under 28 weeks", ["First jabs with monitoring"], "teal"), ("Late", ["Don't restart"]), ("HPV", ["One dose at 12–13"], "red")]),
 trap([["Hib/MenC still given at 1 year", "Trap", "Removed"], ["Second MMRV is at 18 months", "True", ""], ["Correct for prematurity", "Trap", "Chronological age"], ["MenACWY and Td/IPV at 14", "True", ""]])])

topic(3, "adult-immunisation.html", "Adult and at-risk immunisation", "Flu · PCV20 · Shingrix · RSV 80+", [
 intro(3, "Adult immunisation", ["<b>Flu</b> eligibility", "<b>PCV20</b> at 65", "<b>Shingrix</b> eligibility", "<b>RSV</b> for older adults"]),
 cards(1, "The programmes", [("Flu", ["65+, risk groups, pregnancy"]), ("PCV20", ["65+ since January 2026"], "teal"), ("Shingrix", ["Turning 65 or 70; immunosuppressed 18+"]), ("RSV", ["Turning 75; 80+; 65–74 at risk"], "red")]),
 sorter(2, "Eligible?", ["Eligible", "Not eligible"], [
   ["82-year-old, no RSV vaccine", "Eligible", ""], ["30-year-old on biologics: Shingrix", "Eligible", ""], ["Immunocompetent 76-year-old who had Zostavax", "Not eligible", ""], ["Healthy 45-year-old: PCV20", "Not eligible", ""]], "Decide each, then press next."),
 cards(3, "Special groups", [("Asplenia", ["PCV, MenB, MenACWY, flu"]), ("Sexual health clinics", ["HPV to 45, mpox, hepatitis B"], "teal"), ("Gonorrhoea", ["4CMenB since August 2025"]), ("LAIV", ["Avoid in severe asthma, immunosuppression"], "red")]),
 trap([["Shingrix is live", "Trap", "Non-live"], ["RSV vaccine is annual", "Trap", "Single dose"], ["PCV20 replaced PPV23 at 65", "True", ""], ["Nasal flu vaccine is live", "True", ""]])])

topic(4, "vaccine-principles.html", "Vaccine principles, herd immunity and vaccine hesitancy", "Live vaccines · 1 − 1/R0 · 3 Cs", [
 intro(4, "Vaccine principles", ["<b>Live</b> versus inactivated", "<b>Herd immunity</b> maths", "True and false <b>contraindications</b>", "<b>Hesitancy</b> and consent"]),
 sorter(1, "Live or not?", ["Live", "Not live"], [["Rotavirus", "Live", ""], ["Shingrix", "Not live", ""], ["MMRV", "Live", ""], ["PCV", "Not live", ""], ["Nasal flu", "Live", ""]], "Sort each, then press next."),
 cards(2, "Contraindications", [("True", ["Anaphylaxis; live in immunosuppression or pregnancy"]), ("Not", ["Egg allergy for MMR; minor illness"], "teal"), ("Postpone", ["Febrile illness"]), ("Intervals", ["Live: same day or 4 weeks"], "red")]),
 sorter(3, "Which C?", ["Confidence", "Complacency", "Convenience"], [["“I don't trust what's in it”", "Confidence", ""], ["“Nobody gets measles now”", "Complacency", ""], ["“I can't get time off work”", "Convenience", ""]], "Match each, then press next."),
 trap([["Herd threshold = 1 − 1/R0", "True", ""], ["Restart an interrupted course", "Trap", "Continue"], ["Unknown history: assume vaccinated", "Trap", "Assume unvaccinated"], ["Gillick-competent teens can consent", "True", ""]])])

topic(5, "health-protection-travel.html", "Health protection: exclusion, contacts and travel health", "Exclusion · VZV PEP · malaria ABCD", [
 intro(5, "Health protection", ["<b>Exclusion</b> periods", "<b>Exposures</b> in pregnancy", "<b>Malaria</b> prevention", "<b>Travel</b> vaccines"]),
 sorter(1, "How long off school?", ["5 days from rash", "4 days from rash", "24 h of antibiotics", "48 h symptom-free", "No exclusion"], [
   ["Chickenpox", "5 days from rash", ""], ["Measles", "4 days from rash", ""], ["Scarlet fever", "24 h of antibiotics", ""], ["Diarrhoea and vomiting", "48 h symptom-free", ""], ["Slapped cheek", "No exclusion", ""]], "Match each, then press next."),
 cards(2, "Exposures", [("Chickenpox, pregnant, not immune", ["Antiviral from day 7 to 14"]), ("Measles, healthy contact", ["MMR within 72 hours"], "teal"), ("Measles, high risk", ["Immunoglobulin within 6 days"]), ("Meningococcal", ["Contacts: antibiotics via HPT"], "red")]),
 cards(3, "Travel", [("NHS-free", ["Hep A, typhoid, cholera, polio"]), ("Yellow fever", ["Designated centre; certificate for life"], "teal"), ("Atovaquone–proguanil", ["Stop 7 days after"]), ("Doxycycline", ["Stop 4 weeks after"], "red")]),
 trap([["Fever after travel: malaria until proven otherwise", "True", ""], ["VFR travellers keep their immunity", "Trap", "It wanes"], ["Whooping cough: 2 days on antibiotics", "True", ""], ["Malaria tablets are on NHS prescription", "Trap", "Private"]])])

topic(6, "tobacco-alcohol-policy.html", "Tobacco, vaping and alcohol: policy and prevention", "Smoke-free generation · MUP 65p", [
 intro(6, "Tobacco and alcohol policy", ["The <b>Tobacco and Vapes Act 2026</b>", "<b>MPOWER</b>", "What helps people <b>quit</b>", "<b>Units</b> and <b>minimum pricing</b>"]),
 cards(1, "Tobacco law", [("Smoke-free generation", ["Born on or after 1 January 2009"]), ("Disposable vapes", ["Banned June 2025"], "teal"), ("Smoke-free places", ["2007 in England"]), ("MPOWER", ["Raising tax works best"], "red")]),
 cards(2, "Alcohol", [("Limit", ["14 units over 3+ days"]), ("Units", ["ABV × ml ÷ 1000"], "teal"), ("AUDIT-C", ["5 or more: full AUDIT"]), ("MUP", ["65p in Scotland and Wales"], "red")]),
 sorter(3, "How well does it work?", ["Most effective", "Less effective"], [["Support plus varenicline", "Most effective", ""], ["Willpower alone", "Less effective", ""], ["Combination NRT with support", "Most effective", ""], ["Leaflet only", "Less effective", ""]], "Sort each, then press next."),
 trap([["England has a minimum unit price", "Trap", "No"], ["14 units is the same for men and women", "True", ""], ["The 2026 Act bans smoking itself", "Trap", "Bans sale"], ["Opt-out referral for pregnant smokers", "True", ""]])])

topic(7, "obesity-activity-policy.html", "Obesity, diet and physical activity: population action", "Sugar levy · HFSS · 150 minutes", [
 intro(7, "Obesity and activity", ["The <b>sugar levy</b>", "<b>HFSS</b> rules and the ad ban", "<b>Activity</b> guidelines by age", "<b>BMI</b> thresholds"]),
 sorter(1, "When?", ["2018", "October 2022", "October 2025", "January 2026", "January 2028"], [
   ["Sugar levy starts", "2018", ""], ["No junk food at checkouts", "October 2022", ""], ["Multibuy deals banned", "October 2025", ""], ["TV and online ad restrictions", "January 2026", ""], ["Milkshakes join the levy", "January 2028", ""]], "Match each, then press next."),
 cards(2, "Guidelines", [("Under-5s", ["180 minutes a day"]), ("Children 5–18", ["Average 60 minutes a day"], "teal"), ("Adults", ["150 moderate or 75 vigorous + strength 2 days"]), ("Older adults", ["Add balance work"], "red")]),
 cards(3, "Measuring", [("BMI obesity", ["30; 27.5 for higher-risk groups"]), ("Waist-to-height", ["Under 0.5"], "teal"), ("NCMP", ["Reception and Year 6"]), ("Tiers", ["1 population → 4 surgery"], "red")]),
 trap([["Shoppers pay the sugar levy at the till", "Trap", "Producers"], ["Children: average 60 minutes a day", "True", ""], ["Milk drinks are already in the levy", "Trap", "From 2028"], ["Salt limit for adults is 6 g", "True", ""]])])

topic(8, "climate-planetary-health.html", "Climate change, air pollution and planetary health", "Heat alerts · PM2.5 · Awaab's Law", [
 intro(8, "Climate and health", ["How climate <b>harms health</b>", "<b>Heat</b> and <b>cold</b> alerts", "<b>Air pollution</b> and housing", "<b>Co-benefits</b>"]),
 sorter(1, "Which alert colour?", ["Yellow", "Amber", "Red"], [["Impacts on vulnerable people", "Yellow", ""], ["Whole health service affected", "Amber", ""], ["Risk to life, even for the healthy", "Red", ""]], "Match each, then press next."),
 sorter(2, "Raises heat risk?", ["Raises risk", "Not a key risk"], [["Furosemide", "Raises risk", ""], ["Oxybutynin", "Raises risk", ""], ["Lithium", "Raises risk", ""], ["Levothyroxine", "Not a key risk", ""], ["Omeprazole", "Not a key risk", ""]], "Sort each, then press next."),
 cards(3, "Names and laws", [("Ella Adoo-Kissi-Debrah", ["Air pollution on a death certificate, 2020"]), ("Awaab's Law", ["Damp and mould repairs, 2025"], "teal"), ("One Health", ["Human, animal, environment"]), ("Co-benefits", ["Active travel, plant-rich diet, insulation"], "red")]),
 trap([["Heat alert season: 1 June to 30 September", "True", ""], ["Heat causes more UK deaths than cold", "Trap", "Cold causes more"], ["Stop all diuretics in a heatwave", "Trap", "Review and advise"], ["PM2.5 has the biggest health burden", "True", ""]])])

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
        h = h.replace(f'tag:"TOPIC {spec["num"]}"', f'tag:"POPULATION {spec["num"]:02d}"')
        open(out, "w").write(h)
        print("built", out)
    Y = json.load(open("tools/yield.json"))["population"]
    rows = ",".join(json.dumps([t, s, SPEC[n]["file"].split("/")[1], Y[str(n)]], ensure_ascii=False) for n, t, s in L)
    js = open("lessons.js").read()
    js = re.sub(r'(\{id:"population",[^\n]*lessons:\[)\n[^\n]*\]\}', lambda m: m.group(1) + "\n  " + rows + "]}", js, count=1)
    open("lessons.js", "w").write(js)
