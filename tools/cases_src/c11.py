from _h import case, step, G
C = []
L = "../equality/"
K = "equality"

def q(s, right, wrong, e, why, solo, bad=None):
    assert len(wrong) == 4 and len(why) == 4, s
    return step(s, [right] + wrong, 0, e, [""] + why, solo, bad=bad)

C.append(case("eact", "The Equality Act 2010 and the protected characteristics", K, "Is she disabled?",
 "Ms Aisha Bello, 41 · practice manager's query", "The practice manager asks: “A patient with epilepsy says our missed-appointment policy discriminates against her. Is she even disabled?”",
 [G("Diagnosis", "Epilepsy for 15 years.", 1, "Long-term"), G("Control", "Seizure-free on lamotrigine.", 1, "Judge without treatment"),
  G("Without treatment", "Frequent seizures.", 1, "Substantial"), G("Missed appointments", "Two after seizures last year.", 1, "Arising from"),
  G("Job", "Teacher.", 0, "Context"), G("Hobby", "Choir.", 0, "Not relevant")],
 [q("Is she likely to be disabled under the Equality Act?", "Yes: judged without treatment, it's substantial and long-term", ["No, she is seizure-free", "Only if she can't drive", "Only with a specialist letter", "No, epilepsy is excluded"],
    "Effects are judged without treatment.", ["Treatment is ignored.", "Not the test.", "No letter needed.", "Not excluded."], "Seizure-free on treatment: disabled?"),
  q("How many protected characteristics are there?", "Nine", ["Seven", "Eight", "Ten", "Eleven"], "Age, disability, gender reassignment, marriage, pregnancy, race, religion, sex, orientation.",
    ["Too few.", "Too few.", "Too many.", "Too many."], "Number of protected characteristics?"),
  q("Which characteristic does NOT apply to patients using services?", "Marriage and civil partnership", ["Age (adults)", "Pregnancy and maternity", "Religion or belief", "Disability"], "Marriage is protected only at work.",
    ["Applies to adults.", "Applies.", "Applies.", "Applies."], "Characteristic protected only at work?")],
 L + "equality-act.html", ["Nine characteristics", "Disability judged without treatment", "Marriage: work only"], mins=3))

C.append(case("ediscrim", "Discrimination, harassment and reasonable adjustments", K, "The missed-appointments letter",
 "Mr Tom Price, 52 · agoraphobia · removal warning", "“I got a letter saying I'll be removed for missing appointments. I can't leave the house on bad days.”",
 [G("Diagnosis", "Agoraphobia with panic disorder for 4 years.", 1, "Disability"), G("Missed", "Three face-to-face appointments.", 1, "Arising from"),
  G("Phone appointments", "Never offered.", 1, "Adjustment"), G("Policy", "Three misses = removal warning.", 1, "Rule"),
  G("Mood", "Low; no suicidal thoughts.", 1, "Wellbeing"), G("Football", "Watches on TV.", 0, "Not relevant")],
 [q("What type of discrimination could applying the policy to him be?", "Discrimination arising from disability", ["Direct discrimination", "Victimisation", "Harassment", "Lawful, as the policy applies to all"],
    "The missed appointments arise from his disability.", ["Not because of disability itself.", "No complaint made.", "No unwanted conduct.", "Must be applied with adjustments."], "Policy penalises disability-related absence?"),
  q("Which reasonable adjustment fits best?", "Offer telephone or video appointments and flag his needs", ["Remove him to protect capacity", "Charge for missed appointments", "Ask him to bring a relative", "Only see him at home once a year"],
    "Change how things are done.", ["Unlawful here.", "Unlawful.", "Doesn't solve it.", "Too little."], "Adjustment for agoraphobia?"),
  q("Who pays for reasonable adjustments?", "The practice or commissioner, never the patient", ["The patient", "The patient's family", "A charity", "Split 50:50"],
    "Disabled people must not be charged.", ["Not allowed.", "Not allowed.", "Not required.", "Not allowed."], "Who pays for adjustments?")],
 L + "discrimination-adjustments.html", ["Arising from disability", "Adjust, don't remove", "Never charge"], mins=3))

