from _h import case, step, G
C = []
L = "../consulting/"
K = "consulting"
X = [('Byrne and Long', 'Describes doctor styles, not housekeeping.'), ('About 1 minute', 'Far too rushed.'), ('Clinical knowledge only', 'Not a separate SCA domain.'), ('“Any vomiting?”', 'Closed too early.'), ('“Do you get stressed at work?”', 'Context, not concerns.'), ('Subarachnoid haemorrhage', 'Not sudden or severe.'), ('Write the prescription first', 'No discussion.'), ('Only the highest-intensity statin', "A single option isn't a choice."), ('Prescribe and tell him to try diet as well', 'Overrides his choice.'), ('“You might have a stroke at some point.”', 'No number or time frame.'), ('Absolute benefit, relative harm', 'Mixed formats mislead.'), ('Rare', 'Rare is 1 in 10,000 to 1 in 1,000.'), ('Arrange a face-to-face visit', 'Safety checks still come first.'), ('No, he needs a chest X-ray first', 'Not indicated.'), ('“See how you go.”', 'Not a safety net.'), ('Ask her to read the report', 'Leaves her alone with it.'), ('“We need to talk about the next steps.”', 'Skips the warning shot.'), ('Give her a cancer leaflet', 'Emotion first.'), ("“Let's do a swab and see.”", 'Avoids his concern.'), ('About 2 months', 'Far too long.'), ('Delayed prescription for 7 days', 'Not at FeverPAIN 1.'), ('Another patient in the waiting room', 'Confidentiality breach.'), ('A medical student', 'Must be impartial and trained; ask first.'), ("Interpreter's phone number only", 'Incomplete.'), ('Talk to him only after Mum leaves the building', 'Unnecessary.'), ('“Everything will be told to your GP only.”', 'Misleading.'), ('ABCDE', 'Emergency assessment.'), ('“Have you been feeling stressed?”', 'Avoids the issue.'), ('Use a risk score to decide on referral', 'Not recommended.'), ('Review in 2 weeks', 'Too slow for current risk.'), ('At the next annual review', 'Missed opportunity.'), ('“Why not lower?”', 'Elicits resistance.'), ('Book a follow-up appointment', 'Not the VBA step.'), ('Refer to gastroenterology', 'Not indicated.'), ('Discharge from follow-up', 'Leaves her without support.'), ('“Google your symptoms if worried.”', 'Not a safety net.'), ('NICE NG28 only', 'Diabetes, not multimorbidity.'), ('Switch all tablets to liquids', 'Not the issue.'), ('Yes, to cut prescribing costs', 'Not the reason.'), ('Advise only fasting on alternate days', 'Not your decision.'), ('Perceived susceptibility', 'Not the trigger.'), ('An internal health belief', 'Opposite.'), ('Report her to the GMC', 'Not appropriate.'), ('Yes, a backdated one', 'Still dishonest.'), ('Write a letter to her employer', 'Not your role.'), ('Note it and see him next week', 'Unsafe.'), ('Arrange a CT coronary angiogram only', 'Rapid-access assessment first.'), ('Ask him to write a list next time', 'Helps, but early agenda setting is key.')]

def q(s, right, wrong, e, why, solo, bad=None):
    w, y = X.pop(0)
    o = [right] + wrong + [w]
    why = why + [y]
    return step(s, o, 0, e, [""] + why, solo, bad=bad)

C.append(case("cmodels", "Consultation models and the SCA", K, "The trainer's question",
 "Tutorial with Dr Ade, your trainer", "“Before your first mock SCA, let's check you know your models and the format.”",
 [G("Mock SCA date", "In 3 weeks.", 0, "Context"), G("Your last mock feedback", "Ran out of time before the plan.", 1, "Time"),
  G("Average data-gathering time", "About 9 minutes.", 1, "Too long"), G("ICE", "Asked but not used in plans.", 1, "Use ICE"),
  G("Safety netting", "Vague.", 1, "Specific"), G("Favourite model", "Calgary–Cambridge.", 0, "Context")],
 [q("Which model includes “housekeeping”?", "Neighbour", ["Calgary–Cambridge", "Pendleton", "Helman"], "Neighbour's checkpoints: connecting, summarising, handing over, safety netting, housekeeping.",
    ["No housekeeping stage.", "Seven tasks.", "Folk model questions."], "“Housekeeping” belongs to which model?"),
  q("By when should data gathering usually be finished in a 12-minute SCA case?", "About 6–7 minutes", ["About 3 minutes", "About 10 minutes", "At 12 minutes"], "Leaves time for management, which is where most marks are lost.",
    ["Too rushed.", "No time for a plan.", "No time at all."], "Target time to finish data gathering in the SCA?"),
  q("Which SCA domain rewards using ICE in the plan and sharing decisions?", "Relating to others", ["Data gathering and diagnosis", "Professional values", "Examination skills"], "Relating to others covers patient-centredness, explanation and ethics.",
    ["Covers history and diagnosis.", "Not an SCA domain.", "Not assessed in the SCA."], "Which SCA domain covers shared decisions?")],
 L + "consultation-models.html", ["Neighbour: housekeeping", "Data gathering by 6–7 min", "Three SCA domains"], mins=3))

