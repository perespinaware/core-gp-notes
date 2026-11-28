"""Adds NICE in 5 Steps entries for Core Evidence and Learning for General Practice (8 topics).
Run once from the site root: python3 tools/ev_steps.py (skips ids already present)."""
import json

def E(i, kw, topic, src, url, lesson, steps, ex, cs): return (i, kw, topic, src, url, lesson, steps, ex, cs)
EA = "https://www.legislation.gov.uk/ukpga/2010/15/contents"
T = [
 E("vebp", "evidence-based practice EBM Sackett 5 As ask acquire appraise apply assess PICO 6S pyramid POEMs DOEs information mastery usefulness Cochrane CKS", "Evidence-based practice: asking and finding answers", "Sackett, BMJ 1996", "https://www.bmj.com/content/312/7023/71", "evidence-based-practice.html",
  ["EBP: research evidence + clinical expertise + patient values", "Ask a PICO question", "Acquire from the top of the 6S pyramid", "Prefer POEMs to DOEs", "Apply with the patient, then assess"],
  ["Sackett (1996): conscientious, explicit, judicious use of current best evidence.", "Patient, Intervention, Comparison, Outcome.", "Systems and summaries (NICE, CKS, BNF) before single studies.", "Patient-oriented outcomes (death, stroke, symptoms) over surrogates (BP, HbA1c).", "The 5 As end with Assess; usefulness = relevance × validity ÷ work."],
  [("Three parts of EBP?", ["Evidence, expertise, values", "Guidelines, audit, research", "Cost, safety, efficacy", "NICE, CKS, BNF"], "Step 1."),
   ("“C” in PICO?", ["Comparison", "Cost", "Condition", "Context"], "Step 2."),
   ("Top of the 6S pyramid?", ["Systems", "Studies", "Syntheses", "Synopses"], "Step 3."),
   ("Which is a POEM?", ["Hip fracture", "Bone density", "HbA1c", "LDL"], "Step 4."),
   ("Last of the 5 As?", ["Assess", "Apply", "Appraise", "Ask"], "Step 5.")]),
 E("vgrade", "levels of evidence hierarchy GRADE high moderate low very low risk of bias inconsistency indirectness imprecision publication bias NICE wording offer consider technology appraisal 3 months AGREE II", "Levels of evidence, GRADE and how guidelines are made", "GRADE Working Group", "https://www.gradeworkinggroup.org/", "grade-guidelines.html",
  ["Match design to question: RCT for treatment, cohort for prognosis", "GRADE: high, moderate, low, very low", "Rate down: bias, inconsistency, indirectness, imprecision, publication bias", "NICE: “offer” strong, “consider” weaker", "Technology appraisals must be funded, usually within 3 months"],
  ["Systematic reviews of RCTs sit at the top for treatment questions.", "RCTs start high; observational studies start low.", "Rate up for large effect, dose–response, or confounding that would reduce the effect.", "“Must” signals a legal duty or serious consequences.", "Guidelines aren't legally binding; appraise guidelines with AGREE II."],
  [("Best design for prognosis?", ["Cohort", "RCT", "Case–control", "Case report"], "Step 1."),
   ("GRADE levels?", ["Four", "Three", "Five", "Two"], "Step 2."),
   ("Studies disagree. Domain?", ["Inconsistency", "Imprecision", "Indirectness", "Bias"], "Step 3."),
   ("NICE wording for weaker recommendation?", ["Consider", "Offer", "Must", "Refer"], "Step 4."),
   ("Funding after a positive TA?", ["Within 3 months", "Never", "2 years", "Voluntary"], "Step 5.")]),
 E("vappraise", "critical appraisal CASP reporting checklists CONSORT PRISMA STROBE STARD COREQ SRQR CHEERS SPIRIT TRIPOD CARE SQUIRE EQUATOR RoB 2 QUADAS-2 AMSTAR 2 publication bias outcome switching", "Critical appraisal tools and reporting checklists", "EQUATOR Network", "https://www.equator-network.org/", "appraisal-checklists.html",
  ["Ask: valid? results? applicable?", "CONSORT for RCTs; PRISMA for reviews", "STROBE observational; STARD diagnostic", "RoB 2, QUADAS-2, AMSTAR 2 judge quality", "Watch for outcome switching and publication bias"],
  ["CASP checklists follow these three sections; judge validity first.", "Reporting checklists say what to include, not how good a study is.", "CHEERS economics, TRIPOD prediction models, SQUIRE quality improvement, COREQ qualitative.", "RoB 2 for trials, QUADAS-2 for diagnostic studies, AMSTAR 2 for systematic reviews.", "Trial registration before the first participant guards against outcome switching."],
  [("Checklist for an RCT?", ["CONSORT", "PRISMA", "STROBE", "STARD"], "Step 2."),
   ("Checklist for a case–control study?", ["STROBE", "CONSORT", "PRISMA", "CHEERS"], "Step 3."),
   ("Tool for diagnostic study bias?", ["QUADAS-2", "AMSTAR 2", "RoB 2", "CASP"], "Step 4."),
   ("First appraisal question?", ["Valid?", "Significant?", "Recent?", "Funded?"], "Step 1."),
   ("Asymmetric funnel plot?", ["Publication bias", "No bias", "Large effect", "Good blinding"], "Step 5.")]),
 E("vwisely", "evidence practice gap 17 years implementation audit feedback overdiagnosis overtreatment quaternary prevention Choosing Wisely BRAN medical reversal conflicts of interest ABPI PMCPA Disclosure UK", "Using evidence wisely: implementation, overdiagnosis and conflicts of interest", "Choosing Wisely UK", "https://www.aomrc.org.uk/choosing-wisely/", "using-evidence-wisely.html",
  ["Research takes about 17 years to reach practice", "Close gaps with audit and feedback, prompts, outreach", "Avoid overdiagnosis: quaternary prevention", "Read headlines for absolute risk", "Declare and manage conflicts of interest"],
  ["Morris, Wooding and Grant (2011).", "Fix the barrier: clinician, patient, system or evidence.", "Choosing Wisely UK (AoMRC, 2016): Benefits, Risks, Alternatives, Nothing (BRAN).", "Relative risks sound bigger than absolute risks.", "ABPI Code enforced by the PMCPA; payments on Disclosure UK; GMC: patients' interests first."],
  [("Research-to-practice gap?", ["17 years", "6 months", "2 years", "50 years"], "Step 1."),
   ("Protecting from overmedicalisation?", ["Quaternary prevention", "Primary", "Secondary", "Tertiary"], "Step 3."),
   ("Choosing Wisely questions?", ["BRAN", "SOCRATES", "ICE", "SPIKES"], "Step 3."),
   ("Who enforces the ABPI Code?", ["PMCPA", "MHRA", "GMC", "NICE"], "Step 5."),
   ("Best evidence-based implementation strategy?", ["Audit and feedback", "Leaflets alone", "Penalties", "Posters"], "Step 2.")]),
 E("vethics", "research ethics Nuremberg Code Declaration of Helsinki 2024 Belmont GCP ICH E6 R3 HRA REC MHRA CTIMP audit service evaluation consent withdraw Mental Capacity Act 30-34 consultee section 251 misconduct fabrication falsification plagiarism equipoise", "Research ethics, governance and consent", "Health Research Authority", "https://www.hra.nhs.uk/", "research-ethics.html",
  ["Nuremberg (1947): consent essential; Helsinki (1964, revised 2024)", "Research needs REC and HRA approval; audit doesn't", "Drug trials (CTIMPs) also need the MHRA", "Consent: informed, written, free to withdraw", "Misconduct: fabrication, falsification, plagiarism"],
  ["Equipoise justifies randomisation; placebo only when no proven treatment exists or for compelling reasons.", "Use the HRA “Is my study research?” tool; service evaluation doesn't need a REC.", "New UK clinical trials regulations came into force on 28 April 2026.", "Adults lacking capacity: MCA ss30–34 and a consultee (non-drug research).", "Identifiable data without consent needs section 251 support via the CAG."],
  [("First code: consent essential?", ["Nuremberg", "Helsinki", "Belmont", "Geneva"], "Step 1."),
   ("Comparing care with NICE targets needs a REC?", ["No: audit", "Yes", "Only if published", "Only with MHRA"], "Step 2."),
   ("Who authorises drug trials?", ["MHRA", "NICE", "GMC", "CQC"], "Step 3."),
   ("Patient leaves a trial?", ["Allowed, care unaffected", "Not allowed", "Needs a reason", "Loses NHS care"], "Step 4."),
   ("Making up data?", ["Fabrication", "Falsification", "Plagiarism", "Spin"], "Step 5.")]),
 E("vlearn", "learning theories andragogy Knowles Kolb cycle Honey Mumford learning styles Vygotsky zone of proximal development Dreyfus conscious competence Miller pyramid Bloom taxonomy formative summative validity reliability", "How doctors learn: learning theories and assessment", "Educational theory", "https://www.rcgp.org.uk/mrcgp-exams", "learning-theories.html",
  ["Adults learn best when self-directed and problem-centred (Knowles)", "Kolb: experience → reflect → conceptualise → experiment", "Scaffold within the zone of proximal development (Vygotsky)", "Miller: knows, knows how, shows how, does", "Assessment: formative vs summative; valid vs reliable"],
  ["Andragogy.", "Honey and Mumford styles map onto Kolb, but matching styles has weak evidence.", "Dreyfus: novice to expert; conscious competence: four stages.", "AKT tests knows/knows how, SCA shows how, WPBA does; Bloom's top level is create.", "Utility = reliability × validity × educational impact × acceptability × cost."],
  [("Andragogy?", ["Knowles", "Kolb", "Miller", "Bloom"], "Step 1."),
   ("First stage of Kolb?", ["Concrete experience", "Reflection", "Theory", "Experiment"], "Step 2."),
   ("Can do with help?", ["Zone of proximal development", "Unconscious competence", "Novice", "Surface learning"], "Step 3."),
   ("SCA tests which Miller level?", ["Shows how", "Knows", "Does", "Knows how"], "Step 4."),
   ("Consistent results?", ["Reliability", "Validity", "Acceptability", "Impact"], "Step 5.")]),
 E("vteach", "teaching feedback Pendleton SET-GO ALOBA one-minute preceptor microskills SNAPPS Peyton four steps Tuckman forming storming norming performing Johari window PUNs DENs educational supervisor", "Teaching methods, feedback and supervision", "RCGP", "https://www.rcgp.org.uk/mrcgp-exams/wpba", "teaching-feedback.html",
  ["Pendleton: learner says what went well first", "SET-GO: saw, else, think, goal, offer", "One-minute preceptor: get a commitment first", "Peyton: demonstrate, deconstruct, comprehend, perform", "PUNs and DENs find learning needs"],
  ["Then teacher adds, learner says what to improve, teacher adds, agree action plan.", "Silverman and Kurtz; learner-centred, like ALOBA.", "Probe, teach a general rule, reinforce, correct; SNAPPS is the learner-led version.", "Better than “see one, do one, teach one”.", "Tuckman: forming, storming, norming, performing; Johari: feedback shrinks the blind area."],
  [("Pendleton step 1?", ["Learner: what went well", "Teacher: what went wrong", "Action plan", "Teacher: what went well"], "Step 1."),
   ("“E” in SET-GO?", ["What else did you see?", "Evaluate", "Explain", "Examine"], "Step 2."),
   ("First microskill?", ["Get a commitment", "Give the answer", "Correct mistakes", "Teach a rule"], "Step 3."),
   ("Peyton step 1?", ["Silent demonstration", "Learner performs", "Explain slowly", "Learner explains"], "Step 4."),
   ("Team arguing over roles?", ["Storming", "Forming", "Norming", "Performing"], "Step 5.")]),
 E("vreflect", "reflection Gibbs Schön reflection in action on action Rolfe Driscoll what so what now what appraisal revalidation 5 years responsible officer six types supporting information CPD credits burnout Maslach Practitioner Health", "Reflection, appraisal and lifelong learning", "GMC", "https://www.gmc-uk.org/registration-and-licensing/managing-your-registration/revalidation", "reflection-appraisal.html",
  ["Gibbs: description, feelings, evaluation, analysis, conclusion, action plan", "Schön: reflection in and on action", "Appraisal yearly; revalidation every 5 years via the RO", "Six types of supporting information", "Recognise burnout; seek confidential help"],
  ["Rolfe/Driscoll: What? So what? Now what? Anonymise and focus on learning.", "The 2018 guidance: the GMC doesn't ask for reflective notes to investigate concerns.", "Recommendation: revalidate, defer or non-engagement; no fixed CPD credit number.", "CPD, QI, significant events, colleague feedback, patient feedback, compliments and complaints.", "Maslach: exhaustion, depersonalisation, reduced accomplishment; NHS Practitioner Health."],
  [("Last Gibbs stage?", ["Action plan", "Description", "Feelings", "Analysis"], "Step 1."),
   ("Reflection in action?", ["Schön", "Gibbs", "Kolb", "Knowles"], "Step 2."),
   ("Revalidation cycle?", ["5 years", "1 year", "3 years", "10 years"], "Step 3."),
   ("Supporting information?", ["Significant events", "Income", "List size", "Patients seen"], "Step 4."),
   ("Cynical, detached GP?", ["Depersonalisation", "Exhaustion", "Low accomplishment", "Presenteeism"], "Step 5.")]),
]

