from _h import case, step, G
C = []
L = "../evidence/"
K = "evidence"

def q(s, right, wrong, e, why, solo, bad=None):
    assert len(wrong) == 4 and len(why) == 4, s
    return step(s, [right] + wrong, 0, e, [""] + why, solo, bad=bad)

C.append(case("vebp", "Evidence-based practice: asking and finding answers", K, "The newspaper drug",
 "Mr Peter Lane, 66 · type 2 diabetes", "“I read about a new tablet that lowers sugar brilliantly. Should I switch?”",
 [G("HbA1c", "56 on metformin.", 1, "Context"), G("Article claim", "Lowers HbA1c by 10 mmol/mol.", 1, "DOE"), G("Heart attack data", "Not reported.", 1, "POEM missing"),
  G("Priorities", "Wants to avoid a stroke like his father.", 1, "Values"), G("Side effects", "Not mentioned.", 1, "Harms"), G("Dog", "Spaniel.", 0, "Not relevant")],
 [q("Which outcome matters most to him?", "Stroke and heart attack (a POEM)", ["HbA1c alone", "Fasting glucose", "Weight on the scales today", "Insulin levels"],
    "Patient-oriented evidence that matters.", ["DOE.", "DOE.", "Surrogate.", "Surrogate."], "POEM in diabetes?"),
  q("Best first source to check the drug?", "NICE guidance, CKS or the BNF", ["The newspaper article", "A single trial abstract", "A drug company leaflet", "Social media"],
    "Start high on the 6S pyramid.", ["Unreliable.", "Lower level.", "Biased.", "Unreliable."], "Quick reliable source?"),
  q("Which three things should guide the decision?", "Best evidence, clinical expertise and his values", ["Cost, guideline and the newspaper", "Only the latest trial", "Only his preference", "Only your experience"],
    "Sackett's definition.", ["Incomplete.", "Incomplete.", "Incomplete.", "Incomplete."], "Three parts of EBP?")],
 L + "evidence-based-practice.html", ["POEMs over DOEs", "Top of the 6S pyramid", "Evidence, expertise, values"], mins=3))

C.append(case("vgrade", "Levels of evidence, GRADE and how guidelines are made", K, "“Offer” or “consider”?",
 "Tutorial with your trainer · reading a NICE guideline", "Trainer: “NICE says ‘consider’ for this drug, but ‘offer’ for that one. What's the difference?”",
 [G("Recommendation A", "“Offer”.", 1, "Strong"), G("Recommendation B", "“Consider”.", 1, "Weaker"), G("Evidence for B", "Small observational studies.", 1, "GRADE low"),
  G("Trials for A", "Large RCTs, consistent.", 1, "GRADE high"), G("Drug C", "Positive technology appraisal.", 1, "Funding"), G("Room", "Cold.", 0, "Not relevant")],
 [q("What does “consider” mean?", "A weaker recommendation; benefits and harms more closely balanced", ["A legal duty", "Strong recommendation", "No evidence at all", "Only for specialists"],
    "NICE wording.", ["That's “must”.", "That's “offer”.", "Some evidence.", "Not specialists only."], "NICE “consider”?"),
  q("Where does GRADE start observational evidence?", "Low", ["High", "Moderate", "Very low", "Not graded"],
    "RCTs start high.", ["RCTs.", "Not the start.", "Can be rated down to this.", "Graded."], "GRADE start for observational?"),
  q("After a positive technology appraisal, commissioners must usually…", "Fund it within 3 months", ["Do nothing", "Fund in 2 years", "Wait for a guideline", "Fund privately only"],
    "TAs carry a funding direction.", ["Mandatory.", "Too slow.", "Not required.", "Wrong."], "TA funding?")],
 L + "grade-guidelines.html", ["Consider = weaker", "Observational starts low", "TAs funded in 3 months"], mins=3))

