from _h import case, step, G
C = []
L = "../children/"
K = "children"

def q(s, right, wrong, e, why, solo, bad=None):
    assert len(wrong) == 4 and len(why) == 4, s
    return step(s, [right] + wrong, 0, e, [""] + why, solo, bad=bad)

C.append(case("cfever", "The feverish child: traffic lights, sepsis and meningitis", K, "The hot toddler at 6pm",
 "Duty doctor, late afternoon", "Mother: “He's been hot all day and now he's got some spots on his legs.”",
 [G("Age", "3 years.", 1, "BenPen 600 mg"), G("Temperature", "39.4 °C.", 0, "Height alone less useful over 6 months"),
  G("Rash", "Purple spots that don't fade under a glass.", 1, "Red"), G("Behaviour", "Drowsy, hard to wake.", 1, "Red"),
  G("CRT", "4 seconds.", 1, "Shock"), G("Sibling", "Had a cold last week.", 0, "Context")],
 [q("How does this child score on the NICE traffic light system?", "Red: high risk", ["Green", "Amber", "Not applicable over 6 months", "Amber because of the temperature"],
    "Non-blanching rash and not staying awake are red.", ["Wrong.", "Red features present.", "It applies to all under 5s.", "Rash and behaviour make it red."], "Traffic light?"),
  q("What should you give before transfer?", "Benzylpenicillin 600 mg IM or IV", ["Benzylpenicillin 300 mg", "Oral amoxicillin", "Nothing until bloods are taken", "Ibuprofen only"],
    "Age 1 to 9 years: 600 mg, unless it delays transfer.", ["Under-1 dose.", "Too slow.", "Delays treatment.", "Not enough."], "Pre-hospital antibiotic?"),
  q("What is the next step after the antibiotic?", "999 emergency transfer", ["Same-day paediatric clinic by car", "Review in 2 hours", "Phone advice line", "Send home with safety-net"],
    "Suspected meningococcal sepsis is a medical emergency.", ["Too slow.", "Too slow.", "Inappropriate.", "Dangerous."], "Transfer?")],
 L + "feverish-child.html", ["Non-blanching rash = red", "BenPen by age", "999"], mins=3))

C.append(case("cbreath", "Breathing problems: bronchiolitis, croup, wheeze and asthma", K, "The wheezy 8-year-old",
 "Asthma follow-up", "Father: “She coughs every night and uses her blue inhaler most days.”",
 [G("Symptoms", "Night cough, exercise wheeze, eczema.", 1, "Suggestive history"), G("FeNO", "42 ppb.", 1, "Over 35: asthma"),
  G("Reliever", "4 blue inhalers this year.", 1, "Over-reliance"), G("Home", "Father smokes indoors.", 1, "Trigger"),
  G("Inhaler technique", "No spacer.", 1, "Fix technique"), G("School", "Doing well.", 0, "Context")],
 [q("Does the FeNO result confirm asthma?", "Yes: FeNO of 35 ppb or more with a suggestive history", ["No: children need 50 ppb", "No: FeNO isn't used in children", "Only with a chest X-ray", "Only with spirometry"],
    "BTS/NICE/SIGN 2024.", ["Adult cut-off.", "It is the first test.", "Not needed.", "Not required if FeNO positive."], "FeNO 42?"),
  q("What is the first maintenance treatment?", "Twice-daily paediatric low-dose ICS with a SABA as needed", ["SABA alone", "Paediatric moderate-dose MART", "LTRA alone", "Oral steroids"],
    "Then paediatric low-dose MART if uncontrolled.", ["Over-reliance already.", "Later step.", "Add-on option.", "For attacks."], "Step 1?"),
  q("What else matters most at this review?", "Spacer, inhaler technique, smoke-free home and a written action plan", ["Antibiotics", "Allergy blood tests for all foods", "Chest X-ray", "Stop exercise"],
    "Non-drug factors drive control.", ["Not indicated.", "Not routine.", "Not needed.", "Not advised."], "Review priorities?")],
 L + "breathing-asthma.html", ["FeNO 35 ppb", "Paediatric low-dose ICS", "Technique and triggers"], mins=3))

