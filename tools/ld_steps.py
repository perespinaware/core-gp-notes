"""Adds NICE in 5 Steps entries for Core Leadership and Management for General Practice (8 topics).
Run once from the site root: python3 tools/ld_steps.py (skips ids already present)."""
import json

def E(i, kw, topic, src, url, lesson, steps, ex, cs): return (i, kw, topic, src, url, lesson, steps, ex, cs)
EA = "https://www.legislation.gov.uk/ukpga/2010/15/contents"
T = [
 E("lstyles", "leadership styles Goleman coercive authoritative affiliative democratic pacesetting coaching transformational transactional situational Hersey Blanchard servant emotional intelligence Healthcare Leadership Model MLCF Kotter", "Leadership: models, styles and frameworks", "NHS Leadership Academy", "https://www.leadershipacademy.nhs.uk/", "leadership-styles.html",
  ["Goleman's six styles: match style to situation", "Transformational (vision) and transactional (rewards)", "Situational: direct, coach, support, delegate", "Emotional intelligence: five components", "NHS frameworks: HLM (9), MLCF (5)"],
  ["Coercive, authoritative, affiliative, democratic, pacesetting, coaching; authoritative has the best effect on climate.", "Bass's four Is: idealised influence, inspirational motivation, intellectual stimulation, individualised consideration.", "Hersey and Blanchard: match the follower's readiness.", "Self-awareness, self-regulation, motivation, empathy, social skill.", "Kotter: leadership copes with change, management with complexity."],
  [("“Come with me”?", ["Authoritative", "Coercive", "Pacesetting", "Affiliative"], "Step 1."),
   ("Vision and four Is?", ["Transformational", "Transactional", "Servant", "Situational"], "Step 2."),
   ("New receptionist needs?", ["Directing", "Delegating", "Supporting", "Coaching"], "Step 3."),
   ("EI component?", ["Self-regulation", "IQ", "Seniority", "Charisma"], "Step 4."),
   ("HLM dimensions?", ["Nine", "Five", "Six", "Twelve"], "Step 5.")]),
 E("lteams", "teams motivation Belbin team roles plant shaper completer finisher co-ordinator Adair task team individual Herzberg hygiene motivators Maslow McGregor Theory X Y Lencioni trust", "Teams and motivation", "Belbin", "https://www.belbin.com/", "teams-motivation.html",
  ["Belbin: nine roles in action, people and thinking groups", "Adair: balance task, team and individual", "Herzberg: fix hygiene factors, then use motivators", "Maslow and McGregor X/Y shape how you lead", "Lencioni: build trust first"],
  ["Plant, resource investigator, co-ordinator, shaper, monitor evaluator, teamworker, implementer, completer finisher, specialist.", "Three overlapping circles.", "Pay and conditions prevent dissatisfaction; recognition and responsibility motivate.", "Self-actualisation tops Maslow; Theory Y assumes self-motivated staff.", "Then healthy conflict, commitment, accountability and results."],
  [("Creative, ignores details?", ["Plant", "Implementer", "Shaper", "Specialist"], "Step 1."),
   ("Task, team, individual?", ["Adair", "Belbin", "Maslow", "Herzberg"], "Step 2."),
   ("Pay in Herzberg?", ["Hygiene", "Motivator", "Neither", "Both"], "Step 3."),
   ("Staff need close control?", ["Theory X", "Theory Y", "Servant", "Situational"], "Step 4."),
   ("Lencioni's base?", ["Absence of trust", "Results", "Conflict", "Commitment"], "Step 5.")]),
 E("lchange", "change management Lewin unfreeze refreeze force field Kotter eight steps urgency short-term wins Rogers diffusion innovators early adopters laggards SWOT PESTLE stakeholder power interest Bridges", "Leading change", "Kotter, Leading Change", "https://www.kotterinc.com/", "leading-change.html",
  ["Lewin: unfreeze, change, refreeze", "Kotter: start with urgency; end by anchoring in culture", "Rogers: win early adopters (13.5%)", "Plan with SWOT, PESTLE and force field analysis", "Map stakeholders by power and interest"],
  ["Force field analysis weighs driving and restraining forces.", "Coalition, vision, communicate, remove barriers, short-term wins, sustain, anchor.", "Innovators 2.5%, early majority 34%, late majority 34%, laggards 16%.", "SWOT: internal strengths and weaknesses, external opportunities and threats; PESTLE is external.", "High power, high interest: manage closely; high power, low interest: keep satisfied."],
  [("Lewin's last stage?", ["Refreeze", "Unfreeze", "Anchor", "Review"], "Step 1."),
   ("Kotter step 1?", ["Urgency", "Vision", "Coalition", "Quick wins"], "Step 2."),
   ("Share of laggards?", ["16%", "2.5%", "13.5%", "34%"], "Step 3."),
   ("SWOT internal elements?", ["Strengths, weaknesses", "Opportunities, threats", "All four", "None"], "Step 4."),
   ("High power, low interest?", ["Keep satisfied", "Manage closely", "Keep informed", "Monitor"], "Step 5.")]),
 E("lconflict", "conflict Thomas Kilmann competing collaborating compromising avoiding accommodating negotiation Fisher Ury interests BATNA Karpman drama triangle transactional analysis struggling colleague Practitioner Performance Advice performers list whistleblowing PIDA", "Conflict, negotiation and concerns about colleagues", "NHS Resolution", "https://resolution.nhs.uk/services/practitioner-performance-advice/", "conflict-colleagues.html",
  ["Choose a conflict mode to fit the situation", "Negotiate on interests; know your BATNA", "Step out of the drama triangle; aim for adult-to-adult", "Immediate risk from a colleague: act now", "Seek advice: Practitioner Performance Advice, RO, GMC"],
  ["Thomas–Kilmann: competing, collaborating, compromising, avoiding, accommodating.", "Fisher and Ury: separate people from problem, options for mutual gain, objective criteria.", "Karpman: persecutor, victim, rescuer; Berne: parent, adult, child.", "Patient safety first; stop them consulting and escalate.", "Performers list managers can impose conditions; whistleblowers are protected (PIDA 1998)."],
  [("Win–win mode?", ["Collaborating", "Competing", "Avoiding", "Accommodating"], "Step 1."),
   ("Your fallback?", ["BATNA", "SWOT", "PDSA", "SBAR"], "Step 2."),
   ("Persecutor, victim, rescuer?", ["Karpman", "Berne", "Belbin", "Tuckman"], "Step 3."),
   ("Partner intoxicated before surgery?", ["Stop and escalate", "Wait", "Next meeting", "Ignore"], "Step 4."),
   ("Confidential advice on a struggling doctor?", ["PPA", "CQC", "Healthwatch", "NHS 111"], "Step 5.")]),
 E("lbusiness", "partnership Act 1890 partnership at will joint and several liability salaried GP BMA model contract global sum Carr-Hill QOF enhanced services premises notional rent private fees dispensing 1.6 km NHS pension 2015 CARE 1/54 McCloud annual allowance lifetime allowance", "The business of general practice: partnerships, income and pensions", "NHS Business Services Authority", "https://www.nhsbsa.nhs.uk/", "practice-business.html",
  ["Partnerships: Partnership Act 1890; get a written agreement", "Partners have joint and several liability", "Income: global sum (Carr–Hill), QOF, enhanced services, PCN, premises", "Private fees only for non-NHS work; dispensing over 1.6 km from a pharmacy", "NHS pension: 2015 CARE scheme; annual allowance £60,000"],
  ["No agreement means a partnership at will, dissolvable by notice.", "Staff are the largest cost; salaried GPs get BMA model contract terms.", "Premises reimbursed as actual or notional rent.", "Never charge registered patients for NHS treatment.", "Accrual 1/54; McCloud remedy for 2015–2022; lifetime allowance abolished April 2024; employer rate 23.7%."],
  [("Law for partnerships?", ["Partnership Act 1890", "Companies Act", "NHS Act", "Equality Act"], "Step 1."),
   ("Partner liable for all debts?", ["Joint and several", "Limited", "None", "Only seniors"], "Step 2."),
   ("Global sum weighting?", ["Carr–Hill", "QRISK", "Townsend", "IMD"], "Step 3."),
   ("Dispensing distance?", ["1.6 km", "100 m", "5 km", "10 km"], "Step 4."),
   ("Lifetime allowance?", ["Abolished 2024", "Doubled", "£1m", "Introduced"], "Step 5.")]),
 E("lemploy", "employment law right to work DBS written statement day one Working Time Regulations 48 hours 5.6 weeks statutory sick pay day one 2026 unfair dismissal 6 months 2027 tribunal time limit fair reasons Acas Code accompanied TUPE", "Employment law and HR in a practice", "Acas", "https://www.acas.org.uk/employment-rights-act-2025", "employment-law.html",
  ["Check right to work before day one; DBS and registration", "Written statement on or before day one", "Working time: 48-hour average; 5.6 weeks' holiday", "SSP from day one (April 2026)", "Unfair dismissal after 6 months (January 2027); follow the Acas Code"],
  ["CQC regulation 19: fit and proper persons employed.", "A day-one right since April 2020.", "11 hours' daily rest; 20-minute break over 6 hours.", "Lower of £123.25 or 80% of average weekly earnings; no lower earnings limit.", "Tribunal time limit 6 months from October 2026; five fair reasons; right to be accompanied."],
  [("Right to work check?", ["Before starting", "After probation", "Within a month", "Never"], "Step 1."),
   ("Written statement?", ["Day one", "2 months", "6 months", "On request"], "Step 2."),
   ("Holiday minimum?", ["5.6 weeks", "4 weeks", "3 weeks", "6 weeks"], "Step 3."),
   ("SSP from April 2026?", ["Day one", "Day 4", "Day 8", "2 weeks"], "Step 4."),
   ("Unfair dismissal from 2027?", ["6 months", "2 years", "1 year", "Day one"], "Step 5.")]),
 E("lsafety", "health and safety HSWA 1974 Management Regulations risk assessment 5 employees RIDDOR over 7 days HSE COSHH fire safety order sharps clinical waste HTM 07-01 yellow orange purple tiger blue cold chain 2-8 business continuity", "Health and safety, premises and clinical waste", "HSE", "https://www.hse.gov.uk/riddor/", "health-safety-waste.html",
  ["HSWA 1974: protect staff and others so far as reasonably practicable", "Record risk assessments if 5 or more employees", "RIDDOR: over-7-day injuries within 15 days, to the HSE", "Waste: purple cytotoxic; orange lid no medicines; yellow lid medicines; tiger offensive", "Cold chain 2–8 °C; business continuity plan"],
  ["COSHH for chemicals; Fire Safety Order 2005 for fire risk assessment.", "Management of Health and Safety at Work Regulations 1999.", "Deaths and specified injuries without delay; dangerous occurrences such as needlestick from a known BBV source.", "Red anatomical; blue non-hazardous medicines (HTM 07-01).", "After a breach, quarantine and seek advice; plan for IT, power, building and staff loss."],
  [("Written risk assessment from?", ["5 employees", "1", "10", "50"], "Step 2."),
   ("Over-7-day injury report to?", ["HSE", "CQC", "ICB", "GMC"], "Step 3."),
   ("Methotrexate sharps?", ["Purple lid", "Orange lid", "Yellow lid", "Tiger"], "Step 4."),
   ("Vaccine fridge range?", ["2–8 °C", "0–4 °C", "8–15 °C", "Room temp"], "Step 5."),
   ("Chemicals law?", ["COSHH", "RIDDOR", "HSWA only", "Fire Order"], "Step 1.")]),
 E("lgovern", "clinical governance Scally Donaldson 1998 components risk management risk matrix likelihood consequence 25 four Ts treat tolerate transfer terminate risk register Caldicott guardian 8 principles DPO SIRO controlled drugs accountable officer", "Clinical governance, risk management and practice roles", "UK Caldicott Guardian Council", "https://www.ukcgc.uk/", "governance-risk.html",
  ["Clinical governance: accountable for improving quality (1998)", "Risk score = likelihood × consequence (1–25)", "Respond with the four Ts", "Keep a risk register with owners and review dates", "Named roles: Caldicott guardian, DPO, SIRO, leads"],
  ["Scally and Donaldson; components include effectiveness, audit, risk, training, patient involvement, IT, staffing.", "5 × 5 matrix; highest scores need urgent action.", "Treat, tolerate, transfer, terminate.", "Review regularly at practice meetings.", "Caldicott guardian required since 2021; 8 Caldicott principles (2020); CD accountable officer sits in NHS England or the ICB."],
  [("Who defined clinical governance?", ["Scally and Donaldson", "Donabedian", "Reason", "Caldicott"], "Step 1."),
   ("L 4 × C 5?", ["20", "9", "1", "45"], "Step 2."),
   ("Buying insurance?", ["Transfer", "Treat", "Tolerate", "Terminate"], "Step 3."),
   ("Caldicott principles?", ["Eight", "Six", "Seven", "Ten"], "Step 5."),
   ("UK GDPR role?", ["DPO", "RO", "CDAO", "Medical examiner"], "Step 5.")]),
]