C.append(case("cgather", "Gathering information: ICE, cues and red flags", K, "The headache that isn't a tumour",
 "Ms Sarah Cole, 34 · headaches for 6 weeks", "“These headaches just won't go. I need to know what's causing them.”",
 [G("Character", "Bilateral pressure, worse after work.", 1, "Tension-type"), G("Analgesia", "Ibuprofen or paracetamol most days.", 1, "Overuse"),
  G("Red flags", "None.", 1, "Reassuring"), G("Concern", "Aunt had a brain tumour.", 1, "Hidden fear"),
  G("Work", "New job, long screen hours.", 1, "Stress"), G("Pets", "A dog.", 0, "Not relevant")],
 [q("What is the best opening question?", "“Tell me about the headaches.”", ["“Is the pain throbbing?”", "“Do you get headaches in the morning?”", "“Have you had a scan?”"], "Open questions let the patient lead first.",
    ["Closed too early.", "Closed too early.", "Leading to tests."], "Best opening for a headache history?"),
  q("Which question uncovers her concern?", "“Is there anything in particular you're worried it might be?”", ["“How long have you had it?”", "“What painkillers do you take?”", "“Do you work on screens?”"], "Concerns are the C of ICE.",
    ["History of presenting complaint.", "Medication history.", "Context."], "Which question explores concerns?"),
  q("What is the most likely contributing diagnosis?", "Medication-overuse headache with tension-type headache", ["Brain tumour", "Migraine with aura", "Giant cell arteritis"], "Analgesia on most days for months suggests overuse.",
    ["No red flags.", "No aura described.", "Too young; no features."], "Daily analgesia, pressure headache, no red flags. Diagnosis?")],
 L + "gathering-information.html", ["Open first", "ICE finds hidden fears", "Ask about analgesia"], mins=3))

C.append(case("csdm", "Explaining, planning and shared decision making", K, "The statin conversation",
 "Mr Imran Khan, 58 · QRISK3 14%", "“The nurse says I need a statin. My friend had terrible muscle pain on one.”",
 [G("QRISK3", "14%.", 1, "Baseline"), G("Concern", "Muscle pain.", 1, "Concern"), G("Preference", "Wants to try diet first.", 1, "Preference"),
  G("Lipids", "Non-HDL 4.8.", 0, "Context"), G("Liver tests", "Normal.", 0, "Context"), G("Exercise", "Walks daily.", 1, "Lifestyle")],
 [q("How should you start the explanation?", "Find out what he already knows about statins", ["Explain how statins work in detail", "Tell him he needs one", "Give a leaflet and finish"], "Start from his understanding.",
    ["Information dump.", "No choice offered.", "No discussion."], "First step in explaining a treatment?"),
  q("Which option must be discussed under NICE NG197?", "Not taking a statin (lifestyle only)", ["Only atorvastatin 20 mg", "Only the cheapest drug", "A private test"], "Options include doing nothing.",
    ["Single option isn't shared.", "Not the point.", "Irrelevant."], "Which option must be included?"),
  q("He chooses diet first. Best plan?", "Respect it, repeat lipids and review in 3 months, keep the statin option open", ["Insist on a statin", "Discharge him", "Refer to cardiology"], "Respect an informed choice with follow-up.",
    ["Overrides autonomy.", "No follow-up.", "Not indicated."], "Informed patient declines statin. Plan?")],
 L + "shared-decision-making.html", ["Start with what they know", "Include doing nothing", "Respect choice, follow up"], mins=3))