C.append(case("cinfect", "Common infections: ears, throats and urinary tract infection", K, "Ears, throats and a wee sample",
 "Morning surgery: three children", "Receptionist: “Three kids with infections booked back to back.”",
 [G("Child A", "18 months, bilateral AOM, well.", 1, "Consider amoxicillin"), G("Child B", "6 years, FeverPAIN 1.", 1, "No antibiotic"),
  G("Child C", "10 weeks, fever, nitrite-positive urine.", 1, "Refer now"), G("Parent A", "Wants antibiotics.", 1, "Shared decision"),
  G("Child B's sister", "Glandular fever last month.", 0, "Context"), G("Weather", "Rainy.", 0, "Not relevant")],
 [q("Child A has bilateral AOM at 18 months. What is reasonable?", "Consider amoxicillin, or a back-up prescription", ["Never prescribe", "Clarithromycin first line", "Ciprofloxacin drops", "Refer ENT"],
    "Under 2 with bilateral AOM is an exception.", ["Too strict.", "Penicillin allergy only.", "Not indicated.", "Not needed."], "Child A?"),
  q("Child B has a FeverPAIN score of 1. What do you do?", "No antibiotic; analgesia and advice", ["Phenoxymethylpenicillin", "Amoxicillin", "Back-up prescription", "Throat swab and steroids"],
    "Scores 0–1 don't need antibiotics.", ["Not indicated.", "Not indicated.", "For 2–3.", "Not indicated."], "Child B?"),
  q("Child C is 10 weeks old with fever and a positive dipstick. What now?", "Immediate referral to paediatrics", ["Trimethoprim for 3 days", "Send culture and wait", "Nitrofurantoin", "Review tomorrow"],
    "All under 3 months with possible UTI need immediate specialist care.", ["Inappropriate.", "Too slow.", "Inappropriate.", "Too slow."], "Child C?")],
 L + "ears-throats-uti.html", ["AOM exceptions", "FeverPAIN", "Under 3 months: refer"], mins=3))

C.append(case("cnewborn", "The newborn and young infant: jaundice, checks and feeding", K, "The 6–8 week check",
 "Baby check clinic", "Mother: “She's still a bit yellow and brings up milk after feeds. Is that normal?”",
 [G("Age", "7 weeks.", 1, "Prolonged jaundice"), G("Stools", "Pale, putty-coloured.", 1, "Biliary atresia"),
  G("Urine", "Dark, stains the nappy.", 1, "Conjugated"), G("Birth", "Breech, caesarean at 39 weeks.", 1, "Hip ultrasound"),
  G("Vomiting", "Small posset after feeds; gaining weight.", 0, "Reflux"), G("Smile", "Smiling responsively.", 0, "Normal")],
 [q("What does the jaundice with pale stools suggest?", "Biliary atresia: urgent referral", ["Breast-milk jaundice", "Physiological jaundice", "Gilbert syndrome", "Reflux"],
    "Conjugated jaundice; Kasai best before 8 weeks.", ["Stools would be normal.", "Too late and pale stools.", "Not at this age.", "Unrelated."], "Pale stools?"),
  q("She was breech. Her hip examination is normal. What is needed?", "Hip ultrasound (should have been by 6 weeks: arrange now)", ["Nothing", "X-ray at 1 year", "Pavlik harness", "Physiotherapy"],
    "Breech at or after 36 weeks is a DDH risk factor.", ["Risk factor present.", "Too late.", "Only if abnormal.", "Not indicated."], "Hips?"),
  q("What about the small possets?", "Reassure: she is thriving", ["Start omeprazole", "Switch to soya formula", "Refer to surgery", "Thickened feeds for all"],
    "Regurgitation in a thriving baby is normal.", ["Not indicated.", "Not indicated.", "Not projectile or bilious.", "Not necessary."], "Possets?")],
 L + "newborn-infant.html", ["Pale stools = urgent", "DDH risk: ultrasound", "Thriving reflux: reassure"], mins=3))

C.append(case("cgrowth", "Growth, development and puberty", K, "Not walking yet",
 "Routine appointment", "Mother: “He's 19 months and still not walking. My sister says boys are lazy.”",
 [G("Age", "19 months, boy.", 1, "Red flag"), G("Gross motor", "Pulls to stand with difficulty; bulky calves.", 1, "Check CK"),
  G("Speech", "About 10 words.", 0, "Normal range"), G("Growth", "Weight on 25th centile.", 0, "Normal"),
  G("Family", "Maternal uncle used a wheelchair.", 1, "X-linked"), G("Hand use", "Uses both hands.", 0, "Normal")],
 [q("Is not walking at 19 months a concern?", "Yes: not walking by 18 months needs assessment", ["No: normal up to 2 years", "No: boys are later", "Only if speech is delayed", "Only if parents are worried"],
    "A red flag milestone.", ["Not true.", "Not a reason.", "Not required.", "Assess anyway."], "Walking?"),
  q("What blood test is most important?", "Creatine kinase", ["Thyroid function only", "Vitamin D only", "Coeliac serology", "Ferritin"],
    "Duchenne muscular dystrophy: raised CK; family history fits X-linked.", ["Less relevant.", "Less relevant.", "Less relevant.", "Less relevant."], "Blood test?"),
  q("What is the next step?", "Refer to paediatrics", ["Review at 2 years", "Physiotherapy only", "Reassure", "Refer to orthopaedics for flat feet"],
    "Delayed walking with a possible neuromuscular cause.", ["Too late.", "Not enough.", "Unsafe.", "Wrong problem."], "Next step?")],
 L + "growth-development.html", ["Walk by 18 months", "CK in boys", "Refer"], mins=3))

