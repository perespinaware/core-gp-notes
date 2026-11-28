from _h import case, step, G
C = []
L = "../leadership/"
K = "leadership"

def q(s, right, wrong, e, why, solo, bad=None):
    assert len(wrong) == 4 and len(why) == 4, s
    return step(s, [right] + wrong, 0, e, [""] + why, solo, bad=bad)

C.append(case("lstyles", "Leadership: models, styles and frameworks", K, "Leading the new frailty clinic",
 "You're the GP lead for a new frailty service", "Practice manager: “The team is unsure about the frailty clinic. How will you lead it?”",
 [G("Team", "Experienced nurse, new HCA, pharmacist.", 1, "Mixed readiness"), G("Vision", "Not yet shared.", 1, "Authoritative"), G("Mood", "Anxious after a complaint.", 1, "Affiliative"),
  G("Your habit", "Doing everything yourself.", 1, "Pacesetting risk"), G("Deadline", "3 months.", 0, "Context"), G("Room", "Small.", 0, "Context")],
 [q("Which style best sets a new direction and lets the team decide how to get there?", "Authoritative", ["Coercive", "Pacesetting", "Laissez-faire", "Transactional"],
    "“Come with me”: the best effect on climate.", ["For crises.", "Exhausts others.", "Not Goleman.", "Rewards-based."], "Setting a new vision?"),
  q("The new HCA needs step-by-step instruction. Situational leadership suggests…", "Directing", ["Delegating", "Supporting", "Pacesetting", "Ignoring"],
    "Low readiness needs high direction.", ["For high readiness.", "For skilled but unsure.", "Goleman style.", "Unsafe."], "New team member?"),
  q("Which is a component of emotional intelligence?", "Empathy", ["Seniority", "IQ", "Technical skill", "Speed"],
    "Goleman's five components.", ["Not EI.", "Not EI.", "Not EI.", "Not EI."], "EI component?")],
 L + "leadership-styles.html", ["Authoritative for vision", "Match readiness", "Emotional intelligence"], mins=3))

C.append(case("lteams", "Teams and motivation", K, "The demoralised reception team",
 "Practice meeting", "Practice manager: “Reception morale is low. Two have resigned this year.”",
 [G("Pay", "Below local rates.", 1, "Hygiene"), G("Recognition", "Rarely thanked.", 1, "Motivator"), G("Rota", "Changed at short notice.", 1, "Hygiene"),
  G("Manager's view", "“They'll slack without checks.”", 1, "Theory X"), G("Meetings", "Nobody disagrees openly.", 1, "Lencioni"), G("Plants", "Thriving.", 0, "Not relevant")],
 [q("In Herzberg's theory, pay and rotas are…", "Hygiene factors", ["Motivators", "Self-actualisation", "Team roles", "Drivers"],
    "They prevent dissatisfaction.", ["Recognition, achievement.", "Maslow.", "Belbin.", "Change."], "Pay and rotas?"),
  q("The manager's view that staff need constant checking reflects…", "Theory X", ["Theory Y", "Servant leadership", "Transformational leadership", "Belbin"],
    "McGregor.", ["Opposite.", "Different model.", "Different model.", "Team roles."], "Staff need control?"),
  q("Nobody disagrees openly in meetings. In Lencioni's model this is…", "Fear of conflict", ["Absence of trust only", "Inattention to results", "Lack of commitment", "Healthy harmony"],
    "Encourage healthy debate.", ["The base, but this is the next layer.", "Top layer.", "Next layer up.", "Not healthy."], "Silent meetings?")],
 L + "teams-motivation.html", ["Fix hygiene factors", "Theory X vs Y", "Healthy conflict"], mins=3))

C.append(case("lchange", "Leading change", K, "Moving to total triage",
 "You're leading the change", "Senior partner: “We need online triage by spring. Half the team hate the idea.”",
 [G("Data", "Phone queues 40 minutes.", 1, "Urgency"), G("Champion", "Nurse keen to pilot.", 1, "Early adopter"), G("Sceptics", "Two GPs, one receptionist.", 1, "Late majority"),
  G("ICB", "Funds the software; high interest.", 1, "Manage closely"), G("PPG", "Not yet asked.", 1, "Stakeholder"), G("Logo", "Blue.", 0, "Not relevant")],
 [q("What is Kotter's first step?", "Create a sense of urgency (e.g. share the 40-minute queues)", ["Anchor in culture", "Remove barriers", "Celebrate wins", "Sack sceptics"],
    "Then build a coalition and vision.", ["Last step.", "Step 5.", "Step 6.", "Not a step."], "Start of change?"),
  q("The keen nurse who will influence others is best described as…", "An early adopter", ["A laggard", "An innovator only", "The late majority", "A stakeholder to monitor"],
    "13.5%; opinion leaders.", ["Last 16%.", "2.5%, less influential.", "Sceptical.", "Wrong."], "Influential champion?"),
  q("The ICB has high power and high interest. How should it be handled?", "Manage closely", ["Keep satisfied", "Keep informed", "Monitor", "Ignore"],
    "Power–interest grid.", ["High power, low interest.", "Low power, high interest.", "Low, low.", "Unwise."], "High power, high interest?")],
 L + "leading-change.html", ["Urgency first", "Win early adopters", "Manage key stakeholders"], mins=3))

