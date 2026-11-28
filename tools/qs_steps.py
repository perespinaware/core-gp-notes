"""Adds NICE in 5 Steps entries for Core Quality and Safety for General Practice (8 topics).
Run once from the site root: python3 tools/qs_steps.py (skips ids already present)."""
import json

def E(i, kw, topic, src, url, lesson, steps, ex, cs): return (i, kw, topic, src, url, lesson, steps, ex, cs)
EA = "https://www.legislation.gov.uk/ukpga/2010/15/contents"
T = [
 E("qcont", "continuity of care relational informational management Haggerty mortality Pereira Gray UPC SLICC named GP risk stratification 2026/27 contract", "Continuity of care", "RCGP continuity toolkit", "https://www.rcgp.org.uk/", "continuity-of-care.html",
  ["Three types: relational, informational, management", "Relational continuity is linked to lower mortality", "Measure it: UPC, COC, SLICC", "Prioritise patients who benefit most", "2026/27: PCNs risk-stratify cohorts for continuity"],
  ["Haggerty (2003).", "Pereira Gray systematic review (BMJ Open 2018); fewer admissions and A&E visits.", "St Leonard's Index measures appointments with the personal list GP.", "Older, multimorbid, frail, end of life, mental health, complex social needs.", "Every patient has had a named GP since 2015; seeing them is what counts."],
  [("Same GP over years?", ["Relational", "Informational", "Management", "Episodic"], "Step 1."),
   ("Continuity and mortality?", ["Lower mortality", "No effect", "Higher mortality", "Unknown"], "Step 2."),
   ("Practice-level index from Exeter?", ["SLICC", "UPC", "QRISK", "IMD"], "Step 3."),
   ("Who benefits most?", ["Frail multimorbid older people", "Travellers", "One-off UTIs", "Sick notes"], "Step 4."),
   ("2026/27 PCN duty?", ["Risk-stratify cohorts", "Nothing", "Abolish named GPs", "Children only"], "Step 5.")]),
 E("qquality", "quality Donabedian structure process outcome IOM six aims STEEEP Maxwell six dimensions Darzi CQC five key questions ratings duty of candour regulation 20 GP Patient Survey QOF gaming", "What is quality? Frameworks, measures and the CQC", "CQC", "https://www.cqc.org.uk/", "quality-frameworks-cqc.html",
  ["Donabedian: structure, process, outcome", "IOM six aims; Maxwell six dimensions; Darzi three", "CQC: safe, effective, caring, responsive, well-led", "Four ratings; fundamental standards incl. candour (reg 20)", "Measure wisely: beware gaming"],
  ["Process measures are easier to change; outcomes matter most.", "IOM: safe, timely, effective, efficient, equitable, patient-centred. Darzi: safety, effectiveness, experience.", "CQC is moving from a single framework to sector-specific frameworks; key questions stay.", "Outstanding, good, requires improvement, inadequate.", "Exception reporting and target-chasing can hide poor care."],
  [("% with annual foot check?", ["Process", "Structure", "Outcome", "Balancing"], "Step 1."),
   ("Darzi's three?", ["Safety, effectiveness, experience", "Cost, speed, access", "STEEEP", "Structure, process, outcome"], "Step 2."),
   ("Fridge too warm: key question?", ["Safe", "Effective", "Caring", "Responsive"], "Step 3."),
   ("Duty of candour regulation?", ["20", "12", "251", "1"], "Step 4."),
   ("Exception coding to boost QOF?", ["Gaming", "Positive action", "Benchmarking", "Audit"], "Step 5.")]),
 E("qsafety", "patient safety human factors Reason slip lapse mistake violation Swiss cheese latent conditions active failures just culture substitution test Safety-II Hollnagel LFPSE NRLS PSIRF SEIPS SBAR HALT", "Patient safety science: human factors, error and just culture", "NHS England patient safety", "https://www.england.nhs.uk/patient-safety/", "patient-safety-science.html",
  ["Error types: slip, lapse, mistake, violation", "Swiss cheese: latent conditions plus active failures", "Just culture: substitution test", "Safety-II: learn from what goes right", "Report on LFPSE; respond with PSIRF principles"],
  ["Slip = attention, lapse = memory, mistake = wrong plan, violation = deliberate.", "Fix systems, not just people.", "Would a similar colleague have done the same? NHS England just culture guide (2018).", "Hollnagel; human factors such as HALT and SBAR handovers.", "LFPSE replaced NRLS; PSIRF piloted in general practice 2024–26."],
  [("Wrong drug clicked?", ["Slip", "Lapse", "Mistake", "Violation"], "Step 1."),
   ("Understaffing and bad IT design?", ["Latent conditions", "Active failure", "Violation", "Slip"], "Step 2."),
   ("Would a peer do the same?", ["Substitution test", "Foresight test", "Health test", "Bolam"], "Step 3."),
   ("Learning from success?", ["Safety-II", "Safety-I", "PSIRF", "RCA"], "Step 4."),
   ("Replaced NRLS?", ["LFPSE", "Yellow Card", "PSIRF", "Datix"], "Step 5.")]),
 E("qdiag", "diagnostic error cognitive bias System 1 System 2 anchoring availability premature closure confirmation search satisficing diagnosis momentum framing time-out test results responsibility safety netting claims", "Diagnostic error, cognitive bias and test results", "Croskerry 2003", "https://pubmed.ncbi.nlm.nih.gov/12915363/", "diagnostic-error-results.html",
  ["System 1 fast, System 2 slow", "Know the biases: anchoring, availability, premature closure", "Debias: time-out, must-not-miss list, red flags", "The requester is responsible for results", "Never rely on “no news is good news”"],
  ["Switch to System 2 when things don't fit or stakes are high.", "Also search satisficing, diagnosis momentum, framing and confirmation bias.", "Missed diagnosis is the commonest cause of claims against GPs.", "Practices need tracking and buddy systems; hospitals tell patients their own results.", "Agree how and when patients get results; safety net clearly."],
  [("Fast intuitive thinking?", ["System 1", "System 2", "Bayes", "Heuristic-free"], "Step 1."),
   ("First impression sticks?", ["Anchoring", "Availability", "Framing", "Momentum"], "Step 2."),
   ("Best debiasing step?", ["“What else could it be?”", "See faster", "Skip examination", "Order everything"], "Step 3."),
   ("Who acts on a result?", ["Requester", "Lab", "Receptionist", "Patient"], "Step 4."),
   ("“We'll call if abnormal”?", ["Unsafe", "Best practice", "Required", "GDPR breach"], "Step 5.")]),
 E("qinterface", "interface referral discharge summary 24 hours hospital results onward referral fit notes shared care prescriber responsibility red amber green medicines reconciliation 1 week Faster Diagnosis Standard 28 days Advice and Guidance SBAR", "The primary–secondary care interface: referrals, discharge and shared care", "NHS Standard Contract", "https://www.england.nhs.uk/nhs-standard-contract/26-27/", "interface-shared-care.html",
  ["Hospitals send discharge summaries within 24 hours", "Hospitals tell patients their own results and refer onward", "Shared care: the prescriber who signs is responsible", "Reconcile medicines within 1 week, before prescribing", "Faster Diagnosis Standard: 28 days"],
  ["NHS Standard Contract duties; return inappropriate requests.", "They also issue fit notes and shouldn't discharge after one missed appointment without review.", "Red = specialist only; amber = shared care; green = GP can start; GPs can decline.", "NICE NG5.", "Use Advice and Guidance (now in the GP contract) when unsure about referral."],
  [("Discharge summary deadline?", ["24 hours", "7 days", "14 days", "1 month"], "Step 1."),
   ("Hospital MRI result?", ["Hospital tells patient", "GP chases", "Patient waits", "Nobody"], "Step 2."),
   ("Red-list drug request?", ["Decline", "Prescribe", "Half dose", "Patient buys"], "Step 3."),
   ("Reconcile after discharge?", ["Within 1 week", "3 months", "Annual review", "Never"], "Step 4."),
   ("FDS?", ["28 days", "14 days", "62 days", "18 weeks"], "Step 5.")]),
 E("qrxsys", "prescribing errors PRACtICe 1 in 20 PINCER pharmacist IT intervention repeat prescribing authorisation review date monitoring eRD EPS structured medication review alert fatigue Yellow Card", "Safe prescribing systems: repeats, errors and reviews", "PRACtICe study (GMC)", "https://www.gmc-uk.org/", "prescribing-systems.html",
  ["About 1 in 20 prescription items has an error", "PINCER: pharmacist-led IT searches", "Repeats: prescriber authorises, review dates, linked monitoring", "eRD for stable patients; SMR for high-risk", "The signer is responsible for every item"],
  ["PRACtICe (2012): 1 in 8 patients affected; 1 in 550 items severe.", "Cut hazardous prescribing in a cluster RCT (Lancet 2012).", "Block issue when monitoring is overdue (e.g. lithium, DMARDs).", "Structured medication reviews for care homes, polypharmacy, frailty.", "Beware alert fatigue; report errors on LFPSE and adverse reactions by Yellow Card."],
  [("Items with an error?", ["1 in 20", "1 in 2", "1 in 2,000", "None"], "Step 1."),
   ("Pharmacist + IT searches?", ["PINCER", "eRD", "SMR", "EPS"], "Step 2."),
   ("Lithium level overdue?", ["Check before issuing", "Issue anyway", "Stop", "6 months' supply"], "Step 3."),
   ("Care home, 14 drugs?", ["SMR", "eRD", "Nothing", "A&E"], "Step 4."),
   ("Signing 80 unchecked repeats?", ["Signer responsible", "Fine", "Pharmacist responsible", "Receptionist responsible"], "Step 5.")]),
 E("qqi", "quality improvement Model for Improvement three questions PDSA plan do study act measures outcome process balancing run chart shift 6 trend 5 SPC common cause special cause fishbone Ishikawa Pareto process map driver diagram Lean Six Sigma", "Quality improvement tools in practice", "IHI", "https://www.ihi.org/", "qi-tools.html",
  ["Model for Improvement: aim, measures, changes", "Test with small, fast PDSA cycles", "Outcome, process and balancing measures", "Run charts: shift 6, trend 5; SPC: common vs special cause", "Tools: process map, fishbone, Pareto, driver diagram"],
  ["Langley; Institute for Healthcare Improvement.", "Plan, Do, Study, Act: adopt, adapt or abandon.", "Balancing measures catch unintended harm.", "Plot data over time; don't react to noise.", "Lean removes waste; Six Sigma (DMAIC) reduces variation."],
  [("Three questions model?", ["Model for Improvement", "SEIPS", "Donabedian", "Pendleton"], "Step 1."),
   ("“S” in PDSA?", ["Study", "Solve", "Spread", "Standard"], "Step 2."),
   ("Unintended effect measure?", ["Balancing", "Outcome", "Process", "Structure"], "Step 3."),
   ("Shift on a run chart?", ["6+ points one side", "2 points", "3 points", "10 points"], "Step 4."),
   ("80/20 rule?", ["Pareto", "Fishbone", "Process map", "SPC"], "Step 5.")]),
 E("qteam", "teams delegation GMC responsibility supervision ARRS roles physician assistants Leng review undifferentiated triage CNSGP NHS Resolution indemnity MDO safe workload 25 contacts psychological safety locum induction", "Teams, delegation and safe workload", "GMC Good medical practice", "https://www.gmc-uk.org/professional-standards/the-professional-standards/good-medical-practice", "teams-delegation.html",
  ["Delegate only to competent, informed, supervised colleagues", "You stay responsible for the decision to delegate", "Physician assistants: no triage or undifferentiated patients in GP (Leng)", "CNSGP covers NHS negligence; MDO for the rest", "Safe workload and psychological safety"],
  ["GMC Good medical practice (2024).", "The delegate is accountable for how they do the task.", "Leng review (July 2025): renamed physician assistants; accepted by government; GMC-regulated since December 2024.", "CNSGP from 1 April 2019, run by NHS Resolution; MDO for GMC, complaints, inquests, private work.", "BMA guide about 25 contacts a day; huddles; locum induction packs."],
  [("Who's responsible after delegating?", ["Delegating doctor for the decision", "Nobody", "Receptionist", "Patient"], "Step 2."),
   ("New PA title?", ["Physician assistant", "Associate doctor", "Medical associate", "Clinical officer"], "Step 3."),
   ("NHS negligence claim cover?", ["CNSGP", "MDO", "CQC", "ICB"], "Step 4."),
   ("GMC hearing support?", ["MDO", "CNSGP", "NHS Resolution", "CQC"], "Step 4."),
   ("BMA safe daily contacts?", ["About 25", "About 10", "About 60", "No limit"], "Step 5.")]),
]

