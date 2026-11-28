"""Core Statistics lessons for topics 3–17 (topics 1–2 were built earlier).
Questions come from the guide's topic files (/home/claude/af/statsNN.py). Run from the site root:
python3 tools/stats_lessons.py [topic numbers]"""
import sys, re, importlib
sys.path.insert(0, "tools"); sys.path.insert(0, "/home/claude/af")
from make_lesson import build

COMMON = dict(cat_name="Statistics", guide="Core Statistics for the GP AKT", pdf="Core_Statistics_for_the_GP_AKT.pdf")
TAG = {1: "STEP 1 · UNDERSTAND", 2: "STEP 2 · CALCULATE", 3: "STEP 3 · INTERPRET", 4: "STEP 4 · APPLY"}
TRAP = ["True", "Trap"]
plain = lambda s: re.sub(r"<[^>]+>", "", s).replace("&amp;", "and").replace("&lt;", "under ").replace("&gt;", "over ")

def qs(n):
    T = importlib.import_module(f"stats{n:02d}")
    return [{"s": q[0], "o": q[1], "a": "ABCDE".index(a[0]), "e": a[1].rstrip(".") + ". " + a[2]} for q, a in zip(T.Q, T.A)]

def recap(n, last):
    T = importlib.import_module(f"stats{n:02d}")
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
                say=[f"Statistics topic {n}: {title.lower()}."] + [plain(i).rstrip(".") + "." for i in items])

SPEC = {}
def topic(n, file, title, sources, scenes):
    for sc in scenes:
        if sc.get("ch") in TAG: sc["tag"] = TAG[sc["ch"]]
    SPEC[n] = dict(COMMON, file="statistics/" + file, num=n, title=title, sources=sources, qs=qs(n),
                   scenes=scenes + [dict(kind="quiz"), recap(n, f"That's statistics topic {n}.")])

topic(3, "study-designs.html", "Study designs and the hierarchy of evidence", "CEBM · GRADE", [
 intro(3, "Study designs and the hierarchy of evidence", ["<b>Name the design</b> from two lines", "<b>Match</b> the design to the question", "Which <b>measure</b> each design gives", "The <b>hierarchy</b> and phases I–IV"]),
 sorter(1, "Name the design", ["RCT", "Cohort", "Case-control", "Cross-sectional", "Ecological"], [
   ["Patients randomly allocated to drug or placebo", "RCT", ""], ["Smokers and non-smokers followed for 10 years", "Cohort", "Starts with exposure"],
   ["People with a rare cancer compared with matched people without it", "Case-control", "Starts with outcome"],
   ["Questionnaire to all patients on one day", "Cross-sectional", "Prevalence"], ["Salt intake vs stroke rates in 30 countries", "Ecological", "Group data"]], "Name each design, then press next."),
 picker(2, "What each design gives you", "Which design?", [
   ("coh", "Cohort", "RR", "Risk in exposed ÷ risk in unexposed; gives incidence", "teal"),
   ("cc", "Case-control", "OR", "(a × d) ÷ (b × c); can't give risk", "red"),
   ("cs", "Cross-sectional", "Prevalence", "Existing cases ÷ population at one time", "")],
   [("coh", "A cohort follows people forward, so it gives incidence and the relative risk."), ("cc", "A case-control study fixes the numbers of cases and controls, so it only gives an odds ratio."),
    ("cs", "A cross-sectional survey is a snapshot, so it gives prevalence."), (None, "Try all three, then press next.")]),
 cards(3, "Strengths and limits", [("RCT", ["Balances <b>unknown</b> confounders", "Expensive; may not generalise"], "teal"), ("Cohort", ["Shows time order; rare exposures", "Loss to follow-up"]),
   ("Case-control", ["Quick; <b>rare diseases</b>", "<b>Recall bias</b>"], "red"), ("Ecological", ["Cheap, routine data", "<b>Ecological fallacy</b>"])]),
 sorter(4, "True, or exam trap?", TRAP, [["Prospective always means an RCT", "Trap", "Cohorts can be prospective"], ["Prognosis is best answered by a cohort", "True", ""],
   ["A case-control study can give relative risk", "Trap", "OR only"], ["Phase IV is post-marketing surveillance", "True", ""], ["Randomising practices is a cluster trial", "True", ""]])])

