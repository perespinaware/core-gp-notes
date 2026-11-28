"""Core Consulting in General Practice lessons (topics 1–16).
Questions come from the guide's topic files (/home/claude/af/consultNN.py). Run from the site root:
python3 tools/consult_lessons.py [topic numbers]"""
import sys, re, importlib, json
sys.path.insert(0, "tools"); sys.path.insert(0, "/home/claude/af")
from make_lesson import build

COMMON = dict(cat_name="Consulting", guide="Core Consulting in General Practice", pdf="Core_Consulting_in_General_Practice.pdf")
TAG = {1: "STEP 1 · THE SKILL", 2: "STEP 2 · THE WORDS", 3: "STEP 3 · THE CONSULTATION", 4: "STEP 4 · TRAPS AND AKT FACTS"}
TRAP = ["True", "Trap"]
plain = lambda s: re.sub(r"<[^>]+>", "", s).replace("&amp;", "and").replace("&lt;", "under ").replace("&gt;", "over ")

def qs(n):
    T = importlib.import_module(f"consult{n:02d}")
    return [{"s": q[0], "o": q[1], "a": "ABCDE".index(a[0]), "e": a[1].rstrip(".") + ". " + a[2]} for q, a in zip(T.Q, T.A)]

def recap(n, last):
    T = importlib.import_module(f"consult{n:02d}")
    items = re.findall(r'<div style="background:[^"]+"><b>(.*?)</b>(.*?)</div>', T.PAGES[3])
    out = [(plain(a), plain(b), f"{plain(b)}: {plain(a)}.") for a, b in items]
    a, b, s = out[-1]; out[-1] = (a, b, s + " " + last)
    return dict(kind="recap", items=out)

def cards(ch, h, cs, grid="g2"):
    return dict(kind="cards", ch=ch, h=h, grid=grid, cards=cs, say=[f"{c[0]}. " + ". ".join(plain(x).rstrip(".") for x in c[1]) + "." for c in cs])

def sorter(ch, h, opts, data, say="Sort each one, then press next."):
    return dict(kind="sorter", ch=ch, h=h, opts=opts, data=data, say=say)

def intro(n, title, items):
    return dict(kind="intro", h="What examiners test", items=items,
                say=[f"Consulting topic {n}: {title.lower()}."] + [plain(i).rstrip(".") + "." for i in items])

def best(ch, h, data):
    """Pick the best phrase: sorter with Best / Weaker options."""
    return sorter(ch, h, ["Scores", "Loses marks"], data, "Would each phrase score or lose marks? Then press next.")

SPEC = {}
def topic(n, file, title, sources, scenes):
    for sc in scenes:
        if sc.get("ch") in TAG: sc["tag"] = TAG[sc["ch"]]
    SPEC[n] = dict(COMMON, file="consulting/" + file, num=n, title=title, sources=sources, qs=qs(n),
                   scenes=scenes + [dict(kind="quiz"), recap(n, f"That's consulting topic {n}.")])

topic(1, "consultation-models.html", "Consultation models and the SCA", "Calgary–Cambridge · Neighbour · RCGP SCA", [
 intro(1, "Consultation models and the SCA", ["Match each <b>model</b> to its stages", "The <b>SCA</b>: 12 cases × 12 minutes", "Three <b>marking domains</b>", "A <b>12-minute</b> plan"]),
 sorter(1, "Which model?", ["Neighbour", "Stott and Davis", "Helman", "Balint", "Calgary–Cambridge"], [
   ["Connecting, summarising, handing over, safety netting, housekeeping", "Neighbour", ""], ["Opportunistic health promotion", "Stott and Davis", ""],
   ["Why me? Why now?", "Helman", ""], ["The doctor as a drug", "Balint", ""], ["Structure and relationship throughout", "Calgary–Cambridge", ""]], "Match each idea, then press next."),
 cards(2, "The SCA", [("Format", ["<b>12</b> cases, <b>12</b> minutes each", "Video and telephone"]), ("Domains", ["Data gathering and diagnosis", "Clinical management and complexity", "Relating to others"], "teal"),
   ("Grades", ["Clear pass, pass, fail, clear fail"]), ("Why people fail", ["Too long on data gathering"], "red")]),
 cards(3, "A 12-minute plan", [("0–4", ["Open, story, ICE, cues"]), ("4–7", ["Red flags, focus, summary"], "teal"), ("7–11", ["Explain, options, shared plan"]), ("11–12", ["Safety net, follow-up"], "red")]),
 sorter(4, "True, or exam trap?", TRAP, [["Housekeeping is Neighbour's", "True", ""], ["The SCA has 13 cases of 10 minutes", "Trap", "12 × 12"],
   ["Physical examination is marked in the SCA", "Trap", "WPBA instead"], ["Heron: catalytic is facilitative", "True", ""]])])

