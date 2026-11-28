from _h import case, step, G
C = []
L = "../quality/"
K = "quality"

def q(s, right, wrong, e, why, solo, bad=None):
    assert len(wrong) == 4 and len(why) == 4, s
    return step(s, [right] + wrong, 0, e, [""] + why, solo, bad=bad)

C.append(case("qcont", "Continuity of care", K, "Nine clinicians in six months",
 "Mrs Joan Ellis, 84 · heart failure, COPD, frailty", "Daughter: “Mum's seen nine different people this year. Nobody knows her any more.”",
 [G("Contacts", "9 clinicians in 6 months.", 1, "Fragmented"), G("Admissions", "Two this year.", 1, "Risk"), G("Medicines", "14 items, no recent review.", 1, "Polypharmacy"),
  G("Preference", "Happy to wait for one GP.", 1, "Offer to wait"), G("Care plan", "None recorded.", 1, "Informational"), G("Garden", "Roses.", 0, "Not relevant")],
 [q("Which type of continuity is most lacking?", "Relational", ["Informational only", "Management only", "Geographical", "None"],
    "She has no ongoing relationship with one clinician.", ["Also weak, but not the main gap.", "Not the main gap.", "Not a type.", "Clearly lacking."], "No consistent clinician?"),
  q("What is the evidence on relational continuity?", "Linked to lower mortality and fewer admissions", ["No benefit", "Raises costs only", "Only helps children", "Increases admissions"],
    "Pereira Gray 2018 and later studies.", ["Wrong.", "Wrong.", "Wrong.", "Wrong."], "Continuity evidence?"),
  q("Best action?", "Allocate a usual GP, book her with them and agree a care plan", ["Keep booking whoever is free", "Refer to geriatrics only", "Send her to A&E when unwell", "Stop her medicines"],
    "Prioritise her cohort for continuity (2026/27 contract).", ["Continues the problem.", "Incomplete.", "Reactive.", "Unsafe."], "Fixing fragmented care?")],
 L + "continuity-of-care.html", ["Relational continuity", "Lower mortality", "Usual GP and care plan"], mins=3))

C.append(case("qquality", "What is quality? Frameworks, measures and the CQC", K, "Before the CQC visit",
 "Practice meeting · CQC visit next month", "Practice manager: “Let's sort our evidence by the CQC key questions.”",
 [G("Vaccine fridge", "Logged above 8 °C twice.", 1, "Safe"), G("Diabetes reviews", "Below NICE standard.", 1, "Effective"), G("Online access", "Capped after 10am.", 1, "Responsive"),
  G("Governance", "No significant event log.", 1, "Well-led"), G("Feedback", "Patients say staff are kind.", 1, "Caring"), G("Car park", "New lines.", 0, "Not relevant")],
 [q("The fridge temperature problem falls under which key question?", "Safe", ["Effective", "Caring", "Responsive", "Well-led"],
    "Medicines and cold chain safety.", ["Outcomes and evidence.", "Compassion.", "Access.", "Leadership."], "Cold chain failure?"),
  q("Diabetes reviews below the NICE standard is which Donabedian element?", "Process", ["Structure", "Outcome", "Balancing", "Input"],
    "What is done for patients.", ["Resources.", "Health result.", "QI term.", "Not Donabedian."], "Reviews done?"),
  q("Which regulation sets the duty of candour?", "Regulation 20 (Regulated Activities Regulations 2014)", ["Section 251", "Regulation 1", "The Equality Act", "The Data Protection Act"],
    "Fundamental standard.", ["Data.", "Wrong.", "Wrong.", "Wrong."], "Candour regulation?")],
 L + "quality-frameworks-cqc.html", ["Five key questions", "Donabedian", "Regulation 20"], mins=3))

C.append(case("qsafety", "Patient safety science: human factors, error and just culture", K, "The wrong drug",
 "Significant event meeting", "A patient was prescribed amiloride instead of amlodipine. The GP was running 50 minutes late.",
 [G("Error", "Wrong drug picked from a list.", 1, "Slip"), G("Workload", "40 contacts, running late.", 1, "HALT"), G("IT", "Similar names adjacent in pick-list.", 1, "Latent condition"),
  G("Harm", "Mild hyperkalaemia, recovered.", 1, "Candour"), G("Other GPs", "Two near misses last year.", 1, "Substitution"), G("Lunch", "Missed.", 1, "HALT")],
 [q("What type of error was this?", "Slip", ["Lapse", "Mistake", "Violation", "Deliberate harm"],
    "Right plan, wrong action.", ["Memory.", "Wrong plan.", "Deliberate.", "No intent."], "Wrong item clicked?"),
  q("Two colleagues nearly did the same. Which just culture test does this inform?", "Substitution test", ["Foresight test", "Health test", "Deliberate harm test", "Bolam test"],
    "Points to a system problem.", ["Protocols.", "Illness.", "Intent.", "Negligence."], "Peers would do the same?"),
  q("Where should the event be recorded nationally?", "LFPSE", ["Yellow Card", "NRLS", "CQC portal", "GMC"],
    "LFPSE replaced NRLS.", ["Adverse reactions.", "Closed.", "Not for this.", "Not for this."], "National safety reporting?")],
 L + "patient-safety-science.html", ["Slip", "Substitution test", "Report on LFPSE"], mins=3))

