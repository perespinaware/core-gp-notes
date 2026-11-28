from _h import case, step, G
C = []
L = "../population/"
K = "population"

def q(s, right, wrong, e, why, solo, bad=None):
    assert len(wrong) == 4 and len(why) == 4, s
    return step(s, [right] + wrong, 0, e, [""] + why, solo, bad=bad)

C.append(case("phprev", "Public health principles: prevention and populations", K, "The practice prevention plan",
 "Practice meeting about next year's priorities", "Partner: “We keep treating heart attacks. What should our prevention plan look like?”",
 [G("Data", "High smoking and hypertension rates; deprived area.", 1, "Need"), G("Uptake", "Bowel screening uptake below the ICB average.", 1, "Comparative need"),
  G("Idea", "Statins for everyone with QRISK above 10%.", 1, "High-risk strategy"), G("Council", "Planning to restrict takeaways near schools.", 1, "Population strategy"),
  G("Frail patients", "Many on 10+ medicines.", 1, "Quaternary"), G("Car park", "Being resurfaced.", 0, "Not relevant")],
 [q("Bowel screening uptake is lower than in similar practices. In Bradshaw's taxonomy, this is…", "Comparative need", ["Normative need", "Felt need", "Expressed need", "No need"],
    "A gap compared with similar populations.", ["Expert-defined.", "What people want.", "Demand.", "There is a gap."], "Compared with others?"),
  q("The council's takeaway restriction is an example of…", "The population strategy", ["The high-risk strategy", "Tertiary prevention", "Quaternary prevention", "Secondary prevention"],
    "It shifts the whole distribution of risk (Rose).", ["Targets individuals.", "Rehab.", "Overtreatment.", "Screening."], "Whole population?"),
  q("A structured medication review to stop unhelpful medicines in frail patients is…", "Quaternary prevention", ["Primary prevention", "Secondary prevention", "Primordial prevention", "Health protection"],
    "Protects patients from overmedicalisation.", ["Prevents disease.", "Screening.", "Prevents risk factors.", "Infection and hazards."], "Avoiding overtreatment?")],
 L + "public-health-prevention.html", ["Bradshaw's needs", "Rose: population vs high-risk", "Five levels of prevention"], mins=3))

C.append(case("pchildimm", "The routine childhood and pregnancy immunisation schedule", K, "The 18-month appointment",
 "Practice nurse asks you to check a plan", "Nurse: “Mum asks what's due today and whether her new pregnancy needs any jabs.”",
 [G("Child", "Born March 2025; 18 months old today.", 1, "New schedule"), G("Previous doses", "All on time, including MMRV at 1 year.", 1, "Up to date"),
  G("Child today", "Runny nose, temperature 37.3 °C, playing.", 1, "Not a reason to defer"), G("Mum", "21 weeks pregnant.", 1, "Pertussis now; RSV at 28 weeks"),
  G("Sibling", "Aged 6, mild eczema.", 0, "Not relevant"), G("Mum's worry", "Read that MMR is linked to autism.", 1, "Hesitancy")],
 [q("Which vaccines are due at 18 months?", "6-in-1 and the second MMRV", ["MMR and Hib/MenC", "4-in-1 pre-school booster", "PCV and MenB", "Nothing until 3 years 4 months"],
    "New appointment since January 2026.", ["Old schedule.", "3 years 4 months.", "Given at 1 year.", "Old pattern."], "18 months?"),
  q("The child has a mild cold with no fever. What should you do?", "Vaccinate today", ["Defer for 2 weeks", "Give paracetamol first and defer", "Give half the vaccines", "Refer to a paediatrician"],
    "Minor illness without fever is not a contraindication.", ["Unnecessary delay.", "Not needed.", "Not a practice.", "Not needed."], "Mild cold?"),
  q("What should mum be offered for her pregnancy?", "Pertussis vaccine now and RSV vaccine from 28 weeks", ["MMR now", "Nothing until delivery", "RSV now", "Pertussis only after 32 weeks"],
    "Both protect the newborn through transferred antibodies.", ["Live: not in pregnancy.", "Misses protection.", "From 28 weeks.", "From 16 weeks."], "Pregnancy vaccines?")],
 L + "childhood-immunisation.html", ["18 months: 6-in-1 and MMRV", "Minor illness is fine", "Pertussis 16 weeks; RSV 28 weeks"], mins=3))