C.append(case("lconflict", "Conflict, negotiation and concerns about colleagues", K, "The late partner",
 "Monday 8:25am", "A receptionist tells you: “Dr Grey smells of alcohol and has patients booked from 8:30.”",
 [G("Smell", "Alcohol, slurred speech.", 1, "Immediate risk"), G("Pattern", "Late often recently.", 1, "Performance"), G("Home", "Recent divorce.", 1, "Health"),
  G("Patients", "18 booked.", 1, "Safety"), G("Rota", "Another GP available.", 1, "Cover"), G("Car", "Parked outside.", 1, "Driving risk")],
 [q("What must happen first?", "Stop Dr Grey seeing patients now and escalate", ["Let him start and watch", "Discuss at next month's meeting", "Ask patients to decide", "Say nothing"],
    "Patient safety first.", ["Unsafe.", "Too late.", "Inappropriate.", "Unsafe."], "Immediate risk?"),
  q("Which service gives confidential advice about a struggling doctor?", "NHS Resolution Practitioner Performance Advice", ["The CQC", "Healthwatch", "NHS 111", "The press"],
    "Formerly NCAS.", ["Regulator of services.", "Patient voice.", "Wrong.", "Never."], "Confidential advice?"),
  q("Later, the partners disagree over cover. Both sides' needs matter. Best mode?", "Collaborating", ["Competing", "Avoiding", "Accommodating", "Compromising only"],
    "High assertiveness and co-operation.", ["For emergencies.", "Avoids the issue.", "One side gives in.", "May be second best."], "Important issue, both matter?")],
 L + "conflict-colleagues.html", ["Act on immediate risk", "PPA advice", "Collaborate"], mins=3))

C.append(case("lbusiness", "The business of general practice: partnerships, income and pensions", K, "The partnership offer",
 "Dr Asha Patel, salaried GP, 3 years", "Senior partner: “We'd like you to join as a partner from April.”",
 [G("Agreement", "Old one never signed.", 1, "At will"), G("Building", "Owned by partners, mortgage.", 1, "Liability"), G("Accounts", "Profit falling 2 years.", 1, "Finance"),
  G("Lease", "Branch surgery lease, 15 years.", 1, "Last partner"), G("Pension", "Near annual allowance.", 1, "Pension tax"), G("Coffee", "Good.", 0, "Not relevant")],
 [q("The partnership has no signed agreement. This means…", "It's a partnership at will that any partner can dissolve by notice", ["It can't be dissolved", "It's a limited company", "The ICB owns it", "Nothing important"],
    "Partnership Act 1890.", ["Wrong.", "Wrong.", "Wrong.", "Important risk."], "No agreement?"),
  q("If she joins, her liability for partnership debts is…", "Joint and several", ["Limited to her share", "None", "Only for her own patients", "Covered by the ICB"],
    "She could be liable for all debts.", ["Not in a partnership.", "Wrong.", "Wrong.", "Wrong."], "Partner liability?"),
  q("Which pension fact is correct for 2026/27?", "Annual allowance £60,000; lifetime allowance abolished", ["Lifetime allowance £1 million", "No annual allowance", "Annual allowance £10,000", "Pensions are not taxed"],
    "Abolished April 2024.", ["Abolished.", "Exists.", "Too low.", "Wrong."], "Pension allowances?")],
 L + "practice-business.html", ["Sign an agreement", "Joint and several", "Pension allowances"], mins=3))