topic(2, "gathering-information.html", "Gathering information: ICE, cues and red flags", "Calgary–Cambridge · Murtagh", [
 intro(2, "Gathering information", ["The <b>open-to-closed</b> cone", "<b>ICE</b> and impact", "Picking up <b>cues</b>", "<b>Red flags</b> aloud, done by 6–7 minutes"]),
 sorter(1, "What type of question?", ["Open", "Closed", "Leading"], [["“Tell me about the pain.”", "Open", ""], ["“Does it wake you at night?”", "Closed", ""],
   ["“You don't drink much, do you?”", "Leading", "Avoid"], ["“How has your mood been?”", "Open", ""]], "Sort each question, then press next."),
 sorter(2, "Ideas, concerns or expectations?", ["Ideas", "Concerns", "Expectations"], [["“What do you think is causing it?”", "Ideas", ""],
   ["“Is anything worrying you about it?”", "Concerns", ""], ["“What were you hoping we'd do today?”", "Expectations", ""]], "Sort each question, then press next."),
 cards(3, "Murtagh's strategy", [("Probable", ["What is most likely?"]), ("Serious", ["What mustn't be missed?"], "red"), ("Masquerades", ["Depression, diabetes, drugs, anaemia, thyroid, spine, UTI"]),
   ("Hidden", ["Is the patient trying to tell me something?"], "teal")]),
 best(4, "Score or lose marks?", [["“Is there anything else you'd like to talk about today?” (early)", "Scores", ""], ["Ignoring a sigh about her husband", "Loses marks", ""],
   ["Asking ICE then not using it", "Loses marks", ""], ["“I'll ask some quick questions to rule out anything serious.”", "Scores", "Signposting"]])])

topic(3, "shared-decision-making.html", "Explaining, planning and shared decision making", "NICE NG197 · three-talk model", [
 intro(3, "Explaining, planning and shared decision making", ["<b>Chunk and check</b>", "<b>Team, option, decision</b> talk", "<b>Teach-back</b>", "A <b>specific</b> plan"]),
 cards(1, "Shared decisions (NG197)", [("Team talk", ["There's a choice; we'll decide together"]), ("Option talk", ["Benefits and harms, <b>including doing nothing</b>"], "teal"),
   ("Decision talk", ["Preferences; time if needed"]), ("Tools", ["Decision aids", "Ask 3 Questions; BRAN"], "red")]),
 best(2, "Score or lose marks?", [["“What do you already know about diabetes?”", "Scores", ""], ["“You need a statin.”", "Loses marks", "No options"],
   ["“Can you tell me how you'll take it?”", "Scores", "Teach-back"], ["“Does that make sense?” as the only check", "Loses marks", ""]]),
 cards(3, "A specific plan", [("What", ["Diagnosis, treatment, dose, tests"]), ("Who", ["Patient, practice, hospital"]), ("When", ["Follow-up with a time"], "teal"), ("Safety net", ["What to watch for"], "red")]),
 sorter(4, "True, or exam trap?", TRAP, [["Doing nothing is a valid option to discuss", "True", ""], ["Montgomery uses the Bolam test", "Trap", "Patient's perspective"],
   ["NG197 is the SDM guideline", "True", ""], ["A capacitous patient can decline treatment", "True", ""]])])