C.append(case("eineq", "Health inequalities: causes, models and evidence", K, "The practice report",
 "Practice meeting · you present population data", "The senior partner says: “Our deprived estate has the worst outcomes and fewest appointments. Explain why to the team.”",
 [G("IMD decile", "Estate in decile 1.", 1, "Deprivation"), G("Appointments per 1,000", "Lowest on the estate.", 1, "Inverse care"),
  G("Life expectancy", "8 years lower than the town average.", 1, "Gradient"), G("Smoking", "38%.", 1, "Behaviour shaped by context"),
  G("Car park", "Small.", 0, "Context"), G("Coffee machine", "Broken.", 0, "Not relevant")],
 [q("Which concept describes fewer appointments where need is greatest?", "The inverse care law", ["The prevention paradox", "Proportionate universalism", "Regression to the mean", "Lead-time bias"],
    "Tudor Hart, 1971.", ["Population risk concept.", "A solution, not the problem.", "Statistical artefact.", "Screening bias."], "Least care where most need?"),
  q("Who described proportionate universalism?", "Michael Marmot", ["Julian Tudor Hart", "Geoffrey Rose", "Douglas Black", "Kimberlé Crenshaw"],
    "Marmot Review, 2010.", ["Inverse care law.", "Prevention paradox.", "Black Report.", "Intersectionality."], "Author of proportionate universalism?"),
  q("Which is a domain of the Index of Multiple Deprivation?", "Barriers to housing and services", ["Ethnicity", "Religion", "Smoking rates", "Obesity"],
    "Seven domains.", ["Not a domain.", "Not a domain.", "Not a domain.", "Not a domain."], "An IMD domain?")],
 L + "health-inequalities.html", ["Inverse care law", "Proportionate universalism", "IMD domains"], mins=3))

C.append(case("ecore20", "Reducing inequalities in practice: Core20PLUS5 and fair access", K, "The hypertension gap",
 "PCN meeting · inequalities project", "The clinical director says: “Our Core20 patients have half the hypertension diagnosis rate. What should we do?”",
 [G("Core20 population", "35% of the PCN.", 1, "Need"), G("Diagnosed hypertension", "Lower than expected in deprived areas.", 1, "Under-diagnosis"),
  G("Online access", "Most booking now online.", 1, "Digital exclusion"), G("Languages", "Polish, Romanian, Urdu.", 1, "Barriers"),
  G("Pharmacies", "Three on the estate.", 1, "Asset"), G("Parking", "Limited.", 0, "Context")],
 [q("What does “Core20” mean?", "The most deprived 20% of the national population", ["The poorest 20% of the PCN list", "20 priority diseases", "20% of patients with most conditions", "The 20 worst practices"],
    "National IMD.", ["National, not local.", "Not diseases.", "Not multimorbidity.", "Not practices."], "Core20 definition?"),
  q("Which is the best first intervention?", "Community case-finding (e.g. pharmacy and outreach BP checks) with translated invitations", ["Send standard letters only", "Wait for patients to book online", "Raise the diagnostic threshold", "Only check BP at annual reviews"],
    "Targeted, accessible case-finding.", ["Same barriers.", "Digital exclusion.", "Unsafe.", "Misses the unseen."], "Closing a hypertension gap?"),
  q("Which is NOT an adult Core20PLUS5 clinical area?", "Osteoporosis", ["Hypertension", "Maternity", "Severe mental illness", "Early cancer diagnosis"],
    "The five: maternity, SMI, respiratory, cancer, hypertension.", ["Included.", "Included.", "Included.", "Included."], "Not in the adult five?")],
 L + "core20plus5-access.html", ["Core20: national bottom 20%", "Targeted case-finding", "Know the five"], mins=3))