topic(4, "bias-confounding.html", "Bias and confounding", "CEBM Catalogue of Bias · Bradford Hill", [
 intro(4, "Bias and confounding", ["<b>Name the bias</b> from the stem", "The <b>three tests</b> for a confounder", "<b>Prevent</b> or <b>adjust</b> for confounding", "<b>Bradford Hill</b> and validity"]),
 sorter(1, "Name the bias", ["Recall", "Healthy worker", "Observer", "Attrition", "Hawthorne"], [
   ["Mothers of affected babies remember medicines better", "Recall", ""], ["Factory workers have lower mortality than the public", "Healthy worker", ""],
   ["Assessors knew who had the new dressing", "Observer", "Needs blinding"], ["Many more drop-outs in one arm", "Attrition", ""], ["Prescribing improves while the practice is watched", "Hawthorne", ""]], "Name each bias, then press next."),
 cards(2, "Is it a confounder?", [("Test 1", ["Linked to the <b>exposure</b>"]), ("Test 2", ["A cause of the <b>outcome</b>"]),
   ("Test 3", ["<b>Not</b> on the causal pathway"], "red"), ("Spot it", ["Crude RR 2.0, adjusted RR 1.0 → confounded"], "teal")]),
 sorter(3, "Design or analysis?", ["Design", "Analysis"], [["Randomisation", "Design", "The only fix for unknown confounders"], ["Matching", "Design", ""],
   ["Restriction", "Design", ""], ["Stratification", "Analysis", ""], ["Multivariable regression", "Analysis", "Measured confounders only"]], "When does each method work? Then press next."),
 sorter(4, "True, or exam trap?", TRAP, [["A bigger sample removes bias", "Trap", "It reduces chance only"], ["Temporality is the essential Bradford Hill criterion", "True", ""],
   ["Blinding prevents confounding", "Trap", "It prevents observer bias"], ["Effect modification differs between strata", "True", "Report separately"]])])

topic(5, "hypothesis-testing.html", "Hypothesis testing: p values, errors and power", "ASA statement on p values", [
 intro(5, "Hypothesis testing: p values, errors and power", ["What a <b>p value</b> really means", "<b>Type I</b> and <b>type II</b> errors", "What increases <b>power</b>", "<b>Multiple testing</b> and Bonferroni"]),
 cards(1, "The p value", [("It is", ["The chance of data at least this extreme <b>if H₀ is true</b>"], "teal"), ("It isn't", ["The chance H₀ is true", "A measure of effect size"], "red"),
   ("p under 0.05", ["Significant at α = 5%"]), ("p over 0.05", ["Not proof of no effect: maybe <b>underpowered</b>"])]),
 cards(2, "Errors and power", [("Type I (α)", ["<b>False positive</b>", "Usually 5%"], "red"), ("Type II (β)", ["<b>False negative</b>", "Usually 10–20%"]),
   ("Power = 1 − β", ["80–90%", "Set before the study"], "teal"), ("Bonferroni", ["α ÷ number of tests", "20 tests → 0.0025"])]),
 sorter(3, "Does power go up or down?", ["Up", "Down"], [["Bigger sample", "Up", ""], ["Bigger true effect", "Up", ""], ["More variable outcome", "Down", ""],
   ["α lowered from 0.05 to 0.01", "Down", ""], ["Smaller sample", "Down", ""]], "Sort each change, then press next."),
 sorter(4, "True, or exam trap?", TRAP, [["p under 0.05 means a 95% chance the drug works", "Trap", ""], ["One significant subgroup out of 12 may be chance", "True", ""],
   ["Type II error is a false negative", "True", ""], ["A tiny p value means a big effect", "Trap", "Large studies make tiny effects significant"]])])