topic(4, "communicating-risk.html", "Communicating risk", "NG197 · frequency descriptors", [
 intro(4, "Communicating risk", ["<b>Absolute</b>, not just relative", "<b>X in 100</b>, same denominator", "<b>Framing</b> and visual aids", "<b>Common</b> vs <b>rare</b>"]),
 sorter(1, "Which descriptor?", ["Very common", "Common", "Uncommon", "Rare"], [["1 in 5", "Very common", ""], ["1 in 50", "Common", ""], ["1 in 500", "Uncommon", ""], ["1 in 5,000", "Rare", ""]], "Name each frequency, then press next."),
 best(2, "Score or lose marks?", [["“Of 100 people like you, 10 would have a stroke in 10 years; with treatment, 7.”", "Scores", ""],
   ["“It cuts your risk by 30%.” (alone)", "Loses marks", "Relative only"], ["“1 in 20 versus 1 in 100”", "Loses marks", "Use 5 in 100 vs 1 in 100"], ["Showing a 100-person icon array", "Scores", ""]]),
 cards(3, "The whole 100", [("Never affected", ["Wouldn't have had it anyway"]), ("Helped", ["Avoid the event"], "teal"), ("Not helped", ["Have it despite treatment"], "red"), ("Harmed", ["Side effects, same denominator"])]),
 sorter(4, "True, or exam trap?", TRAP, [["Relative risk alone exaggerates benefit", "True", ""], ["“Rare” means under 1 in 100", "Trap", "1 in 1,000–10,000"],
   ["Framing changes decisions", "True", ""], ["Time frame can be omitted", "Trap", ""]])])

topic(5, "remote-consulting.html", "Telephone, video and online consultations", "GMC remote prescribing", [
 intro(5, "Telephone, video and online consultations", ["<b>Identity, privacy, callback</b>", "Listening for missing <b>cues</b>", "When to <b>convert</b> to face to face", "GMC: <b>no CDs</b> without records"]),
 cards(1, "Start safely", [("Identity", ["Name and date of birth"]), ("Privacy", ["Can you talk freely?"], "red"), ("Callback", ["Number if cut off"], "teal"), ("Third party", ["Patient's consent"])]),
 sorter(2, "Remote or face to face?", ["Remote OK", "Face to face"], [["COPD flare, sats at baseline, talking in sentences", "Remote OK", "With safety net"],
   ["RIF pain and vomiting", "Face to face", "Needs exam"], ["Woman sounds frightened, partner nearby", "Face to face", "See alone"], ["Repeat contraceptive pill review with home BP", "Remote OK", ""]], "Decide each, then press next."),
 cards(3, "GMC remote prescribing", [("Same standards", ["If unmet remotely, see face to face"]), ("Controlled drugs", ["Not without records, except emergencies"], "red"),
   ("Inform the GP", ["If you aren't their GP"]), ("Intimate images", ["Avoid; extra care under 18"], "teal")]),
 sorter(4, "True, or exam trap?", TRAP, [["“Call if worse” is enough safety netting", "Trap", ""], ["Record that the consultation was remote", "True", ""],
   ["Remote standards are lower", "Trap", "Same"], ["Agree a callback number at the start", "True", ""]])])