C.append(case("padultimm", "Adult and at-risk immunisation", K, "The autumn vaccine review",
 "Telephone review before the winter clinic", "Patient: “Which jabs should I be having? My friend got an RSV one.”",
 [G("Age", "82.", 1, "RSV eligible"), G("History", "COPD; had Zostavax at 72.", 1, "No more shingles vaccine"), G("Pneumococcal", "Never vaccinated.", 1, "PCV20"),
  G("Medicines", "Inhalers only.", 0, "Not immunosuppressed"), G("Wife", "Has dementia; he is her main carer.", 1, "Carer"), G("Hobby", "Bowls.", 0, "Not relevant")],
 [q("Is he eligible for RSV vaccine?", "Yes: everyone 80 and over since April 2026", ["No: only those turning 75", "Only if in a care home", "Only in pregnancy", "Yes, annually"],
    "A single dose, all year round.", ["Expanded in 2026.", "Wider than that.", "Separate programme.", "Single dose."], "Aged 82?"),
  q("He had Zostavax at 72 and is immunocompetent. What about Shingrix?", "Not needed", ["Two doses now", "One dose now", "Zostavax booster", "At 85"],
    "Immunocompetent people vaccinated with Zostavax are not re-vaccinated.", ["Not needed.", "Not needed.", "Not used.", "Not a rule."], "After Zostavax?"),
  q("Which pneumococcal vaccine should he have?", "PCV20", ["PPV23", "PCV13", "MenACWY", "None at his age"],
    "PCV20 replaced PPV23 for 65 and over from January 2026.", ["Replaced.", "Infant vaccine.", "Meningococcal.", "He is eligible."], "Pneumococcal at 82?")],
 L + "adult-immunisation.html", ["RSV 80 and over", "No Shingrix after Zostavax (immunocompetent)", "PCV20 at 65+"], mins=3))

C.append(case("pvaccine", "Vaccine principles, herd immunity and vaccine hesitancy", K, "The hesitant father",
 "Child immunisation clinic", "Father: “I'm not sure about the MMRV. Measles isn't around any more, is it?”",
 [G("Child", "13 months; egg allergy (hives with scrambled egg).", 1, "Not a contraindication"), G("Belief", "Measles is rare.", 1, "Complacency"),
  G("Worry", "Saw a post linking MMR and autism.", 1, "Confidence"), G("Local data", "Measles outbreak in a nearby school.", 1, "Real risk"),
  G("Work", "Can only come on Saturdays.", 1, "Convenience"), G("Car", "New.", 0, "Not relevant")],
 [q("“Measles isn't around any more” reflects which component of hesitancy?", "Complacency", ["Confidence", "Convenience", "Calculation", "Collective responsibility"],
    "Perceived low risk of the disease.", ["Trust.", "Access.", "Information searching.", "Protecting others."], "Low perceived risk?"),
  q("The child's egg allergy means…", "MMRV can be given as normal", ["MMRV is contraindicated", "MMRV must be given in hospital", "Give MMR in three single doses", "Wait until age 3"],
    "Egg allergy is not a contraindication.", ["Not true.", "Not needed.", "Not available or advised.", "Delays protection."], "Egg allergy?"),
  q("Which opening is most likely to help?", "“What have you heard that worries you?”", ["“You must vaccinate today”", "“That's nonsense”", "“Read the leaflet and decide”", "“We'll remove you from the list”"],
    "Explore, acknowledge, then give balanced facts.", ["Coercive.", "Dismissive.", "Disengaged.", "Never appropriate."], "Best opening?")],
 L + "vaccine-principles.html", ["The 3 Cs", "Egg allergy is not a contraindication", "Explore before informing"], mins=3))