def js(s): return json.dumps(s, ensure_ascii=False)
data = open("steps/data.js").read(); expl = open("steps/explain.js").read(); cases = open("steps/cases.js").read()
add_d, add_e, add_c = [], [], []
for (i, kw, topic, src, url, lesson, steps, ex, cs) in T:
    if f'id:"{i}"' in data: continue
    assert len(steps) == len(ex) == len(cs) == 5, i
    add_d.append(f' {{id:{js(i)},kw:{js(kw)},cat:"quality",topic:{js(topic)},src:{js(src)},url:{js(url)},lesson:{js("../quality/" + lesson)},steps:[\n' + ",\n".join("  " + js(s) for s in steps) + "]}")
    add_e.append(f"{i}:{js(ex)}")
    add_c.append(f"{i}:" + js([{"k": k + 1, "s": s, "o": o, "e": f"Step {k + 1}: {e}"} for k, (s, o, e) in enumerate(cs)]))
if add_d:
    data = data.rstrip().rstrip("];").rstrip() + ",\n" + ",\n".join(add_d) + "\n];\n"
    expl = expl.rstrip().rstrip("};").rstrip() + ",\n" + ",\n".join(add_e) + "\n};\n"
    cases = cases.rstrip().rstrip("};").rstrip() + ",\n" + ",\n".join(add_c) + "\n};\n"
    open("steps/data.js", "w").write(data); open("steps/explain.js", "w").write(expl); open("steps/cases.js", "w").write(cases)
print("added", len(add_d))