topic(6, "confidence-intervals.html", "Confidence intervals and statistical significance", "CONSORT 2010", [
 intro(6, "Confidence intervals and statistical significance", ["The <b>line of no effect</b>: 1 or 0", "<b>Mean ± 1.96 SE</b>", "What changes the <b>width</b>", "<b>Clinical importance</b> and non-inferiority"]),
 sorter(1, "Significant at 5%?", ["Significant", "Not significant"], [["RR 0.75 (0.60 to 0.94)", "Significant", "Below 1"], ["OR 1.40 (0.90 to 2.20)", "Not significant", "Crosses 1"],
   ["Mean difference −4 (−7 to −1)", "Significant", "Excludes 0"], ["Mean difference 2.5 (−0.5 to 5.5)", "Not significant", "Includes 0"], ["HR 1.80 (1.20 to 2.70)", "Significant", "Higher risk"]], "Check each interval, then press next."),
 picker(2, "Mean BP 140, SD 20", "Sample size?", [
   ("n100", "n = 100", "136 to 144", "SE = 20 ÷ 10 = 2; 140 ± 3.9", "teal"),
   ("n400", "n = 400", "138 to 142", "SE = 20 ÷ 20 = 1; half the width", "red")],
   [("n100", "With a hundred patients, the standard error is two, so the interval is about one thirty-six to one forty-four."),
    ("n400", "Four times the sample halves the standard error, so the interval is half as wide."), (None, "Try both, then press next.")]),
 cards(3, "Beyond significance", [("Important?", ["Compare the CI ends with the smallest important effect"], "teal"), ("Inconclusive", ["CI includes important benefit <b>and</b> harm"]),
   ("Non-inferiority", ["Whole CI on the right side of the <b>margin</b>"], "red"), ("SD vs SE", ["SD: individuals", "SE: precision of the mean"])]),
 sorter(4, "True, or exam trap?", TRAP, [["A 99% CI is narrower than a 95% CI", "Trap", "Wider"], ["For a ratio, no effect is 1", "True", ""],
   ["95% of patients lie inside the 95% CI", "Trap", "That's the SD range"], ["Overlapping CIs prove no difference", "Trap", ""]])])

topic(7, "choosing-a-test.html", "Types of data and choosing a statistical test", "Standard statistics texts", [
 intro(7, "Types of data and choosing a statistical test", ["<b>Data type</b>: nominal, ordinal, continuous", "<b>Paired</b> or independent?", "<b>Normal</b> or skewed?", "Read off the <b>test-chooser</b>"]),
 sorter(1, "What type of data?", ["Nominal", "Ordinal", "Continuous"], [["Blood group", "Nominal", ""], ["Pain score 0–10", "Ordinal", ""], ["Systolic BP", "Continuous", ""],
   ["MRC dyspnoea grade", "Ordinal", ""], ["Alive or dead", "Nominal", "Binary"]], "Sort each variable, then press next."),
 sorter(2, "Pick the test", ["Unpaired t", "Paired t", "Mann–Whitney", "Chi-squared", "Wilcoxon"], [
   ["Mean HbA1c, two randomised groups, normal", "Unpaired t", ""], ["Peak flow before and after, same patients, normal", "Paired t", ""],
   ["Pain scores in two groups", "Mann–Whitney", ""], ["Proportion who quit smoking, two groups", "Chi-squared", ""], ["Skewed stay, same patients before and after", "Wilcoxon", ""]], "Choose the test, then press next."),
 cards(3, "Learn them in pairs", [("Two independent groups", ["Unpaired t ↔ <b>Mann–Whitney U</b>"]), ("Paired", ["Paired t ↔ <b>Wilcoxon</b>"]),
   ("Three or more groups", ["ANOVA ↔ <b>Kruskal–Wallis</b>"]), ("Proportions", ["Chi-squared ↔ <b>Fisher's exact</b> (small counts)", "Paired: McNemar"], "teal")]),
 sorter(4, "True, or exam trap?", TRAP, [["In right skew, mean is above the median", "True", ""], ["A t-test can compare four groups", "Trap", "ANOVA"],
   ["Chi-squared compares means", "Trap", "Counts"], ["11 ± 10 minutes suggests skewed data", "True", ""]])])