C.append(case("eethnic", "Ethnicity in clinical practice", K, "New hypertension",
 "Mr Kwame Mensah, 44 · Ghanaian · ABPM 152/96", "“The nurse says my blood pressure is high. My father had a stroke at 55.”",
 [G("ABPM average", "152/96.", 1, "Stage 2"), G("Diabetes", "No; HbA1c 39.", 1, "No diabetes"), G("eGFR", "68 (unadjusted).", 1, "No race factor"),
  G("BMI", "26.", 1, "Overweight threshold 23"), G("Family history", "Father's stroke at 55.", 1, "Risk"), G("Favourite team", "Arsenal.", 0, "Not relevant")],
 [q("First-line antihypertensive?", "Amlodipine", ["Ramipril", "Bisoprolol", "Indapamide first", "Doxazosin"],
    "CCB first line in Black African or African-Caribbean adults without diabetes.", ["Not first line here.", "Not first line.", "Second line option.", "Fourth line."], "Black African man, no diabetes: first line?"),
  q("BP still high on amlodipine. Next?", "Add losartan (an ARB)", ["Add ramipril", "Add bisoprolol", "Switch to doxazosin", "Stop amlodipine"],
    "ARB preferred to ACE inhibitor.", ["ARB preferred.", "Not step 2.", "Not step 2.", "Add, don't stop."], "Step 2 in a Black African man?"),
  q("How should his eGFR be interpreted?", "As reported, without ethnicity adjustment", ["Multiply by 1.159", "Halve it", "Use only cystatin C", "Ignore it"],
    "NICE NG203.", ["Removed.", "Wrong.", "Not needed.", "Never."], "eGFR in a Black patient?")],
 L + "ethnicity-clinical-practice.html", ["CCB first", "ARB next", "No eGFR race factor"], mins=3))

C.append(case("ebias", "Bias, racism and cultural safety in the consultation", K, "“Nobody is listening”",
 "Mrs Grace Adeyemi, 33 · 9 days postpartum · telephone", "“I keep telling people I can't breathe properly. The midwife said it's anxiety.”",
 [G("Breathlessness", "Worse over 2 days; at rest now.", 1, "Red flag"), G("Calf", "Left calf ache.", 1, "VTE"), G("Delivery", "Emergency caesarean.", 1, "Risk"),
  G("Heart rate (home)", "112.", 1, "Tachycardia"), G("Feels dismissed", "Yes.", 1, "Bias"), G("Baby's name", "Esther.", 0, "Context")],
 [q("What is the most likely concern?", "Pulmonary embolism", ["Postnatal anxiety", "Anaemia", "Hyperventilation", "Normal postpartum recovery"],
    "Thrombosis is the leading direct cause of maternal death.", ["Diagnosis of exclusion.", "Doesn't explain calf.", "Exclude PE first.", "Not normal."], "Postpartum breathless with calf pain?"),
  q("What should happen now?", "Same-day emergency assessment (999 if severe)", ["Routine appointment next week", "Breathing exercises", "Counselling referral", "Iron tablets"],
    "Act on the concern.", ["Unsafe.", "Unsafe.", "Unsafe.", "Unsafe."], "Suspected postpartum PE?"),
  q("According to MBRRACE-UK 2022–24, how does maternal mortality for Black women compare with White women?", "Nearly three times higher", ["The same", "Lower", "Ten times higher", "Slightly higher"],
    "RR about 2.7.", ["Not the same.", "Not lower.", "Too high.", "Underestimates."], "Black women's maternal death risk?")],
 L + "bias-racism-cultural-safety.html", ["Listen to the woman", "Thrombosis kills", "Nearly 3× risk"], mins=3))

C.append(case("eld", "Learning disability and autism", K, "The annual health check",
 "Mr Daniel Hughes, 29 · Down syndrome · with support worker", "Support worker: “He's more tired and grumpy lately, and he's put on weight.”",
 [G("Thyroid tests", "Last done 3 years ago.", 1, "Overdue"), G("Bowels", "Opens every 4–5 days.", 1, "Constipation"), G("Swallow", "Coughs with drinks.", 1, "Aspiration risk"),
  G("Medication", "Risperidone 6 years, no psychosis.", 1, "STOMP"), G("Capacity", "Understands simple choices.", 1, "Assume capacity"), G("Music", "Loves Abba.", 0, "Rapport")],
 [q("Which blood test is most important?", "Thyroid function", ["PSA", "Vitamin B12", "Coeliac serology only", "CRP"],
    "Hypothyroidism is common in Down syndrome; annual TFTs.", ["Not indicated.", "Less likely.", "Also relevant, but not first.", "Non-specific."], "Down syndrome, tired, weight gain?"),
  q("What should be done about the risperidone?", "STOMP review with specialist support", ["Increase the dose", "Stop it abruptly", "Add lorazepam", "Leave it unreviewed"],
    "Stopping over-medication.", ["Not indicated.", "Taper with support.", "Adds harm.", "Must review."], "Antipsychotic for behaviour, no psychosis?"),
  q("Coughing with drinks raises concern about…", "Dysphagia and aspiration pneumonia risk", ["Asthma", "Reflux only", "Anxiety", "Normal ageing"],
    "Aspiration pneumonia is a leading avoidable cause of death.", ["Unlikely.", "Possible but incomplete.", "Unlikely.", "Not at 29."], "Coughing with drinks?")],
 L + "learning-disability-autism.html", ["Annual TFTs", "STOMP", "Swallow and aspiration"], mins=3))