C.append(case("vappraise", "Critical appraisal tools and reporting checklists", K, "Journal club",
 "Practice journal club · you lead", "The paper: an RCT of a new inhaler. Your trainer asks which checklists to use.",
 [G("Design", "Randomised, double-blind.", 1, "CONSORT"), G("Primary outcome", "Changed from the registered protocol.", 1, "Outcome switching"),
  G("Follow-up", "25% lost.", 1, "Attrition"), G("Analysis", "Per-protocol only.", 1, "Bias"), G("Funding", "Manufacturer.", 1, "Conflict"), G("Font", "Small.", 0, "Not relevant")],
 [q("Which reporting checklist applies?", "CONSORT", ["PRISMA", "STROBE", "STARD", "CHEERS"],
    "RCT reporting.", ["Reviews.", "Observational.", "Diagnostic.", "Economic."], "RCT checklist?"),
  q("The primary outcome differs from the registered protocol. This is…", "Outcome switching", ["Publication bias", "Lead-time bias", "Contamination", "Recall bias"],
    "Inflates false-positive findings.", ["Different problem.", "Screening.", "Trial arms mixing.", "Case–control."], "Changed primary outcome?"),
  q("What should you judge first?", "Validity", ["The p-value", "The journal's impact factor", "The authors' fame", "The press release"],
    "If not valid, results don't matter.", ["Second.", "Irrelevant.", "Irrelevant.", "Irrelevant."], "First appraisal step?")],
 L + "appraisal-checklists.html", ["CONSORT for RCTs", "Watch outcome switching", "Validity first"], mins=3))

C.append(case("vwisely", "Using evidence wisely: implementation, overdiagnosis and conflicts of interest", K, "The full-body scan",
 "Mrs Diane Ross, 52 · well · worried", "“My friend had a private full-body scan. I want one too, just to be safe.”",
 [G("Symptoms", "None.", 1, "Well"), G("Worry", "Friend's cancer.", 1, "Concern"), G("Private scan", "Finds incidental lumps often.", 1, "Incidentaloma"),
  G("Screening", "Up to date.", 1, "Evidence-based route"), G("Headline", "“Scans save lives”.", 1, "Hype"), G("Car", "New.", 0, "Not relevant")],
 [q("Main risk of scanning a well person?", "Overdiagnosis and incidental findings", ["Missing all cancers", "No risk at all", "Guaranteed cure", "Radiation-free certainty"],
    "Incidentalomas lead to more tests and harm.", ["Not the main issue.", "There are risks.", "Untrue.", "Untrue."], "Full-body scan risk?"),
  q("Protecting patients from unnecessary intervention is…", "Quaternary prevention", ["Primary prevention", "Secondary prevention", "Tertiary prevention", "Health promotion"],
    "Jamoulle.", ["Stops disease.", "Screening.", "Reduces complications.", "Different."], "Avoiding overmedicalisation?"),
  q("Which questions help her decide?", "Benefits, Risks, Alternatives, and what if I do Nothing?", ["Who, what, where, when?", "ICE only", "SOCRATES", "ABCDE"],
    "Choosing Wisely BRAN.", ["Not specific.", "Useful but different.", "Pain.", "Emergencies."], "Choosing Wisely questions?")],
 L + "using-evidence-wisely.html", ["Overdiagnosis", "Quaternary prevention", "BRAN"], mins=3))

C.append(case("vethics", "Research ethics, governance and consent", K, "Audit or research?",
 "Practice meeting · project ideas", "Partner: “Let's compare our asthma care with NICE, and also try randomising patients to two inhalers.”",
 [G("Project 1", "Measure care against NICE standards.", 1, "Audit"), G("Project 2", "Randomise to two inhalers.", 1, "Research"),
  G("Data", "Identifiable records.", 1, "Confidentiality"), G("Some patients", "Have dementia.", 1, "Capacity"), G("Funding", "None.", 0, "Context"), G("Biscuits", "Plentiful.", 0, "Not relevant")],
 [q("Does project 1 need a research ethics committee?", "No: it's clinical audit", ["Yes, always", "Only if published", "Only with MHRA", "Only with patient consent forms"],
    "Audit measures care against a standard.", ["Not for audit.", "Publication doesn't decide.", "Not a drug trial.", "Not required."], "Audit and ethics?"),
  q("Project 2 (randomising inhalers) needs…", "Research ethics committee and HRA approval", ["Nothing, both licensed", "Practice manager approval", "Only verbal consent", "Only an audit registration"],
    "Randomisation = research.", ["Still research.", "Not enough.", "Not enough.", "Wrong category."], "Randomising patients?"),
  q("Adults lacking capacity in non-drug research are governed by…", "Mental Capacity Act ss30–34, with a consultee", ["Mental Health Act", "Children Act", "Care Act", "Human Tissue Act only"],
    "Approval plus consultee.", ["Wrong law.", "Children.", "Social care.", "Tissue."], "Capacity in research?")],
 L + "research-ethics.html", ["Audit: no REC", "Research: REC and HRA", "MCA ss30–34"], mins=3))

