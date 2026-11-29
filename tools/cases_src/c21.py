from _h import case, step, G
C = []
L = "../allergy/"
K = "allergy"

def q(s, right, wrong, e, why, solo, bad=None):
    assert len(wrong) == 4 and len(why) == 4, s
    return step(s, [right] + wrong, 0, e, [""] + why, solo, bad=bad)

C.append(case("alganaph", "Anaphylaxis: recognition, emergency treatment and aftercare", K, "Collapse in the waiting room",
 "Practice waiting room", "Receptionist: “A man has gone very red and says his throat feels tight. He just had a flu jab.”",
 [G("Airway", "Hoarse voice, stridor starting.", 1, "Airway problem"), G("Breathing", "Wheeze, SpO2 92%.", 1, "Breathing problem"),
  G("Circulation", "BP 82/50, HR 124.", 1, "Shock"), G("Skin", "Widespread wheals.", 1, "Skin features"),
  G("Weight", "About 80 kg.", 0, "Adult dose anyway"), G("Allergies", "Says egg makes him itchy.", 0, "Not the key now")],
 [q("What is the first drug to give?", "IM adrenaline 500 micrograms (0.5 mL of 1 mg/mL) into the anterolateral thigh", ["IM chlorphenamine 10 mg", "IV hydrocortisone 200 mg", "Nebulised salbutamol", "IV adrenaline 1 mg"],
    "Adrenaline first, IM, in the thigh.", ["Not first-line.", "Not first-line.", "Wheeze isn't the main problem.", "Cardiac arrest dose only."], "First drug?"),
  q("After 5 minutes he is no better. What next?", "Repeat IM adrenaline and give IV fluids if access", ["Wait 30 minutes", "Give oral cetirizine", "Sit him upright and walk him", "Give a second flu jab"],
    "Repeat every 5 minutes if needed; refractory: specialist help.", ["Too slow.", "Ineffective.", "Can cause collapse.", "No."], "Next?"),
  q("What must he leave hospital with?", "Two adrenaline auto-injectors, training, a plan and an allergy clinic referral", ["One auto-injector", "Advice to avoid all vaccines", "Antihistamine only", "Nothing if well"],
    "NG258 aftercare.", ["Two are needed.", "Not justified.", "Not enough.", "Unsafe."], "Discharge?")],
 L + "anaphylaxis.html", ["IM adrenaline 500 micrograms", "Repeat after 5 minutes", "Two auto-injectors + referral"], mins=3))

C.append(case("algurt", "Urticaria and angioedema", K, "Hives for months",
 "Routine appointment", "“I've had itchy welts nearly every day since the spring. I want an allergy test.”",
 [G("Duration", "4 months, most days.", 1, "Chronic"), G("Each wheal", "Lasts under 24 hours, no bruising.", 1, "Not vasculitis"),
  G("Triggers", "None found.", 1, "Spontaneous"), G("Swelling", "Lips swell occasionally; no breathing trouble.", 1, "Angioedema with wheals"),
  G("Medicines", "Ibuprofen sometimes.", 1, "Aggravating"), G("Current treatment", "Cetirizine 10 mg when bad.", 1, "Not regular")],
 [q("What does she need about allergy tests?", "Explain they are not needed for chronic spontaneous urticaria", ["Order a food IgE panel", "Order IgG tests", "Refer for skin prick tests", "Patch testing"],
    "Usually autoimmune or idiopathic.", ["False positives.", "Not valid.", "Not needed.", "Wrong reaction type."], "Tests?"),
  q("What is the best treatment now?", "Regular non-sedating antihistamine daily, up-dosing to 4 times if needed", ["Prednisolone for 3 months", "Montelukast alone", "Adrenaline auto-injector", "Chlorphenamine at night only"],
    "Antihistamine ladder.", ["Not long term.", "Add-on only.", "Not anaphylaxis.", "Sedating."], "Treat?"),
  q("What else should she avoid?", "NSAIDs, which can worsen urticaria", ["Paracetamol", "All fruit", "Showers", "Exercise"],
    "NSAIDs, codeine and alcohol can aggravate.", ["Safe.", "No evidence.", "No.", "No."], "Avoid?")],
 L + "urticaria-angioedema.html", ["No allergy tests for CSU", "Antihistamine up to 4 times", "Avoid NSAIDs"], mins=3))