def js(s): return json.dumps(s, ensure_ascii=False)
data = open("steps/data.js").read(); expl = open("steps/explain.js").read(); cases = open("steps/cases.js").read()
add_d, add_e, add_c = [], [], []
for (i, kw, topic, src, url, lesson, steps, ex, cs) in T:
    if f'id:"{i}"' in data: continue
    assert len(steps) == len(ex) == len(cs) == 5, i
    add_d.append(f' {{id:{js(i)},kw:{js(kw)},cat:"leadership",topic:{js(topic)},src:{js(src)},url:{js(url)},lesson:{js("../leadership/" + lesson)},steps:[\n' + ",\n".join("  " + js(s) for s in steps) + "]}")
    add_e.append(f"{i}:{js(ex)}")
    add_c.append(f"{i}:" + js([{"k": k + 1, "s": s, "o": o, "e": f"Step {k + 1}: {e}"} for k, (s, o, e) in enumerate(cs)]))
if add_d:
    data = data.rstrip().rstrip("];").rstrip() + ",\n" + ",\n".join(add_d) + "\n];\n"
    expl = expl.rstrip().rstrip("};").rstrip() + ",\n" + ",\n".join(add_e) + "\n};\n"
    cases = cases.rstrip().rstrip("};").rstrip() + ",\n" + ",\n".join(add_c) + "\n};\n"
    open("steps/data.js", "w").write(data); open("steps/explain.js", "w").write(expl); open("steps/cases.js", "w").write(cases)
print("added", len(add_d))
