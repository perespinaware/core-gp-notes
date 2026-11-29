from _h import case, step, G
C = []
L = "../longterm/"
K = "longterm"

def q(s, right, wrong, e, why, solo, bad=None):
    assert len(wrong) == 4 and len(why) == 4, s
    return step(s, [right] + wrong, 0, e, [""] + why, solo, bad=bad)

C.append(case("ltasthma", "Asthma in adults", K, "The night-time cough",
 "Routine appointment", "“I keep waking up coughing and get wheezy when I run. My brother has asthma.”",
 [G("Age", "29 years.", 0, "Context"), G("FeNO", "58 ppb.", 1, "Asthma"),
  G("Reliever", "Borrowing a friend's salbutamol.", 1, "Uncontrolled"), G("Job", "Works in a bakery.", 1, "Occupational?"),
  G("Holidays", "Better when away from work.", 1, "Occupational"), G("Smoking", "Never.", 0, "Context")],
 [q("Does the FeNO confirm asthma?", "Yes: FeNO 50 ppb or more in adults", ["No: 35 ppb is the adult threshold, so more tests are needed", "No: FeNO isn't used in adults", "Only with a chest X-ray", "Only with a methacholine test"],
    "NG245 diagnostic sequence.", ["35 is the child threshold.", "It is first-line.", "Not needed.", "Not needed when FeNO 50+."], "FeNO?"),
  q("What should be prescribed first?", "As-needed low-dose budesonide/formoterol (AIR)", ["Salbutamol alone", "Montelukast", "LABA alone", "High-dose ICS"],
    "No SABA-only treatment for age 12+.", ["Not recommended.", "Add-on later.", "Never alone.", "Too much."], "Treatment?"),
  q("What else is needed?", "Serial peak flows at and away from work, and specialist referral for possible occupational asthma", ["Advise her to quit her job today", "Nothing else", "Allergy IgG tests", "Chest X-ray only"],
    "Early diagnosis improves outcomes.", ["Not first.", "Missed diagnosis.", "Not useful.", "Not enough."], "Occupation?")],
 L + "asthma-adults.html", ["FeNO 50", "AIR first", "Occupational: serial PEF"], mins=3))

C.append(case("ltfalls", "Falls and frailty", K, "The third fall",
 "Home visit", "Daughter: “Mum has fallen three times this year. Last night she was on the floor for hours.”",
 [G("Age", "84 years.", 1, "Risk"), G("Medicines", "Doxazosin, amlodipine, zopiclone, apixaban.", 1, "Falls-risk drugs"),
  G("Postural BP", "152/84 lying, 118/70 standing with dizziness.", 1, "Postural drop"), G("Head", "Bumped her head last night.", 1, "On apixaban"),
  G("Floor", "On the floor about 5 hours.", 1, "Long lie"), G("Eyesight", "Cataracts.", 0, "Later")],
 [q("What is the most urgent action?", "CT head within 8 hours of the injury (send to ED)", ["Observe at home", "Skull X-ray", "Stop apixaban and review next week", "Falls clinic referral only"],
    "NICE NG232: anticoagulated head injury.", ["Unsafe.", "Not useful.", "Doesn't exclude bleed.", "Too slow."], "Urgent?"),
  q("Which blood test does the long lie call for?", "Creatine kinase and U&E", ["Vitamin D", "TFTs only", "HbA1c", "Lipids"],
    "Rhabdomyolysis and AKI risk.", ["Not urgent.", "Not the priority.", "Not the priority.", "Not relevant."], "Bloods?"),
  q("Once safe, what will reduce her falls most?", "Strength and balance programme plus stopping doxazosin and zopiclone", ["Vitamin D alone", "Hip protectors at home", "Bed rest", "A walking stick only"],
    "Multifactorial approach (NG249).", ["Doesn't prevent falls.", "Care homes.", "Harmful.", "Not enough."], "Prevention?")],
 L + "falls-frailty.html", ["CT within 8 h on anticoagulants", "Postural drop: deprescribe", "Strength and balance"], mins=3))