C.append(case("algfood", "Food allergy in adults and older children", K, "Itchy mouth with apples",
 "Routine appointment", "“My mouth tingles when I eat apples and cherries. Am I going to have a bad reaction?”",
 [G("Symptoms", "Itchy lips and mouth within minutes, settles in 15 minutes.", 1, "Oral only"), G("Cooked fruit", "Apple pie is fine.", 1, "Heat-labile"),
  G("Hay fever", "Every spring.", 1, "Birch pollen"), G("Breathing", "Never affected.", 1, "No systemic"),
  G("Peanuts", "Eats them without problems.", 0, "Not relevant"), G("Asthma", "None.", 0, "Lower risk")],
 [q("What is the likely diagnosis?", "Pollen food syndrome", ["Apple anaphylaxis", "Fructose intolerance", "Alpha-gal syndrome", "Coeliac disease"],
    "Birch pollen cross-reacts with raw fruit proteins.", ["No systemic features.", "Gut symptoms.", "Red meat, delayed.", "Not this pattern."], "Diagnosis?"),
  q("What advice is right?", "Avoid the raw fruits that cause symptoms; cooked or peeled forms are often fine", ["Avoid all fruit", "Carry adrenaline always", "IgG food test", "Eat more apples to desensitise"],
    "Low risk if oral only.", ["Unnecessary.", "Not usually needed.", "Not valid.", "No."], "Advise?"),
  q("When would referral be needed?", "Systemic symptoms, or reactions to nuts or cooked foods", ["Never", "Only if she asks", "Always, straight away", "Only in summer"],
    "Possible true food allergy.", ["Wrong.", "Clinical reason.", "Not for oral only.", "No."], "Refer when?")],
 L + "food-allergy.html", ["Pollen food syndrome", "Raw fruit, oral only", "Refer if systemic"], mins=3))

C.append(case("algdrug", "Drug allergy, including penicillin allergy labels", K, "Penicillin allergic?",
 "Telephone consultation", "“I've got a chest infection. I'm allergic to penicillin, it gave me diarrhoea as a child.”",
 [G("Reaction", "Diarrhoea on amoxicillin aged 6.", 1, "Side effect"), G("Rash or swelling", "None.", 1, "No allergy features"),
  G("Since then", "Never had penicillin again.", 1, "Label untested"), G("Chest", "Productive cough, no red flags.", 1, "Needs treatment"),
  G("Other drugs", "None.", 0, "Context")],
 [q("How should this reaction be classed?", "A side effect (intolerance), not allergy", ["Penicillin anaphylaxis", "Non-immediate allergy", "SJS", "DRESS"],
    "CG183: record drug, reaction, date.", ["No.", "No rash.", "No.", "No."], "Classify?"),
  q("What should be done with the record?", "Update the record to describe the reaction accurately (consider de-labelling)", ["Leave the allergy label", "Add cephalosporin allergy", "Delete all records", "Add aspirin allergy"],
    "Wrong labels lead to worse antibiotics.", ["Harmful.", "No basis.", "Document properly.", "No."], "Record?"),
  q("Which reaction would mean stopping a drug and same-day admission?", "Blistering rash with mouth ulcers", ["Mild diarrhoea", "Nausea", "Thrush", "Headache"],
    "SJS/TEN.", ["Side effect.", "Side effect.", "Side effect.", "Side effect."], "Emergency?")],
 L + "drug-allergy.html", ["Side effect vs allergy", "Accurate records", "SJS/TEN: admit"], mins=3))

C.append(case("algrhin", "Allergic rhinitis and allergic conjunctivitis", K, "Exams and hay fever",
 "Routine appointment", "“My son has exams in June and his hay fever is terrible every year.”",
 [G("Age", "16 years.", 0, "Context"), G("Season", "May to July.", 1, "Grass pollen"),
  G("Symptoms", "Sneezing, blocked nose, itchy eyes; sleep affected.", 1, "Moderate–severe"), G("Last year", "Cetirizine helped a bit.", 1, "Step up"),
  G("One side only?", "No: both sides.", 1, "No red flag"), G("Asthma", "Mild.", 1, "Linked")],
 [q("What is the best plan?", "Daily nasal steroid, started 2 weeks before the season", ["Depot triamcinolone injection", "Decongestant spray all season", "Montelukast first line", "Nothing until symptoms"],
    "Regular use is needed.", ["Not recommended.", "Rebound after 5–7 days.", "Not routine.", "Start early."], "Plan?"),
  q("Still poorly controlled after 2 weeks of correct use. Next?", "Combination azelastine–fluticasone spray", ["Kenalog injection", "Oral prednisolone for 3 months", "Stop the steroid", "Refer for surgery"],
    "Step up.", ["No.", "No.", "Wrong direction.", "Not indicated."], "Step up?"),
  q("For short-term control during exams if still severe?", "A short course of oral prednisolone can be considered", ["Depot injection", "Long-term oral steroid", "Codeine", "Diazepam"],
    "Short course only, for important events.", ["No.", "No.", "No.", "No."], "Exams?")],
 L + "allergic-rhinitis.html", ["Nasal steroid 2 weeks early", "Azelastine–fluticasone next", "No depot steroids"], mins=3))