C.append(case("climp", "The limping child, joints and bones", K, "The limping teenager",
 "Afternoon surgery", "Mother: “He's been limping for 3 weeks and his knee hurts.”",
 [G("Age", "12, overweight.", 1, "SUFE age"), G("Pain", "Knee and thigh.", 1, "Hip referred pain"),
  G("Exam", "Knee normal; hip internal rotation reduced; leg externally rotated.", 1, "SUFE"), G("Fever", "None.", 0, "Not septic"),
  G("Sport", "Football.", 0, "Context"), G("Night pain", "No.", 0, "Less likely tumour")],
 [q("What is the most likely diagnosis?", "Slipped capital femoral epiphysis", ["Osgood–Schlatter disease", "Perthes disease", "Growing pains", "Septic arthritis"],
    "Typical age, weight and signs.", ["Knee exam normal.", "Younger age.", "No limp in growing pains.", "No fever."], "Diagnosis?"),
  q("Which X-ray view helps?", "Frog-leg lateral of both hips", ["Knee AP only", "Chest X-ray", "Lumbar spine", "Ankle views"],
    "SUFE can be missed on AP views and may be bilateral.", ["Wrong joint.", "Not relevant.", "Not relevant.", "Not relevant."], "Imaging?"),
  q("What is the right management?", "Urgent orthopaedic referral and no weight bearing", ["Physiotherapy", "Ibuprofen and review in 6 weeks", "Weight loss advice only", "Knee brace"],
    "Risk of further slip and avascular necrosis.", ["Too slow.", "Too slow.", "Not enough.", "Wrong joint."], "Management?")],
 L + "limp-joints.html", ["Knee pain may be hip", "Frog-leg lateral", "Urgent and non-weight bearing"], mins=3))

C.append(case("ctummy", "Tummies: gastroenteritis, constipation and abdominal pain", K, "The screaming baby",
 "Urgent appointment", "Father: “She keeps screaming and pulling her legs up, then goes floppy.”",
 [G("Age", "9 months.", 1, "Intussusception age"), G("Pattern", "Episodes every 15 minutes.", 1, "Colicky"),
  G("Between", "Pale and lethargic.", 1, "Worrying"), G("Nappy", "Dark red jelly-like stool.", 1, "Late sign"),
  G("Vomit", "Twice, not green.", 0, "Non-specific"), G("Recent", "Cold last week.", 0, "Possible trigger")],
 [q("What is the most likely diagnosis?", "Intussusception", ["Gastroenteritis", "Colic", "Constipation", "Reflux"],
    "Paroxysmal pain, pallor and redcurrant jelly stool.", ["No.", "Wrong age and features.", "No.", "No."], "Diagnosis?"),
  q("What is the right action?", "Emergency referral to hospital", ["ORS and review tomorrow", "Movicol", "Gripe water", "Stool culture"],
    "Needs urgent air enema reduction or surgery.", ["Dangerous.", "Wrong.", "Wrong.", "Too slow."], "Action?"),
  q("Which finding would make you think of malrotation instead?", "Bilious (green) vomiting", ["Diarrhoea", "Fever", "Crying", "Pallor"],
    "Green vomit in an infant is a surgical emergency.", ["Non-specific.", "Non-specific.", "Non-specific.", "Non-specific."], "Malrotation clue?")],
 L + "tummies-gastro.html", ["Intussusception signs", "Emergency referral", "Green vomit = malrotation"], mins=3))