C.append(case("crisk", "Communicating risk", K, "Should I take the blood thinner?",
 "Mrs Joan Price, 76 · new AF, CHA2DS2-VASc 4", "“I'm frightened of bleeding. My sister bled badly on warfarin.”",
 [G("Stroke risk", "About 5 in 100 a year untreated (illustrative).", 1, "Baseline"), G("On treatment", "About 2 in 100 a year.", 1, "Benefit"),
  G("Major bleeding", "About 1–2 in 100 a year.", 1, "Harm"), G("Kidney function", "Normal.", 0, "Context"),
  G("Falls", "None.", 0, "Context"), G("Wants", "Numbers she can understand.", 1, "Format")],
 [q("Best way to describe her stroke risk?", "“Of 100 people like you, about 5 would have a stroke each year without treatment.”", ["“Your risk is 0.05.”", "“Your risk is high.”", "“Treatment cuts it by 60%.”"], "Natural frequencies with a time frame.",
    ["Hard to grasp.", "Vague.", "Relative only."], "Clearest description of a 5% annual risk?"),
  q("How should benefit and harm be compared?", "Using the same denominator, per 100 people per year", ["Benefit as a percentage, harm as 1 in X", "Only the benefit", "Only the harm"], "Same denominator makes comparison possible.",
    ["Mixed formats confuse.", "Unbalanced.", "Unbalanced."], "How to compare benefit and harm?"),
  q("A side effect affecting 1 in 50 people is described as…", "Common", ["Very common", "Uncommon", "Rare"], "Common: 1 in 100 to 1 in 10.",
    ["Over 1 in 10.", "1 in 1,000 to 1 in 100.", "1 in 10,000 to 1 in 1,000."], "1 in 50 side effect descriptor?")],
 L + "communicating-risk.html", ["X in 100 per year", "Same denominator", "Common = 1/100–1/10"], mins=3))

C.append(case("cremote", "Telephone, video and online consultations", K, "The COPD phone call",
 "Mr Sam Okoro, 67 · COPD · telephone", "“My chest's bad again. Green phlegm for 4 days.”",
 [G("Identity", "Not yet confirmed.", 1, "ID first"), G("Sats (home)", "95%, his usual.", 1, "Stable"), G("Speech", "Full sentences.", 1, "Not severe"),
  G("Temperature", "37.8 °C.", 1, "Mild"), G("Confusion", "None.", 1, "No red flag"), G("Weather", "Cold.", 0, "Context")],
 [q("What should happen first?", "Confirm identity, privacy and a callback number", ["Ask about sputum colour", "Prescribe antibiotics", "Ask for his peak flow"], "Remote consultations start with safety checks.",
    ["History comes after.", "Premature.", "Later."], "First step in a telephone consultation?"),
  q("Is remote management appropriate?", "Yes, with specific safety netting, as there are no red flags", ["No, all chest infections need examination", "No, admit him", "Only with a video call"], "Stable sats and no red flags allow remote care.",
    ["Not always needed.", "Not indicated.", "Not essential here."], "Stable COPD flare by phone. Remote OK?"),
  q("Best safety net?", "“If sats fall below your usual, you're breathless at rest or confused, call 999; if not better in 48 hours, call back.”", ["“Call if worse.”", "“Probably viral.”", "“Book a routine review.”"], "Specific, numerical and actionable.",
    ["Vague.", "Not a safety net.", "Too slow."], "Best safety net by phone?")],
 L + "remote-consulting.html", ["ID, privacy, callback", "Remote OK if no red flags", "Specific safety net"], mins=3))

C.append(case("cbadnews", "Breaking bad news", K, "The CT result",
 "Mrs Helen Ward, 61 · CT shows probable colon cancer", "“I've come for my scan results. They said it might be nothing.”",
 [G("Result", "Mass in sigmoid colon, likely cancer.", 1, "Bad news"), G("What she knows", "Told it might be nothing.", 1, "Perception"),
  G("Support", "Husband in the car.", 1, "Support"), G("Wants detail?", "Not yet asked.", 1, "Invitation"),
  G("Children", "Two teenagers.", 1, "Concern"), G("Weather", "Rain.", 0, "Context")],
 [q("Best first step?", "Check setting and support: would she like her husband with her?", ["Give the result immediately", "Explain the CT technique", "Discuss chemotherapy"], "SPIKES starts with setting.",
    ["No preparation.", "Irrelevant.", "Far too early."], "First SPIKES step?"),
  q("Before giving the news, what should you say?", "A warning shot: “I'm afraid the results aren't what we'd hoped.”", ["“You have cancer.”", "“Don't worry.”", "“It's bad.” then leave"], "Prepares her for the news.",
    ["No warning.", "False reassurance.", "Abandoning."], "What comes before bad news?"),
  q("She falls silent and cries. Next?", "Allow the silence and acknowledge her feelings", ["Explain the referral pathway", "Ask if she understood", "Reassure her it's treatable"], "Emotion before plans.",
    ["Too soon.", "Interrupts.", "Premature reassurance."], "Patient silent after bad news. Action?")],
 L + "breaking-bad-news.html", ["Setting and support", "Warning shot", "Silence before plans"], mins=3))