topic(6, "breaking-bad-news.html", "Breaking bad news", "SPIKES · GMC 2020", [
 intro(6, "Breaking bad news", ["<b>SPIKES</b>", "<b>Warning shot</b>, then plain words", "<b>Silence</b> and emotion", "<b>Collusion</b> requests"]),
 sorter(1, "Which SPIKES step?", ["Setting", "Perception", "Invitation", "Knowledge", "Emotions"], [
   ["“Is it a good time? Would you like someone with you?”", "Setting", ""], ["“What have you been told so far?”", "Perception", ""],
   ["“Would you like all the details?”", "Invitation", ""], ["“I'm afraid the results aren't what we'd hoped.”", "Knowledge", "Warning shot"], ["“This must be a shock.”", "Emotions", ""]], "Match each phrase, then press next."),
 best(2, "Score or lose marks?", [["Pausing after the news", "Scores", ""], ["“There's nothing more we can do.”", "Loses marks", ""],
   ["Giving an exact survival time", "Loses marks", ""], ["Arranging a follow-up call in 2 days", "Scores", ""]]),
 cards(3, "Collusion", [("Explore", ["The relative's fears"]), ("Explain", ["Patient's right to know; you can't lie"], "red"), ("Ask", ["How much the patient wants to know"], "teal"), ("Threshold", ["Withhold only for serious harm"])]),
 sorter(4, "True, or exam trap?", TRAP, [["Relatives can stop a capacitous patient being told", "Trap", ""], ["Distress alone justifies withholding", "Trap", "Serious harm"],
   ["Patients may choose not to know", "True", ""], ["Use the word “cancer” when they're ready", "True", ""]])])

topic(7, "challenging-consultations.html", "Challenging consultations", "NICE NG15 · NG84 · NG120", [
 intro(7, "Challenging consultations", ["<b>Defusing</b> anger", "Requests you <b>can't meet</b>", "<b>Back-up</b> prescriptions", "<b>Heartsink</b> and TA"]),
 best(1, "Score or lose marks?", [["“I can see you're really frustrated. Tell me what happened.”", "Scores", ""], ["“There's no need to shout.”", "Loses marks", ""],
   ["“What makes you feel antibiotics are needed?”", "Scores", ""], ["Prescribing to end the argument", "Loses marks", ""]]),
 sorter(2, "How long does it last?", ["1 week", "1.5 weeks", "2–3 weeks", "3 weeks"], [["Sore throat", "1 week", ""], ["Common cold", "1.5 weeks", ""],
   ["Acute sinusitis", "2–3 weeks", ""], ["Acute cough", "3 weeks", ""]], "Match each illness, then press next."),
 cards(3, "Theory", [("Heartsink", ["O'Dowd: planned regular care"]), ("Transactional analysis", ["Parent, Adult, Child"], "teal"),
   ("Balint", ["The doctor as a drug"]), ("Drama triangle", ["Don't be drawn into rescuing"], "red")]),
 sorter(4, "True, or exam trap?", TRAP, [["An apology admits liability", "Trap", ""], ["FeverPAIN 2–3: consider back-up", "True", ""],
   ["Leave if threatened with violence", "True", ""], ["Saying no always loses marks", "Trap", "Explain and offer"]])])

topic(8, "third-parties-interpreters.html", "Third parties, interpreters and chaperones", "NHS England · GMC 2024", [
 intro(8, "Third parties, interpreters and chaperones", ["<b>Patient first</b>", "<b>Professional</b> interpreters", "<b>Chaperones</b>", "<b>Carers</b>"]),
 best(1, "Score or lose marks?", [["Using a 10-year-old to interpret", "Loses marks", ""], ["Addressing the patient, not the relative", "Scores", ""],
   ["Looking at the interpreter while speaking", "Loses marks", "Look at the patient"], ["Offering a teenager time alone", "Scores", ""]]),
 cards(2, "Chaperones (GMC)", [("Offer", ["For intimate examinations"]), ("Who", ["Impartial, trained (not a relative)"], "teal"), ("Declined", ["Respect; can delay"]), ("Record", ["Offer and name"], "red")]),
 cards(3, "Relatives and carers", [("Listen", ["Always possible without consent"], "teal"), ("Share", ["Needs consent (if capacity)"], "red"), ("Carer", ["Carer's assessment"]), ("LPA", ["Info for authorised decisions"])]),
 sorter(4, "True, or exam trap?", TRAP, [["Children can interpret in non-emergencies", "Trap", ""], ["Interpreters are free to patients", "True", ""],
   ["A husband is an impartial chaperone", "Trap", ""], ["Book a longer appointment with an interpreter", "True", ""]])])