C.append(case("algven", "Insect venom and latex allergy", K, "Wasp sting",
 "Telephone, then face to face", "“I got stung by a wasp yesterday and my whole arm has swollen.”",
 [G("Swelling", "From wrist to elbow, red, itchy.", 1, "Large local"), G("Elsewhere", "No hives, no swelling of face.", 1, "Not systemic"),
  G("Breathing", "Normal.", 1, "No ABC"), G("Fever", "None; no tracking lines.", 1, "Not cellulitis"),
  G("Previous stings", "Similar swelling last year.", 0, "Pattern")],
 [q("What is this?", "A large local reaction", ["Anaphylaxis", "Cellulitis", "Systemic allergic reaction", "Serum sickness"],
    "Swelling over 10 cm, lasting days, near the sting.", ["No ABC.", "Usually not this early.", "Nothing distant.", "No."], "Type?"),
  q("How is it managed?", "Antihistamine, cold compress, elevation; no referral or auto-injector needed", ["Adrenaline auto-injectors and referral", "Antibiotics", "Venom immunotherapy", "Admit"],
    "Low risk of future anaphylaxis.", ["Systemic reactions only.", "Not infected.", "For systemic reactions.", "Not needed."], "Manage?"),
  q("Which future reaction would need referral?", "Hives all over, wheeze or faintness after a sting", ["Pain at the site", "Small red lump", "Itch for a day", "Bruise"],
    "Systemic: refer and prescribe AAIs.", ["Normal.", "Normal.", "Normal.", "Normal."], "Refer when?")],
 L + "venom-latex.html", ["Large local vs systemic", "No AAI for large local", "Refer systemic reactions"], mins=3))

C.append(case("algtest", "Allergy tests: which to order and how to interpret them", K, "Positive peanut test",
 "Routine appointment", "“My blood test showed I'm allergic to peanuts but I eat them all the time.”",
 [G("Test", "Specific IgE to peanut mildly raised; ordered by a private clinic.", 1, "Sensitisation"), G("Eats peanuts", "Weekly, no symptoms.", 1, "Tolerant"),
  G("Hay fever", "Birch pollen.", 1, "Cross-reactivity"), G("Components", "Ara h 8 positive, Ara h 2 negative.", 1, "Birch-related"),
  G("Other tests", "IgG panel to 100 foods.", 1, "Not valid")],
 [q("What does the result mean?", "Sensitisation without clinical allergy", ["Peanut allergy: avoid", "Anaphylaxis risk is high", "She needs adrenaline", "Coeliac disease"],
    "Tolerated food = not allergic.", ["She eats it safely.", "Ara h 2 negative.", "No.", "No."], "Meaning?"),
  q("What about the IgG panel?", "Ignore it: IgG shows exposure, not allergy", ["Avoid all positive foods", "Repeat it", "Refer to dietitian to exclude them", "Treat as allergies"],
    "Not recommended.", ["Harmful.", "No.", "Unnecessary.", "No."], "IgG?"),
  q("What advice is best?", "Keep eating peanuts as normal", ["Stop peanuts", "Carry 2 AAIs", "Peanut immunotherapy", "Repeat skin tests yearly"],
    "Ara h 8: birch-related, low risk.", ["No.", "No.", "No.", "No."], "Advice?")],
 L + "allergy-tests.html", ["Sensitisation is not allergy", "Ara h 2 vs Ara h 8", "Ignore IgG panels"], mins=3))