C.append(case("cchallenge", "Challenging consultations", K, "The antibiotics demand",
 "Mr Lee Harper, 35 · sore throat 3 days", "“I need antibiotics. I've got a big presentation on Friday.”",
 [G("FeverPAIN", "1.", 1, "Viral likely"), G("Systemic", "Well, eating and drinking.", 1, "Not severe"), G("Expectation", "Antibiotics.", 1, "Expectation"),
  G("Reason", "Presentation Friday.", 1, "Underlying worry"), G("Allergy", "None.", 0, "Context"), G("Past antibiotics", "“Always work.”", 1, "Belief")],
 [q("Best first response?", "“What makes you feel antibiotics are needed this time?”", ["“Antibiotics won't help.”", "“Here's a prescription.”", "“We don't give antibiotics.”"], "Explore the expectation first.",
    ["Dismissive.", "Inappropriate.", "Dismissive."], "Patient demands antibiotics. First response?"),
  q("How long does a sore throat usually last?", "About a week", ["About 3 days", "About 3 weeks", "About 6 weeks"], "Sore throat: around 1 week.",
    ["Too short.", "That's cough.", "Too long."], "Usual sore throat duration?"),
  q("Best plan?", "Explain, offer symptom relief and voice tips for Friday, safety net", ["Prescribe penicillin to keep him happy", "Back-up prescription", "Throat swab"], "FeverPAIN 1: no antibiotic.",
    ["Inappropriate.", "Not at FeverPAIN 1.", "Not indicated."], "FeverPAIN 1 plan?")],
 L + "challenging-consultations.html", ["Explore the request", "Sore throat ~1 week", "Offer what helps"], mins=3))

C.append(case("cthird", "Third parties, interpreters and chaperones", K, "The son who interprets",
 "Mrs Leila Hassan, 58 · postmenopausal bleeding · speaks Arabic", "Her 11-year-old son: “I can translate for Mum.”",
 [G("Language", "Arabic; little English.", 1, "Interpreter"), G("Topic", "Postmenopausal bleeding.", 1, "Sensitive"), G("Son's age", "11.", 1, "Child"),
  G("Exam needed", "Speculum examination.", 1, "Chaperone"), G("Husband", "At work.", 0, "Context"), G("Interpreter line", "Available.", 1, "Option")],
 [q("Who should interpret?", "A professional Arabic interpreter (telephone if needed)", ["Her son", "A receptionist", "Gestures"], "Children shouldn't interpret, especially for sensitive issues.",
    ["Child.", "Untrained; confidentiality.", "Unsafe."], "Sensitive history, child offers to interpret. Who?"),
  q("For the speculum examination, what should be offered?", "A trained, impartial chaperone", ["Her son as chaperone", "No chaperone needed", "The interpreter as chaperone"], "GMC: offer a chaperone for intimate exams.",
    ["Not appropriate.", "Must be offered.", "Not their role."], "Intimate exam: chaperone?"),
  q("What should be recorded?", "Interpreter used, chaperone offered and name, findings", ["Only findings", "Nothing extra", "Son's name only"], "Record who was present.",
    ["Incomplete.", "Incomplete.", "Incomplete."], "What to document?")],
 L + "third-parties-interpreters.html", ["Professional interpreter", "Chaperone offered", "Record who was present"], mins=3))