topic(9, "children-young-people.html", "Consulting with children and young people", "GMC 0–18 · Gillick · Fraser", [
 intro(9, "Consulting with children and young people", ["<b>Triadic</b> consultations", "<b>Time alone</b> and confidentiality", "<b>HEADSSS</b>", "<b>Gillick</b>, <b>Fraser</b> and under 13"]),
 cards(1, "HEADSSS", [("Home · Education", ["Who they live with; school"]), ("Activities · Drugs", ["Friends; vaping, alcohol, drugs"]), ("Sexuality", ["Relationships, consent"], "teal"), ("Suicide · Safety", ["Mood, self-harm, risk"], "red")]),
 sorter(2, "Which rule?", ["Gillick", "Fraser", "Presumed capacity", "Safeguarding referral"], [
   ["14-year-old wants the pill without telling parents", "Fraser", ""], ["15-year-old consents to a vaccine", "Gillick", ""],
   ["16-year-old consents to surgery", "Presumed capacity", ""], ["12-year-old is sexually active", "Safeguarding referral", "Under 13"]], "Choose the rule, then press next."),
 best(3, "Score or lose marks?", [["“Everything you say is completely confidential.”", "Loses marks", "Explain limits"], ["Greeting the child first", "Scores", ""],
   ["Taking a worried parent seriously", "Scores", ""], ["Talking only to the parent", "Loses marks", ""]]),
 sorter(4, "True, or exam trap?", TRAP, [["Parents can always see a teen's notes", "Trap", ""], ["13 with a 21-year-old partner: refer", "True", ""],
   ["16–17 are presumed to have capacity", "True", ""], ["Gillick only covers contraception", "Trap", "That's Fraser"]])])

topic(10, "mental-health-suicide.html", "Mental health consultations and suicide risk", "NICE NG225 · NG222", [
 intro(10, "Mental health consultations and suicide risk", ["Ask about suicide <b>directly</b>", "<b>Plans, means, intent</b>, protective factors", "<b>No risk tools</b> to predict (NG225)", "<b>Safety plans</b> and urgency"]),
 cards(1, "Asking about suicide", [("Safe to ask", ["It doesn't increase risk"], "teal"), ("Gradual", ["Mood → hopelessness → death → plans"]), ("Specifics", ["Plans, means, intent, past attempts"], "red"), ("Strengths", ["What's kept you going?"])]),
 cards(2, "Safety plan", [("Warning signs", ["What a crisis looks like"]), ("Coping", ["Distraction, people, places"]), ("Contacts", ["Crisis team, 111, Samaritans 116 123"], "teal"), ("Means", ["Reduce access"], "red")]),
 sorter(3, "How urgent?", ["Emergency", "Same day", "Within days"], [["Plan, means, intent, alone tonight", "Emergency", ""], ["Active thoughts, stockpile, agrees to hand it over", "Same day", "Crisis team"],
   ["Passive thoughts, no plan, good support", "Within days", "Close follow-up"]], "Match urgency, then press next."),
 sorter(4, "True, or exam trap?", TRAP, [["Use SAD PERSONS to decide referral", "Trap", "NG225"], ["Prescribe limited quantities when at risk", "True", ""],
   ["Label patients low, medium or high risk", "Trap", ""], ["NG222: less severe vs more severe", "True", ""]])])