C.append(case("eaccess", "Physical and sensory disability, and accessible information", K, "The Deaf patient's appointment",
 "Ms Hannah Lowe, 38 · Deaf, BSL user · arrives with her son", "Her 12-year-old son says: “I'll translate for Mum.”",
 [G("Language", "BSL first language.", 1, "Interpreter"), G("Reason", "Breast lump.", 1, "Sensitive"), G("Son's age", "12.", 1, "Child"),
  G("Booking", "Practice only takes phone calls.", 1, "Barrier"), G("Record", "Says “deaf” with no detail.", 1, "AIS"), G("Car", "Blue.", 0, "Not relevant")],
 [q("What should you do about interpreting?", "Arrange a qualified BSL interpreter", ["Let her son interpret", "Rely on lip-reading", "Use written notes only", "Ask a receptionist who knows some signs"],
    "Never use children; BSL users need a qualified interpreter.", ["Child.", "Lip-reading misses most speech.", "Not her first language.", "Not qualified."], "Deaf BSL user, child offers to interpret?"),
  q("Which AIS step was added in 2025?", "Review", ["Identify", "Record", "Flag", "Meet"],
    "Six steps now.", ["Original.", "Original.", "Original.", "Original."], "New AIS step?"),
  q("How should the practice fix booking?", "Offer text, email or video relay booking and record her need", ["Keep phone only", "Ask her son to always call", "Book only by letter", "Ask her to walk in every time"],
    "Reasonable adjustment and AIS.", ["Barrier.", "Inappropriate.", "Slow.", "Unfair."], "Accessible booking for a Deaf patient?")],
 L + "sensory-disability-accessible-information.html", ["Qualified BSL interpreter", "Six AIS steps", "Accessible contact"], mins=3))

C.append(case("etrans", "Sex, gender identity and trans health", K, "Which screening applies?",
 "Mr Alex Reid, 34 · trans man · registered male", "“I've changed my gender on my record. Do I still need any women's health checks?”",
 [G("Organs", "Has a cervix and uterus.", 1, "Screening"), G("Testosterone", "For 3 years.", 1, "Contraception"), G("Last smear", "Never.", 1, "Overdue"),
  G("Sexual partners", "Male partner.", 1, "Pregnancy possible"), G("Mood", "Good.", 0, "Context"), G("Job", "Chef.", 0, "Context")],
 [q("Will he be invited for cervical screening automatically?", "No: the practice should arrange it", ["Yes, as usual", "Only after 50", "Only if he has symptoms", "Screening isn't recommended"],
    "Invitations follow the recorded gender.", ["Not invited.", "Wrong age.", "Screening is for no symptoms.", "It is recommended."], "Trans man registered male with a cervix?"),
  q("What about contraception?", "Testosterone isn't contraceptive; offer a non-oestrogen method", ["Testosterone is enough", "He can't get pregnant", "Combined pill first", "Only condoms are allowed"],
    "Testosterone is teratogenic.", ["Not contraceptive.", "Pregnancy possible.", "Oestrogen not preferred.", "Other options exist."], "Contraception on testosterone?"),
  q("What usually happens when the gender marker is changed?", "A new NHS number and record are created", ["Nothing changes", "A GRC must be shown", "He must move practice", "The record is deleted"],
    "PCSE process.", ["It changes.", "Not needed.", "Not needed.", "History is transferred."], "Changing the gender marker?")],
 L + "sex-gender-trans-health.html", ["Arrange screening by organs", "Testosterone isn't contraception", "New NHS number"], mins=3))

