/* "When to suspect" boxes for clinical NICE cards (condition topics only): key features, red flags, confirming test.
   Our own words, drawn from the lessons. Loaded after cks-suspect.js. */
Object.assign(SUSPECT,{
/* ---------- cardiology ---------- */
htn:{h:"When to suspect",p:[
 "Usually no symptoms: found on routine checks. Check BP at least every 5 years in adults",
 "Severe: headache, visual change, chest pain, confusion; papilloedema or retinal bleeds",
 "Secondary cause if under 40, resistant to 3 drugs, low potassium (aldosteronism), or episodic sweating, palpitations, headache (phaeochromocytoma)",
 "Confirm: ABPM or HBPM average 135/85 or more"]},
fh:{h:"When to suspect",p:[
 "Total cholesterol over 7.5 (or LDL over 4.9) in an adult",
 "Tendon xanthomata (Achilles, knuckles), xanthelasma or corneal arcus under 45",
 "Heart disease in the person or a first-degree relative before 60",
 "Confirm: two LDL tests, exclude hypothyroidism and nephrotic syndrome; Simon Broome or DLCN"]},
aaa:{h:"When to suspect",p:[
 "Usually silent: found by screening (men at 65) or by chance on a scan",
 "Pulsatile, expansile mass above the umbilicus; risk: male, smoker, 65+, family history",
 "Rupture: sudden abdominal, back or loin pain with collapse or low BP; often misread as renal colic",
 "Confirm: abdominal aortic ultrasound (3.0 cm or more)"]},
af:{h:"When to suspect",p:[
 "Irregularly irregular pulse; palpitations, breathlessness, dizziness, tiredness; often none",
 "Found after a stroke or TIA, or on a BP machine or smartwatch alert",
 "Unstable: rate over 150, low BP, chest pain, fainting, heart failure",
 "Confirm: 12-lead ECG (no P waves, irregular QRS); ambulatory ECG if it comes and goes"]},
brady:{h:"When to suspect",p:[
 "Pulse under 50–60 with dizziness, fainting, tiredness or breathlessness",
 "Check drugs: bisoprolol (and timolol drops), verapamil, diltiazem, digoxin, donepezil",
 "Danger: syncope, heart failure, chest pain, pauses over 3 seconds, Mobitz II or complete block",
 "Confirm: 12-lead ECG; U&E, TFTs, digoxin level; ambulatory ECG"]},
tachy:{h:"When to suspect",p:[
 "Palpitations: sudden on and off (SVT), regular at 150 (flutter), missed beats (ectopics)",
 "Red flags: fainting, palpitations on exercise, family sudden death under 40, chest pain",
 "Broad-complex and fast: treat as VT",
 "Capture: ECG during symptoms; ambulatory ECG or event recorder"]},
acs:{h:"When to suspect",p:[
 "Central chest pain or pressure over 15 minutes, into arm, jaw or back; sweaty, nauseous",
 "Atypical in older people, diabetes and women: breathlessness, indigestion, collapse",
 "Risk: smoking, diabetes, hypertension, high cholesterol, family history",
 "A normal ECG doesn't rule it out; troponin is a hospital test"]},
hf:{h:"When to suspect",p:[
 "Breathless on exertion, lying flat (orthopnoea) or waking at night (PND)",
 "Ankle swelling, tiredness, weight gain; raised JVP, crackles, third heart sound",
 "Risk: previous MI, hypertension, AF, valve disease, alcohol",
 "Confirm: NT-proBNP (over 400 suggests it), then echo for ejection fraction"]},
valve:{h:"When to suspect",p:[
 "New murmur, or breathlessness, chest pain or fainting on exertion",
 "Aortic stenosis: ejection systolic murmur to the carotids, slow-rising pulse, soft S2",
 "Mitral regurgitation: pansystolic to the axilla; aortic regurgitation: early diastolic, collapsing pulse",
 "Confirm: echocardiogram"]},
cardiomyopathy:{h:"When to suspect",p:[
 "Fainting or chest pain on exercise, especially in a young person",
 "Family history of sudden death under 40 or cardiomyopathy",
 "Murmur louder on standing or Valsalva (HCM); abnormal ECG (large voltages, deep T inversion)",
 "Heart failure symptoms with heavy alcohol use (dilated). Confirm: echo"]},
syncope:{h:"When to suspect a serious cause",p:[
 "Collapse during exercise, while lying down, or with no warning",
 "Palpitations or chest pain before; new murmur; heart failure",
 "Family history of sudden death under 40; abnormal ECG (long QT, Brugada, block)",
 "Seizure clues: tongue bitten at the side, prolonged jerking, confused afterwards"]},
pad:{h:"When to suspect",p:[
 "Calf (or thigh, buttock) pain on walking, eased by rest (claudication)",
 "Cold pale feet, weak or absent pulses, hair loss, slow-healing wounds",
 "Critical: pain at rest (often at night), ulcers, gangrene; acute: the 6 Ps",
 "Confirm: ABPI 0.9 or less"]},
vte:{h:"When to suspect",p:[
 "DVT: one swollen, tender calf (3 cm bigger), pitting oedema, after immobility or surgery",
 "PE: sudden breathlessness, pleuritic chest pain, haemoptysis, tachycardia, low saturations",
 "Risk: cancer, recent surgery, immobility, pregnancy, combined pill or HRT, previous VTE",
 "Score Wells first; then D-dimer or imaging"]},
ie:{h:"When to suspect",p:[
 "Fever with a new or changed murmur",
 "Any fever in someone with a prosthetic valve, previous endocarditis or who injects drugs",
 "Signs: splinter haemorrhages, Janeway lesions, Osler nodes, Roth spots, haematuria, emboli",
 "Confirm in hospital: 3 sets of blood cultures and echo (Duke criteria)"]},
pericarditis:{h:"When to suspect",p:[
 "Sharp central chest pain, worse lying flat and breathing in, better leaning forward",
 "Often after a viral illness; may hear a pericardial rub",
 "ECG: widespread saddle-shaped ST elevation and PR depression",
 "Tamponade: low BP, raised JVP, quiet heart sounds"]},
rheumatic:{h:"When to suspect",p:[
 "2–4 weeks after a strep sore throat, in a child or young adult",
 "Major: migrating arthritis, carditis, chorea, erythema marginatum, subcutaneous nodules",
 "Minor: fever, arthralgia, raised ESR or CRP, long PR interval",
 "Confirm: strep evidence (ASOT, throat swab) plus Jones criteria; echo for all"]},
tia:{h:"When to suspect",p:[
 "Sudden loss of function: face droop, arm or leg weakness, speech problems, loss of vision in one eye",
 "Fully resolved = TIA; still present = stroke (999)",
 "Mimics: low glucose, migraine aura, seizure, Bell's palsy",
 "Risk: AF, hypertension, smoking, diabetes, carotid disease"]},
angina:{h:"When to suspect",p:[
 "Constricting chest pain brought on by exertion, relieved by rest or GTN within 5 minutes",
 "Typical: all three features; atypical: two",
 "Risk: smoking, diabetes, hypertension, high cholesterol, family history",
 "Pain at rest or over 15 minutes: treat as ACS"]},
veins:{h:"When to suspect complications",p:[
 "Aching, heavy legs with visible varicose veins",
 "Skin changes: varicose eczema, brown pigmentation, hard skin (lipodermatosclerosis)",
 "Ulcer near the ankle (venous) or bleeding from a vein",
 "Check ABPI before compression to rule out arterial disease"]},
/* ---------- dermatology ---------- */
rosacea:{h:"When to suspect",p:[
 "Flushing and redness of the central face, over 30",
 "Papules and pustules, but no blackheads (unlike acne)",
 "Triggers: sun, alcohol, heat, spicy food; may have gritty eyes",
 "Thickened nose (rhinophyma) in long-standing cases"]},
psoriasis:{h:"When to suspect",p:[
 "Well-defined red plaques with silvery scale on elbows, knees, scalp, lower back",
 "Nail pitting and onycholysis; family history",
 "Guttate (drop-like) after a strep throat",
 "Joint pain or swelling: screen with PEST for psoriatic arthritis"]},
lichen:{h:"When to suspect",p:[
 "Lichen simplex: thickened itchy patch from repeated scratching",
 "Lichen planus: itchy purple flat-topped papules on wrists, white lacy lines in the mouth",
 "Lichen sclerosus: itchy white shiny skin on the vulva or penis, fissures",
 "Biopsy if a lump, ulcer or diagnostic doubt"]},
scabies:{h:"When to suspect",p:[
 "Intense itch, worse at night",
 "Burrows between fingers, on wrists, genitals, around the nipples",
 "Household contacts also itchy",
 "Crusted, thick scales in frail or immunosuppressed people (crusted scabies)"]},
acne:{h:"When to suspect",p:[
 "Comedones (blackheads, whiteheads), papules and pustules on face, chest, back",
 "Nodules or cysts, and scarring: more severe",
 "Sudden onset in an adult woman with hirsutism and irregular periods: think PCOS",
 "Always ask about mood"]},
eczema:{h:"When to suspect",p:[
 "Itchy, dry skin in flexures (older children, adults) or face and extensors (babies)",
 "Personal or family history of eczema, asthma or hay fever",
 "Infected: weeping, crusting; spreading painful punched-out erosions: eczema herpeticum",
 "Flares with soaps, heat, infection, stress"]},
contact:{h:"When to suspect",p:[
 "Rash at the site of contact: hands (gloves, chemicals), earlobes (nickel), scalp (hair dye)",
 "Irritant: dry, cracked, burning after wet work; allergic: itchy, blistering, may spread",
 "Pattern improves away from work or the product",
 "Confirm allergy with patch testing"]},
dmelanoma:{h:"When to suspect",p:[
 "A mole that changes in size, shape or colour",
 "Irregular edge, several colours, over 7 mm, itching, bleeding, oozing",
 "A firm, growing, raised nodule (EFG), or a pink lesion with no pigment",
 "A new dark streak in a nail with pigment on the nail fold (Hutchinson's sign)"]},
dbccscc:{h:"When to suspect",p:[
 "BCC: pearly papule with rolled edge and fine vessels, slow-growing, may ulcerate",
 "SCC: tender, scaly or crusted lump growing over weeks on sun-exposed skin",
 "Actinic keratosis: rough, scaly patches on sun-exposed skin",
 "Higher risk: fair skin, sun damage, organ transplant (immunosuppression)"]},
dbenign:{h:"When to worry about a lump",p:[
 "Soft-tissue lump over 5 cm, growing, deep, or painful: possible sarcoma",
 "Fast-growing bleeding red lesion: pyogenic granuloma, but check for amelanotic melanoma",
 "Waxy 'stuck-on' lesion (seborrhoeic keratosis) or dimpling nodule (dermatofibroma): benign",
 "Urgent ultrasound if in doubt"]},
dbacterial:{h:"When to suspect",p:[
 "Impetigo: golden crusts around the nose and mouth, in children",
 "Cellulitis: spreading red, hot, tender skin, usually one leg, with fever",
 "Necrotising fasciitis: pain far worse than the visible signs, very unwell",
 "Orbital cellulitis: painful eye movements, swollen eyelid, reduced vision"]},
dfungal:{h:"When to suspect",p:[
 "Ring-shaped red scaly patch with a clearer centre (tinea corporis)",
 "Itchy, peeling between the toes (athlete's foot); groin rash sparing the scrotum",
 "Thick, discoloured, crumbly nails",
 "Scalp scaling and patchy hair loss in a child (tinea capitis); confirm with scrapings"]},
dviral:{h:"When to suspect",p:[
 "Shingles: pain then a band of blisters in one dermatome, not crossing the midline",
 "Eye risk: blisters on the tip of the nose (Hutchinson's sign)",
 "Ramsay Hunt: ear blisters with facial weakness",
 "Molluscum: small pearly umbilicated papules in children"]},
durticaria:{h:"When to suspect",p:[
 "Raised itchy wheals that come and go within 24 hours, anywhere",
 "Angioedema: deeper swelling of lips, eyes, tongue",
 "Angioedema without wheals: ACE inhibitor (ramipril) or hereditary (low C4)",
 "Wheals lasting over 24 hours with bruising: urticarial vasculitis"]},
dsebderm:{h:"When to suspect",p:[
 "Greasy yellow scale on scalp, eyebrows, nasolabial folds, behind the ears",
 "Worse in winter and with stress; dandruff",
 "Severe or sudden in an adult: think HIV or Parkinson's",
 "Herald patch then 'Christmas tree' rash on the trunk: pityriasis rosea"]},
dhair:{h:"When to suspect",p:[
 "Round bald patches with exclamation-mark hairs: alopecia areata",
 "Diffuse shedding 2–3 months after illness, childbirth or stress: telogen effluvium",
 "Thinning at the crown or temples: pattern hair loss",
 "Scarring, redness or pain on the scalp: scarring alopecia (urgent)"]},
dnails:{h:"When to suspect",p:[
 "Red, painful, swollen nail fold: paronychia (acute if pus, chronic if wet work)",
 "Spoon nails: iron deficiency; clubbing: lung disease; pitting: psoriasis",
 "Thick, crumbly nail: fungal (confirm with clippings)",
 "New dark streak with Hutchinson's sign: subungual melanoma"]},
dhs:{h:"When to suspect",p:[
 "Recurrent painful boils in armpits, groin, under breasts or buttocks",
 "Lumps that leak, form tracts and leave scars",
 "Starts after puberty; linked to smoking and obesity",
 "Often misdiagnosed as recurrent abscesses"]},
demergency:{h:"When to suspect",p:[
 "SJS/TEN: painful red skin that peels or blisters, mouth, eye or genital ulcers, 4–28 days after a new drug",
 "DRESS: fever, widespread rash, facial swelling, swollen nodes, 2–8 weeks after a new drug",
 "Common culprits: allopurinol, carbamazepine, lamotrigine, phenytoin, co-trimoxazole",
 "Erythroderma: red skin over 90% of the body"]},
dblister:{h:"When to suspect",p:[
 "Pemphigoid: over 70, tense itchy blisters, mouth spared",
 "Pemphigus: fragile blisters and erosions, mouth ulcers first, skin shears with light pressure",
 "Dermatitis herpetiformis: intensely itchy small blisters on elbows, knees, buttocks (coeliac)",
 "Check drugs: gliptins (sitagliptin) can trigger pemphigoid"]},
dsystemic:{h:"When to suspect",p:[
 "Tender red shin nodules: erythema nodosum (strep, sarcoid, IBD, TB, pregnancy)",
 "Target lesions on hands and feet: erythema multiforme (often herpes simplex)",
 "Rapid painful ulcer with violet undermined edge: pyoderma gangrenosum (IBD)",
 "Itch with no rash: iron deficiency, CKD, liver disease, thyroid, lymphoma"]},
dpigment:{h:"When to suspect",p:[
 "Vitiligo: milk-white, sharply defined, symmetrical patches",
 "Often around eyes, mouth, hands; associated autoimmune thyroid disease",
 "Melasma: brown patches on cheeks and forehead in pregnancy or on the pill",
 "Darker patches after inflammation (post-inflammatory hyperpigmentation)"]},
dchildrash:{h:"When to suspect",p:[
 "Measles: fever, cough, red eyes, Koplik spots, then rash from the face down",
 "Scarlet fever: sore throat, sandpaper rash, strawberry tongue",
 "Kawasaki: fever 5+ days, red eyes and lips, swollen hands or feet",
 "Head lice: itchy scalp; diagnose only with live lice seen"]},
/* ---------- children ---------- */
cfever:{h:"When to suspect serious illness",p:[
 "Pale, mottled or blue; not responding normally; weak high-pitched cry",
 "Grunting, RR over 60, moderate or severe chest recession",
 "Under 3 months with 38°C or more; non-blanching rash; bulging fontanelle; neck stiffness",
 "Reduced skin turgor or few wet nappies; fever 5 days or more"]},
cmening:{h:"When to suspect",p:[
 "Early: fever, leg pain, cold hands and feet, pale or mottled skin",
 "Later: non-blanching rash, neck stiffness, photophobia, bulging fontanelle",
 "Drowsy, irritable or reduced consciousness",
 "Encephalitis: fever with confusion, behaviour change or seizures"]},
cseiz:{h:"When to suspect epilepsy",p:[
 "Seizures without fever, or repeated unprovoked events",
 "Staring spells many times a day (absence), jerks on waking (myoclonic)",
 "Febrile seizure: 6 months–6 years, with fever, usually under 15 minutes",
 "Mimics: reflex anoxic seizures, breath-holding, faints, daydreaming"]},
cbronch:{h:"When to suspect",p:[
 "Under 2 (peak 3–6 months) in winter",
 "Runny nose for 1–3 days, then cough, fast breathing, wheeze or crackles",
 "Poor feeding, fewer wet nappies",
 "Danger: apnoea, grunting, sats under 92%, marked recession"]},
ccroup:{h:"When to suspect",p:[
 "Barking 'seal-like' cough, hoarse voice, stridor, worse at night",
 "Age 6 months–3 years, after a cold",
 "Not croup if drooling, toxic, no cough (epiglottitis) or sudden onset while eating (foreign body)",
 "Severe: stridor at rest, recession, agitation or drowsiness"]},
casthma:{h:"When to suspect",p:[
 "Wheeze, cough or breathlessness with triggers: exercise, cold air, allergens, night time",
 "Symptoms between colds, not only with them",
 "Personal or family history of eczema, hay fever, asthma",
 "Confirm from age 5: FeNO, then spirometry with reversibility"]},
cent:{h:"When to suspect",p:[
 "AOM: ear pain, fever, red bulging drum; ear discharge if perforated",
 "Glue ear: hearing loss, speech delay, dull retracted drum, no pain",
 "Tonsillitis: sore throat, fever, exudate, tender nodes",
 "Complications: swelling behind the ear (mastoiditis), trismus and uvula shift (quinsy)"]},
cuti:{h:"When to suspect",p:[
 "Fever with no obvious source, especially under 3",
 "Babies: poor feeding, vomiting, irritability, jaundice",
 "Older children: dysuria, frequency, wetting, abdominal or loin pain",
 "Confirm: clean-catch urine (culture if under 3)"]},
cjaund:{h:"When to suspect a problem",p:[
 "Jaundice in the first 24 hours of life",
 "Jaundice beyond 14 days (term) or 21 days (preterm)",
 "Pale chalky stools or dark urine: biliary atresia",
 "Sleepy, poor feeding, irritable or abnormal tone: very high bilirubin"]},
cfeed:{h:"When to suspect a problem",p:[
 "GORD: distress with feeds, back-arching, feeding refusal, faltering growth",
 "Pyloric stenosis: projectile vomiting at 2–8 weeks, hungry after",
 "Bilious (green) vomit: malrotation (same day)",
 "CMPA: eczema, colic, reflux, blood or mucus in stools, after cow's milk"]},
cgrowth:{h:"When to suspect",p:[
 "Weight falling across 2+ centile spaces, or below the 2nd centile",
 "Height below 0.4th centile, slowing velocity, or far below parents' heights",
 "BMI above the 98th centile",
 "Puberty signs in girls under 8 or boys under 9; none in girls by 13, boys by 14"]},
cdev:{h:"When to suspect",p:[
 "No smile by 8 weeks, not sitting by 9 months, not walking by 18 months",
 "No words by 18 months; loss of skills at any age (regression)",
 "Autism: poor eye contact, little pointing or shared attention, repetitive behaviours",
 "ADHD: inattention, hyperactivity, impulsivity in 2+ settings for 6+ months"]},
climp:{h:"When to suspect",p:[
 "Septic arthritis: fever, hot swollen joint, won't bear weight",
 "SUFE: overweight 9–16-year-old with hip or knee pain",
 "Perthes: 4–8-year-old boy with painless or mild limp",
 "Red flags: night pain, weight loss, bruising (leukaemia), injuries not matching the story"]},
cgastro:{h:"When to suspect dehydration",p:[
 "Unwell appearance, irritable or lethargic",
 "Sunken eyes, dry mouth, fewer wet nappies, tachycardia, reduced skin turgor",
 "Shock: pale or mottled, cold peripheries, CRT over 2 s, drowsy",
 "Not gastroenteritis: bilious vomit, blood in stool, severe abdominal pain, high fever"]},
cconst:{h:"When to suspect",p:[
 "Fewer than 3 stools a week, hard large stools, pain or straining",
 "Soiling (overflow) and a palpable abdominal mass: impaction",
 "Red flags: from birth, delayed meconium (Hirschsprung's), ribbon stools, abnormal neurology",
 "Faltering growth or abnormal spine: investigate"]},
cabdo:{h:"When to suspect a surgical cause",p:[
 "Appendicitis: central pain moving to the right iliac fossa, fever, anorexia",
 "Intussusception: 6–18 months, episodic screaming, drawing up legs, redcurrant jelly stools",
 "Bilious vomit: malrotation with volvulus",
 "Boys with lower abdominal pain: examine the testes (torsion)"]},
crashes:{h:"When to suspect",p:[
 "Non-blanching rash with fever or unwell: meningococcal disease",
 "Well child with petechiae only: check FBC (ITP, leukaemia)",
 "Fever 5+ days, red eyes and lips, swollen hands: Kawasaki",
 "Purpura on legs and buttocks, joint and abdominal pain: HSP"]},
callergy:{h:"When to suspect",p:[
 "Hives, swelling, vomiting or wheeze within 2 hours of a food: IgE",
 "Eczema, reflux, colic or loose stools hours to days later: non-IgE",
 "Anaphylaxis: airway swelling, wheeze, pale floppy, collapse",
 "Higher risk with eczema and asthma"]},
ct1dm:{h:"When to suspect",p:[
 "The 4 Ts: Toilet, Thirsty, Tired, Thinner",
 "New bedwetting, thrush, behaviour change",
 "DKA: vomiting, abdominal pain, deep sighing breaths, drowsy",
 "Check capillary glucose in the surgery the same day"]},
cflags:{h:"When to suspect cancer",p:[
 "Leukaemia: pallor, bruising, petechiae, bone pain, hepatosplenomegaly",
 "Brain tumour: morning headache with vomiting, neuro signs, behaviour change, head tilt",
 "Neuroblastoma or Wilms': abdominal mass",
 "Persistent unexplained symptoms and repeated parental concern"]},
cgenital:{h:"When to suspect",p:[
 "Torsion: sudden severe testicular pain, swelling, high-riding testis, vomiting",
 "Undescended testis: empty scrotum at newborn or 6–8 week check",
 "Hypospadias: opening on the underside of the penis",
 "FGM: girl from a practising community with genital problems or planned 'holiday'"]},
cypmh:{h:"When to suspect",p:[
 "Low mood or irritability, withdrawal, falling school performance, poor sleep",
 "Self-harm: cuts, burns, long sleeves in warm weather",
 "Eating disorder: weight loss, food restriction, over-exercise, bradycardia",
 "Ask directly about suicidal thoughts"]},
/* ---------- long-term conditions ---------- */
ltdm:{h:"When to suspect",p:[
 "Thirst, polyuria, tiredness, blurred vision, recurrent infections; often none",
 "Risk: obesity, South Asian or Black ethnicity, family history, gestational diabetes",
 "Type 1 clues: rapid onset, weight loss, ketones, under 50, BMI under 25",
 "Confirm: HbA1c 48 or more (repeat if no symptoms)"]},
ltckd:{h:"When to suspect",p:[
 "Usually silent: found on testing people at risk",
 "At risk: diabetes, hypertension, CVD, family history, previous AKI, lithium or NSAIDs",
 "eGFR under 60 or ACR 3 or more for over 3 months",
 "Late: tiredness, itch, cramps, oedema, nocturia"]},
ltcopd:{h:"When to suspect",p:[
 "Over 35, smoker or ex-smoker",
 "Breathless on exertion, chronic cough, regular sputum, wheeze, frequent winter 'bronchitis'",
 "Red flags: haemoptysis, weight loss, chest pain: think cancer",
 "Confirm: post-bronchodilator FEV1/FVC under 0.7"]},
ltasthma:{h:"When to suspect",p:[
 "Wheeze, cough, chest tightness, breathlessness that varies",
 "Worse at night, with exercise, allergens or cold air",
 "Personal or family atopy",
 "Confirm: eosinophils or FeNO, then spirometry reversibility, then peak flow variability"]},
ltthyroid:{h:"When to suspect",p:[
 "Hypothyroid: tired, cold, weight gain, constipation, dry skin, low mood",
 "Hyperthyroid: weight loss, heat intolerance, palpitations, tremor, anxiety, eye signs",
 "Adrenal insufficiency: tired, dizzy on standing, darker skin, low sodium, high potassium",
 "Confirm: TSH and free T4; 9am cortisol"]},
ltbone:{h:"When to suspect",p:[
 "A fracture from standing height or less (wrist, hip, spine)",
 "Height loss over 4 cm, kyphosis, sudden back pain (vertebral fracture)",
 "Risk: age, steroids (prednisolone 7.5 mg+ for 3 months), low BMI, early menopause, smoking",
 "Assess with FRAX; confirm with DXA (T-score −2.5 or less)"]},
ltfalls:{h:"When to suspect high risk",p:[
 "Two or more falls in a year, or a fall with injury",
 "Unsteady walking, fear of falling",
 "Drugs: zopiclone, amitriptyline, doxazosin, antipsychotics, diuretics",
 "Blackouts: think syncope, not just a fall"]},
ltra:{h:"When to suspect",p:[
 "Swollen, painful small joints of hands and feet, symmetrical",
 "Morning stiffness over 30 minutes, better with activity",
 "Squeeze test tender across knuckles or toes",
 "Axial SpA: back pain under 45, over 3 months, worse at rest, better with exercise"]},
ltgout:{h:"When to suspect",p:[
 "Sudden severe red hot swollen big toe joint, overnight",
 "Risk: alcohol, obesity, diuretics (bendroflumethiazide), CKD, men",
 "Tophi on ears, elbows, fingers",
 "OA: 45+, activity-related joint pain, morning stiffness under 30 minutes"]},
ltpmr:{h:"When to suspect",p:[
 "PMR: over 50, both shoulders and hips painful and stiff, morning stiffness over 45 minutes",
 "Raised ESR or CRP; tired, low-grade fever",
 "GCA: new headache, scalp tenderness, jaw claudication, visual disturbance",
 "Visual symptoms: same-day steroids and referral"]},
ltepil:{h:"When to suspect",p:[
 "Event with an eyewitness: jerking, tongue bitten at the side, incontinence, confused after",
 "Deja vu, strange smells, lip smacking (focal)",
 "Jerks on waking (myoclonic), brief staring (absence)",
 "Rule out syncope: pale, sweaty, brief, quick recovery"]},
ltneuro:{h:"When to suspect",p:[
 "Parkinson's: resting tremor, slowness, stiffness, small handwriting, shuffling gait",
 "MS: optic neuritis, numbness, weakness lasting over 24 hours, young adult",
 "MND: progressive weakness, fasciculations, slurred speech, no sensory loss",
 "Drug-induced parkinsonism: metoclopramide, prochlorperazine, haloperidol"]},
ltsurv:{h:"When to suspect an emergency",p:[
 "Neutropenic sepsis: fever 38°C+ or unwell within 6 weeks of chemotherapy",
 "Spinal cord compression: back pain with leg weakness, numbness, bladder or bowel change",
 "Hypercalcaemia: thirst, confusion, constipation, vomiting",
 "SVC obstruction: swollen face and arms, breathless, distended neck veins"]},
ltpain:{h:"When to suspect",p:[
 "Neuropathic: burning, shooting, electric shocks, numbness, allodynia",
 "Chronic primary pain: over 3 months, with distress or disability, no other condition explaining it",
 "Red flags: saddle numbness, bladder or bowel change (cauda equina), weight loss, cancer history",
 "Ask about mood, sleep and opioid use"]},
/* ---------- older people ---------- */
opfrail:{h:"When to suspect",p:[
 "Falls, immobility, delirium, incontinence, side effects from usual doses",
 "Slow walking, weight loss, exhaustion, low activity",
 "Clinical Frailty Scale 5 or more; high eFI score",
 "Sudden decline: look for infection, drugs, constipation, retention"]},
opfalls:{h:"When to suspect a cause",p:[
 "Postural hypotension: dizzy on standing, drop of 20/10",
 "Cardiac: collapse on exertion or without warning, abnormal ECG",
 "Drugs: doxazosin, tamsulosin, furosemide, zopiclone, amitriptyline",
 "Vision, foot problems, cognitive impairment, home hazards"]},
opdementia:{h:"When to suspect",p:[
 "Memory loss over months, repeating questions, getting lost",
 "Difficulty with tasks, word-finding, personality change",
 "Lewy body: visual hallucinations, fluctuation, parkinsonism",
 "Exclude delirium, depression, B12, thyroid, drugs (oxybutynin, amitriptyline)"]},
opdelirium:{h:"When to suspect",p:[
 "Sudden change in thinking or behaviour over hours to days",
 "Poor attention, fluctuating, worse at night",
 "Hypoactive: quiet, withdrawn, sleepy (often missed)",
 "Causes: infection, drugs, constipation, retention, pain, dehydration"]},
opcontinence:{h:"When to suspect",p:[
 "Stress: leaks on cough, laugh, exercise",
 "Urge: sudden urgency, frequency, nocturia",
 "Overflow: dribbling, poor stream, incomplete emptying (palpable bladder)",
 "Red flags: visible haematuria, recurrent UTI, pelvic mass, neurological signs"]},
opsafeguard:{h:"When to suspect abuse",p:[
 "Unexplained injuries, bruises in unusual places, delay in seeking help",
 "Weight loss, poor hygiene, pressure sores, missed medicines (neglect)",
 "Unexplained money changes, new 'friends', controlling carer (financial)",
 "Fearful, withdrawn, carer won't leave them alone"]},
/* ---------- allergy and immunology ---------- */
alganaph:{h:"When to suspect",p:[
 "Sudden onset after a trigger (food, drug, sting)",
 "Airway: swelling, hoarse voice, stridor. Breathing: wheeze, breathless",
 "Circulation: pale, clammy, faint, low BP, collapse",
 "Usually with skin changes (hives, flushing), but not always"]},
algurt:{h:"When to suspect",p:[
 "Itchy raised wheals that fade within 24 hours",
 "Acute: under 6 weeks, often after infection, food or drug (NSAID, penicillin)",
 "Chronic: 6 weeks or more, usually no external trigger",
 "Angioedema without wheals: ACE inhibitor or hereditary"]},
algfood:{h:"When to suspect",p:[
 "Hives, lip swelling, vomiting or wheeze within minutes to 2 hours of a food",
 "Same food, same reaction each time",
 "Oral itching with raw fruit in hay fever sufferers (oral allergy syndrome)",
 "Delayed gut or skin symptoms: non-IgE"]},
algdrug:{h:"When to suspect",p:[
 "Hives, swelling, wheeze or collapse within an hour of a dose",
 "Delayed rash days into a course (e.g. amoxicillin)",
 "Severe: blistering, mucosal ulcers, fever, organ involvement (SJS, DRESS)",
 "Not allergy: nausea, diarrhoea, headache (side effects)"]},
algrhin:{h:"When to suspect",p:[
 "Sneezing, itchy runny nose, blocked nose, itchy watery eyes",
 "Seasonal (pollen) or year-round (dust mite, pets)",
 "Often with asthma or eczema",
 "Red flags: one-sided, bleeding, crusting, pain: refer"]},
algven:{h:"When to suspect",p:[
 "Large local: swelling over 10 cm lasting over 24 hours",
 "Systemic: hives away from the sting, breathing or circulation problems",
 "Latex type I: hives or anaphylaxis with gloves, balloons, procedures",
 "Latex type IV: delayed eczema where rubber touched skin"]},
algimmune:{h:"When to suspect",p:[
 "Too many, too severe, or unusual infections (opportunistic organisms)",
 "Recurrent chest and sinus infections: antibody deficiency",
 "Recurrent meningococcal disease: complement deficiency",
 "Family history; failure to thrive in children"]}
});
/* ---------- endocrine (from the Metabolic and Endocrine guide) ---------- */
Object.assign(SUSPECT,{"en-dxdm":{"h":"When to suspect","p":["Thirst, polyuria, weight loss, tiredness, recurrent infections (thrush, boils); often none","Risk: obesity, South Asian or Black ethnicity, family history, gestational diabetes, PCOS","Type 1 clues: ketones, rapid weight loss, under 50, BMI under 25","Drug-induced: steroids (prednisolone), antipsychotics (olanzapine, clozapine)"]},
"en-ndh":{"h":"Who to test","p":["Age 40+ (25+ in South Asian, Chinese, Black African or Caribbean groups) with risk factors","BMI 30+ (27.5+ in at-risk ethnic groups), family history of diabetes","Previous gestational diabetes, PCOS","On antipsychotics or long-term steroids"]},
"en-dmsafe":{"h":"When to suspect a drug problem","p":["SGLT2i: unwell, vomiting, breathless even with normal glucose (DKA); genital pain and fever (Fournier's)","Gliptin: tense blisters (pemphigoid); severe abdominal pain (pancreatitis)","GLP-1 RA: severe abdominal pain into the back; sudden painless visual loss (NAION with semaglutide)","Sulfonylurea (gliclazide): hypos, especially in CKD or the elderly"]},
"en-insT2":{"h":"When to think of it","p":["HbA1c above target on maximum tolerated oral drugs","Marked thirst, polyuria, weight loss (symptomatic hyperglycaemia)","Weight loss in a slim adult: think LADA, check antibodies","Short-term need: high-dose steroids, acute illness"]},
"en-t1":{"h":"When to suspect","p":["Thirst, polyuria, rapid weight loss, tiredness at any age","Ketones in blood or urine","Slim, under 50, personal or family autoimmune disease","DKA: vomiting, abdominal pain, deep breathing, drowsiness"]},
"en-hypo":{"h":"When to suspect","p":["Autonomic: sweating, shaking, palpitations, hunger","Neuroglycopenic: confusion, odd behaviour, slurred speech, drowsiness, fits","Night hypos: sweats, nightmares, morning headache","Higher risk: insulin, gliclazide, CKD, alcohol, elderly, impaired awareness"]},
"en-dka":{"h":"When to suspect","p":["DKA: vomiting, abdominal pain, deep sighing breaths, ketotic breath, drowsiness","HHS: older, type 2, several days of thirst and polyuria, confusion, severe dehydration","On SGLT2i (dapagliflozin): unwell with normal glucose","Triggers: infection, missed insulin, new diagnosis, MI, steroids"]},
"en-dkd":{"h":"When to suspect","p":["Usually silent: found on annual ACR and eGFR","Albuminuria (ACR 3+) on two of three samples","Frothy urine, oedema, rising BP","Other cause if haematuria, no retinopathy, or rapid decline"]},
"en-othdm":{"h":"When to suspect","p":["MODY: under 30, slim, strong family history, no ketones, antibodies negative","LADA: slim adult, needs insulin within months, antibodies positive","Pancreatic (3c): chronic pancreatitis, steatorrhoea, over 60 with weight loss","Drug-induced: steroids, antipsychotics, checkpoint inhibitors"]},
"en-hyperT":{"h":"When to suspect","p":["Weight loss, heat intolerance, sweating, palpitations, tremor, anxiety, loose stools","AF, especially in older people","Graves': diffuse goitre, gritty red eyes, lid retraction, bulging eyes, pretibial swelling","Painful tender thyroid after a viral illness: de Quervain's thyroiditis"]},
"en-thypreg":{"h":"When to suspect","p":["Hyperemesis with low TSH: usually gestational (hCG), not Graves'","Postpartum (1–6 months): palpitations and anxiety, then tiredness and low mood","TPO antibody positive women are at higher risk","Previous Graves': TRAb can cross the placenta"]},
"en-nodule":{"h":"When to suspect cancer","p":["Rapidly growing lump, hard or fixed","Hoarse voice, difficulty swallowing or breathing, stridor","Cervical lymph nodes","Child, previous neck irradiation, family history of MEN2"]},
"en-adrenal":{"h":"When to suspect","p":["Tired, weight loss, dizzy on standing (postural drop), nausea, salt craving","Primary (Addison's): darker skin and gums, low sodium, high potassium","On long-term steroids (prednisolone 5 mg+ for 4 weeks) and suddenly unwell","Hypothyroid symptoms worse after starting levothyroxine"]},
"en-cush":{"h":"When to suspect","p":["Proximal weakness, easy bruising, thin skin, wide purple striae","Central weight gain, round plethoric face, fat pads, acne, hirsutism","Hypertension or osteoporosis unusual for age; new diabetes","Rapid onset with low potassium: ectopic ACTH"]},
"en-prl":{"h":"When to suspect","p":["Women: galactorrhoea, oligomenorrhoea or amenorrhoea, infertility","Men: low libido, erectile dysfunction; present later with headache or vision loss","Headache, bitemporal hemianopia (macroadenoma)","Drugs: antipsychotics (risperidone), metoclopramide, domperidone"]},
"en-pit":{"h":"When to suspect","p":["Acromegaly: bigger hands, feet and jaw, sweating, headache, carpal tunnel, sleep apnoea","Pituitary mass: headache, bitemporal hemianopia","Hypopituitarism: tiredness, low libido, amenorrhoea, pale, low fT4 with low or normal TSH","Apoplexy: sudden severe headache with visual loss or double vision"]},
"en-endoHTN":{"h":"When to suspect","p":["Resistant hypertension (on 3+ drugs) or onset under 40","Low potassium (on or off diuretics), muscle weakness","Episodic headache, sweating, palpitations, pallor (phaeo)","Adrenal incidentaloma on a scan"]},
"en-avp":{"h":"When to suspect","p":["Passing over 3 L of dilute urine a day, getting up at night, constant thirst","After pituitary surgery or head injury (AVP deficiency)","On lithium (AVP resistance)","Rule out first: diabetes, high calcium, low potassium"]},
"en-hpt":{"h":"When to suspect","p":["Usually found by chance on routine bloods","Bones (pain, fractures), stones (renal colic), groans (constipation, abdominal pain), thrones (polyuria), moans (low mood, confusion)","Thirst, tiredness","Known cancer that suddenly gets worse"]},
"en-hypoca":{"h":"When to suspect","p":["Low calcium: tingling around mouth and fingers, cramps, tetany, Chvostek or Trousseau signs","Osteomalacia: bone pain, proximal muscle weakness, waddling gait","Risk: dark or covered skin, housebound, care home, malabsorption","Low magnesium (PPIs, diuretics, alcohol) causing stubborn low calcium"]},
"en-osteo":{"h":"When to suspect","p":["Fracture from a fall from standing height or less (wrist, hip, spine)","Height loss, kyphosis, sudden back pain (vertebral fracture)","Long-term steroids (prednisolone 5 mg+ for 3 months)","Early menopause, low BMI, smoking, alcohol, falls"]},
"en-paget":{"h":"When to suspect","p":["Over 50 with bone pain, warm skin over bone, bowing of the legs","Enlarging skull, headache, hearing loss","Isolated raised ALP with normal calcium, phosphate and GGT","Often found by chance on X-ray"]},
"en-hypona":{"h":"When to suspect","p":["Often found by chance; older people: falls, confusion, unsteadiness","Moderate: nausea, headache, lethargy","Severe: vomiting, drowsiness, seizures, coma","Drugs: thiazides, SSRIs, carbamazepine, PPIs; also lung cancer, pneumonia"]},
"en-hyperna":{"h":"When to suspect","p":["Frail, dementia, care home, infant, or acutely unwell","Confusion, drowsiness, lethargy, seizures","Poor fluid intake, diarrhoea, fever, high glucose","Lithium (nephrogenic DI), diuretics"]},
"en-hyperk":{"h":"When to suspect","p":["Usually silent: found on routine U&E","On ACE inhibitor, ARB, spironolactone, trimethoprim or potassium supplements","CKD, AKI, diabetes, Addison's","Weakness, palpitations; ECG: tented T, broad QRS"]},
"en-hypok":{"h":"When to suspect","p":["Weakness, cramps, constipation, palpitations","On diuretics (furosemide, bendroflumethiazide), laxatives, or vomiting","Low magnesium: tremor, tetany, potassium that won't correct (PPIs)","Hypertension with low potassium: primary aldosteronism"]},
"en-lft":{"h":"When to suspect a cause","p":["Alcohol: AST higher than ALT, raised GGT, macrocytosis","Fatty liver: obesity, type 2 diabetes, ALT mildly raised","Drugs: co-amoxiclav, flucloxacillin, statins, methotrexate, herbal remedies","Painless jaundice with weight loss at 40+: pancreatic cancer"]},
"en-masld":{"h":"When to suspect","p":["Type 2 diabetes, obesity (especially central), metabolic syndrome","Incidental fatty liver on ultrasound","Mildly raised ALT or GGT (but can be normal)","Advanced: spider naevi, low platelets, splenomegaly"]},
"en-fhtg":{"h":"When to suspect","p":["Total cholesterol over 7.5 or LDL over 4.9","Tendon xanthomata, xanthelasma or arcus under 45","Personal or family heart disease under 60","Very high triglycerides: eruptive xanthomas, pancreatitis, lipaemic sample"]},
"en-hypog":{"h":"When to suspect","p":["Low libido, erectile dysfunction, no morning erections","Fatigue, low mood, loss of muscle, gynaecomastia, small testes","Obesity, type 2 diabetes, opioids, steroids","Anabolic steroid use: acne, high haematocrit, shrunken testes"]},
"en-gyno":{"h":"When to suspect","p":["Gynaecomastia: tender central disc in puberty, older age, or on spironolactone, finasteride, cannabis","Cancer: eccentric, hard, fixed lump, nipple changes, man 50+","Hirsutism with irregular periods and acne: PCOS","Rapid onset or virilisation: androgen-secreting tumour"]},
"en-haemo":{"h":"When to suspect","p":["Tiredness, joint pain (2nd and 3rd knuckles), erectile dysfunction","Raised ALT, diabetes, bronze skin, cardiomyopathy","Northern European ancestry; family history","Often found on routine bloods (high ferritin and saturation)"]},
"en-net":{"h":"When to suspect","p":["Flushing with diarrhoea and wheeze: carcinoid","Hypos without diabetes: insulinoma (or covert insulin use)","Recurrent or refractory peptic ulcers with diarrhoea: gastrinoma","Family history of endocrine tumours, or two endocrine tumours in one person: MEN"]}});