topic(11, "behaviour-change.html", "Behaviour change and health promotion", "NICE PH49 · MI · NCSCT", [
 intro(11, "Behaviour change and health promotion", ["<b>Stages of change</b>", "<b>Motivational interviewing</b>: OARS", "<b>Rulers</b> and change talk", "<b>VBA</b>: Ask, Advise, Act"]),
 sorter(1, "Which stage?", ["Precontemplation", "Contemplation", "Preparation", "Action"], [["“Not interested in stopping.”", "Precontemplation", ""],
   ["“I know I should, but I enjoy it.”", "Contemplation", ""], ["“Quit date is Monday; I've got patches.”", "Preparation", ""], ["“Stopped 3 weeks ago.”", "Action", ""]], "Name the stage, then press next."),
 best(2, "Score or lose marks?", [["“Why a 6 and not a 3?”", "Scores", ""], ["“You really must stop smoking.”", "Loses marks", "Righting reflex"],
   ["“Can we talk about your drinking for a minute?”", "Scores", "Permission"], ["Pushing a quit date on someone not interested", "Loses marks", ""]]),
 cards(3, "Brief interventions", [("VBA smoking", ["Ask · Advise · Act"], "teal"), ("Alcohol", ["AUDIT-C; 14 units a week"]), ("Activity", ["150 minutes moderate a week"]), ("MECC", ["Every contact counts"], "red")]),
 sorter(4, "True, or exam trap?", TRAP, [["Relapse means failure", "Trap", "Part of the cycle"], ["OARS: open, affirm, reflect, summarise", "True", ""],
   ["14 units for men, 21 for women", "Trap", "14 for both"], ["Ask–tell–ask is elicit–provide–elicit", "True", ""]])])

topic(12, "uncertainty-persistent-symptoms.html", "Uncertainty and persistent physical symptoms", "Almond 2009 · NG206", [
 intro(12, "Uncertainty and persistent physical symptoms", ["<b>Time</b> as a diagnostic tool", "<b>Specific</b> safety netting", "<b>Positive</b> explanations", "<b>Continuity</b>; tests that change management"]),
 best(1, "Score or lose marks?", [["“Come back if it gets worse.”", "Loses marks", "Vague"], ["“If you see blood or lose weight, contact us today.”", "Scores", ""],
   ["“There's nothing wrong with you.”", "Loses marks", ""], ["“I'll check results Thursday; ring Friday if you've not heard.”", "Scores", ""]]),
 cards(2, "Safety net", [("What", ["Specific red-flag symptoms"], "red"), ("When", ["Expected course and timescale"]), ("How", ["Practice, 111, 999"], "teal"), ("Record", ["Document the advice"])]),
 cards(3, "Persistent physical symptoms", [("Validate", ["Symptoms are real"], "teal"), ("Explain", ["Nervous system sensitivity"]), ("Continuity", ["Scheduled reviews, one clinician"]), ("Avoid", ["Repeat tests without indication"], "red")]),
 sorter(4, "True, or exam trap?", TRAP, [["Normal tests always reassure", "Trap", ""], ["Sharing uncertainty damages trust", "Trap", ""],
   ["NG206: no graded exercise therapy", "True", ""], ["PPS patients can still develop disease", "True", ""]])])

topic(13, "multimorbidity-medicines.html", "Multimorbidity, frailty and medicines conversations", "NICE NG56 · CG76", [
 intro(13, "Multimorbidity, frailty and medicines conversations", ["<b>NG56</b>: burden, goals, plan", "<b>Adherence</b>: intentional or not", "<b>Compliance aids</b>: practical problems only", "<b>Deprescribing</b> one step at a time"]),
 sorter(1, "Intentional or unintentional?", ["Intentional", "Unintentional"], [["Stopped statin after reading it causes diabetes", "Intentional", ""], ["Forgets the evening dose", "Unintentional", ""],
   ["Can't open the blister packs", "Unintentional", ""], ["Stopped because of side effects", "Intentional", ""]], "Sort each, then press next."),
 best(2, "Score or lose marks?", [["“Many people find it hard to take all their tablets. How often do you miss?”", "Scores", ""], ["“You are taking them, aren't you?”", "Loses marks", ""],
   ["“What matters most to you right now?”", "Scores", ""], ["Stopping five drugs at once", "Loses marks", ""]]),
 cards(3, "Key numbers", [("NG56", ["15+ medicines (or 10–14 with risk)"], "teal"), ("CG76", ["30–50% not taken as recommended"]), ("eFI", ["Identifies frailty"]), ("STOPP/START", ["Deprescribing criteria"], "red")]),
 sorter(4, "True, or exam trap?", TRAP, [["Dosette boxes for everyone on 5+ drugs", "Trap", ""], ["Concordance is a shared agreement", "True", ""],
   ["Doing less can be best management", "True", ""], ["eFI grades frailty severity clinically", "Trap", "That's the CFS"]])])