C.append(case("vlearn", "How doctors learn: learning theories and assessment", K, "Teaching the FY2",
 "You supervise an FY2 in practice", "FY2: “I learn best by doing. Can you just let me try joint injections?”",
 [G("Skill level", "Never done one.", 1, "Novice"), G("Insight", "Knows she can't yet.", 1, "Conscious incompetence"),
  G("Support needed", "Can do it with guidance.", 1, "ZPD"), G("Assessment", "DOPS later.", 1, "Does"), G("Style claim", "“Activist learner”.", 1, "Weak evidence"), G("Coffee", "Black.", 0, "Not relevant")],
 [q("She knows she can't yet do it. Which stage?", "Conscious incompetence", ["Unconscious incompetence", "Conscious competence", "Unconscious competence", "Expert"],
    "Best time to teach.", ["Not aware.", "Not yet able.", "Automatic.", "Dreyfus."], "Aware of the gap?"),
  q("Doing it with your guidance reflects…", "The zone of proximal development (Vygotsky)", ["Andragogy", "Miller's pyramid", "Bloom's taxonomy", "Surface learning"],
    "Scaffolding.", ["Adult learning.", "Assessment.", "Objectives.", "Learning approach."], "Learning with support?"),
  q("Assessing her performing it in real practice tests which Miller level?", "Does", ["Knows", "Knows how", "Shows how", "Creates"],
    "Workplace performance.", ["Knowledge.", "Applied knowledge.", "Simulated.", "Bloom."], "Real-practice assessment?")],
 L + "learning-theories.html", ["Conscious incompetence", "Scaffold in the ZPD", "Miller: does"], mins=3))

C.append(case("vteach", "Teaching methods, feedback and supervision", K, "Debrief after a COT",
 "You watched your trainee's consultation", "Trainee: “That went badly, didn't it?”",
 [G("Went well", "Good rapport, clear ICE.", 1, "Strength"), G("To improve", "No safety net.", 1, "Gap"), G("Trainee's mood", "Anxious.", 1, "Learner-centred"),
  G("Time", "10 minutes.", 1, "Brief"), G("Model known", "Pendleton.", 1, "Structure"), G("Weather", "Rain.", 0, "Not relevant")],
 [q("Using Pendleton, what comes first?", "The trainee says what went well", ["You list mistakes", "You say what went well", "Agree an action plan", "Trainee says what went badly"],
    "Learner first, positives first.", ["Not first.", "Second.", "Last.", "Third."], "Pendleton step 1?"),
  q("Good feedback should be…", "Specific, timely and about behaviour", ["General and delayed", "About personality", "As long as possible", "Without an action plan"],
    "Focused feedback.", ["Unhelpful.", "Unfair.", "Overwhelming.", "Incomplete."], "Good feedback?"),
  q("A missed safety net on a patient with fever leads you both to study the topic. This is…", "A PUN leading to a DEN", ["Johari window", "Tuckman", "Peyton", "SNAPPS"],
    "Eve's learning needs model.", ["Self-awareness.", "Groups.", "Skills.", "Case presentation."], "Patient need to learning need?")],
 L + "teaching-feedback.html", ["Pendleton: learner first", "Specific feedback", "PUNs and DENs"], mins=3))

C.append(case("vreflect", "Reflection, appraisal and lifelong learning", K, "The first appraisal",
 "Dr Sam Ali, 34 · newly qualified GP", "“My first appraisal is next month. What do I need, and should I write up the missed diagnosis?”",
 [G("Event", "Missed appendicitis; patient recovered.", 1, "Significant event"), G("Worry", "Reflections used against him.", 1, "2018 guidance"),
  G("CPD", "Counting credits obsessively.", 1, "No fixed number"), G("Mood", "Exhausted, cynical.", 1, "Burnout"), G("Feedback", "None yet.", 1, "Once per cycle"), G("Hobby", "Cycling.", 0, "Context")],
 [q("Which reflective model ends with an action plan?", "Gibbs", ["Schön", "Pendleton", "Johari", "Tuckman"],
    "Six stages.", ["In/on action.", "Feedback.", "Self-awareness.", "Groups."], "Model ending in action plan?"),
  q("Does the GMC ask doctors for reflective notes to investigate concerns?", "No", ["Yes, always", "Only for GPs", "Only for trainees", "Only after complaints"],
    "2018 reflective practitioner guidance.", ["Wrong.", "Wrong.", "Wrong.", "Wrong."], "GMC and reflections?"),
  q("He feels exhausted and cynical. Best support?", "Speak to his GP or NHS Practitioner Health", ["Self-prescribe", "Ignore it", "Work more sessions", "Wait for revalidation"],
    "Confidential support for doctors.", ["Unsafe.", "Unsafe.", "Worsens burnout.", "Too late."], "Doctor with burnout?")],
 L + "reflection-appraisal.html", ["Gibbs ends with action", "Reflection is safe", "Get help early"], mins=3))