C.append(case("crashes", "Rashes and childhood infections", K, "Fever for six days",
 "Second visit this week", "Mother: “Her fever won't go and now her hands are swollen.”",
 [G("Age", "3 years.", 0, "Typical"), G("Fever", "6 days.", 1, "5 days or more"),
  G("Eyes", "Red, no discharge.", 1, "C"), G("Lips", "Cracked, strawberry tongue.", 1, "S"),
  G("Hands", "Red, swollen.", 1, "H"), G("Neck", "Single large node.", 1, "A")],
 [q("What is the most likely diagnosis?", "Kawasaki disease", ["Scarlet fever", "Measles", "Hand, foot and mouth disease", "Roseola"],
    "Fever 5 days plus 4 or more of CRASH.", ["No sandpaper rash or sore throat focus.", "No Koplik or coryza.", "Vesicles, not swelling.", "Rash after fever."], "Diagnosis?"),
  q("What is the main complication?", "Coronary artery aneurysm", ["Nephritis", "Encephalitis", "Hearing loss", "Arthritis only"],
    "Echocardiography is needed.", ["HSP.", "Measles.", "Not typical.", "Not main."], "Complication?"),
  q("What should you do?", "Same-day paediatric referral for IV immunoglobulin and aspirin", ["Penicillin for 10 days", "Antihistamine", "Review in 1 week", "Ibuprofen and fluids"],
    "Early treatment reduces coronary damage.", ["Wrong diagnosis.", "Wrong.", "Too slow.", "Not enough."], "Action?")],
 L + "rashes-infections.html", ["Fever 5 days + CRASH", "Coronary aneurysm", "Same-day IVIG"], mins=3))

C.append(case("cflags", "Childhood cancer red flags, headaches and genitourinary problems", K, "Headaches and tiredness",
 "Third visit in a month", "Mother: “His headaches are getting worse and he was sick again this morning.”",
 [G("Age", "8.", 0, "Context"), G("Headache", "Wakes him at night.", 1, "Red flag"),
  G("Vomiting", "On waking, 3 mornings this week.", 1, "Red flag"), G("Eyes", "New squint.", 1, "Red flag"),
  G("School", "Teacher says he's clumsier.", 1, "Ataxia"), G("Screens", "2 hours a day.", 0, "Red herring")],
 [q("What is the most important concern?", "Brain tumour", ["Migraine", "Tension headache", "Screen-related eye strain", "Sinusitis"],
    "Night waking, morning vomiting, squint and clumsiness.", ["Red flags present.", "Red flags present.", "Red herring.", "Not typical."], "Concern?"),
  q("What does NICE recommend?", "Very urgent referral (within 48 hours)", ["Headache diary for 4 weeks", "Optician", "Routine paediatrics", "Ibuprofen and review"],
    "Newly abnormal neurological function in a child.", ["Too slow.", "Not enough.", "Too slow.", "Too slow."], "Referral?"),
  q("What principle does the repeat attendance illustrate?", "Take repeated parental concern seriously and review afresh", ["Reassure repeat attenders", "Refer only after 3 months", "Assume anxiety", "Only act on abnormal bloods"],
    "Repeated presentation is a NICE red flag in itself.", ["Unsafe.", "Unsafe.", "Unsafe.", "Unsafe."], "Lesson?")],
 L + "cancer-headache-gu.html", ["Headache red flags", "48-hour referral", "Trust repeat concern"], mins=3))

C.append(case("cteen", "Young people: confidentiality, sexual health and mental health", K, "The 15-year-old on her own",
 "Afternoon surgery", "Patient: “Can I talk to you without my mum finding out?”",
 [G("Request", "Wants the pill.", 1, "Fraser"), G("Partner", "16, same school.", 1, "No exploitation signs"),
  G("Mood", "Low for 3 weeks, still at school.", 1, "Mild depression"), G("Arms", "Old superficial scratches.", 1, "Ask about self-harm"),
  G("Understanding", "Clear and mature.", 1, "Gillick"), G("Phone", "Cracked screen.", 0, "Not relevant")],
 [q("How do you start the consultation?", "Explain confidentiality and its limits, then see her alone", ["Ask her mother to come in", "Refuse until she is 16", "Promise total secrecy whatever happens", "Phone her school"],
    "Builds trust while being honest about safeguarding.", ["Breaks trust.", "Wrong.", "Can't promise.", "Breach."], "Opening?"),
  q("Can you prescribe contraception?", "Yes, if the Fraser criteria are met; document them", ["No, she's under 16", "Only with parental consent", "Only condoms", "Only after a safeguarding referral"],
    "Fraser guidelines apply to contraception.", ["Wrong.", "Not needed.", "Not the only option.", "Not needed if no concerns."], "Contraception?"),
  q("She has old scratches and low mood. What is the right approach?", "Ask directly about self-harm and suicidal thoughts and refer for psychosocial assessment if she has self-harmed", ["Avoid the subject", "Use a risk score to decide", "Start fluoxetine", "Tell her mother immediately without discussion"],
    "NICE NG225: no risk scales; compassionate assessment.", ["Missed risk.", "Not advised.", "Not first line.", "Discuss first unless urgent risk."], "Self-harm?")],
 L + "young-people.html", ["Confidentiality and limits", "Fraser", "Ask about self-harm"], mins=3))