C.append(case("ckids", "Consulting with children and young people", K, "The tired teenager",
 "Josh Bennett, 15 · tiredness for 2 months · with his mother", "Mother: “He's exhausted all the time. I want blood tests.”",
 [G("Red flags", "None.", 1, "Reassuring"), G("Time alone", "Not yet offered.", 1, "Needed"), G("School", "Being bullied.", 1, "HEADSSS"),
  G("Mood", "Low; no self-harm.", 1, "HEADSSS"), G("Vaping", "Daily.", 1, "HEADSSS"), G("Football team", "Arsenal.", 0, "Not relevant")],
 [q("What should you offer?", "Time alone with Josh for part of the consultation", ["Talk only to his mother", "See him alone only if he asks", "Refuse without a parent"], "Routine for young people.",
    ["Excludes him.", "Should be routine.", "Unnecessary."], "Teenager with parent. Good practice?"),
  q("How should you explain confidentiality?", "Confidential unless there's a serious risk, and you'd discuss it with him first", ["Completely confidential", "Mum will be told everything", "Not confidential under 16"], "Never promise absolute confidentiality.",
    ["Can't promise.", "Breaches trust.", "Wrong."], "Confidentiality with a 15-year-old?"),
  q("Which framework screens his psychosocial risks?", "HEADSSS", ["SOCRATES", "SPIKES", "OARS"], "Home, education, activities, drugs, sexuality, suicide, safety.",
    ["Pain.", "Bad news.", "MI skills."], "Adolescent psychosocial screen?")],
 L + "children-young-people.html", ["Time alone", "Confidentiality with limits", "HEADSSS"], mins=3))

C.append(case("cmental", "Mental health consultations and suicide risk", K, "“I don't see the point”",
 "Mr Daniel Ross, 42 · recently separated · video", "“Since my wife left, I don't see the point any more.”",
 [G("Suicidal thoughts", "Thought of taking tablets.", 1, "Thoughts"), G("Means", "Stockpile of co-codamol.", 1, "Means"), G("Plan date", "None set.", 1, "No date"),
  G("Alcohol", "6 cans nightly.", 1, "Risk"), G("Protective", "Two children he sees weekly.", 1, "Strength"), G("Hobby", "Fishing.", 0, "Context")],
 [q("Best next question?", "“Have you had thoughts of ending your life?”", ["“Are you sleeping?”", "“Have you tried exercise?”", "“Would you like antidepressants?”"], "Ask directly.",
    ["Avoids the issue.", "Avoids the issue.", "Premature."], "Patient says he sees no point. Next?"),
  q("What does NICE NG225 say about risk tools?", "Don't use them to predict suicide or decide care", ["Use SAD PERSONS", "Stratify as low, medium or high", "Use only in primary care"], "Focus on needs and formulation.",
    ["Not recommended.", "Not recommended.", "Not recommended anywhere."], "NG225 on risk tools?"),
  q("Best plan?", "Same-day crisis team, remove the stockpile, safety plan, follow-up tomorrow", ["Routine talking therapies referral", "Samaritans number only", "Start an SSRI with 3 months' supply"], "Match urgency; restrict means.",
    ["Too slow.", "Not enough.", "Unsafe quantity."], "Thoughts plus means. Plan?")],
 L + "mental-health-suicide.html", ["Ask directly", "No risk tools", "Restrict means; follow up"], mins=3))

C.append(case("cbehaviour", "Behaviour change and health promotion", K, "The smoker with COPD",
 "Mr Tom Reid, 59 · COPD · smokes 20 a day", "“I'm here about my chest infection, not my smoking.”",
 [G("Importance to quit", "7/10.", 1, "Ruler"), G("Confidence", "3/10.", 1, "Ruler"), G("Past attempt", "3 months on patches.", 1, "Affirm"),
  G("Motivation", "Daughter's wedding.", 1, "Change talk"), G("Infection", "Mild.", 1, "Agenda first"), G("Car", "Old.", 0, "Context")],
 [q("When should you raise smoking?", "After dealing with his chest infection, asking permission", ["At the start", "Never, he refused", "Only if he asks"], "His agenda first, then permission.",
    ["Ignores his agenda.", "Brief advice is still appropriate.", "Missed opportunity."], "When to raise smoking?"),
  q("He rates importance 7/10. Best follow-up?", "“Why a 7 and not a 4?”", ["“Why not a 10?”", "“You should be at 10.”", "“That's low.”"], "Elicits change talk.",
    ["Elicits resistance.", "Righting reflex.", "Judgemental."], "Importance 7. Next question?"),
  q("What does very brief advice end with?", "Act: offer referral and medication", ["Assess readiness only", "Warn about lung cancer", "Ask again next year"], "Ask, Advise, Act.",
    ["Not VBA.", "Not VBA.", "Missed action."], "Last step of VBA?")],
 L + "behaviour-change.html", ["Patient's agenda first", "Rulers and change talk", "Ask, Advise, Act"], mins=3))