topic(14, "health-beliefs-culture.html", "Health beliefs, illness behaviour and culture", "Rosenstock · Rotter · Parsons", [
 intro(14, "Health beliefs, illness behaviour and culture", ["<b>Health belief model</b>", "<b>Locus of control</b>", "<b>Sick role</b> and illness behaviour", "<b>Culture</b>: ask, don't assume"]),
 sorter(1, "Which concept?", ["Cue to action", "External locus", "Low susceptibility", "Self-efficacy"], [
   ["Books a mammogram after a friend's diagnosis", "Cue to action", ""], ["“If it's meant to happen, it will.”", "External locus", ""],
   ["“No one in my family has it, so I won't.”", "Low susceptibility", ""], ["“I know I can stop if I decide to.”", "Self-efficacy", ""]], "Name each, then press next."),
 sorter(2, "Who described it?", ["Parsons", "Rotter", "Tudor Hart", "Mechanic"], [["Sick role", "Parsons", ""], ["Locus of control", "Rotter", ""], ["Inverse care law", "Tudor Hart", ""], ["Illness behaviour", "Mechanic", ""]], "Match each, then press next."),
 cards(3, "Culture in practice", [("Ask", ["Beliefs, faith, family roles"], "teal"), ("Adapt", ["Fasting, diet, clinician gender"]), ("Remedies", ["Herbal and traditional treatments"]), ("Avoid", ["Assumptions from ethnicity"], "red")]),
 sorter(4, "True, or exam trap?", TRAP, [["Subjective norms are in the health belief model", "Trap", "Planned behaviour"], ["Plan medicines around Ramadan with the patient", "True", ""],
   ["Disease is the person's experience", "Trap", "That's illness"], ["Self-efficacy is Bandura's", "True", ""]])])

topic(15, "professional-dilemmas.html", "Professional dilemmas in the consultation", "GMC GMP 2024", [
 intro(15, "Professional dilemmas in the consultation", ["<b>Explore</b> the need behind the request", "<b>Honest</b> documents", "<b>Boundaries</b>: gifts, family, social media", "<b>Beliefs</b>, recordings, second opinions"]),
 sorter(1, "Allow or decline?", ["Allow", "Decline"], [["Patient openly records the consultation", "Allow", ""], ["Fit note for a holiday", "Decline", ""],
   ["Antibiotics for a husband not seen", "Decline", ""], ["Request for a second opinion", "Allow", "Facilitate"], ["Expensive watch as a gift", "Decline", "Or register per policy"]], "Decide each, then press next."),
 best(2, "Score or lose marks?", [["“Can you tell me more about why you need this?”", "Scores", ""], ["Issuing the note to avoid conflict", "Loses marks", ""],
   ["“What I can do instead is…”", "Scores", ""], ["Lecturing about honesty", "Loses marks", ""]]),
 cards(3, "Conscientious objection", [("Tell", ["They can see another doctor"]), ("Ensure", ["Prompt access"], "teal"), ("Never", ["In an emergency"], "red"), ("Don't", ["Impose your views"])]),
 sorter(4, "True, or exam trap?", TRAP, [["Covert recording by patients is illegal", "Trap", ""], ["Accurate letters can be written with consent", "True", ""],
   ["Patients have an absolute right to a second opinion", "Trap", ""], ["Decline patient friend requests", "True", ""]])])