topic(8, "correlation-regression.html", "Correlation and regression", "Standard statistics texts", [
 intro(8, "Correlation and regression", ["<b>r</b> from −1 to +1", "<b>r²</b>: variation explained", "<b>y = a + bx</b>", "<b>Logistic</b> → OR; <b>Cox</b> → HR"]),
 sorter(1, "How strong?", ["Strong", "Moderate", "Weak"], [["r = −0.85", "Strong", "Negative"], ["r = 0.5", "Moderate", ""], ["r = 0.15", "Weak", ""], ["r = 0.92", "Strong", ""], ["r = −0.4", "Moderate", ""]], "Sort each coefficient, then press next."),
 picker(2, "BP = 100 + 0.8 × age", "Age?", [("a50", "Age 50", "140 mmHg", "100 + 0.8 × 50", "teal"), ("a70", "Age 70", "156 mmHg", "100 + 0.8 × 70", "red")],
   [("a50", "At fifty: one hundred plus forty, so one forty."), ("a70", "At seventy: one hundred plus fifty-six, so one fifty-six."), (None, "Try both, then press next.")]),
 sorter(3, "Which regression?", ["Linear", "Logistic", "Cox"], [["Continuous outcome such as BP", "Linear", ""], ["Admitted to hospital: yes or no", "Logistic", "Gives OR"],
   ["Time to death", "Cox", "Gives HR"], ["HbA1c from BMI and age", "Linear", ""]], "Match each outcome, then press next."),
 sorter(4, "True, or exam trap?", TRAP, [["r = 0.6 means 36% of variation explained", "True", ""], ["r = 0 means no relationship of any kind", "Trap", "Only no linear one"],
   ["Correlation proves causation", "Trap", ""], ["Spearman suits ranked data", "True", ""]])])

topic(9, "effect-measures-survival.html", "Measures of effect and survival analysis", "Standard EBM definitions", [
 intro(9, "Measures of effect and survival analysis", ["<b>Relative</b> vs <b>absolute</b> measures", "<b>NNT</b> depends on baseline risk", "<b>OR vs RR</b> for common outcomes", "<b>Kaplan–Meier</b> and hazard ratios"]),
 cards(1, "The measures", [("RR", ["Risk treated ÷ risk control"]), ("ARR", ["CER − EER"], "teal"), ("NNT", ["1 ÷ ARR, round <b>up</b>", "State the time period"], "red"), ("HR", ["Ratio of event rates over time"])]),
 picker(2, "Same drug, RRR 25%", "Baseline 10-year risk?", [
   ("lo", "4%", "NNT 100", "ARR 1%", "teal"), ("mid", "12%", "NNT 34", "ARR 3%", ""), ("hi", "40%", "NNT 10", "ARR 10%", "red")],
   [("lo", "At four percent baseline risk, the absolute reduction is one percent: treat a hundred."), ("mid", "At twelve percent, three percent fewer events: treat thirty-four."),
    ("hi", "At forty percent, ten percent fewer: treat ten."), (None, "Same relative benefit, very different absolute benefit. Press next.")]),
 cards(3, "Kaplan–Meier", [("Steps down", ["Each step is an event"]), ("Ticks", ["<b>Censored</b> participants"], "red"),
   ("Median survival", ["Where the curve crosses <b>50%</b>"], "teal"), ("Curves cross", ["Hazards not proportional: an HR misleads"])]),
 sorter(4, "True, or exam trap?", TRAP, [["RR 0.8 means 80% fewer events", "Trap", "20% relative reduction"], ["An OR exaggerates the RR when the outcome is common", "True", ""],
   ["Round NNT down", "Trap", "Up"], ["HR 0.7 means a 30% lower event rate", "True", ""]])])