C.append(case("algimmune", "Recognising immunodeficiency in primary care", K, "Another chest infection",
 "Routine appointment", "“This is my fourth chest infection this year. Is something wrong with my immune system?”",
 [G("Age", "34 years.", 0, "Context"), G("Infections", "4 pneumonias in 2 years; chronic sinusitis.", 1, "Warning signs"),
  G("CT chest", "Bronchiectasis reported.", 1, "Antibody deficiency"), G("Weight", "Stable.", 0, "Context"),
  G("Medicines", "None.", 1, "No secondary drug cause"), G("Sexual history", "Not asked yet.", 1, "HIV risk")],
 [q("Which first tests?", "FBC, immunoglobulins with electrophoresis, and an HIV test", ["Total IgE", "ANA", "Skin prick tests", "No tests"],
    "First-line immunology screen.", ["Not useful.", "Not useful.", "Wrong question.", "Warning signs present."], "Tests?"),
  q("IgG and IgA are low, HIV negative. Likely diagnosis?", "Common variable immunodeficiency", ["Selective IgA deficiency", "XLA", "Myeloma", "Complement deficiency"],
    "Adults; bronchiectasis.", ["IgG is low too.", "Boys in infancy.", "Check SPEP, but age makes it unlikely.", "Neisseria."], "Diagnosis?"),
  q("What next?", "Refer to clinical immunology for immunoglobulin replacement", ["Lifelong antibiotics from the GP alone", "Live vaccines now", "Reassure", "Steroids"],
    "Specialist care.", ["Specialist decides.", "Avoid.", "No.", "No."], "Next?")],
 L + "immunodeficiency.html", ["FBC, Ig, SPEP, HIV", "CVID pattern", "Refer to immunology"], mins=3))

C.append(case("algspleen", "Asplenia and immunosuppression: infections and vaccines", K, "After a splenectomy",
 "Post-discharge review", "“I had my spleen removed after a car crash. What do I need to do now?”",
 [G("Age", "28 years.", 0, "Context"), G("Vaccines", "None given in hospital.", 1, "Needed"),
  G("Antibiotics", "None prescribed.", 1, "Needed"), G("Allergies", "None.", 1, "Pen V fine"),
  G("Travel", "Plans a trip to Kenya.", 1, "Malaria risk"), G("Dog", "Has a puppy.", 1, "Bites")],
 [q("Which vaccines?", "Pneumococcal, MenACWY, MenB, Hib and annual flu", ["MMR and BCG", "None", "Nasal flu only", "Yellow fever only"],
    "Green Book chapter 7.", ["Not indicated.", "Wrong.", "Injection.", "Not for asplenia."], "Vaccines?"),
  q("Which daily antibiotic?", "Phenoxymethylpenicillin", ["Doxycycline", "Ciprofloxacin", "Nitrofurantoin", "Metronidazole"],
    "Offer lifelong; at least 2 years.", ["No.", "No.", "No.", "No."], "Antibiotic?"),
  q("What else should he have?", "Standby antibiotics, an alert card, malaria advice and antibiotics after animal bites", ["Nothing", "Avoid all travel", "Live vaccines", "Steroid card"],
    "Education is key.", ["Unsafe.", "Not needed.", "No.", "Not relevant."], "Else?")],
 L + "asplenia-immunosuppression.html", ["Post-splenectomy vaccines", "Pen V daily", "Standby, card, travel, bites"], mins=3))

C.append(case("algabs", "Autoantibodies and immunology results", K, "Positive ANA",
 "Results review", "A practice nurse added an ANA to a 'well woman' blood test. It is positive at 1:80.",
 [G("Age", "56 years.", 0, "Context"), G("Symptoms", "None: no rash, joint pain, mouth ulcers or Raynaud's.", 1, "Asymptomatic"),
  G("FBC, U&E, urine", "Normal.", 1, "Reassuring"), G("Medicines", "None.", 1, "No drug cause"),
  G("Family history", "None.", 0, "Context")],
 [q("What does a low-titre ANA mean here?", "Probably nothing: common in healthy people", ["SLE", "Drug-induced lupus", "Sjögren's", "Rheumatoid arthritis"],
    "ANA is sensitive, not specific.", ["No features.", "No drug.", "No dryness.", "No."], "Meaning?"),
  q("What is the best action?", "Reassure; no further tests unless symptoms develop", ["Refer to rheumatology urgently", "Start hydroxychloroquine", "Repeat ANA monthly", "Check dsDNA every 3 months"],
    "Don't test without symptoms.", ["Not needed.", "No.", "No.", "No."], "Action?"),
  q("Which result would need same-day referral?", "Positive ANCA with haematuria and rising creatinine", ["Positive anti-TPO", "Low-titre ANA", "Positive RF with no symptoms", "Raised total IgE"],
    "Possible vasculitis.", ["Routine.", "No.", "Routine.", "Non-specific."], "Urgent?")],
 L + "autoantibodies.html", ["Low-titre ANA: reassure", "Test only with symptoms", "ANCA + renal: same day"], mins=3))