C.append(case("elgbt", "Sexual orientation and LGBTQ+ health", K, "The sexual health check",
 "Mr Sam Patel, 27 · new registration", "“I'm gay and I've had a few new partners. I want to be careful. What should I do?”",
 [G("HIV test", "Never tested.", 1, "Test"), G("Condom use", "Inconsistent.", 1, "PrEP"), G("Vaccines", "No hepatitis B or HPV.", 1, "Vaccinate"),
  G("Drugs", "Occasional GHB at parties.", 1, "Chemsex"), G("Mood", "Some anxiety.", 1, "Mental health"), G("Gym", "Three times a week.", 0, "Context")],
 [q("Where should he get PrEP?", "Sexual health services", ["GP prescription on FP10", "A&E", "Buy online", "It isn't available on the NHS"],
    "Free via sexual health clinics.", ["Not usual route.", "Not appropriate.", "Unsafe.", "It is available."], "PrEP route?"),
  q("Up to what age can he have the HPV vaccine at a sexual health clinic?", "45", ["18", "25", "30", "Any age"],
    "GBMSM programme to 45.", ["Too young.", "Too young.", "Too young.", "Has an upper limit."], "HPV for GBMSM: age limit?"),
  q("What should he know about GHB?", "Overdose risk is high with alcohol, and withdrawal can be dangerous", ["It's harmless", "Only risky if injected", "Withdrawal is mild", "It's legal and safe"],
    "Narrow safety margin.", ["Not harmless.", "Oral risk too.", "Can be severe.", "Not safe."], "GHB risks?")],
 L + "lgbtq-health.html", ["PrEP from sexual health", "HPV to 45", "GHB risks"], mins=3))

C.append(case("ebelief", "Religion, belief and culture in healthcare", K, "Fasting with gliclazide",
 "Mr Yusuf Hassan, 58 · type 2 diabetes", "“Ramadan starts in 6 weeks. I'll be fasting, as always.”",
 [G("Medicines", "Metformin 1 g twice daily, gliclazide 80 mg twice daily.", 1, "Hypo risk"), G("HbA1c", "58.", 0, "Context"), G("Hypos", "One last Ramadan.", 1, "Risk"),
  G("Kidneys", "eGFR 70.", 0, "Context"), G("Monitoring", "Has a meter.", 1, "Monitor"), G("Job", "Bus driver.", 1, "Driving")],
 [q("Best adjustment to gliclazide?", "Reduce the suhoor (pre-dawn) dose and take the main dose at iftar", ["Double the morning dose", "Stop metformin instead", "No change", "Take both doses at suhoor"],
    "Sulfonylureas carry the highest hypo risk.", ["Increases risk.", "Metformin is low risk.", "Unsafe.", "Highest risk in the day."], "Gliclazide in Ramadan?"),
  q("When should he break the fast?", "If glucose is below 3.9 or above 16.7 mmol/L, or he feels unwell", ["Never", "Only if he faints", "Below 6 mmol/L", "Only after sunset"],
    "IDF-DAR guidance.", ["Unsafe.", "Too late.", "Too high.", "Unsafe."], "Break-the-fast thresholds?"),
  q("Does checking his glucose break the fast?", "No", ["Yes", "Only in the afternoon", "Only finger-prick tests", "Only for type 1"],
    "Monitoring is encouraged.", ["It doesn't.", "It doesn't.", "It doesn't.", "It doesn't."], "Glucose testing and fasting?")],
 L + "religion-belief-culture.html", ["Cut the suhoor sulfonylurea", "Break below 3.9 or above 16.7", "Testing is allowed"], mins=3))