C.append(case("qdiag", "Diagnostic error, cognitive bias and test results", K, "“Just her anxiety again”",
 "Ms Rachel Ford, 38 · known health anxiety · third visit", "“I'm still breathless. The last doctor said it was anxiety.”",
 [G("Notes", "“Health anxiety” in every entry.", 1, "Momentum"), G("Heart rate", "112.", 1, "Red flag"), G("Sats", "93%.", 1, "Red flag"),
  G("Pill", "Started combined pill 6 weeks ago.", 1, "VTE risk"), G("Leg", "Calf ache.", 1, "DVT"), G("Job", "Teacher.", 0, "Context")],
 [q("Which bias led to earlier dismissals?", "Diagnosis momentum", ["Availability", "Search satisficing", "Hindsight bias", "Overconfidence"],
    "A label passed through notes.", ["Recent cases.", "Stopping after one finding.", "After the event.", "Possible, not best."], "Label carried forward?"),
  q("What should you do now?", "Assess for PE urgently (same day, Wells score, admit or CTPA)", ["Reassure and review in a month", "Start an SSRI", "Refer for CBT", "Breathing exercises"],
    "Tachycardia, low sats and the pill.", ["Unsafe.", "Unsafe.", "Unsafe.", "Unsafe."], "Breathless, tachycardic, on the pill?"),
  q("Which strategy counters these biases?", "Diagnostic time-out: “what else could this be?”", ["See her faster", "Don't examine", "Follow the previous notes", "Order every test"],
    "Switch to System 2.", ["Worse.", "Unsafe.", "Repeats the bias.", "Not targeted."], "Debiasing?")],
 L + "diagnostic-error-results.html", ["Diagnosis momentum", "Act on red flags", "Time-out"], mins=3))

C.append(case("qinterface", "The primary–secondary care interface: referrals, discharge and shared care", K, "The discharge letter",
 "Mr Tom Hale, 71 · discharged after a fall", "The discharge summary arrived today. His repeat list hasn't changed yet.",
 [G("Summary arrived", "Day after discharge.", 0, "Within 24 h"), G("Changes", "Amlodipine stopped; apixaban started.", 1, "Reconcile"),
  G("Request", "“GP to chase CT result.”", 1, "Hospital's job"), G("New drug", "Specialist suggests a red-list drug.", 1, "Decline"), G("Fit note", "Not issued.", 1, "Hospital duty"), G("Dog", "Collie.", 0, "Not relevant")],
 [q("When should medicines reconciliation be done?", "Within 1 week of the discharge information, before prescribing", ["At his annual review", "Within 3 months", "Only if he asks", "Never"],
    "NICE NG5.", ["Too late.", "Too late.", "Unsafe.", "Unsafe."], "Reconcile when?"),
  q("The letter asks the GP to chase a hospital CT result. What should happen?", "Return it: the hospital acts on its own tests", ["Chase it", "Ignore it", "Tell the patient to wait", "Repeat the CT"],
    "NHS Standard Contract.", ["Not GP's role.", "Unsafe.", "Unsafe.", "Duplicates."], "Hospital result request?"),
  q("The specialist asks the GP to start a red-list drug. What should the GP do?", "Decline: red-list drugs are specialist only", ["Prescribe it", "Ask him to buy it", "Halve the dose", "Use a PGD"],
    "Traffic-light system.", ["Wrong list.", "Wrong.", "Wrong.", "Wrong."], "Red-list request?")],
 L + "interface-shared-care.html", ["Reconcile within 1 week", "Hospital owns its results", "Red = specialist"], mins=3))