C.append(case("pprotect", "Health protection: exclusion, contacts and travel health", K, "Chickenpox and a trip to Lagos",
 "Telephone consultation", "Patient: “My son has chickenpox, I'm pregnant, and we fly to Lagos in three weeks.”",
 [G("Son", "Rash started yesterday.", 1, "Exclusion 5 days"), G("Mum", "20 weeks pregnant; never had chickenpox.", 1, "Check VZV IgG"),
  G("Trip", "Visiting family in Nigeria for 3 weeks.", 1, "VFR: high malaria risk"), G("Belief", "“I grew up there, I'm immune to malaria.”", 1, "Immunity wanes"),
  G("Vaccines", "Never had yellow fever vaccine.", 1, "Specialist advice in pregnancy"), G("Luggage", "Already packed.", 0, "Not relevant")],
 [q("When can the son go back to nursery?", "5 days after the rash appeared", ["When all spots have gone", "After 24 hours", "Now", "After 21 days"],
    "UKHSA exclusion guidance.", ["Not needed.", "Too soon.", "Infectious.", "Too long."], "Chickenpox?"),
  q("What should happen for mum's chickenpox exposure?", "Urgent VZV IgG; if not immune, an antiviral from day 7 to 14", ["Varicella vaccine now", "Reassure", "Immunoglobulin for the son", "Termination counselling"],
    "UKHSA post-exposure advice.", ["Live: not in pregnancy.", "Risk is real.", "Wrong person.", "Not indicated."], "Pregnant contact?"),
  q("What is the key travel advice about malaria?", "Immunity is lost after leaving; she needs bite prevention and specialist advice on prophylaxis in pregnancy", ["She is immune", "Bite prevention alone is enough", "Malaria tablets are free on the NHS", "Malaria is no risk in Lagos"],
    "VFR travellers have the highest UK malaria rates; pregnancy raises the risk further.", ["Immunity wanes.", "Not enough.", "Private prescription.", "High risk."], "VFR and malaria?")],
 L + "health-protection-travel.html", ["Chickenpox 5 days", "VZV IgG then antiviral", "VFR: immunity wanes"], mins=3))

C.append(case("ptobacco", "Tobacco, vaping and alcohol: policy and prevention", K, "The smoker who drinks at weekends",
 "Routine hypertension review", "Patient: “I know I should cut down. My daughter keeps nagging about the fags.”",
 [G("Smoking", "15 a day; two failed attempts with willpower.", 1, "Offer support and medication"), G("Alcohol", "Two bottles of 13% wine every weekend.", 1, "19.5 units"),
  G("AUDIT-C", "Score 7.", 1, "Full AUDIT"), G("Daughter", "Aged 16; vapes.", 1, "Born after 2009"),
  G("BP", "148/92.", 1, "Context"), G("Football", "Supports Forest.", 0, "Not relevant")],
 [q("How many units are in his weekend drinking (2 × 750 ml of 13% wine)?", "19.5", ["9.75", "13", "26", "15"],
    "13 × 1500 ÷ 1000.", ["One bottle.", "Wrong sum.", "Wrong sum.", "Wrong sum."], "Units?"),
  q("What gives him the best chance of stopping smoking?", "Referral to a stop smoking service plus varenicline or combination NRT", ["Try willpower again", "Leaflet only", "Cut down to 10 a day", "Switch to roll-ups"],
    "Behavioural support plus medication is most effective.", ["Failed twice.", "Weak.", "Not quitting.", "No safer."], "Best quit method?"),
  q("His daughter was born in 2010. Under the Tobacco and Vapes Act 2026…", "She can never legally be sold tobacco", ["She can buy tobacco at 18", "She can buy tobacco at 21", "The Act only covers vapes", "The Act bans her from smoking"],
    "Smoke-free generation: born on or after 1 January 2009.", ["Not for her cohort.", "Not the rule.", "Covers tobacco.", "It bans sale, not smoking."], "Born 2010?")],
 L + "tobacco-alcohol-policy.html", ["Units = ABV × ml ÷ 1000", "Support plus medication", "Smoke-free generation"], mins=3))