topic(16, "closing-safety-netting.html", "Closing well: safety netting, records and time", "Neighbour · GMC records", [
 intro(16, "Closing well", ["<b>Agenda</b> set early", "<b>Doorknob</b> problems", "<b>Specific</b> safety netting", "<b>Records</b> that are never altered"]),
 cards(1, "Closing elements", [("Summary", ["Diagnosis and plan"]), ("Teach-back", ["Check understanding"], "teal"), ("Safety net", ["What · when · how"], "red"), ("Follow-up", ["Results, referrals, review"])]),
 sorter(2, "Now or later?", ["Deal now", "Book later"], [["“By the way, chest pain on the stairs”", "Deal now", "Red flag"], ["“By the way, a mole I've had for years, unchanged”", "Book later", "No red flags"],
   ["“By the way, I've been thinking of ending it all”", "Deal now", ""], ["“By the way, my knee aches”", "Book later", ""]], "Decide each, then press next."),
 cards(3, "Records (GMC)", [("Contemporaneous", ["At the time or soon after"]), ("Accurate", ["Findings, decisions, advice"], "teal"), ("Who was present", ["Chaperone, interpreter"]), ("Never altered", ["Add dated corrections"], "red")]),
 sorter(4, "True, or exam trap?", TRAP, [["Ask “anything else?” only at the end", "Trap", "Ask early"], ["Prioritise problems with the patient", "True", ""],
   ["Edit yesterday's note to fix an error", "Trap", "Add a correction"], ["Close the loop on results", "True", ""]])])

L = [(1, "Consultation models and the SCA", "Calgary–Cambridge · Neighbour · SCA"), (2, "Gathering information: ICE, cues and red flags", "ICE · cues · Murtagh"),
     (3, "Explaining, planning and shared decision making", "NICE NG197 · teach-back"), (4, "Communicating risk", "Absolute risk · descriptors"),
     (5, "Telephone, video and online consultations", "GMC remote prescribing"), (6, "Breaking bad news", "SPIKES · collusion"),
     (7, "Challenging consultations", "Anger · antibiotics · heartsink"), (8, "Third parties, interpreters and chaperones", "Interpreters · chaperones · carers"),
     (9, "Consulting with children and young people", "HEADSSS · Gillick · Fraser"), (10, "Mental health consultations and suicide risk", "NICE NG225 · safety plans"),
     (11, "Behaviour change and health promotion", "Stages of change · MI · VBA"), (12, "Uncertainty and persistent physical symptoms", "Safety netting · PPS"),
     (13, "Multimorbidity, frailty and medicines conversations", "NG56 · CG76"), (14, "Health beliefs, illness behaviour and culture", "HBM · Rotter · Parsons"),
     (15, "Professional dilemmas in the consultation", "Gifts · recording · beliefs"), (16, "Closing well: safety netting, records and time", "Doorknob · records")]

if __name__ == "__main__":
    want = set(sys.argv[1:])
    CH = 'const CH=["Intro","1 The skill","2 The words","3 The consultation","4 Traps","5 Quiz","Recap"];'
    for n, spec in SPEC.items():
        if want and str(n) not in want: continue
        order = {"intro": 0, "quiz": 5, "recap": 6}
        spec["scenes"].sort(key=lambda x: order.get(x["kind"], x.get("ch", 0)))
        out = build(spec, spec["file"])
        h = open(out).read()
        h = re.sub(r'const CH=\[[^\]]*\];', CH, h, count=1)
        h = h.replace(f'tag:"TOPIC {spec["num"]}"', f'tag:"CONSULT {spec["num"]:02d}"')
        open(out, "w").write(h)
        print("built", out)
    # register in lessons.js
    Y = json.load(open("tools/yield.json"))["consulting"]
    rows = ",".join(json.dumps([t, s, SPEC[n]["file"].split("/")[1], Y[str(n)]], ensure_ascii=False) for n, t, s in L)
    js = open("lessons.js").read()
    js = re.sub(r'(\{id:"consulting",[^\n]*lessons:\[)\n[^\n]*\]\}', lambda m: m.group(1) + "\n  " + rows + "]}", js, count=1)
    open("lessons.js", "w").write(js)