C.append(case("cuncertain", "Uncertainty and persistent physical symptoms", K, "The fourth visit",
 "Ms Laura Grant, 29 · recurrent abdominal pain", "“The pain's still there. I want a colonoscopy to be sure.”",
 [G("Tests", "FBC, coeliac, calprotectin normal.", 1, "Normal"), G("Red flags", "None.", 1, "Reassuring"), G("Concern", "Colleague had bowel cancer at 32.", 1, "Fear"),
  G("Bloating", "Yes, worse with stress.", 1, "IBS"), G("Visits", "Fourth this year.", 1, "Continuity"), G("Pet", "Cat.", 0, "Context")],
 [q("Best approach to her request?", "Validate, explain IBS positively, explain why colonoscopy wouldn't help, offer alternatives", ["Request colonoscopy to reassure her", "Tell her nothing's wrong", "Refer to psychiatry"], "Decline well with a plan.",
    ["Not indicated.", "Dismissive.", "Not appropriate."], "Normal tests, wants colonoscopy. Approach?"),
  q("Best follow-up model?", "Scheduled reviews with the same GP", ["On demand only", "New GP each time", "Repeat tests every 3 months"], "Continuity reduces crises.",
    ["Reactive.", "Fragmented.", "Unhelpful."], "Follow-up for persistent symptoms?"),
  q("Best safety net?", "“If you notice bleeding, weight loss or night-time pain, contact us straight away.”", ["“Come back if worse.”", "“It's nothing serious.”", "“Ring if worried.”"], "Specific red flags.",
    ["Vague.", "Not a safety net.", "Vague."], "Best safety net for IBS?")],
 L + "uncertainty-persistent-symptoms.html", ["Decline well", "Continuity", "Specific safety net"], mins=3))

C.append(case("cmultimorb", "Multimorbidity, frailty and medicines conversations", K, "Two falls and 13 tablets",
 "Mrs Edna Hughes, 84 · two falls · 13 medicines", "“I keep feeling dizzy, and I can't keep track of all these tablets.”",
 [G("Postural BP", "Drops 25 mmHg on standing.", 1, "Postural"), G("Sedatives", "Zopiclone and amitriptyline.", 1, "Falls risk"), G("Antihypertensives", "Three.", 1, "Falls risk"),
  G("Goal", "Stay at home and garden.", 1, "Goal"), G("Packs", "Can't open blisters.", 1, "Practical"), G("Birthday", "Next week.", 0, "Context")],
 [q("Which guideline frames this approach?", "NICE NG56 multimorbidity", ["NICE NG197 only", "NICE CG150", "NICE NG12"], "Reduce treatment burden, guided by goals.",
    ["SDM, not specific.", "Headaches.", "Cancer."], "Guideline for polypharmacy and multimorbidity?"),
  q("Best deprescribing approach?", "Agree priorities with her and change one thing at a time with review", ["Stop all sedatives and antihypertensives today", "Add fludrocortisone", "Leave everything as is"], "Gradual, shared changes.",
    ["Unsafe.", "Adds burden.", "Ignores risk."], "How to deprescribe?"),
  q("Would a compliance aid help?", "Yes: she has a practical problem opening packs", ["Yes, for everyone over 80", "No, never", "Only if a carer asks"], "CG76: practical problems only.",
    ["Not routine.", "Can help practical problems.", "Patient need decides."], "When is a compliance aid appropriate?")],
 L + "multimorbidity-medicines.html", ["NG56 goals and burden", "One change at a time", "Aids for practical problems"], mins=3))