C.append(case("ltra", "Rheumatoid arthritis and spondyloarthritis", K, "Swollen knuckles",
 "Routine appointment", "“My hands are stiff for over an hour every morning and my knuckles are puffy.”",
 [G("Duration", "10 weeks.", 1, "Persistent"), G("Joints", "Swollen MCPs and wrists, both hands.", 1, "Synovitis"),
  G("Squeeze test", "Positive MCP squeeze.", 1, "Synovitis"), G("RF", "Negative.", 1, "Doesn't exclude"),
  G("CRP", "Normal.", 1, "Doesn't exclude"), G("Plans", "Hoping to get pregnant next year.", 1, "DMARD choice")],
 [q("What should you do?", "Refer urgently to rheumatology (seen within 3 weeks)", ["Reassure: RF and CRP normal", "Repeat bloods in 3 months", "Start methotrexate", "Long-term prednisolone"],
    "Persistent synovitis needs urgent assessment regardless of tests.", ["Seronegative RA common.", "Delay harms joints.", "Specialist starts.", "Bridging only."], "Action?"),
  q("If she starts methotrexate, which antibiotic must be avoided?", "Trimethoprim", ["Nitrofurantoin", "Amoxicillin", "Doxycycline", "Cefalexin"],
    "Folate antagonist: marrow suppression.", ["Safe.", "Safe.", "Safe.", "Safe."], "Interaction?"),
  q("Which DMARD is compatible with her pregnancy plans?", "Hydroxychloroquine (or sulfasalazine)", ["Methotrexate", "Leflunomide", "Mycophenolate", "Cyclophosphamide"],
    "BSR 2022.", ["Teratogenic.", "Teratogenic; washout.", "Teratogenic.", "Teratogenic."], "Pregnancy?")],
 L + "rheumatoid-spondyloarthritis.html", ["Refer synovitis urgently", "MTX weekly, no trimethoprim", "HCQ in pregnancy"], mins=3))

C.append(case("ltgout", "Gout and osteoarthritis", K, "The fourth attack",
 "Routine appointment", "“It's my big toe again: the fourth time this year. The last one settled 3 weeks ago.”",
 [G("Medicines", "Furosemide, atorvastatin.", 1, "Diuretic"), G("Urate", "540 µmol/L.", 1, "High"),
  G("eGFR", "48.", 1, "CKD 3"), G("Tophi", "None.", 1, "Target 360"),
  G("Alcohol", "4 pints at weekends.", 1, "Lifestyle"), G("Knees", "Ache on stairs, 10 minutes' stiffness.", 0, "OA")],
 [q("What should be offered?", "Allopurinol started low and titrated monthly", ["Febuxostat at full dose", "Colchicine alone long term", "Nothing until the next flare", "Allopurinol only during flares"],
    "Recurrent flares, CKD and diuretic use.", ["Second line.", "Not urate-lowering.", "Offer now.", "Must be continuous."], "ULT?"),
  q("What is his target urate?", "Under 360 µmol/L", ["Under 300", "Under 420", "Under 500", "No target"],
    "Under 300 if tophi or ongoing flares.", ["Tophi target.", "Too high.", "Too high.", "Treat to target."], "Target?"),
  q("What should he do if he has a flare on allopurinol?", "Keep taking allopurinol and treat the flare", ["Stop allopurinol", "Double allopurinol", "Switch to febuxostat", "Stop all medicines"],
    "Prophylactic colchicine while titrating helps.", ["Causes more flares.", "Not in a flare.", "Not needed.", "Wrong."], "Flare?")],
 L + "gout-osteoarthritis.html", ["Offer ULT", "Under 360 (300 tophi)", "Don't stop in a flare"], mins=3))

C.append(case("ltepil", "Epilepsy in adults", K, "Found on the kitchen floor",
 "Urgent appointment next day", "Partner: “He suddenly went stiff and shook for a couple of minutes, then was confused for half an hour.”",
 [G("Age", "32 years.", 0, "Context"), G("Tongue", "Bitten on the side.", 1, "Seizure"),
  G("Before", "No warning; was sitting.", 1, "Not syncope"), G("Sleep and alcohol", "Up all night; drank heavily.", 1, "Provoking"),
  G("Job", "Drives a van for work.", 1, "DVLA"), G("ECG", "Not done yet.", 1, "Exclude cardiac")],
 [q("What is the most likely event?", "Generalised tonic–clonic seizure", ["Vasovagal syncope", "Cardiac syncope", "Non-epileptic attack", "Hypoglycaemia"],
    "Lateral tongue bite and post-ictal confusion.", ["No prodrome; confused after.", "Possible, but features fit seizure.", "Eyes open, confusion.", "Not diabetic."], "Event?"),
  q("What should you do?", "ECG and refer to a first seizure clinic within 2 weeks", ["Start levetiracetam", "Start valproate", "No action unless recurs", "EEG only and review"],
    "NG217.", ["Specialist decision.", "Specialist decision; not first.", "Needs referral.", "EEG doesn't exclude."], "Plan?"),
  q("What advice about driving?", "Stop driving and tell the DVLA", ["Drive only short distances", "Drive after 1 week", "No restrictions", "Drive in daylight only"],
    "Group 1: usually 6 months after a first unprovoked seizure if low risk; group 2 is stricter.", ["Not allowed.", "Not allowed.", "Wrong.", "Not allowed."], "Driving?")],
 L + "epilepsy-adults.html", ["Tongue bite, confusion", "Refer, don't start", "Stop driving"], mins=3))