topic(10, "meta-analysis.html", "Systematic reviews and meta-analysis", "Cochrane Handbook · PRISMA 2020", [
 intro(10, "Systematic reviews and meta-analysis", ["Read a <b>forest plot</b>", "<b>Heterogeneity</b> and I²", "<b>Funnel plots</b> and publication bias", "<b>PRISMA</b> and review types"]),
 cards(1, "Review or meta-analysis?", [("Systematic review", ["Focused PICO question", "Explicit search, quality appraisal"]), ("Meta-analysis", ["<b>Statistical pooling</b>", "Studies weighted by precision"], "teal"),
   ("IPD meta-analysis", ["Raw patient data pooled"]), ("Network meta-analysis", ["Indirect comparisons"], "red")]),
 cards(2, "Forest plot anatomy", [("Square", ["One study; <b>size = weight</b>"]), ("Line", ["95% CI; wider = less precise"]),
   ("Diamond", ["<b>Pooled</b> result", "Crosses 1? Not significant"], "red"), ("Vertical line", ["No effect: 1 for ratios, 0 for differences"], "teal")]),
 sorter(3, "What does it show?", ["Heterogeneity", "Publication bias", "Robust result"], [["I² = 82%", "Heterogeneity", ""], ["Asymmetric funnel, small negative studies missing", "Publication bias", ""],
   ["Same result after dropping poor-quality trials", "Robust result", "Sensitivity analysis"], ["Non-overlapping CIs on both sides of 1", "Heterogeneity", ""]], "Sort each finding, then press next."),
 sorter(4, "True, or exam trap?", TRAP, [["The widest line is the most important study", "Trap", "Least precise"], ["Random effects suits heterogeneous studies", "True", ""],
   ["PRISMA is for randomised trials", "Trap", "Systematic reviews; CONSORT for trials"], ["A significant pooled result can come from non-significant trials", "True", ""]])])

topic(11, "screening.html", "Screening programmes and screening bias", "UK NSC · NHS England 2025–26", [
 intro(11, "Screening programmes and screening bias", ["<b>Wilson and Jungner</b> criteria", "<b>Lead-time</b> and <b>length-time</b> bias", "<b>Overdiagnosis</b>", "Current <b>UK programmes</b>"]),
 sorter(1, "Programme facts (England)", ["50–74, every 2 years", "50 to 71, every 3 years", "25–64, 5-yearly if HPV negative", "Men at 65, once"], [
   ["Bowel (FIT)", "50–74, every 2 years", "Threshold falling to 80 µg/g"], ["Breast (mammography)", "50 to 71, every 3 years", ""],
   ["Cervical (HPV test)", "25–64, 5-yearly if HPV negative", "Since July 2025"], ["AAA (ultrasound)", "Men at 65, once", ""]], "Match each programme, then press next."),
 picker(2, "Lead-time bias", "Which scenario?", [
   ("no", "No screening", "4 years", "Symptoms at 66, death at 70", "teal"), ("yes", "Screening", "7 years", "Found at 63, death still at 70", "red")],
   [("no", "Without screening, survival from diagnosis is four years."), ("yes", "With screening it looks like seven, but death comes at the same age: lead-time bias."), (None, "Press next.")]),
 sorter(3, "Name the bias", ["Lead time", "Length time", "Overdiagnosis", "Volunteer"], [
   ["Survival rises, mortality unchanged", "Lead time", ""], ["Screen-found cancers grow slowly", "Length time", ""],
   ["Cancers that would never have caused harm", "Overdiagnosis", ""], ["Attenders have lower all-cause mortality", "Volunteer", ""]], "Name each bias, then press next."),
 sorter(4, "True, or exam trap?", TRAP, [["All men aged 50–69 should have PSA screening", "Trap", "Only BRCA2 carriers 45–61 with family history"],
   ["A lump after normal mammography needs urgent referral", "True", ""], ["Better survival proves screening works", "Trap", "Mortality in RCTs"], ["Screening accepts a low PPV", "True", "Diagnostic test follows"]])])