C.append(case("emigrant", "Migrants, refugees and asylum seekers", K, "The new arrival",
 "Mr Daniel Tesfaye, 24 · Eritrean asylum seeker · arrived 8 months ago", "“The hotel staff said I should register with a doctor. I don't have a passport.”",
 [G("ID", "None.", 1, "Register anyway"), G("Vaccine records", "None.", 1, "Catch-up"), G("TB country", "High incidence.", 1, "Latent TB"),
  G("FBC", "Eosinophils raised.", 1, "Parasites"), G("Sleep", "Nightmares, flashbacks.", 1, "PTSD"), G("Football", "Plays.", 0, "Context")],
 [q("Can he register without ID?", "Yes, free of charge", ["No, a passport is needed", "Only as a temporary resident for 1 week", "Only after the Home Office decision", "Only at A&E"],
    "No ID, address or status needed.", ["Not needed.", "Can register fully.", "Not needed.", "Wrong."], "Asylum seeker without ID?"),
  q("What is the right approach to vaccines?", "Assume unimmunised and offer catch-up", ["Assume complete", "Antibody tests for all first", "No vaccines needed", "Only BCG"],
    "UKHSA advice.", ["Unsafe.", "Not needed routinely.", "Wrong.", "Incomplete."], "No vaccine records?"),
  q("What should be checked before any future steroid course?", "Strongyloides serology", ["Vitamin D", "Thyroid function", "PSA", "Coeliac serology"],
    "Steroids can trigger hyperinfection.", ["Not relevant.", "Not relevant.", "Not relevant.", "Not relevant."], "Eosinophilia and steroids?")],
 L + "migrants-refugees.html", ["Register without ID", "Assume unimmunised", "Strongyloides before steroids"], mins=3))

C.append(case("einclusion", "Inclusion health: homelessness, Travellers, sex workers and prison leavers", K, "Released tomorrow",
 "Mr Lee Carter, 36 · prison healthcare call", "Prison nurse: “He's released tomorrow on methadone 60 mg. He'll be in a hostel. Can you take him on?”",
 [G("Opioids", "Heroin use before prison.", 1, "Overdose risk"), G("Address", "Hostel.", 1, "Register"), G("Hep C", "Antibody positive.", 1, "Treat"),
  G("Mood", "Low.", 1, "Support"), G("Naloxone", "Not yet given.", 1, "Give"), G("Tattoos", "Several.", 0, "Context")],
 [q("When is his overdose risk highest?", "In the first 2 weeks after release", ["After 6 months", "After 1 year", "Only on the first day", "It doesn't change"],
    "Tolerance falls in prison.", ["Too late.", "Too late.", "Too narrow.", "It rises."], "Overdose risk after prison?"),
  q("What should he leave prison with?", "Take-home naloxone and a bridging prescription", ["Nothing", "Diazepam", "A letter only", "Naltrexone implant without discussion"],
    "Saves lives.", ["Unsafe.", "Adds risk.", "Not enough.", "Not appropriate."], "Leaving prison on opioid substitution?"),
  q("Can he register using the hostel address?", "Yes", ["No, he needs a permanent address", "Only with photo ID", "Only after 3 months", "Only at a walk-in centre"],
    "No address or ID needed.", ["Not needed.", "Not needed.", "No wait.", "Can register."], "Registering from a hostel?")],
 L + "inclusion-health.html", ["Risk peaks in 2 weeks", "Naloxone and bridging", "Register anyway"], mins=3))

C.append(case("ecarers", "Age, carers and armed forces veterans", K, "The exhausted carer",
 "Mrs Linda Ward, 54 · cares for husband with MS", "“I'm here about my back, but honestly I'm shattered. I haven't had a day off in two years.”",
 [G("Caring hours", "About 60 a week.", 1, "Allowance"), G("Work", "Part-time, struggling.", 1, "Carer's Leave"), G("Mood", "Low, tearful.", 1, "Screen"),
  G("Son", "Aged 13, helps a lot.", 1, "Young carer"), G("Husband", "Ex-army.", 1, "Veteran"), G("Garden", "Overgrown.", 0, "Context")],
 [q("Who is entitled to a carer's assessment?", "Any carer who appears to have needs, regardless of finances", ["Only those on benefits", "Only after 5 years of caring", "Only if 35+ hours", "Only those who live separately"],
    "Care Act 2014.", ["Not a condition.", "Not a condition.", "That's Carer's Allowance.", "Not a condition."], "Carer's assessment eligibility?"),
  q("What leave can she take from work?", "Up to 1 week unpaid carer's leave a year", ["2 weeks paid", "Unlimited unpaid", "None", "1 day paid"],
    "Carer's Leave Act 2023.", ["Not paid.", "Limited.", "Wrong.", "Wrong."], "Carer's leave?"),
  q("Her 13-year-old son does a lot of caring. What next?", "Young carer's needs assessment", ["No action", "Police referral", "Tell him to stop", "CAMHS only"],
    "Children and Families Act 2014.", ["Missed need.", "Not appropriate.", "Unhelpful.", "Incomplete."], "Young carer?")],
 L + "age-carers-veterans.html", ["Care Act assessment", "1 week unpaid leave", "Young carers"], mins=3))