C.append(case("cbeliefs", "Health beliefs, illness behaviour and culture", K, "Fasting with diabetes",
 "Mr Abdul Rahman, 55 · type 2 diabetes · gliclazide and metformin", "“Ramadan starts soon. I will be fasting.”",
 [G("HbA1c", "64.", 0, "Context"), G("Hypo risk", "On gliclazide.", 1, "Sulfonylurea"), G("Belief", "“It's God's will.”", 1, "External locus"),
  G("Cue", "Friend had a hypo while fasting.", 1, "Cue to action"), G("Monitoring", "Has a meter.", 1, "Monitoring"), G("Job", "Taxi driver.", 1, "Driving")],
 [q("Best approach to his fasting?", "Respect it and plan medicine changes, monitoring and when to break the fast", ["Tell him not to fast", "Stop all his medicines", "Ignore it"], "Work with his beliefs to keep him safe.",
    ["Disrespects his values.", "Unsafe.", "Unsafe."], "Patient plans to fast. Approach?"),
  q("His friend's hypo prompted this conversation. In the health belief model, this is…", "A cue to action", ["A perceived barrier", "Self-efficacy", "The sick role"], "HBM terminology.",
    ["Not a barrier.", "Not confidence.", "Parsons."], "Friend's hypo in HBM terms?"),
  q("“It's God's will” suggests…", "An external locus of control", ["An internal locus of control", "High self-efficacy", "Illness behaviour"], "Rotter.",
    ["Opposite.", "Not shown.", "Mechanic."], "Belief outcomes depend on fate?")],
 L + "health-beliefs-culture.html", ["Plan with his faith", "Cue to action", "External locus of control"], mins=3))

C.append(case("cdilemma", "Professional dilemmas in the consultation", K, "The holiday sick note",
 "Ms Kerry Turner, 38 · requests a fit note", "“I need a sick note for next week. Work won't give me leave for my sister's wedding abroad.”",
 [G("Health", "Well; mildly stressed.", 1, "Not unfit"), G("Mood screen", "No depression.", 1, "Not unfit"), G("Reason", "Sister's wedding.", 1, "Need"),
  G("Employer", "Refused leave.", 1, "Context"), G("HR", "Not yet approached.", 1, "Alternative"), G("Phone", "Recording openly.", 1, "Recording")],
 [q("She's recording the consultation on her phone. What should you do?", "Continue professionally; patients may record their own consultations", ["Ask her to stop", "End the consultation", "Call the practice manager"], "It's her record of her care.",
    ["Not required.", "Not required.", "Not required."], "Patient openly recording. Action?"),
  q("Can you issue a fit note?", "No: fit notes certify unfitness for work on health grounds", ["Yes, for stress", "Yes, a private one", "Yes, if she pays"], "Honesty in documents.",
    ["Not unfit.", "Still false.", "Still false."], "Fit note for a holiday?"),
  q("Best way to respond?", "Explain kindly and suggest HR, compassionate or unpaid leave", ["Refuse and end the consultation", "Lecture her about honesty", "Refer to occupational health"], "Explore, explain, offer.",
    ["No alternative.", "Damages rapport.", "Not appropriate."], "How to decline well?")],
 L + "professional-dilemmas.html", ["Recording is allowed", "Honest fit notes", "Offer alternatives"], mins=3))

C.append(case("cclosing", "Closing well: safety netting, records and time", K, "“By the way, doctor…”",
 "Mr Peter Grant, 63 · came about his knee", "As he stands to leave: “By the way, I've been getting chest tightness on the stairs.”",
 [G("Chest tightness", "On exertion, 2 weeks, settles with rest.", 1, "Angina?"), G("Knee", "OA, managed.", 0, "Context"), G("Smoker", "Yes.", 1, "Risk"),
  G("Time", "Consultation over time.", 1, "Pressure"), G("Rest pain", "None.", 1, "Not ACS now"), G("Holiday", "Next month.", 0, "Context")],
 [q("What should you do?", "Assess the chest pain now before he leaves", ["Ask him to book another appointment", "Tell him there's no time", "Give him a leaflet"], "A doorknob red flag can't wait.",
    ["Unsafe.", "Unsafe.", "Unsafe."], "Chest pain raised at the door. Action?"),
  q("New exertional chest tightness, no rest pain. Plan?", "Start GTN and aspirin as appropriate, refer to the rapid-access chest pain clinic, safety net for rest pain", ["Routine cardiology referral in 3 months", "Reassure and review if worse", "Admit to hospital immediately"], "Suspected stable angina: rapid-access assessment.",
    ["Too slow.", "Unsafe.", "Not needed without rest pain."], "Suspected new angina. Plan?"),
  q("How could this have been prevented?", "Ask early: “Is there anything else you'd like to talk about today?”", ["Book longer appointments only", "Limit to one problem", "Ask at the end"], "Early agenda setting.",
    ["Helps but not the fix.", "Unsafe.", "Too late."], "Preventing doorknob problems?")],
 L + "closing-safety-netting.html", ["Check urgency at the door", "Rapid-access for angina", "Ask early"], mins=3))