topic(12, "appraising-trials.html", "Critical appraisal of randomised trials", "CONSORT 2025 · RoB 2 · CASP", [
 intro(12, "Critical appraisal of randomised trials", ["<b>Allocation concealment</b> vs blinding", "<b>ITT</b> vs per-protocol", "<b>Surrogate</b> and composite outcomes", "<b>Non-inferiority</b> trials"]),
 sorter(1, "Which feature failed?", ["Concealment", "Blinding", "Randomisation", "Follow-up"], [
   ["Recruiters saw the next allocation before enrolling", "Concealment", ""], ["Assessors knew who had the drug", "Blinding", ""],
   ["Allocated by odd or even birth date", "Randomisation", "Predictable"], ["30% lost in one arm", "Follow-up", "Attrition"]], "Find the flaw, then press next."),
 picker(2, "Recovery at 12 weeks", "Which analysis?", [
   ("itt", "Intention to treat", "62% vs 42%", "All as randomised; NNT 5", "teal"), ("pp", "Per-protocol", "75% vs 42%", "Completers only; NNT 4", "red")],
   [("itt", "Intention to treat counts everyone as randomised: sixty-two against forty-two percent."), ("pp", "Per-protocol drops those who stopped, and the benefit looks bigger."), (None, "Press next.")]),
 cards(3, "Outcomes", [("Surrogate", ["HbA1c, LDL, BP", "May not cut events"], "red"), ("Composite", ["Check which part drove it"]),
   ("Primary", ["What the trial is powered for"], "teal"), ("Subgroups", ["Hypothesis-generating"])]),
 sorter(4, "True, or exam trap?", TRAP, [["Concealment and blinding are the same thing", "Trap", ""], ["Non-inferiority trials report ITT and per-protocol", "True", ""],
   ["Trials stopped early overestimate benefit", "True", ""], ["ITT means everyone took the drug", "Trap", ""]])])

topic(13, "likelihood-ratios-roc.html", "Diagnostic studies: likelihood ratios and ROC curves", "STARD 2015 · QUADAS-2", [
 intro(13, "Diagnostic studies: likelihood ratios and ROC curves", ["<b>LR+</b> and <b>LR−</b>", "<b>Pre-test odds × LR</b>", "<b>ROC curves</b> and AUC", "<b>Spectrum</b> and verification bias"]),
 sorter(1, "What does this LR do?", ["Rules in", "Rules out", "Useless"], [["LR+ of 12", "Rules in", ""], ["LR− of 0.05", "Rules out", ""], ["LR of 1", "Useless", ""], ["LR− of 0.08", "Rules out", ""]], "Sort each likelihood ratio, then press next."),
 picker(2, "Sensitivity 90%, specificity 80%", "Pre-test probability?", [
   ("p2", "2%", "8% / 0.3%", "After positive / after negative", "teal"), ("p20", "20%", "53% / 3%", "After positive / after negative", ""), ("p60", "60%", "87% / 16%", "After positive / after negative", "red")],
   [("p2", "At two percent pre-test, a positive only gets you to eight percent."), ("p20", "At twenty percent: fifty-three after a positive, three after a negative."),
    ("p60", "At sixty percent, a negative still leaves sixteen percent. Trust clinical suspicion."), (None, "Press next.")]),
 cards(3, "ROC curves", [("Axes", ["Sensitivity vs <b>1 − specificity</b>"]), ("AUC", ["0.5 chance; 1.0 perfect"], "teal"),
   ("Lower cut-off", ["Sensitivity <b>up</b>, specificity down"]), ("Best test", ["Curve nearest the top-left"], "red")]),
 sorter(4, "True, or exam trap?", TRAP, [["LRs change with prevalence", "Trap", "They don't"], ["Multiply odds, not probabilities, by the LR", "True", ""],
   ["Sick cases vs healthy volunteers inflates accuracy", "True", "Spectrum bias"], ["AUC 0.5 is a good test", "Trap", "Chance"]])])