C.append(case("efgm", "Sex equity: women's health, maternity and FGM", K, "A disclosure at the smear",
 "Miss Amina Yusuf, 17 · first contraception appointment", "“When I was little, in Somalia, they cut me. Is that why it hurts?”",
 [G("Age", "17.", 1, "Under 18"), G("Disclosure", "Told you directly.", 1, "Known FGM"), G("Symptoms", "Painful sex, recurrent UTIs.", 1, "Complications"),
  G("Sisters", "Two, aged 6 and 9.", 1, "Risk"), G("Interpreter", "Not needed.", 0, "Context"), G("College", "Studying nursing.", 0, "Context")],
 [q("What must you do?", "Report to the police (101) yourself and make a safeguarding referral", ["Record only", "Ask her mother first", "Refer to an FGM clinic only", "Report only with her consent"],
    "Mandatory reporting duty for known FGM under 18.", ["Not enough.", "Not required.", "Not enough.", "Mandatory."], "Known FGM in a 17-year-old?"),
  q("Which law created the duty?", "Serious Crime Act 2015", ["FGM Act 2003", "Children Act 1989", "Equality Act 2010", "Care Act 2014"],
    "From October 2015.", ["Made FGM illegal.", "Safeguarding law.", "Not this duty.", "Adults."], "Source of the reporting duty?"),
  q("What about her sisters?", "Assess their risk as part of safeguarding", ["No action", "Examine them now", "Tell their school only", "Wait until they're older"],
    "Girls in the family may be at risk.", ["Missed risk.", "Not appropriate.", "Not enough.", "Unsafe."], "Younger sisters?")],
 L + "womens-health-fgm.html", ["Under 18: police yourself", "Serious Crime Act 2015", "Protect sisters"], mins=3))

C.append(case("eworkplace", "EDI in the workplace and in training", K, "The comment in the coffee room",
 "Practice meeting aftermath · you are the GP trainee", "A nurse tells you: “Dr Price keeps commenting on my body. I don't know who to tell.”",
 [G("Pattern", "Several times over 2 months.", 1, "Harassment"), G("Witnesses", "Receptionist heard one.", 1, "Evidence"), G("Policy", "Practice has none on harassment.", 1, "Employer duty"),
  G("Nurse's wish", "Wants it to stop.", 1, "Support"), G("Dr Price", "Senior partner.", 1, "Power"), G("Date", "Friday.", 0, "Context")],
 [q("What does Good medical practice expect of you?", "Support her and raise the concern", ["Ignore it", "Wait for her to complain formally", "Discuss it with patients", "Report straight to the press"],
    "GMP 2024: act on harassment.", ["Not allowed.", "You must act.", "Inappropriate.", "Inappropriate."], "Witnessing sexual harassment?"),
  q("From 30 October 2026, employers must take…", "All reasonable steps to prevent sexual harassment", ["Reasonable steps only", "No steps", "Steps only after a complaint", "Steps only for staff over 1 year"],
    "Employment Rights Act 2025.", ["Old standard.", "Wrong.", "Preventive duty.", "Applies to all."], "Employer sexual harassment duty?"),
  q("If the practice doesn't act, where can she go?", "Freedom to Speak Up Guardian, then the regulator", ["Nowhere", "Only the police", "Only social media", "Only a union rep"],
    "Raising concerns routes.", ["There are routes.", "Possible, not only.", "Inappropriate.", "Possible, not only."], "Escalation route?")],
 L + "workplace-edi.html", ["Act on harassment", "All reasonable steps", "Speak Up routes"], mins=3))