def js(s): return json.dumps(s, ensure_ascii=False)
data = open("steps/data.js").read(); expl = open("steps/explain.js").read(); cases = open("steps/cases.js").read()
add_d, add_e, add_c = [], [], []
for (i, kw, topic, src, url, lesson, steps, ex, cs) in T:
    if f'id:"{i}"' in data: continue
    assert len(steps) == len(ex) == len(cs) == 5, i
    add_d.append(f' {{id:{js(i)},kw:{js(kw)},cat:"evidence",topic:{js(topic)},src:{js(src)},url:{js(url)},lesson:{js("../evidence/" + lesson)},steps:[\n' + ",\n".join("  " + js(s) for s in steps) + "]}")
    add_e.append(f"{i}:{js(ex)}")
    add_c.append(f"{i}:" + js([{"k": k + 1, "s": s, "o": o, "e": f"Step {k + 1}: {e}"} for k, (s, o, e) in enumerate(cs)]))
if add_d:
    data = data.rstrip().rstrip("];").rstrip() + ",\n" + ",\n".join(add_d) + "\n];\n"
    expl = expl.rstrip().rstrip("};").rstrip() + ",\n" + ",\n".join(add_e) + "\n};\n"
    cases = cases.rstrip().rstrip("};").rstrip() + ",\n" + ",\n".join(add_c) + "\n};\n"
    open("steps/data.js", "w").write(data); open("steps/explain.js", "w").write(expl); open("steps/cases.js", "w").write(cases)
print("added", len(add_d))