C.append(case("qrxsys", "Safe prescribing systems: repeats, errors and reviews", K, "The repeat stack",
 "Monday afternoon · 80 repeat requests", "The receptionist says: “These all need signing before 5.”",
 [G("Lithium", "Level 10 months ago.", 1, "Overdue"), G("Methotrexate", "Prescribed “as directed”.", 1, "Unsafe instruction"), G("NSAID", "Patient with previous ulcer, no PPI.", 1, "PINCER"),
  G("New drug added", "By receptionist.", 1, "Authorisation"), G("Alerts", "Dozens of pop-ups.", 1, "Alert fatigue"), G("Coffee", "Cold.", 0, "Not relevant")],
 [q("About how many prescription items contain an error (PRACtICe)?", "1 in 20", ["1 in 2", "1 in 200", "1 in 2,000", "1 in 5"],
    "GMC 2012.", ["Too high.", "Too low.", "Too low.", "Too high."], "Error rate?"),
  q("NSAID with previous ulcer and no PPI is the kind of hazard found by…", "PINCER searches", ["eRD", "EPS", "QOF", "Yellow Card"],
    "Pharmacist-led IT intervention.", ["Dispensing.", "Transmission.", "Payments.", "Adverse reactions."], "Hazardous prescribing search?"),
  q("What's the key principle when signing repeats?", "The signer is responsible for every item", ["The receptionist is responsible", "Pre-authorised items need no check", "The pharmacist is responsible", "Speed matters most"],
    "Check each item.", ["Not authorised.", "Still your signature.", "Shared, not transferred.", "Unsafe."], "Signing repeats?")],
 L + "prescribing-systems.html", ["1 in 20 items", "PINCER", "Signer responsible"], mins=3))

C.append(case("qqi", "Quality improvement tools in practice", K, "Methotrexate monitoring",
 "Your QI project", "Only 60% of patients on methotrexate have up-to-date bloods. Your trainer asks you to improve it.",
 [G("Baseline", "60% up to date.", 1, "Data"), G("Aim", "Not yet set.", 1, "Model for Improvement"), G("Weekly data", "Can be plotted.", 1, "Run chart"),
  G("Side effect", "Phlebotomy waits rising.", 1, "Balancing"), G("Causes", "Unclear.", 1, "Fishbone"), G("Budget", "None.", 0, "Context")],
 [q("Which is a good aim?", "“90% of patients on methotrexate have up-to-date bloods by 31 March”", ["“Improve monitoring”", "“Do better”", "“Check some bloods”", "“Ask the CQC”"],
    "Specific, measurable, time-bound.", ["Vague.", "Vague.", "Vague.", "Irrelevant."], "Good QI aim?"),
  q("Rising phlebotomy waits are a…", "Balancing measure", ["Outcome measure", "Process measure", "Structure measure", "Special cause"],
    "Unintended effect.", ["Health result.", "Done for patients.", "Resource.", "Variation type."], "Unintended effect measure?"),
  q("Eight weeks of data are above the median in a row. This is…", "A shift", ["A trend", "Common cause noise", "An astronomical point", "Regression to the mean"],
    "6+ points one side.", ["5 rising/falling.", "It's a signal.", "Single point.", "Not this."], "8 points above median?")],
 L + "qi-tools.html", ["SMART aim", "Balancing measures", "Shift = 6+"], mins=3))

C.append(case("qteam", "Teams, delegation and safe workload", K, "The rota problem",
 "You're the duty doctor", "The rota shows the physician assistant on triage, and you have 48 contacts booked.",
 [G("PA rota", "On-the-day triage.", 1, "Leng"), G("Your list", "48 contacts.", 1, "Unsafe"), G("New pharmacist", "Running a diabetes clinic alone in week 1.", 1, "Delegation"),
  G("Claim", "Past patient claiming negligence (NHS care).", 1, "CNSGP"), G("Locum", "No induction pack.", 1, "Safety"), G("Weather", "Snow.", 0, "Context")],
 [q("After the Leng review, can the physician assistant do triage?", "No", ["Yes, if supervised later", "Yes, for children only", "Yes, if the GP is busy", "Only on weekends"],
    "No triage or undifferentiated patients in GP.", ["Not allowed.", "Not allowed.", "Not allowed.", "Not allowed."], "PA triage?"),
  q("Who covers the NHS negligence claim?", "CNSGP (NHS Resolution)", ["Your MDO only", "The CQC", "The ICB", "The patient"],
    "Since April 2019.", ["MDO for regulatory issues.", "Regulator.", "Commissioner.", "Wrong."], "NHS negligence claim?"),
  q("When delegating to the new pharmacist, you must make sure she is…", "Competent, informed and supervised", ["Paid more", "Senior to you", "Working alone", "Not told about the patients"],
    "GMC delegation guidance.", ["Irrelevant.", "Not required.", "Unsafe.", "Unsafe."], "Safe delegation?")],
 L + "teams-delegation.html", ["No PA triage", "CNSGP", "Delegate safely"], mins=3))