topic(14, "qualitative-research.html", "Qualitative research", "COREQ · CASP", [
 intro(14, "Qualitative research", ["<b>Why and how</b> questions", "<b>Purposive</b> and <b>snowball</b> sampling", "<b>Saturation</b> and thematic analysis", "<b>Triangulation</b> and reflexivity"]),
 sorter(1, "Qualitative or quantitative?", ["Qualitative", "Quantitative"], [["Why do patients miss diabetes reviews?", "Qualitative", ""], ["How many patients have hypertension?", "Quantitative", ""],
   ["What is it like living with COPD breathlessness?", "Qualitative", ""], ["Does drug A lower HbA1c more than drug B?", "Quantitative", ""]], "Sort each question, then press next."),
 sorter(2, "Name the method", ["Purposive", "Snowball", "Saturation", "Grounded theory"], [
   ["Chosen for a range of ages and severity", "Purposive", ""], ["Participants recruit friends who inject drugs", "Snowball", ""],
   ["Stopped when no new themes emerged", "Saturation", ""], ["Theory built from data by constant comparison", "Grounded theory", ""]], "Name each one, then press next."),
 cards(3, "Rigour", [("Triangulation", ["Several methods or sources"], "teal"), ("Respondent validation", ["Participants check findings"]),
   ("Reflexivity", ["Researcher's own influence"]), ("Reporting", ["<b>COREQ</b> checklist"], "red")]),
 sorter(4, "True, or exam trap?", TRAP, [["Small samples are a flaw in qualitative research", "Trap", "Deliberate"], ["Focus groups suit very sensitive topics", "Trap", "Use interviews"],
   ["Statistical significance doesn't apply", "True", ""], ["Closed-question surveys are quantitative", "True", ""]])])

topic(15, "audit-quality-improvement.html", "Audit, quality improvement and research governance", "HRA · NHS England · CQC Reg 20", [
 intro(15, "Audit, quality improvement and research governance", ["<b>Audit</b> vs <b>research</b> vs <b>evaluation</b>", "The <b>audit cycle</b>", "<b>PDSA</b> and measures", "<b>SEA</b> and duty of candour"]),
 sorter(1, "What kind of project?", ["Audit", "Research", "Service evaluation"], [
   ["Compare statin prescribing with NICE", "Audit", "No REC"], ["Randomise patients to text or letter reminders", "Research", "REC via HRA"],
   ["Survey satisfaction with telephone triage", "Service evaluation", ""], ["Check DMARD monitoring against BSR standards", "Audit", ""]], "Sort each project, then press next."),
 picker(2, "AF anticoagulation audit (standard 90%)", "Which round?", [
   ("a1", "First audit", "70%", "112 of 160: not met", "red"), ("a2", "Re-audit", "90%", "153 of 170: met", "teal")],
   [("a1", "First audit: one hundred and twelve of a hundred and sixty is seventy percent, below the standard."), ("a2", "Re-audit after change: ninety percent. The loop is closed."), (None, "Press next.")]),
 cards(3, "Safety and improvement", [("PDSA", ["Plan, Do, Study, Act", "Small, rapid cycles"], "teal"), ("Balancing measure", ["Checks for harm elsewhere"]),
   ("SEA", ["Team learning; systems not blame"]), ("Duty of candour", ["Tell, apologise, follow up <b>in writing</b>"], "red")]),
 sorter(4, "True, or exam trap?", TRAP, [["Clinical audit needs REC approval", "Trap", "Local approval"], ["An audit isn't complete without re-audit", "True", ""],
   ["“95% of patients” is a standard", "True", ""], ["An apology admits legal liability", "Trap", ""]])])