C.append(case("lemploy", "Employment law and HR in a practice", K, "The new receptionist",
 "Practice manager query · November 2026", "“We hired a receptionist in July. She's been off sick twice and her timekeeping is poor. Can we just let her go?”",
 [G("Start date", "1 July 2026.", 1, "Qualifying period"), G("Sickness", "2 days each time.", 1, "SSP day one"), G("Lateness", "Repeated; no warnings yet.", 1, "Conduct"),
  G("Contract", "Written statement given day one.", 1, "Compliant"), G("Union", "Member.", 1, "Accompaniment"), G("Hobby", "Netball.", 0, "Not relevant")],
 [q("From 1 January 2027, after how long can she claim unfair dismissal?", "6 months", ["2 years", "1 year", "1 month", "Never"],
    "Employment Rights Act 2025.", ["Old rule.", "Wrong.", "Too short.", "Wrong."], "Qualifying period 2027?"),
  q("When is statutory sick pay payable since April 2026?", "From the first day of sickness", ["From day 4", "From day 8", "After a fit note", "Never for new staff"],
    "Waiting days removed.", ["Old rule.", "Fit note day.", "Not needed.", "Wrong."], "SSP start?"),
  q("How should the lateness be handled?", "Follow the Acas Code: investigate, meet (with right to be accompanied), decide, appeal", ["Dismiss today without a meeting", "Ignore it", "Cut her pay without notice", "Tell other staff first"],
    "Fair process.", ["Unfair.", "Doesn't fix it.", "Unlawful deduction.", "Unfair."], "Conduct process?")],
 L + "employment-law.html", ["6 months from 2027", "SSP day one", "Acas Code"], mins=3))

C.append(case("lsafety", "Health and safety, premises and clinical waste", K, "Monday morning problems",
 "You're the duty GP and safety lead", "Practice nurse: “The vaccine fridge reads 11 °C, and a receptionist tripped on Friday. She's off this week.”",
 [G("Fridge", "11 °C; max 12 °C over weekend.", 1, "Breach"), G("Receptionist", "Expected off 10 days.", 1, "RIDDOR"), G("Sharps", "Methotrexate syringe in orange-lid bin.", 1, "Wrong bin"),
  G("Staff", "14 employees.", 1, "Record assessments"), G("Chemicals", "No COSHH file.", 1, "COSHH"), G("Weather", "Rain.", 0, "Not relevant")],
 [q("What should happen to the vaccines?", "Quarantine them and seek advice before using or discarding", ["Use as normal", "Discard all immediately", "Move to the staff fridge and use", "Freeze them"],
    "Then record and report.", ["Unsafe.", "Wasteful without advice.", "Unsafe.", "Damages vaccines."], "Cold chain breach?"),
  q("The receptionist will be off more than 7 days after a work injury. What's needed?", "A RIDDOR report to the HSE within 15 days", ["Nothing", "Report to the CQC only", "Report to the GMC", "Report after 28 days"],
    "Over-7-day injuries are reportable.", ["Required.", "Wrong body.", "Wrong body.", "Too late."], "Over-7-day injury?"),
  q("Where should a methotrexate syringe go?", "Purple-lidded sharps bin", ["Orange-lidded bin", "Yellow bag", "Tiger bag", "Domestic waste"],
    "Cytotoxic waste.", ["No medicines.", "Not for sharps.", "Offensive waste.", "Unsafe."], "Cytotoxic sharps?")],
 L + "health-safety-waste.html", ["Quarantine after breach", "RIDDOR over 7 days", "Purple for cytotoxic"], mins=3))

C.append(case("lgovern", "Clinical governance, risk management and practice roles", K, "The risk register",
 "Governance meeting", "Practice manager: “Only one person runs our results system. What do we do with that risk?”",
 [G("Likelihood of failure", "Likely (4).", 1, "Score"), G("Consequence", "Major harm (4).", 1, "Score"), G("Current control", "None.", 1, "Treat"),
  G("Owner", "Not assigned.", 1, "Register"), G("Caldicott guardian", "Vacant.", 1, "Required role"), G("Printer", "Jammed.", 0, "Not relevant")],
 [q("What is the risk score?", "16", ["8", "4", "20", "25"],
    "Likelihood 4 × consequence 4.", ["Added.", "Single factor.", "Wrong.", "Maximum."], "L 4 × C 4?"),
  q("Training a second person to run results is which of the four Ts?", "Treat", ["Tolerate", "Transfer", "Terminate", "Track"],
    "Reducing the risk with controls.", ["Accepting.", "Insurance.", "Stopping.", "Not a T."], "Adding a control?"),
  q("The Caldicott guardian post is vacant. What is correct?", "GP practices must have a Caldicott guardian", ["It's optional", "Only hospitals need one", "The ICB covers it", "The DPO replaces it"],
    "Required since 2021 (National Data Guardian Act 2018).", ["Required.", "Wrong.", "Wrong.", "Different role."], "Caldicott guardian?")],
 L + "governance-risk.html", ["L × C", "Treat the risk", "Caldicott guardian required"], mins=3))