C.append(case("pobesity", "Obesity, diet and physical activity: population action", K, "Weight, activity and a school-age son",
 "Annual diabetes review", "Patient: “I want to lose weight. And how much exercise should my son be doing?”",
 [G("Patient", "48-year-old woman of Bangladeshi heritage; BMI 29.", 1, "Obesity by 27.5 threshold"), G("Waist", "Waist-to-height ratio 0.62.", 1, "Raised"),
  G("Activity", "Walks 20 minutes twice a week.", 1, "Below 150"), G("Son", "Aged 9; plays computer games most evenings.", 1, "60 minutes average"),
  G("Diet", "Many sugary drinks and multibuy snacks.", 1, "Environment"), G("Phone", "New model.", 0, "Not relevant")],
 [q("How should her BMI of 29 be classified?", "Obesity, using the 27.5 threshold for South Asian adults", ["Healthy weight", "Overweight only", "Severe obesity", "Underweight"],
    "NICE lower thresholds.", ["Wrong.", "Standard threshold only.", "40 or more.", "Wrong."], "BMI 29, Bangladeshi?"),
  q("What activity is recommended for her?", "150 minutes moderate (or 75 vigorous) a week, plus strength on 2 days", ["20 minutes twice a week is enough", "60 minutes a day of vigorous activity", "Strength only", "10,000 steps only"],
    "UK CMOs, 2019.", ["Too little.", "Not the guideline.", "Need aerobic too.", "Not the guideline."], "Adult activity?"),
  q("What does her son need?", "An average of at least 60 minutes of moderate to vigorous activity a day", ["150 minutes a week", "180 minutes a day", "30 minutes on school days", "None until age 11"],
    "Ages 5 to 18.", ["Adult guideline.", "Under-5s.", "Too little.", "Wrong."], "Child activity?")],
 L + "obesity-activity-policy.html", ["Lower BMI thresholds", "150 + strength", "Children: average 60 minutes"], mins=3))

C.append(case("pclimate", "Climate change, air pollution and planetary health", K, "The amber heat-health alert",
 "Duty doctor, July", "Practice manager: “UKHSA has issued an amber heat-health alert. Who should we call?”",
 [G("Patient A", "86; lives alone; furosemide, ramipril, lithium.", 1, "High risk"), G("Patient B", "79; dementia; oxybutynin.", 1, "Anticholinergic"),
  G("Patient C", "Child with asthma; black mould in social housing flat.", 1, "Awaab's Law"), G("Air quality", "DAQI 8 forecast.", 1, "High"),
  G("Patient D", "Fit 30-year-old runner.", 0, "Lower priority"), G("Fan", "Office fan broken.", 0, "Not relevant")],
 [q("What does an amber heat-health alert mean?", "Impacts across the whole health and care system, with risk to many vulnerable people", ["No action needed", "Only hospitals affected", "Risk to life for everyone", "Cold weather warning"],
    "Red means risk to life even for the healthy.", ["Wrong.", "Wider than that.", "That's red.", "Wrong season."], "Amber?"),
  q("What is the best advice for Patient A?", "Proactive call: fluids, keep cool, review medicines and check lithium and U&E if unwell", ["Stop all his medicines", "Double his furosemide", "No action", "Admit to hospital"],
    "Review, don't stop routinely.", ["Risky.", "Dangerous.", "He is high risk.", "Not needed."], "Patient A?"),
  q("Which law helps Patient C's family get the mould fixed?", "Awaab's Law", ["Martha's Rule", "The Equality Act 2010", "The Mental Capacity Act", "The Clean Air Act 1956"],
    "In force for social housing in England since 27 October 2025.", ["Hospital escalation.", "Discrimination.", "Capacity.", "Smoke control."], "Damp and mould?")],
 L + "climate-planetary-health.html", ["Alert colours", "Review heat-risk medicines", "Awaab's Law"], mins=3))