topic(16, "health-economics.html", "Health economics: QALYs, ICERs and NICE thresholds", "NICE PMG36 · thresholds from April 2026", [
 intro(16, "Health economics: QALYs, ICERs and NICE thresholds", ["Four <b>types</b> of evaluation", "<b>QALY</b> = years × utility", "<b>ICER</b> = Δcost ÷ ΔQALY", "NICE threshold now <b>£25,000–£35,000</b>"]),
 sorter(1, "Which evaluation?", ["Cost-minimisation", "Cost-effectiveness", "Cost-utility", "Cost-benefit"], [
   ["Two equally effective generics", "Cost-minimisation", ""], ["Cost per stroke prevented", "Cost-effectiveness", ""], ["Cost per QALY", "Cost-utility", "NICE"], ["Benefits valued in pounds", "Cost-benefit", ""]], "Name each type, then press next."),
 picker(2, "Calculate the ICER", "Which drug?", [
   ("hf", "Heart failure drug", "£20,000/QALY", "£8,000 ÷ 0.4 QALY: cost-effective", "teal"), ("new", "New treatment", "£40,000/QALY", "£48,000 ÷ 1.2 QALY: above £35,000", "red")],
   [("hf", "Eight thousand pounds extra for nought point four QALYs is twenty thousand per QALY: below the range."), ("new", "Forty-eight thousand for one point two QALYs is forty thousand per QALY: above the range."), (None, "Press next.")]),
 cards(3, "The cost-effectiveness plane", [("Dominant", ["Cheaper <b>and</b> better: adopt"], "teal"), ("Dominated", ["Dearer <b>and</b> worse: reject"], "red"),
   ("North-east", ["Dearer and better: compare ICER with threshold"]), ("Uncertainty", ["Sensitivity analysis"])]),
 sorter(4, "True, or exam trap?", TRAP, [["NICE's range is £20,000–£30,000 per QALY", "Trap", "£25,000–£35,000 from April 2026"], ["4 years at utility 0.5 is 2 QALYs", "True", ""],
   ["Use total costs, not differences, for the ICER", "Trap", "Incremental"], ["Opportunity cost is the benefit given up", "True", ""]])])

topic(17, "charts-practice-data.html", "Reading charts and practice data", "NHS England ACT Academy · ONS · Fingertips", [
 intro(17, "Reading charts and practice data", ["<b>Incidence</b> vs <b>prevalence</b>", "<b>SMR</b> and standardisation", "<b>Run</b> and <b>SPC</b> charts", "<b>Funnel plots</b> and chart types"]),
 sorter(1, "Incidence or prevalence?", ["Incidence", "Prevalence"], [["New dementia diagnoses per 1,000 per year", "Incidence", ""], ["7% of the list has diabetes today", "Prevalence", ""],
   ["40 new COPD cases this year", "Incidence", ""], ["Asthma register size on 1 April", "Prevalence", ""]], "Sort each figure, then press next."),
 picker(2, "Standardised mortality ratio", "Observed deaths?", [
   ("o108", "108 (expected 90)", "SMR 120", "20% more than expected", "red"), ("o81", "81 (expected 90)", "SMR 90", "10% fewer than expected", "teal")],
   [("o108", "One hundred and eight over ninety, times a hundred, is one twenty."), ("o81", "Eighty-one over ninety is ninety: fewer deaths than expected. Check the confidence interval includes a hundred or not."), (None, "Press next.")]),
 sorter(3, "Read the chart", ["Shift", "Trend", "Special cause", "Chance"], [
   ["7 points in a row below the median", "Shift", "6 or more"], ["5 points in a row rising", "Trend", ""], ["One point above the upper control limit", "Special cause", ""],
   ["Small practice top of the table but inside the funnel", "Chance", ""]], "Interpret each pattern, then press next."),
 sorter(4, "True, or exam trap?", TRAP, [["Longer survival without cure raises prevalence", "True", ""], ["SMR 100 means more deaths than expected", "Trap", "As expected"],
   ["Histogram bars touch; bar chart bars don't", "True", ""], ["React to every rise on an SPC chart", "Trap", "Only special causes"]])])

if __name__ == "__main__":
    want = set(sys.argv[1:])
    CH = 'const CH=["Intro","1 Understand","2 Calculate","3 Interpret","4 Apply","5 Quiz","Recap"];'
    for n, spec in SPEC.items():
        if want and str(n) not in want: continue
        order = {"intro": 0, "quiz": 5, "recap": 6}
        spec["scenes"].sort(key=lambda x: order.get(x["kind"], x.get("ch", 0)))
        out = build(spec, spec["file"])
        h = open(out).read()
        h = re.sub(r'const CH=\[[^\]]*\];', CH, h, count=1)
        open(out, "w").write(h)
        print("built", out)
