/* NICE in 5 Steps: daily cases. Five per topic, one for each step (k = step number, 1–5).
   The first option is the right one (options are shuffled on screen). Original scenarios, written for revision.
   Add five cases here whenever a topic is added to data.js. */
const CASES={
qrisk:[
 {k:1,s:"A 52-year-old man asks for a 'cholesterol check' at his NHS Health Check. He has no CVD. Before any risk score or statin, what does everyone in this position need?",o:["Lifestyle advice, plus a baseline full lipid profile and ALT","A fasting glucose tolerance test","A coronary calcium score","A CK level before any discussion"],e:"Step 1 applies to everyone: diet, activity, weight, smoking and alcohol advice, plus a full lipid profile (non-fasting is fine) and ALT before starting a statin."},
 {k:2,s:"A 58-year-old woman with no CVD has a QRISK3 of 14% after 3 months of lifestyle change. She would like treatment. What is the best option?",o:["Atorvastatin 20 mg once daily","Atorvastatin 80 mg once daily","Ezetimibe 10 mg once daily","Recheck QRISK3 in 5 years"],e:"Primary prevention with QRISK3 of 10% or more: offer atorvastatin 20 mg (step 2). 80 mg is the secondary-prevention dose."},
 {k:3,s:"A 63-year-old man is discharged after an NSTEMI. He is not on a statin. What should he take?",o:["Atorvastatin 80 mg, started as soon as possible","Atorvastatin 20 mg, titrated over 6 months","Simvastatin 40 mg","No statin until a QRISK3 is calculated"],e:"Established CVD is secondary prevention: atorvastatin 80 mg straight away (step 3). QRISK3 is not used once someone has CVD."},
 {k:4,s:"A 49-year-old started atorvastatin 20 mg for primary prevention 3 months ago. What should be checked now?",o:["Lipids and ALT, aiming for a fall in non-HDL cholesterol of more than 40%","CK only","An LDL target below 1.4 mmol/L","Nothing until the annual review"],e:"Step 4: at 2–3 months recheck lipids and ALT. The target is a reduction of more than 40% in non-HDL cholesterol from baseline."},
 {k:5,s:"After 3 months of atorvastatin 20 mg, a 60-year-old's non-HDL has fallen by only 25%. He says he takes it every day. What next?",o:["Increase the atorvastatin dose","Add ezetimibe straight away","Switch to rosuvastatin 5 mg","Stop the statin: it has not worked"],e:"Step 5: check adherence first, then raise the statin dose. Ezetimibe is added if the target still isn't met on the maximum tolerated statin."}],
af:[
 {k:1,s:"A 70-year-old has new palpitations. Pulse 168 irregular, BP 82/50, and she feels faint. What is the most appropriate action?",o:["Call 999","Start bisoprolol and review tomorrow","Same-day referral for elective cardioversion","Start apixaban and refer within 4 weeks"],e:"Step 1: AF with haemodynamic instability (low BP, syncope, chest pain, rate over 150) is an emergency. Call 999."},
 {k:2,s:"A 54-year-old developed palpitations 6 hours ago. ECG shows AF, rate 118. BP 132/80, otherwise well. What is the best plan?",o:["Same-day referral for cardioversion","Rate control and review in a week","Start apixaban and refer routinely","Reassure: it will settle"],e:"Step 2: onset under 48 hours in a stable patient means same-day referral, when rhythm control by cardioversion is possible."},
 {k:3,s:"A 74-year-old with known HFrEF (ejection fraction 30%) has AF with a ventricular rate of 112. He is stable. Which rate-control drug should be avoided?",o:["Diltiazem","Bisoprolol","Digoxin","None of them"],e:"Step 3: rate control first, with a beta-blocker or a rate-limiting calcium-channel blocker. Diltiazem and verapamil are avoided in HFrEF."},
 {k:4,s:"A 67-year-old woman with hypertension has persistent AF. Her CHA₂DS₂-VASc is 3. What should be offered?",o:["A DOAC, after assessing bleeding risk","Aspirin 75 mg","No anticoagulation: score too low","Warfarin only"],e:"Step 4: CHA₂DS₂-VASc 2 or more means offer anticoagulation, with a DOAC first line. Aspirin alone is not used for stroke prevention in AF."},
 {k:5,s:"A 61-year-old on bisoprolol for AF still has breathlessness and palpitations 3 months later. What is the next step?",o:["Refer within 4 weeks for rhythm control","Stop the bisoprolol","Add aspirin","Repeat the ECG in a year"],e:"Step 5: if symptoms persist despite rate control, refer within 4 weeks for rhythm-control options such as ablation or drugs."}],
cardiomyopathy:[
 {k:1,s:"A 38-year-old has an ejection systolic murmur that gets louder on standing. ECG shows LVH. He has no symptoms and no family history of sudden death. What is the best next step?",o:["Echo and routine cardiology referral","999","Start bisoprolol and discharge","Reassure: an innocent murmur"],e:"Step 1: a murmur louder on standing suggests HCM. With no red flags, arrange an echo and routine cardiology referral."},
 {k:2,s:"A 17-year-old footballer fainted while sprinting. ECG shows deep T-wave inversion. What should you advise?",o:["Urgent cardiology review, and no strenuous exercise meanwhile","Routine referral; keep playing","Reassure: vasovagal faint","Exercise tolerance test in primary care"],e:"Step 2: syncope on exertion is a red flag for HCM and sudden death. Refer urgently and stop strenuous exercise until assessed."},
 {k:3,s:"A 45-year-old with HCM has exertional chest tightness. Which medicine is first line?",o:["A beta-blocker","Isosorbide mononitrate","Amlodipine","A loop diuretic"],e:"Step 3: in HCM a beta-blocker is first line. Nitrates and vasodilators can worsen outflow obstruction."},
 {k:4,s:"A 50-year-old who drinks 80 units a week has dilated cardiomyopathy with an ejection fraction of 32%. What is the key advice alongside HFrEF treatment?",o:["Stop alcohol completely","Cut down to 14 units a week","Alcohol makes no difference","Switch to wine only"],e:"Step 4: treat as HFrEF. If alcohol is the cause, stopping completely can improve heart function."},
 {k:5,s:"A 35-year-old has just been diagnosed with HCM. She has two teenage children. What should happen for them?",o:["Referral to an inherited cardiac conditions clinic","No action unless they have symptoms","An ECG in general practice once only","A genetic test ordered by the GP"],e:"Step 5: first-degree relatives are referred to an inherited cardiac conditions clinic for screening (ECG, echo, and genetic testing if indicated)."}],
syncope:[
 {k:1,s:"A 44-year-old collapsed briefly at work and recovered fully. What is the minimum assessment for everyone with a transient loss of consciousness?",o:["History, examination, lying and standing BP, and a 12-lead ECG","A CT head","A 24-hour tape for everyone","An EEG"],e:"Step 1: everyone gets a careful history (posture, prodrome, provoking factors), examination, lying and standing BP, and a 12-lead ECG."},
 {k:2,s:"A 59-year-old collapsed without warning while climbing stairs. He has an ejection systolic murmur. What is the right referral?",o:["Specialist cardiovascular assessment within 24 hours","Routine cardiology in 6 weeks","Epilepsy clinic within 2 weeks","Reassure and safety-net"],e:"Step 2: exertional syncope and a murmur are red flags. Refer for cardiovascular assessment within 24 hours."},
 {k:3,s:"A witness says a 26-year-old was blue, had a bitten tongue on the side and was confused for 20 minutes after collapsing. What is the best referral?",o:["Epilepsy specialist within 2 weeks","Cardiology within 24 hours","No referral needed","Falls clinic"],e:"Step 3: lateral tongue biting, prolonged confusion and head turning suggest a seizure. Refer to an epilepsy specialist within 2 weeks."},
 {k:4,s:"An 81-year-old on doxazosin, ramipril and furosemide feels dizzy and falls on standing. BP drops 28 mmHg systolic on standing. What first?",o:["Review and reduce BP-lowering medicines","Start fludrocortisone","Cardiology within 24 hours","Advise more salt only"],e:"Step 4: orthostatic hypotension. Review medicines first, especially alpha-blockers, diuretics and other BP-lowering drugs."},
 {k:5,s:"A 22-year-old fainted after standing in a hot queue, with sweating and nausea first. ECG is normal. She drives. What is the right advice?",o:["Reassure; a simple faint with prodrome while standing needs no DVLA notification","She must stop driving for 6 months","Refer to cardiology","She must tell the DVLA"],e:"Step 5: an uncomplicated reflex faint with prodrome while standing, and a normal ECG: reassure. No driving restriction applies."}],
pad:[
 {k:1,s:"A 66-year-old smoker has calf pain on walking that eases with rest. How is PAD confirmed in primary care?",o:["ABPI: 0.9 or less confirms PAD","Venous duplex","D-dimer","CT angiogram first"],e:"Step 1: measure the ankle-brachial pressure index. 0.9 or less confirms PAD (above 1.4 suggests calcified vessels)."},
 {k:2,s:"A 70-year-old has PAD confirmed on ABPI. He smokes and takes no medicines. Which combination is recommended?",o:["Stop smoking; clopidogrel 75 mg and atorvastatin 80 mg","Aspirin 300 mg and simvastatin 20 mg","Warfarin and atorvastatin 20 mg","Naftidrofuryl alone"],e:"Step 2: PAD is established CVD. Stop smoking, take clopidogrel 75 mg and atorvastatin 80 mg."},
 {k:3,s:"A 63-year-old with intermittent claudication asks what will help her walking most. What do you offer first?",o:["A supervised exercise programme, about 2 hours a week for 3 months","Naftidrofuryl straight away","Urgent vascular referral","Compression stockings"],e:"Step 3: supervised exercise is first line for claudication, about 2 hours a week for 3 months, walking to the point of maximal pain."},
 {k:4,s:"After 3 months of supervised exercise, a man's claudication still stops him walking his dog. He doesn't want surgery yet. What could you offer?",o:["Naftidrofuryl, reviewing at 3–6 months","Cilostazol as first choice","Compression bandaging","Nothing more can be done"],e:"Step 4: still limiting after exercise. Consider naftidrofuryl (stop if no benefit at 3–6 months), or refer to vascular routinely for revascularisation."},
 {k:5,s:"A 74-year-old has foot pain at night relieved by hanging the leg out of bed, and a non-healing toe ulcer. What is the right referral?",o:["Urgent vascular referral: critical limb ischaemia","Routine vascular referral","Podiatry only","999"],e:"Step 5: rest pain, ulceration or gangrene means critical limb ischaemia, so refer urgently. The 6 Ps of an acutely ischaemic limb mean 999."}],
vte:[
 {k:1,s:"A 31-year-old has sharp chest pain after a cough. Pulse 80, SpO₂ 99%, no hormones, no leg swelling, no previous clot. Suspicion of PE is low. What next?",o:["Apply PERC: if all 8 criteria are absent, no tests for PE","D-dimer","Same-day CTPA","Start apixaban"],e:"Step 1: score the probability first. With low suspicion, PERC can exclude PE when all 8 criteria are absent."},
 {k:2,s:"A 52-year-old has a swollen, tender whole leg 2 weeks after a hip replacement. DVT Wells score is 3. What next?",o:["Proximal leg vein ultrasound within 4 hours","D-dimer and review in 2 days","Compression stockings","Aspirin"],e:"Step 2: DVT likely (Wells 2 or more), so arrange an ultrasound within 4 hours. If that's not possible, D-dimer and interim anticoagulation, then scan within 24 hours."},
 {k:3,s:"A 40-year-old has calf ache after a long run. DVT Wells score is 0. What is the right test?",o:["D-dimer with the result within 4 hours","Ultrasound within 4 hours","CTPA","No assessment needed"],e:"Step 3: DVT unlikely (Wells 1 or less), so D-dimer first. Negative excludes DVT; positive means an ultrasound."},
 {k:4,s:"A 35-year-old, 20 weeks pregnant, has a confirmed DVT. Which treatment?",o:["Weight-based LMWH","Apixaban","Rivaroxaban","Warfarin"],e:"Step 4: DOACs and warfarin are avoided in pregnancy. Use LMWH for the rest of pregnancy and at least 6 weeks after birth."},
 {k:5,s:"A 46-year-old had a DVT after a long plaster cast that has now come off. She is fully mobile. How long should anticoagulation last?",o:["3 months","6 weeks","12 months","Lifelong"],e:"Step 5: a provoked clot with the trigger gone is treated for 3 months. Unprovoked: consider continuing beyond 3 months."}],
rosacea:[
 {k:1,s:"A 42-year-old has facial flushing and redness after hot drinks and sun. She has been using hydrocortisone cream. What is the key advice?",o:["Avoid triggers, use daily SPF, and stop the facial steroid","Increase to a potent steroid","Start isotretinoin","Use an exfoliating scrub"],e:"Step 1: rosacea is a clinical diagnosis. Avoid triggers, use daily sun protection, and don't use topical steroids on the face: they worsen it."},
 {k:2,s:"A 48-year-old has central facial papules and pustules on a red background, with no comedones. Which first-line treatment?",o:["Topical ivermectin 1%","Topical clindamycin","Oral isotretinoin","Hydrocortisone 1%"],e:"Step 2: papules and pustules are treated first with topical ivermectin. Azelaic acid or metronidazole are alternatives."},
 {k:3,s:"After 8 weeks of ivermectin cream, a woman still has many inflamed papules. What can be added?",o:["Doxycycline or lymecycline","Prednisolone","Oral metronidazole","Brimonidine gel"],e:"Step 3: moderate to severe or poorly responding papulopustular rosacea: add an oral tetracycline (doxycycline or lymecycline)."},
 {k:4,s:"A 55-year-old's only complaint is persistent central facial redness with no spots. What could you offer?",o:["Brimonidine gel, with camouflage or laser as options","Doxycycline","Ivermectin cream","Clindamycin gel"],e:"Step 4: persistent erythema alone: brimonidine gel (or oxymetazoline), cosmetic camouflage, or referral for laser."},
 {k:5,s:"A woman with rosacea has a painful red eye, blurred vision and photophobia. What is the right action?",o:["Same-day ophthalmology","Lubricating drops and review in a month","Add doxycycline and review","Routine dermatology"],e:"Step 5: a painful eye or photophobia may be keratitis. Refer urgently to ophthalmology. Rhinophyma is referred for specialist treatment."}],
psoriasis:[
 {k:1,s:"A 39-year-old with plaque psoriasis mentions stiff, swollen fingers in the morning. What should you do at this review?",o:["Complete a PEST questionnaire and assess joints","Increase the steroid potency only","Reassure: unrelated","Check ASO titre"],e:"Step 1: assess severity, high-impact sites, mood and joints. Use PEST yearly to screen for psoriatic arthritis."},
 {k:2,s:"A 45-year-old has thick plaques on the elbows, knees and back. What is first-line topical treatment?",o:["Potent steroid plus vitamin D analogue, once daily for up to 4 weeks","Hydrocortisone 1% twice daily","Coal tar only","Very potent steroid indefinitely"],e:"Step 2: trunk and limbs: a potent corticosteroid once daily plus a vitamin D analogue once daily (applied at different times), for up to 4 weeks."},
 {k:3,s:"A 30-year-old has psoriasis in the groin and under the breasts. What is the right treatment?",o:["Mild or moderate steroid for up to 2 weeks","Potent steroid for 8 weeks","Calcipotriol alone for 12 weeks","Dithranol"],e:"Step 3: face and flexures: a mild or moderate potency steroid for up to 2 weeks. The skin is thin and absorbs more."},
 {k:4,s:"A 52-year-old has psoriasis over 15% of the body, uncontrolled despite topical treatment, affecting his work. What next?",o:["Refer to dermatology for phototherapy or systemic treatment","Very potent steroid all over","Oral prednisolone","Keep trying topicals for a year"],e:"Step 4: extensive (over 10% BSA) or uncontrolled psoriasis, or major impact on life: refer for phototherapy or systemic treatment."},
 {k:5,s:"A man with psoriasis is suddenly red over 90% of his skin, shivering and unwell. What is the right action?",o:["Same-day admission: erythrodermic psoriasis","Increase emollients and review in a week","Start methotrexate","Routine dermatology"],e:"Step 5: erythrodermic or generalised pustular psoriasis is an emergency. Refer the same day. A PEST score of 3 or more means rheumatology referral."}],
lichen:[
 {k:1,s:"A 68-year-old woman has a white, thickened vulval patch, and one area has become a firm, non-healing lump. What is essential?",o:["Biopsy anything atypical or suspicious","Clobetasol and review in a year","Topical antifungal","Reassure"],e:"Step 1: identify which lichen. Anything atypical, a lump or an ulcer needs a biopsy to exclude cancer."},
 {k:2,s:"A 40-year-old has an intensely itchy, thickened, lined patch on the back of her neck that she rubs when stressed. What is the treatment aim?",o:["Break the itch–scratch cycle; potent steroid","Oral antibiotics","Antifungal cream","Biopsy straight away"],e:"Step 2: lichen simplex is skin thickened by rubbing. Break the cycle (cover it, distraction, emollients) and use a potent topical steroid."},
 {k:3,s:"A 55-year-old has itchy, flat-topped purple papules on the wrists and white lace-like streaks inside his cheeks. He started a new medicine recently. What should you do?",o:["Potent steroid for the skin, and check his medicines","Oral antifungal","Biopsy the mouth today","Reassure: no treatment"],e:"Step 3: lichen planus. Use a potent topical steroid and check for drug causes. Erosive oral disease goes to oral medicine."},
 {k:4,s:"A 60-year-old is newly diagnosed with vulval lichen sclerosus. Which regimen is recommended?",o:["Clobetasol 0.05% daily for 4 weeks, alternate days for 4, then twice weekly for 4","Hydrocortisone 1% twice daily","Clobetasol for 1 week only","Oestrogen cream"],e:"Step 4: clobetasol propionate 0.05% daily, then alternate days, then twice weekly (4 weeks each), then as maintenance as needed."},
 {k:5,s:"A woman has had lichen sclerosus for 6 years, well controlled. What follow-up does she need?",o:["Lifelong follow-up, with urgent biopsy of any lump or ulcer","Discharge: it is controlled","Biopsy every year","Follow-up only if she has symptoms"],e:"Step 5: lichen sclerosus carries a small risk of squamous cell carcinoma. Follow up for life; any lump or ulcer needs an urgent biopsy."}],
scabies:[
 {k:1,s:"A 20-year-old student has an itch that is worst at night, with burrows between the fingers. His flatmate is itchy too. What is the diagnosis based on?",o:["Clinical features: night itch, burrows and itchy contacts","A skin scraping is required first","A blood test","Patch testing"],e:"Step 1: scabies is diagnosed clinically: nocturnal itch, burrows (finger webs, wrists) and itchy contacts."},
 {k:2,s:"How should permethrin 5% cream be used for an adult with scabies?",o:["Whole body, including scalp, face and ears; wash off after 8–12 hours; repeat after 7 days","Only on itchy areas, once","Face and scalp only","Daily for 2 weeks"],e:"Step 2: apply to the whole body, including the scalp, face, neck and ears and under the nails. Wash off after 8–12 hours and repeat after 7 days."},
 {k:3,s:"A mother is being treated for scabies. Her partner and two children have no itch. What should you advise?",o:["Treat all household and close contacts at the same time","Treat only if they develop itch","Treat the children only","Treat contacts 1 week later"],e:"Step 3: treat all close contacts at the same time, even without symptoms, to prevent re-infestation."},
 {k:4,s:"What should a family do with bedding and clothes on the day of treatment?",o:["Wash at 60°C, or seal unwashable items in a bag for 3 days","Throw them all away","No action needed","Spray with permethrin"],e:"Step 4: wash bedding, towels and clothes at 60°C. Seal items that can't be washed in a bag for 3 days (72 hours)."},
 {k:5,s:"Two weeks after correct treatment, a man is still itchy but has no new burrows. What do you advise?",o:["Itch for 2–6 weeks is expected: emollients and antihistamine","Repeat permethrin now","Start oral ivermectin","Refer to dermatology"],e:"Step 5: itch commonly lasts 2–6 weeks. Retreat only if new burrows appear. Crusted scabies needs same-day specialist advice."}],
acne:[
 {k:1,s:"A 16-year-old wants help with her acne and says she avoids school because of it. What should the first consultation include?",o:["Assess severity, scarring and mood, and give skin-care advice","Start isotretinoin","Prescribe antibiotics only","Advise a dairy-free diet"],e:"Step 1: assess severity, scarring, pigmentation and psychological impact, and give skin-care advice (non-comedogenic products, don't pick)."},
 {k:2,s:"A 17-year-old has mild to moderate acne with comedones and some papules. What is first line?",o:["A 12-week topical combination such as adapalene with benzoyl peroxide","Oral lymecycline alone","Topical antibiotic alone","Combined pill for everyone"],e:"Step 2: mild to moderate acne: a 12-week course of a fixed topical combination (e.g. adapalene with benzoyl peroxide)."},
 {k:3,s:"A 19-year-old has moderate to severe acne with many inflamed papules and pustules. What should be offered?",o:["A topical combination plus doxycycline or lymecycline","Oral antibiotic alone","Topical antibiotic alone","Oral steroids"],e:"Step 3: moderate to severe acne: topical combination plus an oral tetracycline. Never an oral antibiotic on its own, or with a topical antibiotic."},
 {k:4,s:"A 20-year-old has taken lymecycline with topical adapalene for 6 months, with good improvement. What now?",o:["Stop the antibiotic and continue topical maintenance","Continue the antibiotic indefinitely","Switch to a different antibiotic for 6 months","Stop all treatment"],e:"Step 4: review at 12 weeks. Oral antibiotics should not continue beyond 6 months; keep a topical retinoid for maintenance."},
 {k:5,s:"A 22-year-old has nodulocystic acne with early scarring. What is the right management?",o:["Refer to dermatology (for isotretinoin)","Another oral antibiotic","Topical treatment only","Reassure"],e:"Step 5: nodulocystic acne or scarring: refer to dermatology. Fever with ulcerated, bleeding nodules (acne fulminans) needs same-day referral."}],
eczema:[
 {k:1,s:"A 4-year-old's eczema has cleared after a flare. What advice about emollients?",o:["Continue emollients every day, all over, even when clear","Stop until the next flare","Use only on dry patches","Use only after bathing"],e:"Step 1: emollients every day, all over, in large amounts, even when the skin is clear. They are the foundation of treatment."},
 {k:2,s:"A 6-year-old has a moderate flare on the arms and legs. Which steroid?",o:["A moderate-potency steroid such as clobetasone butyrate","A very potent steroid","Hydrocortisone 1% only","Oral prednisolone"],e:"Step 2: match potency to severity and site: mild for the face, moderate or potent for the body in a moderate flare, for short courses."},
 {k:3,s:"A 9-year-old has 3 flares a month on the same patches behind the knees. What helps prevent flares?",o:["Weekend therapy: the steroid on 2 days a week at those sites","Daily steroid indefinitely","Oral antibiotics each month","Stop emollients"],e:"Step 3: frequent flares at the same sites: apply the topical steroid on 2 consecutive days a week (weekend therapy) to prevent them."},
 {k:4,s:"A 5-year-old has a small weeping, crusted patch within his eczema. He is well with no fever. What is the right approach?",o:["No routine antibiotic; treat the eczema and review","Oral flucloxacillin for everyone","Topical fusidic acid for 4 weeks","Same-day admission"],e:"Step 4: localised infection in a well child doesn't routinely need antibiotics. Widespread infection: oral flucloxacillin."},
 {k:5,s:"A 3-year-old with eczema has suddenly developed painful, punched-out erosions and fever. What should happen?",o:["Start oral aciclovir now and refer the same day","Flucloxacillin and review in 48 hours","Increase steroid potency","Routine dermatology"],e:"Step 5: eczema herpeticum is an emergency. Start aciclovir straight away and refer the same day."}],
contact:[
 {k:1,s:"A 34-year-old hairdresser has itchy, cracked hands. What is the most useful first step?",o:["A full exposure history: work, products, gloves, jewellery, hair dye","Start a potent steroid without questions","A skin biopsy","Antifungal cream"],e:"Step 1: the exposure history is key: occupation, products, gloves, jewellery and hair dye, and timing in relation to work."},
 {k:2,s:"A nurse has irritant dermatitis from frequent hand washing. What is the core advice?",o:["Avoid the irritant; soap substitute, emollients and protective gloves","Wash hands more often","Use alcohol gel only, without emollients","Stop working permanently"],e:"Step 2: avoid the cause as far as possible. Use a soap substitute, frequent emollients and appropriate gloves."},
 {k:3,s:"A woman has contact dermatitis on her eyelids and also on her palms. Which steroids?",o:["Mild on the eyelids; potent on the palms","Potent on both","Very potent on the eyelids","No steroid anywhere"],e:"Step 3: choose potency by site: mild on the face and eyelids, potent on the thick skin of the hands."},
 {k:4,s:"A 45-year-old's hand dermatitis persists despite avoiding irritants, and she suspects an allergy to rubber gloves. What is the next step?",o:["Refer for patch testing","Skin prick testing in the surgery","Blood IgE test","Change gloves and never review"],e:"Step 4: suspected allergic contact dermatitis or persistent dermatitis: refer to dermatology for patch testing."},
 {k:5,s:"A factory worker has dermatitis caused by a chemical used at work. Who reports it under RIDDOR?",o:["The employer, once there is a written diagnosis","The GP","The patient","Nobody: dermatitis isn't reportable"],e:"Step 5: occupational dermatitis: refer, and the employer reports it under RIDDOR when it's linked to work."}],
ie:[
 {k:1,s:"A 34-year-old who injects drugs has had fever and night sweats for 10 days. What diagnosis must you consider first?",o:["Infective endocarditis","Influenza","Glandular fever","Drug withdrawal"],e:"Step 1: fever with a murmur, a prosthetic valve, previous endocarditis or IV drug use: suspect endocarditis."},
 {k:2,s:"A 71-year-old with a mechanical mitral valve has a fever of 38.4°C for 5 days. He is stable. What should you do?",o:["Same-day admission without starting antibiotics","Amoxicillin and review in 48 hours","Blood cultures and review next week","Routine echo"],e:"Step 2: refer the same day (999 if septic). Don't give oral antibiotics first: they can make blood cultures negative."},
 {k:3,s:"In hospital, a man with suspected endocarditis has a normal transthoracic echo, but suspicion remains high. What next?",o:["Transoesophageal echo","Stop investigating","Exercise ECG","Chest X-ray only"],e:"Step 3: 3 sets of blood cultures, then TTE. If TTE is negative with high suspicion, or with a prosthetic valve, TOE comes next. The Duke criteria pull it together."},
 {k:4,s:"During IV treatment for endocarditis, a patient develops acute heart failure from severe aortic regurgitation. What is likely?",o:["Urgent cardiac surgery","Oral antibiotic step-down","Stop antibiotics","Diuretic only"],e:"Step 4: IV antibiotics for 4–6 weeks. Heart failure, uncontrolled infection or abscess, and preventing emboli are reasons for surgery."},
 {k:5,s:"A 77-year-old with a TAVI needs a tooth extraction. She is allergic to penicillin. What does current UK dental advice recommend?",o:["Clarithromycin or azithromycin 500 mg 30–60 minutes before","Clindamycin 600 mg","No prophylaxis","Amoxicillin 2 g"],e:"Step 5: high risk plus extraction: amoxicillin 2 g, or a macrolide if allergic. Moderate risk (native valve disease): no prophylaxis."}],
pericarditis:[
 {k:1,s:"A 24-year-old has sharp chest pain eased by leaning forward, a week after a cold. What ECG change supports pericarditis?",o:["Widespread saddle ST elevation with PR depression","ST elevation in one territory with reciprocal depression","Deep Q waves","Short PR with delta waves"],e:"Step 1: positional, pleuritic pain with widespread saddle ST elevation and PR depression suggests pericarditis."},
 {k:2,s:"A 30-year-old in your surgery has typical pericardial pain and ST elevation on ECG. BP and pulse are normal. What next?",o:["Same-day hospital assessment for troponin and echo","Ibuprofen and review in a week","Routine cardiology","Reassure"],e:"Step 2: in primary care, assess the same day: troponin and echo are needed to exclude MI and effusion. Tamponade is a 999 call."},
 {k:3,s:"A man with pericarditis takes apixaban for AF and has a temperature of 38.3°C. What is the right setting?",o:["Hospital admission","Outpatient NSAID and colchicine","GP review in 2 weeks","Stop apixaban and treat at home"],e:"Step 3: admit if fever, subacute onset, effusion, raised troponin, or anticoagulation. He has two."},
 {k:4,s:"A 40-year-old, 80 kg, has low-risk viral pericarditis. Which regimen?",o:["Ibuprofen with a PPI, plus colchicine 500 micrograms twice daily for 3 months","Prednisolone 40 mg","Colchicine alone for 2 weeks","Ibuprofen for 2 days"],e:"Step 4: an NSAID with gastroprotection (aspirin after MI) plus colchicine. 70 kg or more: twice daily. 3 months for a first episode, 6 if recurrent."},
 {k:5,s:"A runner with pericarditis feels better after 4 days and wants to resume training. What do you advise?",o:["No strenuous exercise until symptoms have gone and CRP is normal","Resume now","Rest for 1 day only","Exercise is unrelated"],e:"Step 5: avoid strenuous exercise until symptoms have resolved and CRP is normal. Review at a week with a CRP."}],
rheumatic:[
 {k:1,s:"An 11-year-old has migratory polyarthritis and erythema marginatum 3 weeks after a sore throat, with a raised ASO. Does this meet the Jones criteria?",o:["Yes: 2 major criteria with evidence of strep infection","No: needs 3 major","No: needs a positive throat swab now","Only if there is carditis"],e:"Step 1: evidence of group A strep plus 2 major, or 1 major and 2 minor criteria, makes the diagnosis."},
 {k:2,s:"A 9-year-old has suspected acute rheumatic fever. What should happen?",o:["Same-day paediatric assessment, including echo","Routine paediatric referral","Treat with ibuprofen and review in a month","Throat swab and wait"],e:"Step 2: same-day paediatric assessment. Everyone needs an echocardiogram, as carditis may be subclinical."},
 {k:3,s:"A child has confirmed acute rheumatic fever with painful joints. What is the first treatment?",o:["Phenoxymethylpenicillin for 10 days, plus NSAIDs for the arthritis","Prednisolone alone","Amoxicillin for 3 days","No antibiotics"],e:"Step 3: eradicate group A strep with 10 days of penicillin, and treat the arthritis with aspirin or NSAIDs."},
 {k:4,s:"A 13-year-old had rheumatic fever without carditis. When can secondary prophylaxis stop?",o:["5 years after the last attack or age 21, whichever is longer","Age 16","After 1 year","Never"],e:"Step 4: no carditis: 5 years or until 21. Carditis without valve disease: 10 years or 21. Lasting valve disease: 10 years or 40."},
 {k:5,s:"A 48-year-old with rheumatic mitral stenosis develops AF. Which anticoagulant?",o:["Warfarin","Apixaban","Edoxaban","Aspirin"],e:"Step 5: moderate to severe mitral stenosis with AF needs warfarin, not a DOAC. RHD is moderate risk: no routine dental prophylaxis."}],
htn:[{"k": 1, "s": "A 48-year-old has a clinic BP of 152/94 on two occasions. He feels well. What should happen before diagnosing hypertension?", "o": ["Offer ambulatory BP monitoring", "Start ramipril now", "Repeat clinic BP in a year", "Refer to cardiology"], "e": "Step 1: clinic BP 140/90 or more is confirmed with ABPM (or HBPM if ABPM is declined)."}, {"k": 2, "s": "A 52-year-old has confirmed stage 1 hypertension. Which set of tests does everyone need?", "o": ["Urine ACR and dipstick, HbA1c, U&E, lipids, fundoscopy, ECG and QRISK3", "Echo and renal ultrasound", "Plasma metanephrines", "Chest X-ray only"], "e": "Step 2: look for target organ damage and clues to secondary causes, and calculate cardiovascular risk."}, {"k": 3, "s": "A 64-year-old has a clinic BP of 188/116. She has no symptoms. Fundi, ECG and urine are normal. What next?", "o": ["Repeat clinic BP within 7 days", "Same-day admission", "Start two drugs today", "ABPM within 4 weeks"], "e": "Step 3: severe range without organ damage or symptoms: repeat within 7 days. Same day only with papilloedema, retinal haemorrhage or life-threatening symptoms."}, {"k": 4, "s": "A 47-year-old white man with type 2 diabetes has stage 1 hypertension. Which is first line?", "o": ["Ramipril", "Amlodipine", "Indapamide", "Bisoprolol"], "e": "Step 4: in type 2 diabetes an ACE inhibitor (or ARB) is first line at any age."}, {"k": 5, "s": "On amlodipine, ramipril and indapamide with confirmed adherence, home BP is 146/92. Potassium is 4.0. What next?", "o": ["Low-dose spironolactone", "Losartan", "Doxazosin first", "Furosemide"], "e": "Step 5: resistant hypertension with K⁺ 4.5 or less: add spironolactone. Never combine an ACE inhibitor with an ARB."}],
fh:[{"k": 1, "s": "A 34-year-old has total cholesterol 9.1 and lumps on both Achilles tendons. What should you suspect?", "o": ["Familial hypercholesterolaemia", "Hypothyroidism alone", "Gout", "Normal for age"], "e": "Step 1: very high cholesterol with tendon xanthomata in a young adult strongly suggests FH."}, {"k": 2, "s": "A 40-year-old has suspected FH. Should QRISK3 guide treatment?", "o": ["No: people with FH are already high risk; refer to the lipid service", "Yes, treat if QRISK3 is 10% or more", "Only after age 50", "Only if diabetic"], "e": "Step 2: don't use QRISK3 in FH. Confirm with two LDL tests, exclude secondary causes and refer."}, {"k": 3, "s": "A man with definite FH starts treatment. What is the target?", "o": ["At least a 50% fall in LDL from baseline", "A 40% fall in non-HDL", "LDL below 4.0", "Total cholesterol below 7.5"], "e": "Step 3: high-intensity statin (atorvastatin 80 mg) aiming for a 50% or greater LDL reduction."}, {"k": 4, "s": "A woman with FH on atorvastatin wants to try for a baby. What do you advise?", "o": ["Stop the statin 3 months before trying to conceive", "Continue the statin through pregnancy", "Switch to rosuvastatin", "Stop only when pregnant"], "e": "Step 4: statins are contraindicated in pregnancy. Stop 3 months before conception."}, {"k": 5, "s": "A 58-year-old with QRISK3 of 13% declines a statin after a full, informed discussion. What should you do?", "o": ["Respect and record her decision, support lifestyle change, offer to revisit", "Refer to cardiology to persuade her", "Prescribe it anyway", "Repeat the discussion every week"], "e": "Step 5: an informed decision by a competent adult is valid. Record it and keep the door open."}],
aaa:[{"k": 1, "s": "A 64-year-old man asks if he should be checked for an aneurysm. He has no symptoms. What applies?", "o": ["He'll be invited for an ultrasound in the year he turns 65", "Only women are screened", "Screening is at 50", "Only smokers are screened"], "e": "Step 1: the NHS AAA screening programme invites men in the year they turn 65."}, {"k": 2, "s": "Screening finds a 4.7 cm AAA in a man without symptoms. What follow-up?", "o": ["3-monthly ultrasound and vascular review within 12 weeks", "Annual ultrasound only", "Vascular within 2 weeks", "Discharge"], "e": "Step 2: 4.5–5.4 cm is a medium AAA: 3-monthly scans, vascular within 12 weeks."}, {"k": 3, "s": "An asymptomatic AAA measures 5.7 cm. What is the referral?", "o": ["Vascular: seen within 2 weeks", "Within 12 weeks", "999", "Repeat scan in 3 months"], "e": "Step 3: 5.5 cm or more (or growth over 1 cm a year) means vascular within 2 weeks."}, {"k": 4, "s": "A 73-year-old smoker has sudden left loin pain and looks pale; BP 92/60. No history of stones. What do you do?", "o": ["999: suspected ruptured AAA", "Diclofenac and a urine dip", "Ultrasound tomorrow", "Refer to urology"], "e": "Step 4: an older man with loin pain and low BP has a ruptured AAA until proven otherwise."}, {"k": 5, "s": "A man with a 4.0 cm AAA has a urinary infection. Which antibiotic should be avoided if possible?", "o": ["Ciprofloxacin", "Nitrofurantoin", "Trimethoprim", "Pivmecillinam"], "e": "Step 5: fluoroquinolones carry a small risk of aneurysm and dissection (MHRA); avoid if alternatives exist."}],
drive:[{"k": 1, "s": "A man had a successful PCI after an MI. He drives a lorry for work and a car at weekends. What do you establish first?", "o": ["Which licence group each rule applies to", "His QRISK3", "His insurance company", "Whether he has a fit note"], "e": "Step 1: the licence group decides the rule. Lorry: notify and at least 6 weeks off; car: 1 week, no notification."}, {"k": 2, "s": "A car driver had an NSTEMI treated medically without PCI. When can he drive?", "o": ["After 4 weeks; no need to notify", "After 1 week; notify", "After 6 months; notify", "Straight away"], "e": "Step 2: ACS without successful PCI: 4 weeks off for Group 1, no notification needed."}, {"k": 3, "s": "A car driver has a pacemaker fitted for complete heart block. What is the rule?", "o": ["1 week off and notify the DVLA", "No restriction", "6 months off", "4 weeks off, no need to notify"], "e": "Step 3: pacemaker implant: Group 1 stops for 1 week and must notify."}, {"k": 4, "s": "After unexplained syncope, a patient refuses to stop driving despite your advice and a discussion with family. What next?", "o": ["Tell him you'll inform the DVLA, then do so and confirm in writing", "Do nothing: it's confidential", "Report him to the police", "Discharge him from the practice"], "e": "Step 4: after explaining and persuading, disclosure to the DVLA medical adviser is justified in the public interest."}, {"k": 5, "s": "A warehouse worker is recovering well after a CABG. His job involves heavy lifting. What fit note?", "o": ["'May be fit for work' with amended duties and a phased return", "'Not fit' for 6 months", "No fit note can be given", "Sign him fit for normal duties"], "e": "Step 5: use 'may be fit' with practical adjustments; refer to cardiac rehab."}],
ecg:[{"k": 1, "s": "On a regular ECG there are 4 large squares between R waves. What is the heart rate?", "o": ["75 a minute", "60 a minute", "100 a minute", "150 a minute"], "e": "Step 1: rate = 300 ÷ large squares between R waves = 300 ÷ 4 = 75."}, {"k": 2, "s": "A 72-year-old's ECG shows an irregularly irregular rhythm with no P waves and narrow QRS complexes. What is it?", "o": ["Atrial fibrillation", "Atrial flutter", "Sinus arrhythmia", "Mobitz I"], "e": "Step 2: irregularly irregular without P waves is AF."}, {"k": 3, "s": "A 66-year-old with 30 minutes of chest pain has new left bundle branch block on ECG. What do you do?", "o": ["999: treat as ACS, aspirin 300 mg", "Routine echo", "Same-day troponin as an outpatient", "Repeat the ECG next week"], "e": "Step 3: new LBBB with chest pain is managed as an acute coronary syndrome."}, {"k": 4, "s": "A 58-year-old on ramipril and spironolactone has K⁺ 6.7 and peaked T waves. What is the action?", "o": ["Same-day emergency admission and stop the culprit drugs", "Repeat U&E in a week", "Stop spironolactone and review in a month", "Low-potassium diet only"], "e": "Step 4: hyperkalaemia with ECG changes, or K⁺ 6.5 or more, is an emergency."}, {"k": 5, "s": "A 70-year-old taking citalopram 40 mg is started on clarithromycin. What is the main ECG concern?", "o": ["QT prolongation and torsades de pointes", "Heart block", "ST elevation", "Atrial flutter"], "e": "Step 5: both drugs prolong the QT. Citalopram's maximum is 20 mg over 65."}],
brady:[{"k": 1, "s": "An 81-year-old started donepezil a month ago and now has falls. Pulse 46. ECG: sinus bradycardia. What is the likely cause?", "o": ["Donepezil", "Normal ageing", "Anxiety", "Dehydration"], "e": "Step 1: cholinesterase inhibitors raise vagal tone and cause bradycardia. Check the drug first."}, {"k": 2, "s": "An ECG shows the PR lengthening beat by beat until one P wave isn't conducted. What is it?", "o": ["Mobitz I (Wenckebach)", "Mobitz II", "Complete heart block", "First-degree block"], "e": "Step 2: progressive PR lengthening then a dropped beat is Wenckebach."}, {"k": 3, "s": "A 77-year-old has a pulse of 36, BP 78/50 and is drowsy. What do you do?", "o": ["999", "Same-day cardiology clinic", "Stop his bisoprolol and review tomorrow", "24-hour ECG"], "e": "Step 3: bradycardia with shock and reduced consciousness: adverse features, 999."}, {"k": 4, "s": "A well 70-year-old has Mobitz II on a routine ECG. What is the right urgency?", "o": ["Same-day hospital assessment", "Routine cardiology", "Reassure", "Repeat ECG in 6 months"], "e": "Step 4: Mobitz II carries a risk of asystole: same-day assessment, likely pacemaker."}, {"k": 5, "s": "A 68-year-old takes bisoprolol and has just been started on verapamil. What is the concern?", "o": ["Severe bradycardia, heart block or asystole", "QT prolongation", "Hyperkalaemia", "No interaction"], "e": "Step 5: never combine verapamil with a beta-blocker. Stop one of them."}],
tachy:[{"k": 1, "s": "A 23-year-old has palpitations that start and stop suddenly, regular at 180, and stop when she bears down. What is the likely rhythm?", "o": ["SVT", "Atrial fibrillation", "Ventricular tachycardia", "Sinus tachycardia"], "e": "Step 1: abrupt onset and offset, regular, terminated by vagal manoeuvres: SVT."}, {"k": 2, "s": "A 19-year-old footballer has palpitations during matches. His uncle died suddenly at 35. ECG is normal. What do you do?", "o": ["Urgent cardiology referral, and stop competitive sport meanwhile", "Reassure: normal ECG", "24-hour tape in 3 months", "Start bisoprolol"], "e": "Step 2: exertional palpitations and a family history of sudden death are red flags."}, {"k": 3, "s": "A 65-year-old with a previous MI has a regular broad-complex tachycardia at 170. BP 124/78, he feels well. What do you do?", "o": ["999: treat as VT", "Vagal manoeuvres", "Oral verapamil", "Routine cardiology"], "e": "Step 3: broad-complex tachycardia is VT until proven otherwise, even when stable."}, {"k": 4, "s": "A stable patient with SVT has asthma. Vagal manoeuvres failed. Which drug in hospital?", "o": ["Verapamil", "Adenosine", "Amiodarone", "Digoxin"], "e": "Step 4: adenosine can cause bronchospasm; verapamil is the alternative in asthma."}, {"k": 5, "s": "A 70-year-old has typical atrial flutter, CHA₂DS₂-VASc 3. What about stroke prevention?", "o": ["Anticoagulate as for AF, with a DOAC", "Aspirin", "None: flutter carries no stroke risk", "Only after ablation"], "e": "Step 5: flutter carries a stroke risk like AF: anticoagulate by CHA₂DS₂-VASc."}],
acs:[{"k": 1, "s": "A 79-year-old woman with diabetes has 2 hours of breathlessness and nausea but no chest pain. What must you consider?", "o": ["An atypical acute coronary syndrome", "Gastritis only", "Anxiety", "Viral illness"], "e": "Step 1: older people, people with diabetes and women often present without typical chest pain."}, {"k": 2, "s": "A 60-year-old has had central chest pain for 30 minutes. You have no ECG machine. What do you do?", "o": ["999 and aspirin 300 mg", "Arrange a same-day ECG elsewhere", "Same-day troponin as an outpatient", "GTN and review"], "e": "Step 2: pain now: 999, aspirin 300 mg; don't wait for an ECG."}, {"k": 3, "s": "A 55-year-old had 40 minutes of chest pain 2 days ago and is now well. What is the right urgency?", "o": ["Same-day hospital assessment", "Rapid-access chest pain clinic in 2 weeks", "Assess in primary care only", "999"], "e": "Step 3: pain 12–72 hours ago: same-day assessment for troponin and ECG."}, {"k": 4, "s": "A man is discharged after an NSTEMI on aspirin and ticagrelor. How long should ticagrelor continue?", "o": ["12 months", "1 month", "Lifelong", "3 years"], "e": "Step 4: DAPT for 12 months, then aspirin alone for life."}, {"k": 5, "s": "A car driver had a successful PCI after an MI, LVEF 50%. When can he drive?", "o": ["After 1 week, without notifying the DVLA", "After 4 weeks, notify the DVLA", "After 6 weeks", "Straight away"], "e": "Step 5: Group 1 after successful PCI with LVEF 40% or more: 1 week off, no notification."}],
arrest:[{"k": 1, "s": "A man collapses in the waiting room. He is unresponsive and making occasional noisy gasps. What do you do?", "o": ["Call 999 and start CPR", "Put him in the recovery position", "Check his glucose first", "Wait to see if he wakes"], "e": "Step 1: agonal gasps mean cardiac arrest, not breathing."}, {"k": 2, "s": "What is the correct compression technique for an adult?", "o": ["5–6 cm deep at 100–120 a minute, 30:2", "3–4 cm at 80 a minute, 15:2", "As deep as possible at 150 a minute", "5:1 ratio"], "e": "Step 2: 30 compressions to 2 breaths, 5–6 cm, 100–120 a minute."}, {"k": 3, "s": "The AED has just delivered a shock. What next?", "o": ["Restart CPR straight away for 2 minutes", "Check for a pulse", "Check the rhythm again", "Give rescue breaths only"], "e": "Step 3: resume compressions immediately after a shock, without a pulse check."}, {"k": 4, "s": "In VF arrest, when are adrenaline and amiodarone first given?", "o": ["After the third shock", "Before the first shock", "After the first shock", "Only if asystole develops"], "e": "Step 4: adrenaline 1 mg and amiodarone 300 mg after the third shock."}, {"k": 5, "s": "A woman on dialysis who missed two sessions arrests. Which reversible cause is most likely?", "o": ["Hyperkalaemia", "Tension pneumothorax", "Hypothermia", "Tamponade"], "e": "Step 5: missed dialysis suggests hyperkalaemia, one of the 4 Hs: treat with calcium and insulin–glucose."}],
hf:[{"k": 1, "s": "A 74-year-old has 3 months of exertional breathlessness and ankle swelling. What is the first test?", "o": ["NT-proBNP", "Echo straight away", "Chest CT", "Exercise ECG"], "e": "Step 1: NT-proBNP (with an ECG) decides referral urgency."}, {"k": 2, "s": "A man's NT-proBNP is 2,600 ng/L. What is the referral?", "o": ["Specialist assessment and echo within 2 weeks", "Within 6 weeks", "Repeat in 3 months", "No referral"], "e": "Step 2: over 2,000 ng/L: within 2 weeks."}, {"k": 3, "s": "A woman has HFrEF, EF 32%. She takes ramipril and bisoprolol. What does NICE (2025) recommend?", "o": ["Also offer an MRA and an SGLT2 inhibitor", "Add digoxin", "Add amlodipine", "Nothing more"], "e": "Step 3: offer all four pillars in HFrEF."}, {"k": 4, "s": "A man with HFrEF asks for something for knee pain. Which should he avoid?", "o": ["Ibuprofen", "Paracetamol", "Topical capsaicin", "Physiotherapy"], "e": "Step 4: NSAIDs cause fluid retention and kidney injury in heart failure."}, {"k": 5, "s": "A patient with heart failure has gained 2 kg in 3 days and is more breathless. What should they have been taught to do?", "o": ["Contact the heart failure team (often a planned diuretic increase)", "Wait for the next review", "Drink less and do nothing else", "Stop all their medicines"], "e": "Step 5: daily weights catch fluid early; a 1.5–2 kg gain in 2–3 days means call."}],
valve:[{"k": 1, "s": "An 82-year-old has an ejection systolic murmur radiating to the carotids, a slow-rising pulse and a quiet second sound. What is the lesion?", "o": ["Aortic stenosis", "Mitral regurgitation", "Aortic regurgitation", "Mitral stenosis"], "e": "Step 1: these are the classic signs of aortic stenosis."}, {"k": 2, "s": "A 78-year-old fainted while walking uphill. She has a systolic murmur. What is the referral?", "o": ["Specialist assessment with echo within 2 weeks", "Routine echo", "Reassure", "Falls clinic"], "e": "Step 2: systolic murmur with exertional syncope: within 2 weeks (NICE NG208)."}, {"k": 3, "s": "A 70-year-old has a murmur and new breathlessness on exertion. What do you offer?", "o": ["An echocardiogram", "No tests: murmurs are common", "CT coronary angiogram", "Exercise ECG"], "e": "Step 3: a murmur with symptoms or an abnormal ECG: offer an echo."}, {"k": 4, "s": "An echo shows a mildly leaky bicuspid aortic valve in a 32-year-old. What follow-up?", "o": ["Specialist follow-up, even though it's mild", "Discharge", "Repeat echo only if symptoms", "GP review every 10 years"], "e": "Step 4: bicuspid valves need specialist follow-up at any severity (risk of aortic dilatation)."}, {"k": 5, "s": "A man with a mechanical mitral valve asks to switch from warfarin to apixaban. What do you say?", "o": ["No: DOACs are contraindicated with mechanical valves", "Yes, at a reduced dose", "Yes, if his INR is unstable", "Only after 1 year"], "e": "Step 5: mechanical valves need warfarin; DOACs are contraindicated."}],
tia:[{"k": 1, "s": "A 70-year-old has had left arm weakness and slurred speech for 35 minutes and it's still present. What do you do?", "o": ["999: suspected stroke", "Aspirin 300 mg and TIA clinic within 24 hours", "Wait an hour to see if it settles", "Same-day GP review"], "e": "Step 1: symptoms still present means stroke until proven otherwise; time matters for thrombolysis."}, {"k": 2, "s": "A 66-year-old on insulin is found confused with right-sided weakness. What is the first check?", "o": ["Capillary glucose", "CT head", "ECG", "Urine dip"], "e": "Step 2: hypoglycaemia is a common, reversible stroke mimic."}, {"k": 3, "s": "A man had 15 minutes of word-finding difficulty yesterday and is now normal. He takes no anticoagulant. What is the plan?", "o": ["Aspirin 300 mg now and refer to be seen within 24 hours", "Calculate ABCD2 and refer within 7 days if low", "Routine neurology", "CT head next week"], "e": "Step 3: aspirin 300 mg and specialist assessment within 24 hours of onset; ABCD2 isn't used."}, {"k": 4, "s": "After a TIA, a woman is found to have atrial fibrillation. Imaging shows no bleed. What is the long-term antithrombotic?", "o": ["A DOAC such as apixaban", "Clopidogrel", "Aspirin and dipyridamole", "Aspirin alone"], "e": "Step 4: cardioembolic TIA with AF needs anticoagulation instead of antiplatelets."}, {"k": 5, "s": "A car driver had a single TIA 2 weeks ago and has fully recovered. Can he drive?", "o": ["Not until 1 month after the TIA; no need to notify the DVLA", "Yes, now", "After 1 year, notifying the DVLA", "After 3 months, notifying the DVLA"], "e": "Step 5: Group 1 after a single TIA: 1 month off, no notification if recovered."}],
device:[{"k": 1, "s": "A patient tells you she has 'a device' in her chest but isn't sure what it is. What is the most useful first step?", "o": ["Ask for her device card", "Order a chest X-ray", "Refer to cardiology routinely", "Do an ECG only"], "e": "Step 1: the device card names the device type, leads and implanting centre."}, {"k": 2, "s": "A man's pacemaker pocket is red, warm and discharging 6 weeks after implant. What do you do?", "o": ["Same-day referral to the device team; don't aspirate", "Oral flucloxacillin for a week", "Aspirate and send for culture", "Topical antibiotic"], "e": "Step 2: pocket infection usually needs removal of the whole system; never aspirate in primary care."}, {"k": 3, "s": "A woman with an ICD had one shock this morning and feels completely well. What do you advise?", "o": ["Contact the device clinic the same or next working day", "Call 999", "Ignore it", "Drive to the emergency department"], "e": "Step 3: one shock and well: device clinic. Two or more, or unwell: 999."}, {"k": 4, "s": "A man with a new pacemaker has persistent hiccups. What is the likely cause?", "o": ["Lead stimulating the diaphragm or phrenic nerve", "Reflux", "Low calcium", "Anxiety"], "e": "Step 4: hiccups or twitching suggest phrenic or diaphragm stimulation: device clinic to reprogram."}, {"k": 5, "s": "A family plans a cremation for a woman who had a pacemaker. What must happen?", "o": ["The pacemaker must be removed before cremation", "Nothing", "Only switch it off", "Only ICDs need removal"], "e": "Step 5: pacemakers and ICDs must be removed before cremation; they can explode."}],
angina:[{"k": 1, "s": "A 60-year-old has chest tightness when climbing stairs, relieved by 2 minutes of rest. Which classification?", "o": ["Typical angina", "Atypical angina", "Non-anginal pain", "Unstable angina"], "e": "Step 1: constricting pain, exertional, relieved by rest within 5 minutes: all three features."}, {"k": 2, "s": "A 57-year-old has atypical angina with a normal ECG. What is the first test?", "o": ["CT coronary angiography", "Exercise ECG", "Invasive angiography", "No test needed"], "e": "Step 2: CTCA for typical or atypical angina."}, {"k": 3, "s": "A man with angina has pain that continues 5 minutes after his second GTN spray. What should he do?", "o": ["Call 999", "Take a third spray and wait", "Take aspirin and see his GP tomorrow", "Lie down for an hour"], "e": "Step 3: persisting pain after two doses may be an ACS."}, {"k": 4, "s": "A woman on bisoprolol still has angina. Which drug would you add?", "o": ["Amlodipine", "Verapamil", "Diltiazem", "Digoxin"], "e": "Step 4: combine a beta-blocker with a dihydropyridine CCB such as amlodipine."}, {"k": 5, "s": "Angina persists despite maximum tolerated bisoprolol and amlodipine. What next?", "o": ["Refer to cardiology for revascularisation", "Add nicorandil and ivabradine", "Stop both drugs", "Accept the symptoms"], "e": "Step 5: not controlled on two anti-anginals: consider PCI or CABG."}],
veins:[{"k": 1, "s": "An 80-year-old's varicose vein bled heavily after a knock; pressure stopped it. What next?", "o": ["Refer to a vascular service immediately", "Compression stockings and review", "Routine referral", "Reassure"], "e": "Step 1: bleeding varicose veins are referred immediately (NICE CG168)."}, {"k": 2, "s": "A 52-year-old has varicose veins with brown pigmentation and itchy eczema on the lower leg. What do you do?", "o": ["Refer to a vascular service", "Hosiery only", "No referral: cosmetic", "Topical steroid and discharge"], "e": "Step 2: skin changes from chronic venous insufficiency are a referral criterion."}, {"k": 3, "s": "Duplex confirms truncal reflux in a woman with symptomatic varicose veins. What is offered first?", "o": ["Endothermal ablation", "Compression hosiery", "Surgical stripping", "Foam sclerotherapy"], "e": "Step 3: endothermal ablation is first line."}, {"k": 4, "s": "A venous leg ulcer has an ABPI of 0.9. What is the mainstay of treatment?", "o": ["Strong compression", "No compression", "Urgent vascular referral", "Oral antibiotics"], "e": "Step 4: ABPI 0.8–1.3: strong compression is safe and heals venous ulcers."}, {"k": 5, "s": "A swab from a clean-looking venous ulcer grows Staph aureus. The patient is well. What do you do?", "o": ["No antibiotic; continue compression", "Flucloxacillin for 7 days", "Topical antibiotic", "Repeat swab weekly"], "e": "Step 5: treat clinical infection, not colonisation."}],
consent:[{"k": 1, "s": "A surgeon mentions common risks but not a 1% risk of nerve damage that this keen guitarist would clearly care about. Which principle is breached?", "o": ["Material risk (Montgomery): the information wasn't sufficient", "Voluntariness", "Capacity", "Best interests"], "e": "Step 1: valid consent needs information about material risks: what this patient would reasonably want to know."}, {"k": 2, "s": "A 70-year-old with capacity declines a recommended operation; his family think he's being foolish. What applies?", "o": ["An unwise decision is not proof of incapacity: respect it", "Treat in his best interests", "Ask the family to consent", "Refer to the Court of Protection"], "e": "Step 2: principle 3 of the MCA; disagreement isn't incapacity."}, {"k": 3, "s": "A woman with dementia understands and remembers the information but can't weigh up the risks against the benefits because of her dementia. What is her capacity?", "o": ["She lacks capacity for this decision", "She has capacity because she understands", "Capacity can't be judged with dementia", "She needs a psychiatrist to decide"], "e": "Step 3: all four abilities are needed; an inability to use or weigh, caused by her dementia, means she lacks capacity for this decision."}, {"k": 4, "s": "A man lacking capacity has no LPA, no advance decision and no family or friends. He needs major surgery. Who must be involved?", "o": ["An IMCA", "A next of kin", "The police", "Nobody"], "e": "Step 4: an independent mental capacity advocate is instructed for serious medical treatment if there's no one appropriate to consult."}, {"k": 5, "s": "A 14-year-old requests contraception and won't tell her parents. What guides your decision?", "o": ["The Fraser guidelines", "She needs parental consent", "The Mental Capacity Act", "She must wait until 16"], "e": "Step 5: contraception for under-16s without parental involvement follows the Fraser guidelines; consider safeguarding."}],
rxsafe:[{"k": 1, "s": "A prescription for a 9-year-old omits the child's age. Why does it matter?", "o": ["Age is a legal requirement for children under 12", "Age is only needed for controlled drugs", "It doesn't matter if the weight is written", "Age is only needed over 65"], "e": "Step 1: the age must be written for under-12s, as doses depend on it."}, {"k": 2, "s": "A schedule 2 prescription reads 'morphine sulfate MR tablets, as directed, 56 tablets'. What's wrong?", "o": ["The dose and the total in words are missing", "Nothing: it's valid", "It should be on a repeat dispensing form", "It needs a Home Office licence"], "e": "Step 2: schedule 2 and 3 prescriptions must state the dose and the total quantity in words and figures."}, {"k": 3, "s": "A patient asks for 3 months of pregabalin on one prescription. What's the usual approach?", "o": ["Up to 30 days, unless clearly justified and recorded", "Fine: pregabalin isn't a controlled drug", "Up to 6 months on repeat dispensing", "Refer to a pain clinic first"], "e": "Step 3: pregabalin is schedule 3; good practice is no more than 30 days' supply."}, {"k": 4, "s": "Your partner asks you to prescribe zopiclone for jet lag. What should you do?", "o": ["Decline and suggest they see their own GP", "Prescribe 7 days and record it", "Write a private prescription", "Prescribe only 3 tablets"], "e": "Step 4: avoid prescribing for people close to you, especially controlled drugs."}, {"k": 5, "s": "A patient on a new ▼ medicine reports a mild headache. What's the reporting rule?", "o": ["Report it on a Yellow Card", "Only report serious reactions", "Report to the manufacturer only", "Don't report unless you're certain"], "e": "Step 5: report all suspected reactions to black triangle medicines."}],
rxinteract:[{"k": 1, "s": "A patient on warfarin starts rifampicin. What happens to the INR?", "o": ["It falls, because rifampicin is an enzyme inducer", "It rises sharply", "No change", "It becomes unreadable"], "e": "Step 1: inducers lower levels of other drugs, including warfarin."}, {"k": 2, "s": "A woman on the combined pill starts carbamazepine. What's the best contraception?", "o": ["A copper IUD or LNG-IUS", "The progestogen-only pill", "The implant", "Continue the pill with a shorter break"], "e": "Step 2: IUD, IUS or injection aren't affected by enzyme inducers."}, {"k": 3, "s": "A man on simvastatin needs clarithromycin. What should you do?", "o": ["Withhold simvastatin for the course", "Halve the simvastatin", "Check CK first", "No change"], "e": "Step 3: macrolides raise statin levels; withhold the statin."}, {"k": 4, "s": "A 30-year-old woman with new epilepsy: can the GP start valproate?", "o": ["No: valproate needs two specialists to agree under 55", "Yes, with a pregnancy test", "Yes, if she uses condoms", "Yes, at a low dose"], "e": "Step 4: new valproate under 55 needs two independent specialist opinions."}, {"k": 5, "s": "A woman on the combined pill starts tirzepatide. What advice?", "o": ["Add a barrier or non-oral method for 4 weeks after starting and each dose increase", "No change", "Stop the pill", "Take the pill twice daily"], "e": "Step 5: tirzepatide may reduce oral contraceptive effect."}],
rxmonitor:[{"k": 1, "s": "What must be checked before starting azathioprine?", "o": ["TPMT activity", "HLA-B*5801", "Lithium level", "Chest X-ray only"], "e": "Step 1: low TPMT means a high risk of marrow toxicity."}, {"k": 2, "s": "On methotrexate, ALT is 130 U/L. What should you do?", "o": ["Withhold and discuss with the specialist", "Continue and recheck in 3 months", "Double the folic acid", "Stop folic acid"], "e": "Step 2: ALT over 100 is a threshold to withhold."}, {"k": 3, "s": "A lithium level was taken 3 hours after the dose. How should it be interpreted?", "o": ["It can't be: repeat at 12 hours", "Halve it", "It's reliable", "Double it"], "e": "Step 3: lithium levels are taken 12 hours post-dose."}, {"k": 4, "s": "Creatinine rose 15% two weeks after starting ramipril. What next?", "o": ["Continue and recheck", "Stop ramipril", "Refer urgently", "Switch to an ARB"], "e": "Step 4: under 30% is expected."}, {"k": 5, "s": "When are antipsychotic physical health checks due after starting?", "o": ["12 weeks, 1 year, then annually", "Only at 5 years", "Weekly forever", "Only if symptomatic"], "e": "Step 5: 12 weeks, a year, then annually (weight weekly for 6 weeks)."}],
rxsidefx:[{"k": 1, "s": "A patient on lisinopril has a persistent dry cough. What's the best change?", "o": ["Switch to an ARB", "Add a diuretic", "Halve the dose", "Add codeine linctus"], "e": "Step 1: ARBs don't raise bradykinin."}, {"k": 2, "s": "Unwell on empagliflozin with glucose 10 mmol/L. What test is key?", "o": ["Blood ketones", "HbA1c", "Thyroid function", "Amylase"], "e": "Step 2: euglycaemic DKA."}, {"k": 3, "s": "Alendronate for 6 years and new groin pain. What should you arrange?", "o": ["X-rays of both femurs", "Dental review", "Calcium level only", "Bone scan for Paget's"], "e": "Step 3: atypical femoral fracture."}, {"k": 4, "s": "Sore throat and fever on carbimazole. What first?", "o": ["Urgent FBC and withhold carbimazole", "Penicillin V", "Thyroid function", "Reassure"], "e": "Step 4: agranulocytosis."}, {"k": 5, "s": "PSA is 3.0 on finasteride. How should you read it?", "o": ["As about 6.0", "As 1.5", "As 3.0", "It can't be read"], "e": "Step 5: double the PSA on 5-alpha reductase inhibitors."}],
rxamr:[{"k": 1, "s": "A man has a 4-day cough, is well, and asks for antibiotics. What's best?", "o": ["No antibiotic; explain it lasts about 3 weeks", "Amoxicillin for 5 days", "Clarithromycin", "Doxycycline immediately"], "e": "Step 1: acute cough is usually self-limiting."}, {"k": 2, "s": "Sore throat with FeverPAIN 5. What's appropriate?", "o": ["Immediate or back-up phenoxymethylpenicillin", "No antibiotic", "Amoxicillin", "Co-amoxiclav"], "e": "Step 2: FeverPAIN 4–5."}, {"k": 3, "s": "A 45-year-old man has dysuria and frequency. What treatment?", "o": ["7 days of nitrofurantoin or trimethoprim, with a culture", "3 days of nitrofurantoin", "Fosfomycin single dose", "No treatment"], "e": "Step 3: men need 7 days and a culture."}, {"k": 4, "s": "A catheterised 85-year-old's urine dipstick is positive; she's well. What next?", "o": ["Don't treat on the dipstick", "Start trimethoprim", "Change catheter and start antibiotics", "Admit"], "e": "Step 4: don't dipstick catheter urine or over-65s."}, {"k": 5, "s": "A child is bitten on the hand by a cat. What should you give?", "o": ["Co-amoxiclav prophylaxis", "Flucloxacillin", "Nothing", "Penicillin V"], "e": "Step 5: cat bites to the hand are high risk."}],
rxantidep:[{"k": 1, "s": "Depression 2 months after an MI. Which drug?", "o": ["Sertraline", "Amitriptyline", "Venlafaxine", "Lithium"], "e": "Step 1: sertraline in heart disease."}, {"k": 2, "s": "A 19-year-old starts sertraline. When to review?", "o": ["Within 1 week", "At 4 weeks", "At 3 months", "Only if worse"], "e": "Step 2: 1 week for 18–25s."}, {"k": 3, "s": "A patient on citalopram needs long-term naproxen. What should you add?", "o": ["A PPI", "Aspirin", "Tramadol", "Nothing"], "e": "Step 3: SSRI plus NSAID increases GI bleeding."}, {"k": 4, "s": "Agitation, sweating and ankle clonus a day after adding tramadol to sertraline. Diagnosis?", "o": ["Serotonin syndrome", "NMS", "Anxiety", "Opioid toxicity"], "e": "Step 4: hours of onset, clonus."}, {"k": 5, "s": "How should paroxetine be stopped?", "o": ["Gradual taper over weeks to months", "Stop today", "Switch straight to an MAOI", "Halve once and stop"], "e": "Step 5: paroxetine has marked discontinuation effects."}],
rxrenal:[{"k": 1, "s": "eGFR 26 on metformin. What should you do?", "o": ["Stop metformin", "Continue", "Halve the dose", "Switch to modified-release"], "e": "Step 1: stop under 30."}, {"k": 2, "s": "An 86-year-old weighing 44 kg needs apixaban. How should the dose be decided?", "o": ["Creatinine clearance", "eGFR", "Age alone", "BMI"], "e": "Step 2: Cockcroft–Gault for DOACs."}, {"k": 3, "s": "Gastroenteritis in a patient on ramipril and metformin. What advice?", "o": ["Pause both until eating and drinking for 24–48 hours", "Continue both", "Stop both permanently", "Double fluids only"], "e": "Step 3: sick day rules."}, {"k": 4, "s": "Cirrhosis and back pain. Which analgesic is preferred?", "o": ["Paracetamol at usual dose", "Naproxen", "Codeine", "Diclofenac"], "e": "Step 4: NSAIDs and opioids carry risks in liver disease."}, {"k": 5, "s": "An 82-year-old who falls takes zopiclone, doxazosin and amitriptyline. First step?", "o": ["Structured medication review to reduce falls-risk drugs", "Start fludrocortisone", "CT head", "Add a walking stick only"], "e": "Step 5: review falls-risk drugs."}],
rxpreg:[{"k": 1, "s": "A woman with type 1 diabetes plans pregnancy. What folic acid dose?", "o": ["5 mg daily", "400 micrograms", "None", "1 mg weekly"], "e": "Step 1: diabetes is high risk."}, {"k": 2, "s": "Positive pregnancy test on losartan. What next?", "o": ["Stop losartan and start labetalol", "Continue until 12 weeks", "Switch to ramipril", "Stop all BP treatment"], "e": "Step 2: stop ARBs within 2 days."}, {"k": 3, "s": "Newly pregnant on levothyroxine 75 micrograms. What advice?", "o": ["Increase by 25–50 micrograms and check TSH", "No change", "Stop it", "Halve it"], "e": "Step 3: increase at once."}, {"k": 4, "s": "UTI at 8 weeks of pregnancy. Which antibiotic is avoided?", "o": ["Trimethoprim", "Nitrofurantoin", "Cefalexin", "Amoxicillin if sensitive"], "e": "Step 4: folate antagonist in the first trimester."}, {"k": 5, "s": "A breastfeeding mother needs analgesia after a caesarean. Which is avoided?", "o": ["Codeine", "Paracetamol", "Ibuprofen", "None of these"], "e": "Step 5: codeine risks infant opioid toxicity."}],
rxcalc:[{"k": 1, "s": "How many mg are in 10 mL of lidocaine 2%?", "o": ["200 mg", "20 mg", "2 mg", "2,000 mg"], "e": "Step 1: 2% = 20 mg/mL × 10 mL."}, {"k": 2, "s": "IM adrenaline for anaphylaxis in a 4-year-old?", "o": ["150 micrograms (0.15 mL of 1:1,000)", "500 micrograms", "300 micrograms", "1 mg"], "e": "Step 2: 6 months to 6 years."}, {"k": 3, "s": "Oral morphine 90 mg/day to SC diamorphine over 24 hours?", "o": ["30 mg", "45 mg", "90 mg", "9 mg"], "e": "Step 3: divide by 3."}, {"k": 4, "s": "Breakthrough dose for MST 60 mg twice daily?", "o": ["20 mg immediate-release", "60 mg", "5 mg", "120 mg"], "e": "Step 4: 120 mg ÷ 6 = 20 mg."}, {"k": 5, "s": "Units in a 440 mL can of 5% lager?", "o": ["2.2 units", "4.4 units", "1.1 units", "22 units"], "e": "Step 5: 5 × 440 ÷ 1,000."}],
rxdeprescribe:[{"k": 1, "s": "When should medicines be reconciled after discharge?", "o": ["Within 1 week of receiving the information", "Within 3 months", "At the annual review", "Only if asked"], "e": "Step 1: NICE NG5."}, {"k": 2, "s": "A 72-year-old takes aspirin with no vascular disease. Advice?", "o": ["Stop it", "Continue lifelong", "Add a PPI", "Switch to clopidogrel"], "e": "Step 2: no benefit in primary prevention."}, {"k": 3, "s": "Five years of alendronate, low fracture risk now. What next?", "o": ["Consider a drug holiday and reassess", "Continue indefinitely", "Switch to denosumab", "Stop and never review"], "e": "Step 3: NOGG."}, {"k": 4, "s": "Temazepam nightly for 8 years; she wants to stop. How?", "o": ["Switch to diazepam and taper ~1/8 every 2 weeks", "Stop tonight", "Halve weekly", "Switch to zopiclone"], "e": "Step 4: slow taper."}, {"k": 5, "s": "A man skips tablets because he worries they harm his kidneys. What's best?", "o": ["Explore his beliefs and concerns", "Give a dosette box", "Increase the dose", "Discharge from follow-up"], "e": "Step 5: intentional non-adherence."}],
calc22:[{"k": 1, "s": "In a 2×2 table of a new test against a reference standard, what does cell b represent?", "o": ["False positives", "True positives", "False negatives", "True negatives"], "e": "Step 1: test positive, disease absent."}, {"k": 2, "s": "A table shows a = 45, b = 30, c = 5, d = 920. What is the sensitivity?", "o": ["90%", "60%", "96.8%", "99.5%"], "e": "Step 2: 45 ÷ 50."}, {"k": 3, "s": "Using a = 45, b = 30, c = 5, d = 920, what is the PPV?", "o": ["60%", "90%", "96.8%", "99.5%"], "e": "Step 3: 45 ÷ 75."}, {"k": 4, "s": "Prevalence 10%, sensitivity 80%, specificity 90%, in 1,000 people. How many false positives?", "o": ["90", "80", "20", "810"], "e": "Step 4: 10% of 900 healthy."}, {"k": 5, "s": "A test moves from a specialist clinic into general practice, where the disease is rarer. What happens?", "o": ["PPV falls, NPV rises", "Sensitivity falls", "Specificity rises", "PPV rises, NPV falls"], "e": "Step 5: prevalence changes predictive values only."}],
calclr:[{"k": 1, "s": "Sensitivity 90%, specificity 70%. What is the LR+?", "o": ["3", "1.29", "0.14", "9"], "e": "Step 1: 0.9 ÷ 0.3."}, {"k": 2, "s": "A probability of 25% equals what odds?", "o": ["0.33", "0.25", "3", "0.75"], "e": "Step 2: 0.25 ÷ 0.75."}, {"k": 3, "s": "Pre-test probability 50%, positive result with LR+ 9. Post-test probability?", "o": ["90%", "50%", "81%", "99%"], "e": "Step 3: odds 1 × 9 = 9 → 9 ÷ 10."}, {"k": 4, "s": "Which result best rules a diagnosis out?", "o": ["LR− of 0.05", "LR− of 0.5", "LR+ of 2", "LR of 1"], "e": "Step 4: under 0.1."}, {"k": 5, "s": "Pre-test 10%, LR+ 9. A colleague says the post-test probability is 90%. What's wrong?", "o": ["He multiplied the probability, not the odds: it's 50%", "Nothing: it's 90%", "LRs only apply to negative tests", "It should be 19%"], "e": "Step 5: convert to odds first."}],
calcrisk:[{"k": 1, "s": "In a trial, 30 of 200 controls and 20 of 200 treated patients had the outcome. What is the CER?", "o": ["15%", "10%", "5%", "30%"], "e": "Step 1: 30 ÷ 200."}, {"k": 2, "s": "CER 15%, EER 10%. What is the RRR?", "o": ["33%", "5%", "67%", "50%"], "e": "Step 2: 5 ÷ 15."}, {"k": 3, "s": "CER 15%, EER 10% over 3 years. NNT?", "o": ["20 for 3 years", "5 for 3 years", "10 for 3 years", "33 for 3 years"], "e": "Step 3: 1 ÷ 0.05."}, {"k": 4, "s": "Cases: 40 exposed, 60 not. Controls: 20 exposed, 80 not. Odds ratio?", "o": ["2.67", "2.0", "0.38", "1.5"], "e": "Step 4: (40 × 80) ÷ (60 × 20)."}, {"k": 5, "s": "RR 0.85 (95% CI 0.70 to 1.03). Interpretation?", "o": ["Not statistically significant", "Significant 15% reduction", "Significant increase", "Can't tell without a p-value"], "e": "Step 5: the CI includes 1."}],
calcdist:[{"k": 1, "s": "Values 3, 9, 4, 4, 20. What is the median?", "o": ["4", "8", "3", "9"], "e": "Step 1: order them: 3, 4, 4, 9, 20."}, {"k": 2, "s": "Mean 12, median 8, mode 6. What shape is the distribution?", "o": ["Positively skewed", "Negatively skewed", "Normal", "Bimodal"], "e": "Step 2: mean > median > mode."}, {"k": 3, "s": "Mean 100, SD 10, normal. What proportion lie above 120?", "o": ["2.5%", "5%", "16%", "0.15%"], "e": "Step 3: above mean + 2 SD."}, {"k": 4, "s": "SD 15, n = 25. Standard error of the mean?", "o": ["3", "0.6", "15", "5"], "e": "Step 4: 15 ÷ 5."}, {"k": 5, "s": "Admissions fall from 50 to 40. Percentage change?", "o": ["−20%", "−25%", "−10%", "−80%"], "e": "Step 5: −10 ÷ 50."}],
calcdose:[{"k": 1, "s": "How many mg of lidocaine are in 10 mL of 1%?", "o": ["100 mg", "10 mg", "1,000 mg", "1 mg"], "e": "Step 1: 10 mg/mL × 10."}, {"k": 2, "s": "A 20 kg child needs 15 mg/kg paracetamol; 250 mg/5 mL suspension. Volume?", "o": ["6 mL", "3 mL", "12 mL", "1.2 mL"], "e": "Step 2: 300 mg ÷ 50 mg/mL."}, {"k": 3, "s": "Amoxicillin 500 mg TDS for 7 days as 250 mg/5 mL. Total volume?", "o": ["210 mL", "105 mL", "70 mL", "420 mL"], "e": "Step 3: 10 mL × 3 × 7."}, {"k": 4, "s": "An 8-year-old has anaphylaxis. IM adrenaline 1 in 1,000?", "o": ["300 micrograms (0.3 mL)", "150 micrograms (0.15 mL)", "500 micrograms (0.5 mL)", "300 micrograms (3 mL)"], "e": "Step 4: 6 to 12 years."}, {"k": 5, "s": "Which is the safest way to write this dose?", "o": ["Levothyroxine 50 micrograms", "Levothyroxine 50 mcg", "Levothyroxine .05 mg", "Levothyroxine 50.0 micrograms"], "e": "Step 5: in full, no trailing or leading decimal traps."}],
calcopioid:[{"k": 1, "s": "A patient takes morphine MR 30 mg twice daily. What figure do you convert from?", "o": ["60 mg oral morphine a day", "30 mg", "15 mg", "120 mg"], "e": "Step 1: the 24-hour total."}, {"k": 2, "s": "Oral morphine 120 mg a day → SC diamorphine over 24 hours?", "o": ["40 mg", "60 mg", "120 mg", "20 mg"], "e": "Step 2: divide by 3."}, {"k": 3, "s": "A fentanyl 25 micrograms/hour patch ≈ what oral morphine a day?", "o": ["60 mg", "25 mg", "250 mg", "12 mg"], "e": "Step 3: 12 ≈ 30, so 25 ≈ 60."}, {"k": 4, "s": "Morphine MR 60 mg twice daily. Breakthrough dose?", "o": ["20 mg", "60 mg", "120 mg", "5 mg"], "e": "Step 4: 120 ÷ 6."}, {"k": 5, "s": "Prednisolone 40 mg ≈ which dexamethasone dose?", "o": ["6 mg", "40 mg", "0.75 mg", "160 mg"], "e": "Step 5: 40 ÷ 5 × 0.75."}],
calckidney:[{"k": 1, "s": "Man, 80, 60 kg, creatinine 120. Creatinine clearance?", "o": ["about 37 mL/min", "about 30 mL/min", "about 60 mL/min", "about 50 mL/min"], "e": "Step 1: 60 × 60 × 1.23 ÷ 120."}, {"k": 2, "s": "A woman is 5 ft 4 in and weighs 110 kg. Which weight for Cockcroft–Gault?", "o": ["About 55 kg (ideal body weight)", "110 kg", "80 kg", "45.5 kg"], "e": "Step 2: 45.5 + 2.3 × 4."}, {"k": 3, "s": "eGFR 41, ACR 18. Category?", "o": ["G3b A2", "G3a A2", "G3b A3", "G4 A2"], "e": "Step 3: 30–44; 3–30."}, {"k": 4, "s": "Baseline creatinine 75, now 240 after sepsis. AKI stage?", "o": ["Stage 3", "Stage 2", "Stage 1", "Not AKI"], "e": "Step 4: 3.2 × baseline."}, {"k": 5, "s": "Creatinine 90 → 108 two weeks after starting losartan. Action?", "o": ["Continue and recheck", "Stop losartan", "Switch to ramipril", "Admit"], "e": "Step 5: a 20% rise."}],
calccv:[{"k": 1, "s": "Clinic 152/94; home average 141/88. Diagnosis?", "o": ["Stage 1 hypertension", "Stage 2 hypertension", "Normal", "Severe hypertension"], "e": "Step 1: home 135/85 to 149/94."}, {"k": 2, "s": "An 84-year-old's clinic BP target?", "o": ["Under 150/90", "Under 140/90", "Under 130/80", "Under 160/100"], "e": "Step 2: 80 and over."}, {"k": 3, "s": "A 66-year-old man with AF and heart failure. CHA₂DS₂-VASc?", "o": ["2", "1", "3", "4"], "e": "Step 3: age 65–74 1 + CHF 1."}, {"k": 4, "s": "Arms 150 and 146; ankle pressures 70 and 66. ABPI?", "o": ["0.47", "0.44", "0.48", "2.14"], "e": "Step 4: 70 ÷ 150 = 0.47: urgent referral."}, {"k": 5, "s": "Regular rhythm, 4 large squares between R waves. Rate?", "o": ["75", "60", "100", "40"], "e": "Step 5: 300 ÷ 4."}],
calclife:[{"k": 1, "s": "Units in two 440 mL cans of 5% lager?", "o": ["4.4", "2.2", "10", "44"], "e": "Step 1: 5 × 880 ÷ 1,000."}, {"k": 2, "s": "AUDIT score 22. Classification?", "o": ["Possible dependence", "Higher risk", "Increasing risk", "Lower risk"], "e": "Step 2: 20 or more."}, {"k": 3, "s": "Ten cigarettes a day for 30 years. Pack-years?", "o": ["15", "30", "300", "60"], "e": "Step 3: 0.5 × 30."}, {"k": 4, "s": "A Chinese woman, 64 kg, 1.60 m. BMI and category?", "o": ["25: overweight", "25: healthy weight", "40: obesity", "25: obesity"], "e": "Step 4: 64 ÷ 2.56; overweight from 23."}, {"k": 5, "s": "Waist 102 cm, height 170 cm. Ratio and meaning?", "o": ["0.6: high risk", "0.6: increased risk", "1.67: high risk", "0.5: healthy"], "e": "Step 5: 102 ÷ 170."}],
calcscores:[{"k": 1, "s": "Calf swelling 3 cm, previous DVT; no alternative more likely. Wells DVT?", "o": ["2: likely, ultrasound", "0: unlikely, D-dimer", "2: unlikely, D-dimer", "4: likely, ultrasound"], "e": "Step 1: 1 + 1."}, {"k": 2, "s": "A 70-year-old, RR 24, BP 85/55, alert. CRB65?", "o": ["2: consider hospital", "1: home", "3: admit", "3: consider hospital"], "e": "Step 2: age 1 + BP 1."}, {"k": 3, "s": "PHQ-9 of 17. NICE category?", "o": ["More severe", "Less severe", "Severe (20+)", "Mild"], "e": "Step 3: 16 or more."}, {"k": 4, "s": "A 45-year-old with type 1 diabetes for 20 years. Use QRISK3?", "o": ["No: offer a statin on other criteria", "Yes: treat if 10%+", "Yes: treat if 20%+", "No: statins aren't indicated"], "e": "Step 4: QRISK3 isn't for type 1 diabetes."}, {"k": 5, "s": "A 70-year-old woman with a recent vertebral fragility fracture. Next step?", "o": ["DXA without a risk tool first", "FRAX, then DXA if 10%+", "No action", "Repeat FRAX in 2 years"], "e": "Step 5: straight to DXA (NG259)."}],
calcdates:[{"k": 1, "s": "LMP 5 January 2027, 28-day cycle. Due date?", "o": ["12 October 2027", "5 October 2027", "12 September 2027", "19 October 2027"], "e": "Step 1: +1 year −3 months +7 days."}, {"k": 2, "s": "Unprotected sex 100 hours ago; IUD declined. Which oral EC?", "o": ["Ulipristal 30 mg", "Levonorgestrel 1.5 mg", "Levonorgestrel 3 mg", "None"], "e": "Step 2: over 72 hours."}, {"k": 3, "s": "Implant fitted on day 15 of the cycle. Extra precautions?", "o": ["7 days", "2 days", "None", "21 days"], "e": "Step 3: implant 7 days."}, {"k": 4, "s": "Which vaccines are due at 16 weeks?", "o": ["6-in-1 and PCV", "6-in-1, MenB, rotavirus", "MMRV and PCV", "MenB only"], "e": "Step 4: PCV moved to 16 weeks in 2025."}, {"k": 5, "s": "A man has a pacemaker fitted. How long off driving his car?", "o": ["1 week", "1 month", "6 months", "None"], "e": "Step 5: and tell the DVLA."}],
dsteroids:[{"k": 1, "s": "Which topical corticosteroid is classed as potent?", "o": ["Betamethasone valerate 0.1%", "Hydrocortisone 1%", "Clobetasone butyrate 0.05%", "Clobetasol propionate 0.05%"], "e": "Step 1: Betamethasone valerate 0.1% (Betnovate) and mometasone 0.1% are potent."}, {"k": 2, "s": "A 30-year-old has a flare of eczema on her eyelids. Which is the most appropriate topical steroid?", "o": ["Hydrocortisone 1% for up to a week", "Clobetasol propionate 0.05%", "Betamethasone valerate 0.1%", "Mometasone 0.1% for 4 weeks"], "e": "Step 2: Thin facial skin needs a mild steroid, briefly."}, {"k": 3, "s": "How much ointment is one fingertip unit?", "o": ["About 0.5 g", "About 0.1 g", "About 1 g", "About 2 g"], "e": "Step 3: One fingertip unit is about 0.5 g and covers an area about the size of two flat adult hands."}, {"k": 4, "s": "A man with eczema smokes and uses paraffin-free emollients. What is the correct safety advice?", "o": ["All emollients soaked into clothing can increase fire risk", "Paraffin-free emollients carry no fire risk", "Only ointments over 50% paraffin are a risk", "Fire risk only applies in hospital"], "e": "Step 4: MHRA (2020): the fire risk applies to all emollients, including paraffin-free ones, once they've soaked into fabric."}, {"k": 5, "s": "A 25-year-old has used a potent steroid on her face daily for 8 months. Since stopping, she has spreading redness and burning beyond the original area. What is the most likely diagnosis?", "o": ["Topical steroid withdrawal reaction", "Rosacea", "Contact allergy to the emollient", "Flare of the original eczema"], "e": "Step 5: MHRA (2021) describes topical steroid withdrawal after long-term inappropriate use: redness extending beyond the treated area, burning or stinging, after stopping."}],
dmelanoma:[{"k": 1, "s": "A 45-year-old has a mole on her back that has grown and become irregular in shape over 3 months. It's 5 mm across with no itch or bleeding. What is her weighted 7-point checklist score?", "o": ["4", "2", "3", "5"], "e": "Step 1: Change in size 2 + irregular shape 2 = 4."}, {"k": 2, "s": "What weighted 7-point checklist score should prompt a suspected cancer pathway referral?", "o": ["3 or more", "1 or more", "2 or more", "4 or more"], "e": "Step 2: NICE NG12: refer a suspicious pigmented lesion with a weighted 7-point checklist score of 3 or more."}, {"k": 3, "s": "A 70-year-old has a 6 mm firm, pink, raised nodule on his forearm that has grown over 6 weeks and bleeds. It isn't pigmented. What is the most appropriate action?", "o": ["Consider a suspected cancer pathway referral for possible nodular melanoma", "Reassure: melanoma is pigmented", "Cryotherapy", "Routine referral"], "e": "Step 3: Nodular and amelanotic melanomas may be pink, raised, firm and growing (EFG)."}, {"k": 4, "s": "A GP thinks a pigmented lesion could be melanoma. What should they avoid doing?", "o": ["Excising the lesion in the surgery", "Photographing the lesion", "Referring on the suspected cancer pathway", "Examining the regional nodes"], "e": "Step 4: NICE NG14: suspected melanoma shouldn't be excised in primary care; the specialist team removes it with planned margins."}, {"k": 5, "s": "A melanoma has been excised by the specialist team. What is the most important prognostic factor reported on histology?", "o": ["Breslow thickness", "Diameter of the lesion", "Colour of the lesion", "Patient's age"], "e": "Step 5: Breslow thickness (depth of invasion in mm) is the main prognostic factor and guides staging and sentinel node biopsy."}],
dbccscc:[{"k": 1, "s": "A 68-year-old has a 7 mm pearly papule with a rolled edge and telangiectasia on his upper back, present for a year. What is the most appropriate referral?", "o": ["Routine referral", "Suspected cancer pathway referral", "Emergency referral", "No referral: treat with cryotherapy"], "e": "Step 1: This is a BCC on a low-risk site."}, {"k": 2, "s": "A 74-year-old farmer has a tender, crusted nodule on his ear that has grown over 8 weeks. What is the most likely diagnosis?", "o": ["Squamous cell carcinoma", "Basal cell carcinoma", "Actinic keratosis", "Seborrhoeic keratosis"], "e": "Step 2: A tender, keratotic, rapidly growing lesion on a sun-exposed site suggests SCC; the ear carries a higher risk of spread."}, {"k": 3, "s": "For the man above, what is the most appropriate action?", "o": ["Consider a suspected cancer pathway referral", "Routine referral", "Topical 5-fluorouracil", "Cryotherapy"], "e": "Step 3: NICE NG12: consider a suspected cancer pathway referral for a lesion suggesting SCC."}, {"k": 4, "s": "A man using 5-fluorouracil cream for actinic keratoses phones on day 10: the treated areas are red, crusted and sore. What is the most appropriate advice?", "o": ["This is the expected reaction; continue if tolerable", "Stop: this is an allergy", "Start oral antibiotics", "Apply a potent steroid and continue"], "e": "Step 4: A red, crusting, sore reaction is expected with 5-FU."}, {"k": 5, "s": "Which patient has the highest risk of cutaneous SCC?", "o": ["A 55-year-old kidney transplant recipient", "A 30-year-old with acne", "A 60-year-old with psoriasis on methotrexate for 1 month", "A 45-year-old office worker"], "e": "Step 5: Organ transplant recipients on long-term immunosuppression have a greatly increased SCC risk and need regular skin checks."}],
dbenign:[{"k": 1, "s": "A 72-year-old has several warty, greasy-looking brown plaques on his back that look 'stuck on'. What is the most likely diagnosis?", "o": ["Seborrhoeic keratoses", "Actinic keratoses", "Melanoma", "Viral warts"], "e": "Step 1: Seborrhoeic keratoses are common, warty, 'stuck-on' lesions in older adults."}, {"k": 2, "s": "A 45-year-old has a soft lump on his thigh that has grown from 3 to 6 cm over 4 months. What does NICE recommend?", "o": ["Urgent direct-access ultrasound within 2 weeks", "Reassure: it's a lipoma", "Routine referral", "Review in 6 months"], "e": "Step 2: NICE NG12: an unexplained soft tissue lump increasing in size needs an urgent ultrasound to look for sarcoma."}, {"k": 3, "s": "A pregnant woman has a red lesion on her lip that grew over 2 weeks and bleeds easily when touched. What is the most likely diagnosis?", "o": ["Pyogenic granuloma", "Cherry angioma", "Herpes labialis", "Basal cell carcinoma"], "e": "Step 3: Pyogenic granuloma grows rapidly, bleeds easily, and is common in pregnancy and on fingers and lips."}, {"k": 4, "s": "A man has a red, tender, fluctuant swelling arising from a known epidermoid cyst on his back. There's no spreading redness. What is the most appropriate management?", "o": ["Incision and drainage; consider excision later when settled", "Immediate excision of the whole cyst", "Oral flucloxacillin for 14 days", "Cryotherapy"], "e": "Step 4: Drain a fluctuant inflamed cyst; excise later when quiet."}, {"k": 5, "s": "A woman asks for removal of several seborrhoeic keratoses because she doesn't like how they look. They cause no symptoms. What is the most appropriate response?", "o": ["Explain that cosmetic removal isn't funded on the NHS", "Refer urgently to dermatology", "Book minor surgery to excise them", "Prescribe 5-fluorouracil cream"], "e": "Step 5: Benign lesions are removed on the NHS only for symptoms, diagnostic doubt or significant disfigurement."}],
dbacterial:[{"k": 1, "s": "A 5-year-old has a small patch of golden-crusted lesions next to her nose. She's well. What does NICE recommend first?", "o": ["Hydrogen peroxide 1% cream for 5 days", "Fusidic acid 2% cream", "Oral flucloxacillin", "Mupirocin 2% ointment"], "e": "Step 1: NICE NG153: for localised non-bullous impetigo in a well person, consider hydrogen peroxide 1% cream first."}, {"k": 2, "s": "When can a child with impetigo return to school?", "o": ["When lesions are crusted and healed, or 48 hours after starting antibiotics", "Immediately", "After 7 days of treatment", "After a negative swab"], "e": "Step 2: Exclusion until the lesions have crusted and healed, or 48 hours after antibiotics are started."}, {"k": 3, "s": "A 55-year-old has a hot, red, swollen, tender left shin with a spreading edge. He's well, with no comorbidities. What is the most appropriate treatment?", "o": ["Oral flucloxacillin for 5–7 days", "IV benzylpenicillin in hospital", "Oral co-amoxiclav for 14 days", "Topical fusidic acid"], "e": "Step 3: Eron class I cellulitis: oral flucloxacillin 500 mg to 1 g four times daily for 5–7 days (NICE NG141)."}, {"k": 4, "s": "A 40-year-old with diabetes has a small red area on his thigh but severe pain, fever and a heart rate of 120. Within hours the skin is dusky. What is the most appropriate action?", "o": ["Emergency admission for suspected necrotising fasciitis", "Oral flucloxacillin and review in 48 hours", "Mark the edge and review tomorrow", "Oral co-amoxiclav"], "e": "Step 4: Pain out of proportion, systemic toxicity and rapid change suggest necrotising fasciitis: a surgical emergency."}, {"k": 5, "s": "A woman has been bitten on the hand by a cat, breaking the skin. What is the most appropriate antibiotic?", "o": ["Co-amoxiclav prophylaxis for 3 days", "No antibiotic unless infection develops", "Flucloxacillin", "Clarithromycin"], "e": "Step 5: NICE NG184: offer co-amoxiclav prophylaxis for cat bites that have broken the skin."}],
dfungal:[{"k": 1, "s": "A 28-year-old has an itchy, annular plaque on his forearm with a scaly raised edge and central clearing. His cat has bald patches. What is the most appropriate first-line treatment?", "o": ["Topical terbinafine 1% cream", "Oral terbinafine for 3 months", "Topical hydrocortisone 1%", "Oral griseofulvin"], "e": "Step 1: Localised tinea corporis is treated topically (terbinafine or an imidazole)."}, {"k": 2, "s": "A 7-year-old has scaly patches of hair loss with broken hairs on her scalp. What is the most appropriate management?", "o": ["Scalp samples, then an oral antifungal with specialist advice", "Topical clotrimazole", "Ketoconazole shampoo alone", "Potent topical steroid"], "e": "Step 2: Tinea capitis needs oral treatment; topical treatment alone doesn't penetrate the hair follicle."}, {"k": 3, "s": "A 60-year-old has a thick, yellow, crumbly big toenail. What should be done before starting oral terbinafine?", "o": ["Send nail clippings for microscopy and culture", "Nothing: diagnosis is clinical", "Check thyroid function", "Arrange an X-ray"], "e": "Step 3: Only about half of dystrophic nails are fungal."}, {"k": 4, "s": "Fungal infection of a toenail is confirmed. What is the usual length of oral terbinafine treatment?", "o": ["3 to 6 months", "1 week", "2 weeks", "6 weeks"], "e": "Step 4: Toenails need 3–6 months of terbinafine 250 mg daily; fingernails 6 weeks to 3 months."}, {"k": 5, "s": "An 82-year-old on warfarin has oral thrush after antibiotics. Which treatment should be avoided?", "o": ["Miconazole oral gel", "Nystatin oral suspension", "Good denture hygiene", "Fluconazole with INR monitoring"], "e": "Step 5: Miconazole (including oral gel) markedly raises INR with warfarin; nystatin is an alternative."}],
dviral:[{"k": 1, "s": "A 62-year-old has a painful band of grouped vesicles on the right side of his chest, which appeared 2 days ago. What is the most appropriate management?", "o": ["Oral aciclovir 800 mg five times daily for 7 days", "No treatment: truncal shingles in adults doesn't need antivirals", "Topical aciclovir cream", "Oral prednisolone alone"], "e": "Step 1: Within 72 hours and aged 50 or over: offer an oral antiviral."}, {"k": 2, "s": "A 70-year-old has shingles on her forehead with vesicles on the tip of her nose. What is the most appropriate action?", "o": ["Start an antiviral and arrange same-day ophthalmology", "Antiviral and routine eye check in 2 weeks", "Topical steroid eye drops", "Reassure: the nose isn't the eye"], "e": "Step 2: Hutchinson's sign (nasociliary branch) predicts eye involvement: same-day ophthalmology."}, {"k": 3, "s": "A 4-year-old has several pearly papules with a central dimple on his trunk. His mother asks if he can go to nursery and swimming. What is the correct advice?", "o": ["He can attend both; the lesions usually clear within 18 months", "Exclude until lesions resolve", "Exclude from swimming only", "He needs cryotherapy before attending"], "e": "Step 3: Molluscum is self-limiting, and there's no need to exclude from school or swimming."}, {"k": 4, "s": "A 30-week pregnant woman who has never had chickenpox had close contact with a child with chickenpox 3 days ago. Her VZV IgG is negative. What should be offered?", "o": ["Oral aciclovir or valaciclovir from day 7 to day 14 after exposure", "VZIG immediately", "Varicella vaccine now", "No action unless a rash develops"], "e": "Step 4: UKHSA (2024): oral antivirals are the post-exposure prophylaxis of choice for susceptible pregnant women at any stage; VZIG is reserved for neonates."}, {"k": 5, "s": "A man has pain in the area of a shingles rash 5 months after it healed. Which treatment is recommended first line?", "o": ["Amitriptyline, duloxetine, gabapentin or pregabalin", "Oral aciclovir", "Long-term codeine", "Oral prednisolone"], "e": "Step 5: NICE CG173: offer one of these for neuropathic pain such as postherpetic neuralgia; capsaicin or lidocaine plasters for localised pain."}],
durticaria:[{"k": 1, "s": "A 35-year-old has had itchy wheals on most days for 3 months. Each wheal lasts a few hours. There's no obvious trigger. What is the diagnosis?", "o": ["Chronic spontaneous urticaria", "Acute urticaria", "Urticarial vasculitis", "Hereditary angioedema"], "e": "Step 1: Wheals on most days for 6 weeks or more without an external cause."}, {"k": 2, "s": "For the woman above, cetirizine 10 mg daily taken regularly for 4 weeks hasn't controlled her symptoms. What is the next step?", "o": ["Increase cetirizine up to four times the standard dose", "Add a sedating antihistamine at night long term", "Start a 3-month prednisolone course", "Order an IgE allergy panel"], "e": "Step 2: Up-dose the non-sedating antihistamine up to four times the licensed dose before specialist referral."}, {"k": 3, "s": "Which investigations are usually appropriate in chronic spontaneous urticaria?", "o": ["FBC and CRP or ESR only, if any", "Specific IgE panel to common foods", "Skin prick tests to 20 allergens", "CT chest"], "e": "Step 3: Extensive allergy testing isn't helpful in chronic spontaneous urticaria; a few basic blood tests may be considered."}, {"k": 4, "s": "A 64-year-old has had two episodes of lip and tongue swelling without itch or wheals. He started ramipril 2 years ago. What is the most appropriate action?", "o": ["Stop ramipril permanently", "Continue ramipril and add cetirizine", "Switch to lisinopril", "Reassure: it's been 2 years so it's not the ramipril"], "e": "Step 4: ACE inhibitor angioedema can start years after starting."}, {"k": 5, "s": "A woman has urticarial lesions that last 3 days, are painful and leave bruising. What is the most likely diagnosis?", "o": ["Urticarial vasculitis", "Chronic spontaneous urticaria", "Dermographism", "Cholinergic urticaria"], "e": "Step 5: Wheals over 24 hours that hurt and bruise suggest urticarial vasculitis: refer for biopsy."}],
dsebderm:[{"k": 1, "s": "A 40-year-old has red, greasy, scaly patches in his nasolabial folds and eyebrows, with dandruff. What is the most appropriate treatment?", "o": ["Ketoconazole 2% cream and shampoo", "Clobetasol propionate to the face", "Oral terbinafine", "Topical fusidic acid"], "e": "Step 1: Seborrhoeic dermatitis responds to topical ketoconazole; steroids only briefly for flares."}, {"k": 2, "s": "A 6-week-old baby has thick, yellow, greasy scale on the scalp. He's feeding well and not itchy. What is the most appropriate advice?", "o": ["Soften with emollient or oil, wash with baby shampoo and gently brush scale off", "Ketoconazole shampoo twice a day", "Oral antifungal", "Potent topical steroid"], "e": "Step 2: Cradle cap is harmless and self-limiting; simple measures first."}, {"k": 3, "s": "A 32-year-old develops severe, extensive seborrhoeic dermatitis over a few months. What test should be offered?", "o": ["HIV test", "Thyroid function", "Coeliac serology", "Skin biopsy"], "e": "Step 3: Severe or sudden-onset seborrhoeic dermatitis can be a sign of HIV infection."}, {"k": 4, "s": "A 19-year-old has a single large oval scaly patch on her chest, followed a week later by many smaller oval patches on her back along skin lines. What is the most likely diagnosis?", "o": ["Pityriasis rosea", "Guttate psoriasis", "Tinea corporis", "Pityriasis versicolor"], "e": "Step 4: A herald patch followed by a 'Christmas tree' distribution is typical of pityriasis rosea."}, {"k": 5, "s": "A 28-year-old has a rash like pityriasis rosea, but also lesions on his palms and soles and mouth ulcers. No herald patch was seen. What test is most important?", "o": ["Syphilis serology", "Skin scrapings for fungus", "ASO titre", "Patch testing"], "e": "Step 5: Secondary syphilis mimics pityriasis rosea; palm and sole involvement and mucosal lesions are red flags."}],
dhair:[{"k": 1, "s": "A 24-year-old has two round, smooth, bald patches on her scalp. At the edges there are short broken hairs that taper towards the scalp. What is the most likely diagnosis?", "o": ["Alopecia areata", "Tinea capitis", "Telogen effluvium", "Trichotillomania"], "e": "Step 1: Smooth patches with exclamation-mark hairs are typical of alopecia areata."}, {"k": 2, "s": "A woman notices diffuse hair shedding 3 months after giving birth. Her scalp looks normal. What is the most likely diagnosis?", "o": ["Telogen effluvium", "Androgenetic alopecia", "Alopecia areata", "Scarring alopecia"], "e": "Step 2: Telogen effluvium follows a trigger (childbirth) by 2–3 months; it usually recovers within about 6 months."}, {"k": 3, "s": "Which blood tests are most useful in a woman with diffuse hair loss?", "o": ["FBC, ferritin and thyroid function", "Testosterone and prolactin only", "HbA1c and lipids", "Calcium and PTH"], "e": "Step 3: Iron deficiency and thyroid disease are common treatable causes of diffuse hair loss."}, {"k": 4, "s": "A 52-year-old has patchy hair loss with shiny scalp, redness and scaling around the hairs, and lost follicle openings. What is the most appropriate action?", "o": ["Urgent dermatology referral", "Reassure: it will regrow", "Minoxidil and review in 6 months", "Iron supplements"], "e": "Step 4: Scarring alopecia causes permanent loss; early specialist treatment and biopsy are needed."}, {"k": 5, "s": "A 30-year-old man is starting finasteride 1 mg privately for male-pattern hair loss. Which warning is most important?", "o": ["Report low mood, suicidal thoughts or sexual problems", "Avoid sunlight", "Avoid grapefruit juice", "Risk of agranulocytosis: report sore throat"], "e": "Step 5: MHRA (2024): finasteride can cause psychiatric effects including suicidal thoughts, and sexual dysfunction that may persist."}],
dnails:[{"k": 1, "s": "A 30-year-old has a painful, red, swollen nail fold with a visible pus collection, 2 days after biting a hangnail. What is the most appropriate management?", "o": ["Incision and drainage", "Oral aciclovir", "Topical steroid", "Nail avulsion"], "e": "Step 1: Acute paronychia with an abscess needs drainage; antibiotics only if spreading cellulitis or systemically unwell."}, {"k": 2, "s": "A cleaner has had red, swollen nail folds on several fingers for 3 months, with loss of cuticles. What is the key management?", "o": ["Keep hands dry and protected, with a topical imidazole or steroid", "Oral flucloxacillin for 14 days", "Incision and drainage", "Oral terbinafine for 3 months"], "e": "Step 2: Chronic paronychia is driven by wet work and irritants, often with candida."}, {"k": 3, "s": "A dental nurse has painful clustered vesicles on her fingertip. What should be avoided?", "o": ["Incising the lesion", "Covering it", "Analgesia", "Oral aciclovir if severe"], "e": "Step 3: Herpetic whitlow shouldn't be incised; it's self-limiting."}, {"k": 4, "s": "A 45-year-old has spoon-shaped fingernails. What should be checked?", "o": ["Ferritin and FBC", "Thyroid function", "Liver function", "Chest X-ray"], "e": "Step 4: Koilonychia is associated with iron deficiency."}, {"k": 5, "s": "A 50-year-old has a new, single, 4 mm wide brown streak down a thumbnail, with pigment on the adjacent nail fold. What is the most appropriate action?", "o": ["Suspected cancer pathway referral", "Nail clippings and oral terbinafine", "Reassure: common in darker skin", "Review in 12 months"], "e": "Step 5: Hutchinson's sign suggests subungual melanoma."}],
dhs:[{"k": 1, "s": "A 24-year-old smoker has had painful, recurrent lumps in both axillae and groin for 3 years, with scarring and draining tracts. What is the most likely diagnosis?", "o": ["Hidradenitis suppurativa", "Recurrent furunculosis", "Infected epidermoid cysts", "Acne conglobata"], "e": "Step 1: Recurrent deep painful nodules with tracts and scarring in the axillae and groin are typical of HS."}, {"k": 2, "s": "Her axillae show recurrent abscesses with sinus tracts and scarring, but the lesions are separated by normal skin. What is her Hurley stage?", "o": ["Stage II", "Stage I", "Stage III", "Stage IV"], "e": "Step 2: Hurley II: recurrent abscesses with tracts and scarring, widely separated."}, {"k": 3, "s": "Which lifestyle change most improves hidradenitis suppurativa?", "o": ["Stopping smoking and losing weight", "Shaving daily", "Using antiperspirant", "Avoiding dairy"], "e": "Step 3: Smoking and obesity are strongly linked with HS severity."}, {"k": 4, "s": "A man has mild but widespread HS. Which oral treatment is first line?", "o": ["Lymecycline 408 mg daily for 12 weeks", "Flucloxacillin for 7 days", "Isotretinoin", "Prednisolone for 3 months"], "e": "Step 4: A tetracycline (lymecycline or doxycycline) for 12 weeks is first-line oral treatment."}, {"k": 5, "s": "A woman has moderate HS that hasn't improved after 12 weeks of doxycycline. What is the most appropriate next step?", "o": ["Refer to dermatology", "Repeat doxycycline for another 2 weeks", "Start adalimumab in primary care", "Incise and drain every lesion"], "e": "Step 5: No response to 12 weeks of a tetracycline, or moderate to severe disease: refer for second-line and biologic treatment."}],
demergency:[{"k": 1, "s": "A 58-year-old started allopurinol 3 weeks ago. She now has fever, painful mouth ulcers, red eyes and blistering skin on 8% of her body. What is the most likely diagnosis?", "o": ["Stevens–Johnson syndrome", "Toxic epidermal necrolysis", "DRESS", "Erythema multiforme minor"], "e": "Step 1: Mucosal involvement and blistering under 10% body surface after a culprit drug is SJS (over 30% would be TEN)."}, {"k": 2, "s": "For the woman above, what is the most appropriate action?", "o": ["Stop allopurinol and admit as an emergency", "Reduce the allopurinol dose", "Start oral prednisolone and review in 48 hours", "Switch to colchicine and review next week"], "e": "Step 2: Stop the culprit drug immediately and admit; TEN needs burns unit or intensive care."}, {"k": 3, "s": "A man started carbamazepine 5 weeks ago. He has fever, facial swelling, a widespread rash, lymphadenopathy, eosinophilia and raised ALT. What is the most likely diagnosis?", "o": ["DRESS", "SJS", "Infectious mononucleosis", "Morbilliform drug eruption"], "e": "Step 3: DRESS appears 2–8 weeks after the drug, with fever, facial swelling, eosinophilia and organ involvement."}, {"k": 4, "s": "Before starting carbamazepine in a patient of Han Chinese origin, which test is recommended?", "o": ["HLA-B*1502", "HLA-B*5701", "HLA-B27", "TPMT"], "e": "Step 4: HLA-B*1502 carries a high risk of carbamazepine-induced SJS/TEN in people of Han Chinese or Thai origin."}, {"k": 5, "s": "What should be recorded when documenting a suspected drug allergy (NICE CG183)?", "o": ["The drug, the reaction, its severity and the date", "The drug name only", "Only reactions that needed admission", "The pharmacist's opinion"], "e": "Step 5: NICE CG183: record the drug, reaction, severity and date, and tell the patient in writing."}],
dblister:[{"k": 1, "s": "An 82-year-old with dementia has large, tense, itchy blisters on his thighs and arms on a red base. His mouth is normal. What is the most likely diagnosis?", "o": ["Bullous pemphigoid", "Pemphigus vulgaris", "Dermatitis herpetiformis", "Bullous impetigo"], "e": "Step 1: Tense itchy blisters in an older person, sparing the mouth, are typical of bullous pemphigoid."}, {"k": 2, "s": "A 50-year-old has had painful mouth erosions for 2 months and now has fragile, flaccid blisters that leave raw areas. Rubbing normal skin causes it to shear. What is the most likely diagnosis?", "o": ["Pemphigus vulgaris", "Bullous pemphigoid", "Aphthous ulcers", "Lichen planus"], "e": "Step 2: Mouth erosions first, flaccid blisters and a positive Nikolsky sign suggest pemphigus vulgaris."}, {"k": 3, "s": "A 30-year-old has intensely itchy, grouped small vesicles on both elbows, knees and buttocks. What blood test is most useful?", "o": ["Coeliac serology (tTG IgA with total IgA)", "Thyroid function", "BP180 antibodies", "ANA"], "e": "Step 3: Dermatitis herpetiformis is the skin manifestation of coeliac disease."}, {"k": 4, "s": "What is the first-line treatment for localised bullous pemphigoid?", "o": ["Very potent topical corticosteroid", "Oral aciclovir", "Oral flucloxacillin", "Mild topical steroid"], "e": "Step 4: Very potent topical steroids (clobetasol) are first line and safer than oral steroids in older people."}, {"k": 5, "s": "Before starting dapsone for dermatitis herpetiformis, which test is needed?", "o": ["G6PD level", "TPMT level", "HLA-B*1502", "Urine ACR"], "e": "Step 5: Dapsone can cause haemolysis, especially in G6PD deficiency."}],
dsystemic:[{"k": 1, "s": "A 28-year-old has tender red nodules on both shins, ankle pain and fever. Her chest X-ray shows bilateral hilar lymphadenopathy. What is the most likely diagnosis?", "o": ["Sarcoidosis (Löfgren's syndrome)", "Tuberculosis", "Streptococcal infection", "Crohn's disease"], "e": "Step 1: Erythema nodosum, arthralgia and bilateral hilar lymphadenopathy form Löfgren's syndrome, an acute presentation of sarcoidosis."}, {"k": 2, "s": "A man has symmetrical target lesions on his palms and backs of his hands, 10 days after a cold sore. There's no mucosal involvement. What is the most likely diagnosis?", "o": ["Erythema multiforme", "Urticaria", "Stevens–Johnson syndrome", "Bullous pemphigoid"], "e": "Step 2: Target lesions on the hands after HSV are typical of erythema multiforme (minor)."}, {"k": 3, "s": "A woman with ulcerative colitis has a rapidly enlarging painful leg ulcer with a purple, undermined edge. It began as a pustule after a minor knock. What should be avoided?", "o": ["Surgical debridement", "Urgent dermatology referral", "Potent topical steroid", "Pain relief"], "e": "Step 3: Pyoderma gangrenosum worsens with trauma (pathergy); debridement can make it much larger."}, {"k": 4, "s": "An obese 16-year-old has velvety dark skin on her neck and axillae, acne and irregular periods. What does this suggest?", "o": ["Insulin resistance (possible PCOS)", "Addison's disease", "Gastric cancer", "Haemochromatosis"], "e": "Step 4: Acanthosis nigricans in a young person indicates insulin resistance; check HbA1c and assess for PCOS."}, {"k": 5, "s": "A 70-year-old has widespread itch for 3 months with no rash except scratch marks. Which set of tests is most appropriate first?", "o": ["FBC, ferritin, U&E, LFTs, TFTs, HbA1c, ESR", "Skin biopsy only", "Patch testing", "IgE allergy panel"], "e": "Step 5: Itch without a rash needs tests for iron deficiency, polycythaemia, kidney and liver disease, thyroid disease, diabetes and malignancy."}],
dpigment:[{"k": 1, "s": "A 30-year-old has sharply defined, milk-white symmetrical patches around her eyes, mouth and on her hands. What blood test should be checked?", "o": ["Thyroid function", "Ferritin", "Vitamin D", "Lipid profile"], "e": "Step 1: Vitiligo is associated with autoimmune thyroid disease."}, {"k": 2, "s": "Which advice is most important for all people with vitiligo?", "o": ["Protect white patches from the sun", "Avoid all dairy", "Stop using soap", "Tan the surrounding skin"], "e": "Step 2: Depigmented skin burns easily; sun protection prevents burns and reduces contrast."}, {"k": 3, "s": "For limited vitiligo on an adult's forearm, what is a suitable first-line treatment?", "o": ["Potent topical corticosteroid once daily for up to 2 months", "Oral prednisolone", "Hydroquinone cream", "Topical antifungal"], "e": "Step 3: A potent topical steroid can be tried for limited non-facial vitiligo, with review for atrophy."}, {"k": 4, "s": "Facial vitiligo is distressing a 14-year-old despite topical treatment. Which treatment can a specialist now offer under NICE guidance?", "o": ["Ruxolitinib cream", "Oral isotretinoin", "Topical clobetasol long term", "Hydroquinone"], "e": "Step 4: NICE TA1140 (2026): ruxolitinib cream for non-segmental vitiligo with facial involvement in people 12 and over, after topical first-line treatments."}, {"k": 5, "s": "A 28-year-old has symmetrical brown blotchy patches on her cheeks and upper lip since starting the combined pill. What is the most likely diagnosis?", "o": ["Melasma", "Vitiligo", "Lentigo maligna", "Post-inflammatory hyperpigmentation"], "e": "Step 5: Melasma is linked with pregnancy, hormonal contraception and sun exposure."}],
dchildrash:[{"k": 1, "s": "A 3-year-old has had fever, cough, runny nose and red eyes for 3 days, and now a red blotchy rash that started behind his ears. There are white spots inside his cheeks. What is the most likely diagnosis?", "o": ["Measles", "Rubella", "Roseola", "Scarlet fever"], "e": "Step 1: The prodrome of cough, coryza and conjunctivitis, Koplik spots and a rash starting behind the ears are typical of measles."}, {"k": 2, "s": "How long should a child with measles be kept off nursery?", "o": ["4 days from the onset of the rash", "Until all spots are crusted", "24 hours after antibiotics", "No exclusion"], "e": "Step 2: UKHSA: measles exclusion is 4 days from rash onset."}, {"k": 3, "s": "A 2-year-old has had a fever for 6 days, red eyes without discharge, red cracked lips, a rash and swollen red hands. What is the most appropriate action?", "o": ["Same-day paediatric assessment for Kawasaki disease", "Reassure: viral illness", "Oral amoxicillin", "Antihistamine and review in a week"], "e": "Step 3: Fever for 5 days or more with these features suggests Kawasaki disease; it needs urgent treatment to prevent coronary aneurysms."}, {"k": 4, "s": "A teacher who is 14 weeks pregnant has been in contact with a child with slapped cheek syndrome. What is the most appropriate action?", "o": ["Test her for parvovirus B19 infection", "Reassure: no risk in pregnancy", "Give aciclovir", "Give human normal immunoglobulin"], "e": "Step 4: Parvovirus B19 in pregnancy, especially before 20 weeks, can cause fetal anaemia and hydrops: test and refer if infected."}, {"k": 5, "s": "A mother found a live louse when combing her daughter's wet hair. What is the most appropriate treatment?", "o": ["Wet combing every 4 days for 2 weeks, or dimeticone 4% twice, 7 days apart", "Exclude from school until clear", "Treat the whole class", "Oral ivermectin"], "e": "Step 5: Treat confirmed infestation with wet combing or dimeticone; no school exclusion."}],
sdesign:[{"k": 1, "s": "Patients are randomly allocated to a new inhaler or usual care and followed for a year. What is the design?", "o": ["Randomised controlled trial", "Cohort study", "Case-control study", "Cross-sectional survey"], "e": "Step 1: Random allocation by the investigator makes it an RCT."}, {"k": 2, "s": "Researchers compare past pesticide exposure in 150 people with Parkinson's disease and 300 people without. What measure can they report?", "o": ["Odds ratio", "Relative risk", "Incidence", "Number needed to treat"], "e": "Step 2: A case-control study starts with outcome, so only the odds ratio can be calculated."}, {"k": 3, "s": "A practice counts how many registered adults currently have chronic pain using a one-day survey. What does this measure?", "o": ["Prevalence", "Incidence", "Relative risk", "Odds ratio"], "e": "Step 3: A cross-sectional survey measures prevalence."}, {"k": 4, "s": "Which design best describes the outcome of patients after a first stroke?", "o": ["Cohort study", "Case-control study", "Ecological study", "Crossover trial"], "e": "Step 4: Prognosis is studied by following people forward: a cohort."}, {"k": 5, "s": "A licensed drug is monitored for rare side effects in routine use. Which phase is this?", "o": ["Phase IV", "Phase I", "Phase II", "Phase III"], "e": "Step 5: Post-marketing surveillance is phase IV."}],
sbias:[{"k": 1, "s": "Parents of children with autism recall vaccinations more fully than parents of other children. Which bias is this?", "o": ["Recall bias", "Observer bias", "Attrition bias", "Lead-time bias"], "e": "Step 1: Cases remember exposures differently from controls."}, {"k": 2, "s": "Outcome assessors knew which wound dressing each patient used. What would have prevented the resulting bias?", "o": ["Blinding the assessors", "A larger sample", "Matching", "Stratified analysis"], "e": "Step 2: Blinding prevents observer bias."}, {"k": 3, "s": "Grey hair is linked to heart attacks, but the link disappears after adjusting for age. What was age?", "o": ["A confounder", "An effect modifier", "A mediator on the causal path", "A source of recall bias"], "e": "Step 3: Age is linked to grey hair, causes heart disease and isn't on a causal path between them."}, {"k": 4, "s": "Which method controls for confounders that nobody has measured?", "o": ["Randomisation", "Matching", "Stratification", "Multivariable regression"], "e": "Step 4: Only randomisation balances unknown confounders."}, {"k": 5, "s": "Which Bradford Hill criterion must always be met for causation?", "o": ["Temporality", "Strength", "Consistency", "Specificity"], "e": "Step 5: The exposure must come before the outcome."}],
shypo:[{"k": 1, "s": "What does p = 0.04 mean?", "o": ["If there were no real difference, data this extreme would occur 4% of the time", "There is a 4% chance the null hypothesis is true", "The drug works in 96% of patients", "The effect is clinically important"], "e": "Step 1: The p value assumes the null hypothesis is true."}, {"k": 2, "s": "A trial of 24 patients finds no significant difference (p = 0.30). What is the best conclusion?", "o": ["It may be underpowered to detect a real effect", "The treatments are equivalent", "The null hypothesis is proven", "A type I error occurred"], "e": "Step 2: Absence of evidence isn't evidence of absence."}, {"k": 3, "s": "Concluding a drug works when it doesn't is which error?", "o": ["Type I", "Type II", "Recall bias", "Confounding"], "e": "Step 3: A false positive is a type I error."}, {"k": 4, "s": "How can a trial's power be increased without changing α?", "o": ["Recruit more participants", "Add more outcomes", "Shorten follow-up", "Use a stricter significance level"], "e": "Step 4: Power rises with sample size."}, {"k": 5, "s": "A study tests 5 outcomes. What Bonferroni threshold applies to each with overall α 0.05?", "o": ["0.01", "0.05", "0.25", "0.001"], "e": "Step 5: 0.05 ÷ 5 = 0.01."}],
sci:[{"k": 1, "s": "A trial reports RR 0.82 (95% CI 0.70 to 0.96). What can be concluded?", "o": ["A statistically significant risk reduction", "No significant difference", "A significant increase in risk", "The trial was underpowered"], "e": "Step 1: The CI lies wholly below 1."}, {"k": 2, "s": "A mean difference in weight is 1.5 kg (95% CI −0.5 to 3.5). Is it significant?", "o": ["No, the CI includes 0", "Yes, the mean is positive", "Yes, the CI excludes 1", "Only at the 10% level"], "e": "Step 2: For differences, no effect is 0."}, {"k": 3, "s": "Mean HbA1c 50 mmol/mol, SD 10, n = 100. What is the approximate 95% CI for the mean?", "o": ["48 to 52", "40 to 60", "30 to 70", "49 to 51"], "e": "Step 3: SE = 10 ÷ 10 = 1; 50 ± 1.96."}, {"k": 4, "s": "The sample size quadruples with similar variability. What happens to the 95% CI width?", "o": ["It halves", "It quarters", "It doubles", "It is unchanged"], "e": "Step 4: Width depends on √n."}, {"k": 5, "s": "RR 0.97 (95% CI 0.95 to 0.99) in 200,000 people; an important benefit would be RR under 0.85. Best interpretation?", "o": ["Significant but probably not clinically important", "Clinically important benefit", "Not significant", "Inconclusive"], "e": "Step 5: Even the lower limit is far from 0.85."}],
stests:[{"k": 1, "s": "Mean blood pressure is compared between two randomised groups; data are normal. Which test?", "o": ["Unpaired t-test", "Paired t-test", "Chi-squared", "Wilcoxon signed-rank"], "e": "Step 1: Continuous, independent, normal."}, {"k": 2, "s": "Cholesterol is measured in 40 patients before and after a statin; differences are normal. Which test?", "o": ["Paired t-test", "Unpaired t-test", "Mann–Whitney U", "ANOVA"], "e": "Step 2: Same people twice, normal data."}, {"k": 3, "s": "Satisfaction scores (very poor to excellent) are compared between two practices. Which test?", "o": ["Mann–Whitney U", "Unpaired t-test", "Pearson's correlation", "Paired t-test"], "e": "Step 3: Ordinal data in two independent groups."}, {"k": 4, "s": "The proportion vaccinated is compared between men and women, with large numbers. Which test?", "o": ["Chi-squared", "t-test", "Kruskal–Wallis", "Spearman's correlation"], "e": "Step 4: Comparing proportions."}, {"k": 5, "s": "Length of stay has a long right tail. Which is true?", "o": ["Mean is greater than median", "Mean equals median", "Median is greater than mean", "Mode is greater than mean"], "e": "Step 5: Positive skew pulls the mean up."}],
scorr:[{"k": 1, "s": "r = −0.9 between exercise and resting heart rate. Interpretation?", "o": ["Strong negative linear association", "Weak negative association", "Strong positive association", "Exercise causes lower heart rate"], "e": "Step 1: Close to −1; not proof of cause."}, {"k": 2, "s": "r = 0.7. What proportion of variation is explained?", "o": ["49%", "70%", "7%", "84%"], "e": "Step 2: 0.7 × 0.7 = 0.49."}, {"k": 3, "s": "Ice-cream sales correlate with drownings. Best explanation?", "o": ["A confounder (hot weather) drives both", "Ice cream causes drowning", "Reverse causation", "Chance alone"], "e": "Step 3: Correlation isn't causation."}, {"k": 4, "s": "Weight (kg) = 10 + 0.4 × height (cm). Predicted weight at 160 cm?", "o": ["74 kg", "64 kg", "70 kg", "54 kg"], "e": "Step 4: 10 + 64 = 74 kg."}, {"k": 5, "s": "Which analysis identifies predictors of a yes/no outcome?", "o": ["Logistic regression", "Linear regression", "Cox regression", "Pearson's correlation"], "e": "Step 5: Binary outcome → logistic; gives odds ratios."}],
seffect:[{"k": 1, "s": "A drug reduces 5-year stroke risk from 6% to 4%. What is the NNT?", "o": ["50 over 5 years", "33 over 5 years", "25 over 5 years", "2 over 5 years"], "e": "Step 1: ARR 2%; 100 ÷ 2 = 50."}, {"k": 2, "s": "RR 0.70 for fracture. What does it mean?", "o": ["30% relative reduction in risk", "70% fewer fractures", "30% absolute reduction", "NNT of 3"], "e": "Step 2: RR 0.7 = 1 − 0.3."}, {"k": 3, "s": "A drug has RRR 20% in everyone. Who gains the largest absolute benefit?", "o": ["Baseline risk 40%", "Baseline risk 5%", "Baseline risk 10%", "All equally"], "e": "Step 3: Absolute benefit = baseline × RRR."}, {"k": 4, "s": "With a common outcome, how does an OR compare with the RR?", "o": ["It exaggerates the effect", "It underestimates it", "It is identical", "It is always 1"], "e": "Step 4: OR is further from 1."}, {"k": 5, "s": "On a Kaplan–Meier curve, where is median survival read?", "o": ["Where the curve crosses 50%", "At the last event", "At half the follow-up time", "At the first tick mark"], "e": "Step 5: Half the group has had the event."}],
smeta:[{"k": 1, "s": "On a forest plot, what does the size of each square show?", "o": ["The study's weight", "The effect size", "The p value", "The year of publication"], "e": "Step 1: Bigger squares carry more weight."}, {"k": 2, "s": "The pooled diamond crosses the line of no effect. Interpretation?", "o": ["Not statistically significant", "Significant benefit", "Significant harm", "Publication bias"], "e": "Step 2: The pooled CI includes no effect."}, {"k": 3, "s": "Which reporting guideline applies to systematic reviews?", "o": ["PRISMA", "CONSORT", "STARD", "COREQ"], "e": "Step 3: PRISMA 2020."}, {"k": 4, "s": "A meta-analysis has I² = 78%. What does this suggest?", "o": ["Substantial heterogeneity", "Publication bias", "A highly significant result", "Very similar studies"], "e": "Step 4: Much of the variation is real."}, {"k": 5, "s": "A funnel plot lacks small studies showing no benefit. What does this suggest?", "o": ["Publication bias", "Heterogeneity", "Confounding", "A random-effects model"], "e": "Step 5: Small negative studies often go unpublished."}],
sscreen:[{"k": 1, "s": "Five-year survival rises after screening starts, but mortality is unchanged. Which bias?", "o": ["Lead-time bias", "Length-time bias", "Recall bias", "Observer bias"], "e": "Step 1: Earlier diagnosis, same death."}, {"k": 2, "s": "Which is a Wilson and Jungner criterion?", "o": ["A recognisable early stage of the condition", "A test with 100% sensitivity", "A fatal condition", "Compulsory participation"], "e": "Step 2: Screening needs a detectable early stage."}, {"k": 3, "s": "Screen-detected cancers turn out slower-growing than interval cancers. Which bias?", "o": ["Length-time bias", "Lead-time bias", "Volunteer bias", "Publication bias"], "e": "Step 3: Slow disease spends longer detectable."}, {"k": 4, "s": "Which result best proves a screening programme works?", "o": ["Lower mortality in an RCT of invitation", "Higher survival in screen-detected cases", "More early-stage cancers found", "High uptake"], "e": "Step 4: Avoids lead-time and selection bias."}, {"k": 5, "s": "A 40-year-old woman's routine cervical sample is HPV negative. When is her next test due in England?", "o": ["5 years", "3 years", "1 year", "10 years"], "e": "Step 5: 5-yearly since July 2025."}],
strial:[{"k": 1, "s": "Recruiters opened envelopes before deciding whom to enrol. What failed?", "o": ["Allocation concealment", "Blinding", "ITT analysis", "Sample size"], "e": "Step 1: Allocation could be foreseen."}, {"k": 2, "s": "Patients are allocated by odd or even day of attendance. Main problem?", "o": ["Allocation is predictable", "Blinding is impossible", "ITT can't be used", "Recall bias"], "e": "Step 2: Quasi-random methods can be manipulated."}, {"k": 3, "s": "Patients who stopped the drug were excluded from analysis. Effect on the result?", "o": ["Benefit likely overestimated", "Benefit underestimated", "No effect", "Fewer side effects found"], "e": "Step 3: Per-protocol analysis."}, {"k": 4, "s": "A diabetes drug lowers HbA1c, but heart attacks and deaths weren't measured. Main limitation?", "o": ["Surrogate outcome", "Composite outcome", "Failed concealment", "Attrition bias"], "e": "Step 4: HbA1c is a surrogate."}, {"k": 5, "s": "Which analyses should a non-inferiority trial report?", "o": ["ITT and per-protocol", "ITT only", "Per-protocol only", "Subgroups only"], "e": "Step 5: Both should support non-inferiority."}],
sdiag:[{"k": 1, "s": "Sensitivity 90%, specificity 90%. What is the LR+?", "o": ["9", "0.11", "1", "81"], "e": "Step 1: 0.9 ÷ 0.1 = 9."}, {"k": 2, "s": "A test result has LR = 1. What does it do?", "o": ["Doesn't change the probability", "Rules disease in", "Rules disease out", "Doubles the probability"], "e": "Step 2: Equally likely with or without disease."}, {"k": 3, "s": "Pre-test probability 50%, LR+ 3, test positive. Post-test probability?", "o": ["75%", "53%", "90%", "33%"], "e": "Step 3: Odds 1 × 3 = 3 → 3 ÷ 4."}, {"k": 4, "s": "What is plotted on the x-axis of a ROC curve?", "o": ["1 − specificity", "Sensitivity", "PPV", "Prevalence"], "e": "Step 4: The false positive rate."}, {"k": 5, "s": "A test was validated in advanced cases and healthy volunteers. What bias affects its use in primary care?", "o": ["Spectrum bias", "Verification bias", "Lead-time bias", "Recall bias"], "e": "Step 5: Extreme groups inflate accuracy."}],
squal:[{"k": 1, "s": "A practice wants to know why young men avoid its sexual health clinic. Which design?", "o": ["Qualitative interviews", "RCT", "Cohort study", "Case-control study"], "e": "Step 1: A why question."}, {"k": 2, "s": "Participants are chosen to include a range of ages and disease severity. What sampling is this?", "o": ["Purposive", "Random", "Convenience", "Snowball"], "e": "Step 2: Chosen for relevance and variety."}, {"k": 3, "s": "People who inject drugs recruit friends into a study. Which sampling?", "o": ["Snowball", "Purposive", "Stratified", "Random"], "e": "Step 3: Participants recruit others."}, {"k": 4, "s": "Interviews stop when no new themes emerge. What is this?", "o": ["Data saturation", "Triangulation", "Reflexivity", "Member checking"], "e": "Step 4: The sample is large enough."}, {"k": 5, "s": "A study uses interviews, observation and complaint records on one question. What does this show?", "o": ["Triangulation", "Saturation", "Reflexivity", "Respondent validation"], "e": "Step 5: Several methods for one question."}],
saudit:[{"k": 1, "s": "Comparing lithium monitoring with NICE recommendations is which kind of project?", "o": ["Clinical audit", "Research", "Service evaluation", "Case-control study"], "e": "Step 1: Practice vs a standard."}, {"k": 2, "s": "Which project needs REC approval?", "o": ["Randomising patients to two reminder methods", "Auditing BP control", "A patient satisfaction survey", "A significant event review"], "e": "Step 2: Randomisation makes it research."}, {"k": 3, "s": "Which stage closes the audit loop?", "o": ["Re-audit", "Setting standards", "Choosing a topic", "Presenting results"], "e": "Step 3: Re-audit after change."}, {"k": 4, "s": "A practice tries a new recall letter on a few patients, reviews and refines it. What is this?", "o": ["PDSA cycle", "Root cause analysis", "RCT", "SEA"], "e": "Step 4: Small rapid tests of change."}, {"k": 5, "s": "Under the statutory duty of candour, what must happen after a notifiable incident?", "o": ["Tell the patient, apologise and follow up in writing", "Wait for a complaint", "Inform only if asked", "Report to the police"], "e": "Step 5: CQC Regulation 20."}],
secon:[{"k": 1, "s": "A drug costs £6,000 more and adds 0.3 QALYs. What is the ICER?", "o": ["£20,000 per QALY", "£1,800 per QALY", "£2,000 per QALY", "£200,000 per QALY"], "e": "Step 1: 6,000 ÷ 0.3."}, {"k": 2, "s": "Five years at utility 0.6 equals how many QALYs?", "o": ["3", "0.6", "5", "8.3"], "e": "Step 2: 5 × 0.6."}, {"k": 3, "s": "What is NICE's standard threshold range from April 2026?", "o": ["£25,000–£35,000 per QALY", "£20,000–£30,000 per QALY", "£10,000–£20,000 per QALY", "£50,000 per QALY"], "e": "Step 3: Raised by £5,000 at each end."}, {"k": 4, "s": "Two equally effective generics are compared on cost alone. Which evaluation?", "o": ["Cost-minimisation", "Cost-utility", "Cost-benefit", "Cost-effectiveness"], "e": "Step 4: Outcomes equal."}, {"k": 5, "s": "A new treatment is cheaper and more effective than current care. It is:", "o": ["Dominant", "Dominated", "Cost-neutral", "Not cost-effective"], "e": "Step 5: Adopt; no ICER needed."}],
scharts:[{"k": 1, "s": "New diagnoses of dementia per 1,000 per year is which measure?", "o": ["Incidence", "Prevalence", "SMR", "Crude death rate"], "e": "Step 1: New cases over time."}, {"k": 2, "s": "A treatment prolongs life without curing a chronic disease. What happens to prevalence?", "o": ["It rises", "It falls", "It stays the same", "It equals incidence"], "e": "Step 2: Longer duration."}, {"k": 3, "s": "Observed deaths 99, expected 90. What is the SMR?", "o": ["110", "91", "9", "99"], "e": "Step 3: 99 ÷ 90 × 100."}, {"k": 4, "s": "Seven consecutive points fall below the median on a run chart. What is this?", "o": ["A shift", "A trend", "Common-cause variation", "An astronomical point"], "e": "Step 4: Six or more on one side."}, {"k": 5, "s": "A point lies above the upper control limit of an SPC chart. What does it indicate?", "o": ["Special-cause variation", "Common-cause variation", "A stable process", "A trend"], "e": "Step 5: Investigate it."}],
aconf:[{"k": 1, "s": "Police ask for records of a patient suspected of shoplifting, without consent or a court order. What should you do?", "o": ["Decline to disclose", "Provide the full record", "Provide a summary", "Disclose the address only"], "e": "Step 1: Minor crime doesn't justify disclosure."}, {"k": 2, "s": "When should a suspected case of measles be notified?", "o": ["On clinical suspicion", "After lab confirmation", "Only if unvaccinated", "Within 28 days"], "e": "Step 2: Notify on suspicion."}, {"k": 3, "s": "A man with uncontrolled seizures keeps driving despite advice. After trying to persuade him, what next?", "o": ["Inform the DVLA medical adviser, telling him first", "Inform the police", "Do nothing", "Tell his employer"], "e": "Step 3: Public interest disclosure to the DVLA."}, {"k": 4, "s": "A patient's daughter asks for her capacitous mother's results. What should you do?", "o": ["Seek the mother's consent", "Share them as next of kin", "Share only normal results", "Refuse to speak to her"], "e": "Step 4: Consent is needed."}, {"k": 5, "s": "Which statement about confidentiality is true?", "o": ["It continues after the patient's death", "It ends at death", "Relatives can always see records", "It doesn't apply to children"], "e": "Step 5: The duty survives death."}],
adeath:[{"k": 1, "s": "A GP last saw a dying patient 6 weeks before an expected death. Can she complete the MCCD?", "o": ["Yes, she attended in life", "No, it must be within 14 days", "No, refer to the coroner", "Only after seeing the body"], "e": "Step 1: No 28-day rule since 2024."}, {"k": 2, "s": "Where does the completed MCCD go first?", "o": ["The medical examiner", "The registrar", "The coroner", "The family"], "e": "Step 2: ME scrutiny of all non-coronial deaths."}, {"k": 3, "s": "Death from pneumonia weeks after a hip fracture from a fall. What happens?", "o": ["Refer to the coroner", "Complete the MCCD", "Write old age", "Ask the family"], "e": "Step 3: Injury contributed to death."}, {"k": 4, "s": "Within how long should the death be registered after the registrar receives the MCCD?", "o": ["5 days", "24 hours", "14 days", "28 days"], "e": "Step 4: 5 days."}, {"k": 5, "s": "A patient with a pacemaker is to be cremated. What must the doctor do?", "o": ["Record the device on the MCCD", "Complete Cremation 4", "Remove it personally", "Nothing"], "e": "Step 5: Cremation 4 discontinued."}],
adrive:[{"k": 1, "s": "Car driver, first unprovoked seizure, normal MRI and EEG. Advice?", "o": ["Stop 6 months and tell the DVLA", "Stop 12 months", "Stop 1 month", "No restriction"], "e": "Step 1: Group 1 rule."}, {"k": 2, "s": "Car driver, TIA 4 days ago, fully recovered. Advice?", "o": ["Don't drive for 1 month; no need to tell the DVLA", "Tell the DVLA", "6 months off", "No restriction"], "e": "Step 2: Group 1 TIA."}, {"k": 3, "s": "After successful angioplasty for NSTEMI with LVEF 55%, when can he drive?", "o": ["After 1 week", "After 4 weeks", "After 6 months", "Immediately"], "e": "Step 3: PCI rule."}, {"k": 4, "s": "Insulin user with two severe hypos needing help while awake this year. Advice?", "o": ["Stop and tell the DVLA", "Check glucose more often", "Stop for 1 week", "No action"], "e": "Step 4: More than one severe hypo."}, {"k": 5, "s": "Bus driver with a first unprovoked seizure. Rule?", "o": ["5 years off if low risk and off medication", "6 months", "12 months", "1 month"], "e": "Step 5: Group 2."}],
afitnote:[{"k": 1, "s": "Off work 4 days with flu. Does he need a fit note?", "o": ["No, he self-certifies", "Yes, free from the GP", "Yes, from a hospital", "Yes, a MATB1"], "e": "Step 1: First 7 days self-certified."}, {"k": 2, "s": "Which professional can't issue a fit note?", "o": ["Paramedic", "Pharmacist", "Physiotherapist", "Registered nurse"], "e": "Step 2: Five professions."}, {"k": 3, "s": "Worker could do seated duties. Fit note?", "o": ["May be fit, amended duties", "Not fit", "Fit for work", "Light duties only"], "e": "Step 3: Use adjustments."}, {"k": 4, "s": "Prognosis about 8 months, claiming benefits. Form?", "o": ["SR1", "DS1500", "MATB1", "Med3"], "e": "Step 4: 12 months or less."}, {"k": 5, "s": "From which day is SSP paid since April 2026?", "o": ["Day 1", "Day 4", "Day 8", "Day 14"], "e": "Step 5: Waiting days removed."}],
asafe:[{"k": 1, "s": "3-month-old with a bruise on the cheek. Action?", "o": ["Refer to children's social care and same-day paediatrics", "Review in a week", "Health visitor visit", "Refer only with consent"], "e": "Step 1: Non-mobile bruise."}, {"k": 2, "s": "Which law governs enquiries for adults at risk?", "o": ["Care Act 2014", "Children Act 1989", "MCA 2005", "MHA 1983"], "e": "Step 2: Section 42."}, {"k": 3, "s": "12-year-old girl is pregnant. Action?", "o": ["Safeguarding referral", "Confidential care only", "Refer only if partner is adult", "Tell the school"], "e": "Step 3: Under 13."}, {"k": 4, "s": "DASH score 15. Referral?", "o": ["MARAC", "LADO", "Channel", "Court of Protection"], "e": "Step 4: High risk."}, {"k": 5, "s": "Concern a sports coach is grooming children. Who?", "o": ["LADO", "GMC", "CQC", "MARAC"], "e": "Step 5: Allegations against staff."}],
amha:[{"k": 1, "s": "First psychosis, unclear diagnosis, refusing admission. Section?", "o": ["Section 2", "Section 3", "Section 4", "Section 136"], "e": "Step 1: Assessment."}, {"k": 2, "s": "Informal inpatient trying to leave, high risk. Power?", "o": ["Section 5(2)", "Section 136", "Section 135", "Section 7"], "e": "Step 2: Inpatient holding power."}, {"k": 3, "s": "Police find a woman in crisis in a shopping centre. Power?", "o": ["Section 136", "Section 135", "Section 4", "Section 2"], "e": "Step 3: Public place."}, {"k": 4, "s": "Man with dementia lacks capacity for pneumonia treatment. Framework?", "o": ["Mental Capacity Act", "MHA section 3", "MHA section 2", "Section 135"], "e": "Step 4: Physical illness."}, {"k": 5, "s": "Who usually applies for detention?", "o": ["AMHP", "GP", "Police", "Magistrate"], "e": "Step 5: Approved mental health professional."}],
arecords:[{"k": 1, "s": "Patient requests her full records. Deadline and fee?", "o": ["1 month, usually free", "40 days, £50", "21 days, £10", "3 months, free"], "e": "Step 1: UK GDPR."}, {"k": 2, "s": "Son wants late father's records for a claim. Law?", "o": ["Access to Health Records Act 1990", "UK GDPR", "AMRA 1988", "FOI Act"], "e": "Step 2: Deceased."}, {"k": 3, "s": "Insurer report; patient wants to see it. How long to wait?", "o": ["21 days", "7 days", "40 days", "6 months"], "e": "Step 3: AMRA."}, {"k": 4, "s": "Letter from patient's sister in the record. SAR response?", "o": ["Redact unless she consents", "Disclose", "Delete it", "Refuse the SAR"], "e": "Step 4: Third party."}, {"k": 5, "s": "Letter sent to the wrong address revealing a diagnosis. What to consider?", "o": ["ICO report within 72 hours", "No action", "GMC report", "UKHSA report"], "e": "Step 5: Data breach."}],
agmc:[{"k": 1, "s": "How often must a GP revalidate?", "o": ["About every 5 years", "Every year", "Every 3 years", "Every 10 years"], "e": "Step 1: Revalidation cycle."}, {"k": 2, "s": "Who recommends revalidation?", "o": ["Responsible officer", "Appraiser", "RCGP", "CQC"], "e": "Step 2: RO."}, {"k": 3, "s": "Doctor agrees with the GMC to work under supervision. This is…", "o": ["Undertakings", "Conditions", "Suspension", "Erasure"], "e": "Step 3: Agreed."}, {"k": 4, "s": "GP objects to emergency contraception. What must he do?", "o": ["Ensure prompt access to another clinician", "Refuse and explain", "Prescribe anyway", "Delay a week"], "e": "Step 4: Conscientious objection."}, {"k": 5, "s": "Doctor charged with drink driving. Duty?", "o": ["Tell the GMC without delay", "Only if convicted", "Tell the appraiser only", "Nothing"], "e": "Step 5: Self-report."}],
acomplaints:[{"k": 1, "s": "Complaint about care 10 months ago. Allowed?", "o": ["Yes, within 12 months", "No, 6-month limit", "Only via the GMC", "Only through a solicitor"], "e": "Step 1: 12 months."}, {"k": 2, "s": "Acknowledge a complaint within…", "o": ["3 working days", "24 hours", "10 working days", "28 days"], "e": "Step 2: Regulations."}, {"k": 3, "s": "Patient unhappy with the final response. Next?", "o": ["Ombudsman", "CQC", "GMC", "NHS Resolution"], "e": "Step 3: PHSO."}, {"k": 4, "s": "Test for breach of duty?", "o": ["Bolam, with Bolitho", "Montgomery", "Gillick", "Fraser"], "e": "Step 4: Responsible body of peers."}, {"k": 5, "s": "Mild rash on a new black triangle drug. Action?", "o": ["Yellow Card report", "Only report serious reactions", "Report to UKHSA", "No report"], "e": "Step 5: All ▼ reactions."}],
aequality:[{"k": 1, "s": "Which is a protected characteristic?", "o": ["Pregnancy and maternity", "Socioeconomic status", "Smoking", "Body weight"], "e": "Step 1: Nine characteristics."}, {"k": 2, "s": "Asylum seeker with no ID wants to register. Action?", "o": ["Register her", "Refuse", "Emergency care only", "Temporary 14 days"], "e": "Step 2: No ID needed."}, {"k": 3, "s": "Patient assaults a receptionist. Requirement for immediate removal?", "o": ["Police report", "Warning in 12 months", "Patient's agreement", "GMC referral"], "e": "Step 3: Violent patient scheme."}, {"k": 4, "s": "Woman brings her 12-year-old to interpret. Best practice?", "o": ["Professional interpreter", "Use the son", "Use a receptionist", "Gestures"], "e": "Step 4: Never children."}, {"k": 5, "s": "Online-only booking disadvantages older patients. This may be…", "o": ["Indirect discrimination", "Direct discrimination", "Victimisation", "Harassment"], "e": "Step 5: Neutral rule, unequal effect."}],
anotify:[{"k": 1, "s": "Which must a GP notify?", "o": ["Scarlet fever", "Chickenpox", "Chlamydia", "HIV"], "e": "Step 1: Notifiable."}, {"k": 2, "s": "When to notify suspected meningococcal septicaemia?", "o": ["Urgently by phone on suspicion", "After confirmation", "Within 28 days", "Only if fatal"], "e": "Step 2: Suspicion."}, {"k": 3, "s": "Needlestick: first step?", "o": ["Encourage bleeding and wash", "Suck the wound", "Scrub with alcohol", "Wait for results"], "e": "Step 3: First aid."}, {"k": 4, "s": "Vaccine fridge reached 11 °C overnight. Action?", "o": ["Quarantine and seek advice", "Use them", "Discard all", "Ignore"], "e": "Step 4: Cold chain."}, {"k": 5, "s": "Receptionist off 10 days after a fall at work. Employer must…", "o": ["Report under RIDDOR", "Report to CQC", "Report to UKHSA", "Do nothing"], "e": "Step 5: Over 7 days."}],
anhs:[{"k": 1, "s": "Who commissions local GP contracts?", "o": ["ICB", "PCN", "CQC", "Healthwatch"], "e": "Step 1: Delegated commissioning."}, {"k": 2, "s": "Who commissions stop smoking services?", "o": ["Local authority", "ICB", "UKHSA", "PCN"], "e": "Step 2: Public health."}, {"k": 3, "s": "Which is not a CQC key question?", "o": ["Is it cost-effective?", "Is it safe?", "Is it caring?", "Is it well-led?"], "e": "Step 3: Five questions."}, {"k": 4, "s": "Faulty medical device. Report to…", "o": ["MHRA", "CQC", "NICE", "GMC"], "e": "Step 4: Yellow Card."}, {"k": 5, "s": "What is happening to NHS England?", "o": ["Being merged into DHSC", "Merging with CQC", "Becoming an ICB", "Renamed NHS Improvement"], "e": "Step 5: Abolition."}],
aethics:[{"k": 1, "s": "A capacitous patient declines dialysis. Which principle?", "o": ["Autonomy", "Beneficence", "Justice", "Utility"], "e": "Step 1: Self-determination."}, {"k": 2, "s": "Morphine for pain may shorten life. Justified by…", "o": ["Double effect", "Legal euthanasia", "Bolam", "Gillick"], "e": "Step 2: Intended relief."}, {"k": 3, "s": "Status of assisted dying law in late 2026?", "o": ["Still illegal; the bill fell", "Legal since 2026", "Legal with two doctors", "Legal in hospices"], "e": "Step 3: Bill fell April 2026."}, {"k": 4, "s": "DNACPR not discussed with a capacitous patient to avoid distress. Position?", "o": ["Should have discussed unless it would cause harm", "Discussion never needed", "Only family told", "Court order needed"], "e": "Step 4: Tracey."}, {"k": 5, "s": "Doctors needed to certify an abortion (non-emergency)?", "o": ["Two", "One", "Three", "None"], "e": "Step 5: Abortion Act."}],
alead:[{"k": 1, "s": "NHS net zero target for direct emissions?", "o": ["2040", "2030", "2045", "2050"], "e": "Step 1: Greener NHS."}, {"k": 2, "s": "Biggest carbon saving in a GP practice?", "o": ["Switching suitable patients to DPIs", "Recycled paper", "LED bulbs", "Fewer letters"], "e": "Step 2: Inhaler propellants."}, {"k": 3, "s": "Suspicious email asking to verify NHSmail. Action?", "o": ["Report it; don't click", "Click and log in", "Forward to colleagues", "Delete quietly"], "e": "Step 3: Phishing."}, {"k": 4, "s": "Who is responsible for an AI-drafted note?", "o": ["The clinician", "The supplier", "The ICB", "The practice manager"], "e": "Step 4: Clinical accountability."}, {"k": 5, "s": "A new team arguing about roles is…", "o": ["Storming", "Forming", "Norming", "Performing"], "e": "Step 5: Tuckman."}],
cmodels:[{"k": 1, "s": "Which model includes “housekeeping”?", "o": ["Neighbour", "Calgary–Cambridge", "Pendleton", "Helman"], "e": "Step 1: Neighbour's five checkpoints."}, {"k": 2, "s": "“The doctor as a drug” is associated with…", "o": ["Balint", "Neighbour", "Tuckett", "Heron"], "e": "Step 2: Balint 1957."}, {"k": 3, "s": "Which model includes opportunistic health promotion?", "o": ["Stott and Davis", "Helman", "Byrne and Long", "Balint"], "e": "Step 3: Four areas."}, {"k": 4, "s": "How many SCA cases are there?", "o": ["12, of 12 minutes", "13, of 10 minutes", "10, of 15 minutes", "14, of 12 minutes"], "e": "Step 4: 12 × 12."}, {"k": 5, "s": "Commonest reason candidates run out of time?", "o": ["Too long on data gathering", "Too short an opening", "Asking ICE", "Summarising"], "e": "Step 5: Time management."}],
cgather:[{"k": 1, "s": "Patient: “I've been feeling off.” Best next question?", "o": ["“Tell me more about what you've noticed.”", "“Have you lost weight?”", "“Is it your thyroid?”", "“Any chest pain?”"], "e": "Step 1: Open first."}, {"k": 2, "s": "Which explores concerns?", "o": ["“Is there anything you're worried it might be?”", "“What do you think is causing it?”", "“What were you hoping for?”", "“When did it start?”"], "e": "Step 2: ICE."}, {"k": 3, "s": "“You don't smoke, do you?” is…", "o": ["Leading", "Open", "Focused", "Reflective"], "e": "Step 3: Avoid."}, {"k": 4, "s": "A Murtagh masquerade?", "o": ["Thyroid disease", "Migraine", "Eczema", "Osteoarthritis"], "e": "Step 4: Masquerades."}, {"k": 5, "s": "Best way to prevent doorknob problems?", "o": ["Ask about other concerns early", "Ask only at the end", "Limit to one problem", "Stand up early"], "e": "Step 5: Agenda setting."}],
csdm:[{"k": 1, "s": "NICE guideline on shared decision making?", "o": ["NG197", "NG56", "CG76", "NG5"], "e": "Step 1: 2021."}, {"k": 2, "s": "Most reliable check of understanding?", "o": ["Teach-back", "“Does that make sense?”", "A leaflet", "Repeating twice"], "e": "Step 2: Teach-back."}, {"k": 3, "s": "First step of the three-talk model?", "o": ["Team talk", "Option talk", "Decision talk", "Risk talk"], "e": "Step 3: Elwyn."}, {"k": 4, "s": "Must be included as an option?", "o": ["Doing nothing", "Only the doctor's preference", "Relative risks only", "Private options"], "e": "Step 4: NG197."}, {"k": 5, "s": "Man with capacity declines a statin. Action?", "o": ["Respect, document, keep offer open", "Capacity assessment", "Insist", "Tell his wife"], "e": "Step 5: Autonomy."}],
crisk:[{"k": 1, "s": "Clearest way to express a 2% risk?", "o": ["2 in 100 people", "0.02", "Small", "A 50% increase"], "e": "Step 1: Natural frequency."}, {"k": 2, "s": "“Common” side effect means…", "o": ["1 in 100 to 1 in 10", "Over 1 in 10", "1 in 1,000 to 1 in 100", "Under 1 in 10,000"], "e": "Step 2: Descriptor."}, {"k": 3, "s": "Problem with “halves your risk” alone?", "o": ["Relative risk exaggerates benefit", "It's absolute", "It's an NNT", "It has a time frame"], "e": "Step 3: Give absolute."}, {"k": 4, "s": "“90 survive” vs “10 die” changes choices: this is…", "o": ["Framing", "Recall bias", "Anchoring", "Hawthorne"], "e": "Step 4: Framing effect."}, {"k": 5, "s": "1 in 5,000 side effect is…", "o": ["Rare", "Uncommon", "Common", "Very rare"], "e": "Step 5: Descriptor."}],
cremote:[{"k": 1, "s": "First step in a telephone consultation?", "o": ["Confirm identity and privacy", "Presenting complaint", "Allergies", "Home BP"], "e": "Step 1: Safety first."}, {"k": 2, "s": "When should a remote consultation switch to face to face?", "o": ["When standards can't be met remotely", "Never", "Only if requested", "Only for children"], "e": "Step 2: GMC."}, {"k": 3, "s": "Online request for codeine, no records. GMC?", "o": ["Don't prescribe except in emergency", "7 days only", "After video", "If ID photo sent"], "e": "Step 3: CD rule."}, {"k": 4, "s": "RIF pain and vomiting by phone. Plan?", "o": ["Same-day face-to-face", "Telephone review tomorrow", "Antiemetic", "Paracetamol"], "e": "Step 4: Needs exam."}, {"k": 5, "s": "Call drops mid-consultation. Action?", "o": ["Call back on the agreed number", "Wait for them", "Close the case", "Text only"], "e": "Step 5: Callback."}],
cbadnews:[{"k": 1, "s": "“P” in SPIKES?", "o": ["Perception", "Planning", "Prognosis", "Privacy"], "e": "Step 1: What they know."}, {"k": 2, "s": "What is a warning shot?", "o": ["A brief signal bad news is coming", "A summary", "A safety net", "A letter"], "e": "Step 2: Before the news."}, {"k": 3, "s": "Patient falls silent after the news. Action?", "o": ["Wait", "Explain treatment", "Change subject", "Reassure"], "e": "Step 3: Silence."}, {"k": 4, "s": "Son asks you not to tell his capacitous mother. Approach?", "o": ["Explore, explain you can't lie, follow her wishes", "Agree", "Tell her in front of him", "Ask oncologist"], "e": "Step 4: Collusion."}, {"k": 5, "s": "When can information be withheld?", "o": ["If it would cause serious harm", "If family asks", "If upsetting", "Never"], "e": "Step 5: GMC."}],
cchallenge:[{"k": 1, "s": "Patient shouting about a delay. First response?", "o": ["Acknowledge and listen", "“No need to shout”", "“Not my fault”", "“Complain formally”"], "e": "Step 1: De-escalate."}, {"k": 2, "s": "FeverPAIN 1, wants antibiotics. Plan?", "o": ["Explain, self-care, safety net", "Penicillin V", "Back-up script", "Throat swab"], "e": "Step 2: No antibiotic."}, {"k": 3, "s": "Usual duration of acute cough?", "o": ["About 3 weeks", "3 days", "1 week", "6 weeks"], "e": "Step 3: NG120."}, {"k": 4, "s": "Ego states in transactional analysis?", "o": ["Parent, Adult, Child", "Id, ego, superego", "Victim, rescuer, persecutor", "ICE"], "e": "Step 4: Berne."}, {"k": 5, "s": "Patient threatens violence. Action?", "o": ["Leave and get help", "Continue calmly", "Restrain", "Prescribe"], "e": "Step 5: Safety."}],
cthird:[{"k": 1, "s": "Child offers to interpret a sensitive history. Action?", "o": ["Book a professional interpreter", "Let the child interpret", "Use reception", "Gestures"], "e": "Step 1: Never children."}, {"k": 2, "s": "Who should chaperone?", "o": ["Impartial trained person", "Partner", "Daughter", "New student"], "e": "Step 2: GMC."}, {"k": 3, "s": "Chaperone declined: record?", "o": ["Offer and decline", "Nothing", "Reason", "Signed form"], "e": "Step 3: Record."}, {"k": 4, "s": "Wife phones for husband's result (he has capacity). Action?", "o": ["Need his consent; listen", "Tell her", "Refuse to talk", "Ask DOB only"], "e": "Step 4: Confidentiality."}, {"k": 5, "s": "Exhausted carer. Offer?", "o": ["Carer's assessment", "Sedative", "Care home", "Nothing"], "e": "Step 5: Care Act."}],
ckids:[{"k": 1, "s": "15-year-old with her mother. Good practice?", "o": ["Offer time alone", "Talk only to mother", "Wait until asked", "Refuse"], "e": "Step 1: Time alone."}, {"k": 2, "s": "14-year-old wants the pill without parents. Guide?", "o": ["Fraser", "MCA", "Parental consent", "Section 47"], "e": "Step 2: Fraser."}, {"k": 3, "s": "12-year-old sexually active. Action?", "o": ["Safeguarding referral", "Confidential care", "Tell mother only", "Sexual health clinic"], "e": "Step 3: Under 13."}, {"k": 4, "s": "How to explain confidentiality?", "o": ["Confidential unless serious risk", "Completely confidential", "Parents told everything", "Not under 16"], "e": "Step 4: Limits."}, {"k": 5, "s": "16-year-old consents; parents object. Position?", "o": ["She can consent", "Parents decide", "Court needed", "Gillick test"], "e": "Step 5: Presumed capacity."}],
cmental:[{"k": 1, "s": "Does asking about suicide increase risk?", "o": ["No", "Yes", "Only in teens", "Only if early"], "e": "Step 1: Safe to ask."}, {"k": 2, "s": "NICE NG225 on risk tools?", "o": ["Don't use them to predict", "Use SAD PERSONS", "Use for discharge", "Stratify risk"], "e": "Step 2: No prediction."}, {"k": 3, "s": "After suicidal thoughts, ask about…", "o": ["Plans and means", "Sleep", "Alcohol only", "Work"], "e": "Step 3: Escalate questions."}, {"k": 4, "s": "Safe prescribing when at risk?", "o": ["Limited quantities, early review", "3 months' supply", "Avoid all", "Tricyclic"], "e": "Step 4: Means."}, {"k": 5, "s": "Samaritans number?", "o": ["116 123", "111", "999", "101"], "e": "Step 5: Free, 24 h."}],
cbehaviour:[{"k": 1, "s": "“I know I should, but not yet.” Stage?", "o": ["Contemplation", "Precontemplation", "Preparation", "Action"], "e": "Step 1: Ambivalence."}, {"k": 2, "s": "VBA steps?", "o": ["Ask, Advise, Act", "Assess, Advise, Arrange", "Ask, Assess, Assist", "Advise, Assist, Arrange"], "e": "Step 2: NCSCT."}, {"k": 3, "s": "Core MI skill?", "o": ["Reflective listening", "Confrontation", "Firm advice", "Warnings"], "e": "Step 3: OARS."}, {"k": 4, "s": "Low-risk drinking limit?", "o": ["14 units a week", "21 units", "28 units", "4 a day"], "e": "Step 4: CMOs."}, {"k": 5, "s": "Relapse after 4 months. Approach?", "o": ["Normalise and support", "Call it failure", "Wait a year", "Refuse NRT"], "e": "Step 5: Cycle."}],
cuncertain:[{"k": 1, "s": "Best safety net?", "o": ["Specific symptoms, timing and action", "“Come back if worse”", "“Probably nothing”", "“Ring if worried”"], "e": "Step 1: Specific."}, {"k": 2, "s": "Normal tests, wants colonoscopy, no red flags. Approach?", "o": ["Validate, explain, offer alternatives", "Order it", "Nothing wrong", "Psychiatry"], "e": "Step 2: Decline well."}, {"k": 3, "s": "Time as a diagnostic tool means…", "o": ["Planned review when safe", "Wait for return", "No tests ever", "Delay cancer referral"], "e": "Step 3: Safety-netted wait."}, {"k": 4, "s": "Best continuity for PPS?", "o": ["Scheduled reviews, one clinician", "On demand", "New specialist each time", "Repeat tests"], "e": "Step 4: Continuity."}, {"k": 5, "s": "NG206 advises against…", "o": ["Graded exercise therapy", "Energy management", "Symptom management", "Care planning"], "e": "Step 5: ME/CFS."}],
cmultimorb:[{"k": 1, "s": "NICE multimorbidity guideline?", "o": ["NG56", "NG5", "CG76", "NG197"], "e": "Step 1: 2016."}, {"k": 2, "s": "Proportion not taken as recommended?", "o": ["30–50%", "5%", "10–15%", "70–80%"], "e": "Step 2: CG76."}, {"k": 3, "s": "When to use compliance aids?", "o": ["Practical problems only", "Everyone on 5+", "Over 75s", "Whenever asked"], "e": "Step 3: CG76."}, {"k": 4, "s": "Stopped statin after reading a scare. Type?", "o": ["Intentional", "Unintentional", "Concordance", "Compliance"], "e": "Step 4: Beliefs."}, {"k": 5, "s": "Tool identifying frailty from records?", "o": ["eFI", "CFS", "MMSE", "Barthel"], "e": "Step 5: Electronic Frailty Index."}],
cbeliefs:[{"k": 1, "s": "Mammogram after a friend's diagnosis: HBM term?", "o": ["Cue to action", "Barrier", "Benefit", "Self-efficacy"], "e": "Step 1: HBM."}, {"k": 2, "s": "“If it's meant to happen, it will.”", "o": ["External locus of control", "Internal locus", "Self-efficacy", "Sick role"], "e": "Step 2: Rotter."}, {"k": 3, "s": "Who described the sick role?", "o": ["Parsons", "Rotter", "Mechanic", "Bandura"], "e": "Step 3: 1951."}, {"k": 4, "s": "Inverse care law author?", "o": ["Tudor Hart", "Balint", "Helman", "Neighbour"], "e": "Step 4: 1971."}, {"k": 5, "s": "Not part of the health belief model?", "o": ["Subjective norms", "Susceptibility", "Severity", "Cues to action"], "e": "Step 5: Planned behaviour."}],
cdilemma:[{"k": 1, "s": "Fit note for a holiday, no illness. Action?", "o": ["Explain kindly and offer alternatives", "Issue for stress", "Private note", "Refuse silently"], "e": "Step 1: Honesty."}, {"k": 2, "s": "Patient records the consultation openly. Position?", "o": ["Allowed; continue", "Illegal", "End it", "Delete after"], "e": "Step 2: Own record."}, {"k": 3, "s": "Expensive gift offered. Response?", "o": ["Decline or follow policy and register", "Accept privately", "Accept after treatment", "Accept if under £500"], "e": "Step 3: Boundaries."}, {"k": 4, "s": "Antibiotics for an unseen husband. Action?", "o": ["He needs his own assessment", "Prescribe in her name", "Prescribe in his", "Back-up script"], "e": "Step 4: Assessment."}, {"k": 5, "s": "Objecting GP and a request. Must…", "o": ["Ensure prompt access elsewhere", "Refuse and explain views", "Delay 2 weeks", "Counsel against"], "e": "Step 5: GMC."}],
cclosing:[{"k": 1, "s": "Chest pain mentioned at the door. Action?", "o": ["Assess now", "Book another day", "No time", "Leaflet"], "e": "Step 1: Red flag."}, {"k": 2, "s": "Best way to reduce doorknob problems?", "o": ["Ask early", "Ask at the end", "One problem only", "Stand up"], "e": "Step 2: Agenda."}, {"k": 3, "s": "Error in yesterday's note. Action?", "o": ["Add a dated correction", "Edit it", "Delete it", "Ignore"], "e": "Step 3: Records."}, {"k": 4, "s": "Best safety net for pending bloods?", "o": ["When checked and what if no contact", "No news is good news", "We'll let you know", "Call next month"], "e": "Step 4: Close loop."}, {"k": 5, "s": "Neighbour's “What if I'm wrong?” checkpoint?", "o": ["Safety netting", "Connecting", "Summarising", "Housekeeping"], "e": "Step 5: Neighbour."}],
eact:[{"k": 1, "s": "How many protected characteristics?", "o": ["Nine", "Seven", "Ten", "Twelve"], "e": "Step 1: Step 1."}, {"k": 2, "s": "Which applies only at work?", "o": ["Marriage and civil partnership", "Age", "Race", "Sex"], "e": "Step 2: Step 1."}, {"k": 3, "s": "Long-term means at least…", "o": ["12 months", "3 months", "6 months", "5 years"], "e": "Step 3: Disability test."}, {"k": 4, "s": "Disability from diagnosis?", "o": ["HIV", "Asthma", "Hypertension", "Hay fever"], "e": "Step 4: Deemed conditions."}, {"k": 5, "s": "Duty on ICBs to consider equality?", "o": ["PSED", "Duty of candour", "Caldicott", "Prevent"], "e": "Step 5: Section 149."}],
ediscrim:[{"k": 1, "s": "Photo ID rule excludes asylum seekers. Type?", "o": ["Indirect", "Direct", "Victimisation", "Harassment"], "e": "Step 1: Step 2."}, {"k": 2, "s": "Refused because her son is autistic?", "o": ["Direct, by association", "Indirect", "Lawful", "Victimisation"], "e": "Step 2: Step 1."}, {"k": 3, "s": "A hearing loop is which adjustment?", "o": ["Auxiliary aid", "Physical feature", "Practice change", "Positive action"], "e": "Step 3: Step 3."}, {"k": 4, "s": "Who pays for a BSL interpreter?", "o": ["Practice or commissioner", "Patient", "Family", "Charity"], "e": "Step 4: Step 4."}, {"k": 5, "s": "Removed after a discrimination complaint?", "o": ["Victimisation", "Harassment", "Indirect", "Lawful"], "e": "Step 5: Step 5."}],
eineq:[{"k": 1, "s": "Inverse care law author?", "o": ["Tudor Hart", "Marmot", "Rose", "Black"], "e": "Step 1: Step 2."}, {"k": 2, "s": "Proportionate universalism?", "o": ["Marmot", "Rose", "Acheson", "Crenshaw"], "e": "Step 2: Step 3."}, {"k": 3, "s": "Prevention paradox?", "o": ["Rose", "Marmot", "Tudor Hart", "Kleinman"], "e": "Step 3: Step 4."}, {"k": 4, "s": "Not an IMD domain?", "o": ["Ethnicity", "Income", "Crime", "Education"], "e": "Step 4: Step 5."}, {"k": 5, "s": "Healthy life expectancy gap?", "o": ["Nearly 20 years", "2 years", "5 years", "40 years"], "e": "Step 5: Evidence."}],
ecore20:[{"k": 1, "s": "What is Core20?", "o": ["Most deprived 20% nationally", "20 diseases", "Poorest 20% of a list", "20 ICBs"], "e": "Step 1: Step 1."}, {"k": 2, "s": "Who chooses PLUS groups?", "o": ["ICBs", "NHS England", "Practices", "CQC"], "e": "Step 2: Step 2."}, {"k": 3, "s": "An adult clinical area?", "o": ["Hypertension", "Osteoporosis", "Dementia", "Gout"], "e": "Step 3: Step 3."}, {"k": 4, "s": "Homeless man wants to register?", "o": ["Register him", "Refuse", "A&E only", "ID first"], "e": "Step 4: Step 4."}, {"k": 5, "s": "Practice moves to online-only booking?", "o": ["Restore equal phone and walk-in access", "Fine", "Only for over-65s", "Charge for phone"], "e": "Step 5: Step 5."}],
eethnic:[{"k": 1, "s": "Black man, 40, new hypertension?", "o": ["CCB", "ACE inhibitor", "Beta-blocker", "Thiazide"], "e": "Step 1: Step 1."}, {"k": 2, "s": "Adjust eGFR for ethnicity?", "o": ["No", "Yes, ×1.159", "Only in CKD 4", "Only for men"], "e": "Step 2: Step 2."}, {"k": 3, "s": "Obesity BMI in South Asian adults?", "o": ["27.5", "30", "25", "32.5"], "e": "Step 3: Step 3."}, {"k": 4, "s": "Diabetes risk check age, South Asian?", "o": ["25", "40", "18", "50"], "e": "Step 4: Step 4."}, {"k": 5, "s": "Oximeters in darker skin may…", "o": ["Overestimate", "Underestimate", "Be more accurate", "Fail completely"], "e": "Step 5: Step 5."}],
ebias:[{"k": 1, "s": "Institutional racism defined by…", "o": ["Macpherson", "Marmot", "Francis", "Cass"], "e": "Step 1: Step 2."}, {"k": 2, "s": "Explanatory model questions?", "o": ["Kleinman", "Pendleton", "Neighbour", "Balint"], "e": "Step 2: Step 4."}, {"k": 3, "s": "Black women maternal deaths 2022–24?", "o": ["Nearly 3×", "Same", "Half", "10×"], "e": "Step 3: Step 3."}, {"k": 4, "s": "Framework for race equality in mental health trusts?", "o": ["PCREF", "WRES", "AIS", "Core20"], "e": "Step 4: Evidence."}, {"k": 5, "s": "Note says “non-compliant”. Response?", "o": ["Explore barriers", "Stop medication", "Remove from list", "Add warning"], "e": "Step 5: Step 1."}],
eld:[{"k": 1, "s": "Annual health check age?", "o": ["14", "18", "5", "25"], "e": "Step 1: Step 2."}, {"k": 2, "s": "Programme reviewing deaths?", "o": ["LeDeR", "STOMP", "MBRRACE", "NCEPOD"], "e": "Step 2: Step 3."}, {"k": 3, "s": "Risperidone for behaviour for 8 years?", "o": ["STOMP review", "Increase dose", "Add lorazepam", "No action"], "e": "Step 3: Step 4."}, {"k": 4, "s": "Down syndrome annual blood test?", "o": ["TFTs", "LFTs", "PSA", "Vitamin D"], "e": "Step 4: Clinical."}, {"k": 5, "s": "New aggression in a man with learning disability?", "o": ["Look for pain", "Increase antipsychotic", "Police", "Behaviour contract"], "e": "Step 5: Step 5."}],
eaccess:[{"k": 1, "s": "New sixth AIS step?", "o": ["Review", "Identify", "Flag", "Share"], "e": "Step 1: Step 1."}, {"k": 2, "s": "Deaf woman's child offers to interpret?", "o": ["Book a BSL interpreter", "Let him", "Lip-read", "Write only"], "e": "Step 2: Step 3."}, {"k": 3, "s": "Who completes a CVI?", "o": ["Ophthalmologist", "GP", "Optometrist", "Social worker"], "e": "Step 3: Step 5."}, {"k": 4, "s": "Disability caused by society's barriers?", "o": ["Social model", "Medical model", "HBM", "Stages of change"], "e": "Step 4: Step 2."}, {"k": 5, "s": "Patient explains it back in her own words?", "o": ["Teach-back", "Safety netting", "Signposting", "MI"], "e": "Step 5: Step 4."}],
etrans:[{"k": 1, "s": "Is a GRC needed for protection?", "o": ["No", "Yes", "Only at work", "Only over 25"], "e": "Step 1: Step 1."}, {"k": 2, "s": "Trans man registered male, has a cervix?", "o": ["Arrange smear", "No screening", "Auto invited", "From 50"], "e": "Step 2: Step 4."}, {"k": 3, "s": "Trans woman registered female, 65?", "o": ["Arrange AAA screening", "Not needed", "Auto invited", "Bowel only"], "e": "Step 3: Step 4."}, {"k": 4, "s": "Gender marker change on record?", "o": ["New NHS number", "No change", "Record deleted", "GRC needed"], "e": "Step 4: Step 3."}, {"k": 5, "s": "Testosterone and contraception?", "o": ["Not contraceptive", "Reliable", "Only with periods", "Combined pill first"], "e": "Step 5: Clinical."}],
elgbt:[{"k": 1, "s": "Where is PrEP prescribed?", "o": ["Sexual health services", "GP FP10", "Pharmacy only", "A&E"], "e": "Step 1: Step 3."}, {"k": 2, "s": "HPV vaccine age limit for GBMSM?", "o": ["45", "25", "18", "Any age"], "e": "Step 2: Step 4."}, {"k": 3, "s": "Lesbian woman, 30: smear?", "o": ["Yes", "No", "Only if symptoms", "From 50"], "e": "Step 3: Step 5."}, {"k": 4, "s": "HIV test at registration threshold?", "o": ["2 per 1,000", "1 per 100,000", "5 per 100", "Never"], "e": "Step 4: Step 2."}, {"k": 5, "s": "Undetectable viral load?", "o": ["Untransmittable", "Halved risk", "Same risk", "Unknown"], "e": "Step 5: Step 3."}],
ebelief:[{"k": 1, "s": "Parents decline nasal flu for gelatin?", "o": ["Injectable vaccine", "No alternative", "Oseltamivir", "Skip this year"], "e": "Step 1: Step 2."}, {"k": 2, "s": "Gelatin-free MMR?", "o": ["Priorix", "M-M-RvaxPro", "Infanrix", "Fluenz"], "e": "Step 2: Step 3."}, {"k": 3, "s": "Break fast threshold (low)?", "o": ["3.9 mmol/L", "6.0", "2.0", "None"], "e": "Step 3: Step 4."}, {"k": 4, "s": "Highest hypo risk in Ramadan?", "o": ["Gliclazide", "Metformin", "Sitagliptin", "Pioglitazone"], "e": "Step 4: Step 4."}, {"k": 5, "s": "When can't you conscientiously object?", "o": ["Emergency", "Over-18s", "Busy clinic", "Weekends"], "e": "Step 5: Step 1."}],
emigrant:[{"k": 1, "s": "Undocumented migrant wants to register?", "o": ["Register free", "Passport first", "A&E only", "Charge"], "e": "Step 1: Step 1."}, {"k": 2, "s": "Chargeable for an undocumented migrant?", "o": ["Elective hip replacement", "A&E", "HIV treatment", "TB treatment"], "e": "Step 2: Step 2."}, {"k": 3, "s": "No vaccine records?", "o": ["Assume unimmunised", "Assume complete", "Antibodies first", "No vaccines"], "e": "Step 3: Step 3."}, {"k": 4, "s": "Eosinophilia before prednisolone?", "o": ["Test strongyloides", "Start steroids", "BCG", "Vitamin D"], "e": "Step 4: Step 4."}, {"k": 5, "s": "Adult NRM referral needs?", "o": ["Consent", "Court order", "Police permission", "Nothing"], "e": "Step 5: Step 5."}],
einclusion:[{"k": 1, "s": "Rough sleeper wants to register?", "o": ["Use practice address", "Refuse", "1 week only", "Police check"], "e": "Step 1: Step 2."}, {"k": 2, "s": "Not named in the duty to refer?", "o": ["GP practices", "A&E", "Prisons", "Jobcentres"], "e": "Step 2: Step 3."}, {"k": 3, "s": "Peak overdose risk after release?", "o": ["First 2 weeks", "6 months", "1 year", "Never"], "e": "Step 3: Step 4."}, {"k": 4, "s": "Irish Travellers protected under…", "o": ["Race", "Religion", "Not protected", "Disability"], "e": "Step 4: Step 5."}, {"k": 5, "s": "Average age at death, homeless men?", "o": ["About 45", "About 25", "About 76", "About 60"], "e": "Step 5: Step 1."}],
ecarers:[{"k": 1, "s": "Age protection in services since?", "o": ["2012", "2010", "2016", "Never"], "e": "Step 1: Step 1."}, {"k": 2, "s": "Who gets a carer's assessment?", "o": ["Any carer with needs", "Only 35+ hours", "Only on benefits", "Only live-in"], "e": "Step 2: Step 2."}, {"k": 3, "s": "Boy misses school to care for mum?", "o": ["Young carer's assessment", "No action", "Police", "CAMHS only"], "e": "Step 3: Step 3."}, {"k": 4, "s": "Carer's leave entitlement?", "o": ["1 week unpaid", "2 weeks paid", "1 day paid", "Unlimited"], "e": "Step 4: Step 4."}, {"k": 5, "s": "Veteran with PTSD?", "o": ["Op COURAGE", "Op RESTORE", "Op NOVA", "DMS"], "e": "Step 5: Step 5."}],
efgm:[{"k": 1, "s": "Girl, 15, discloses FGM?", "o": ["Report to police yourself", "Record only", "Ask mother", "FGM clinic only"], "e": "Step 1: Step 2."}, {"k": 2, "s": "Type 3 FGM?", "o": ["Infibulation", "Prepuce removal", "Pricking", "Labia only"], "e": "Step 2: Step 1."}, {"k": 3, "s": "Adult with FGM, two daughters?", "o": ["Assess daughters' risk", "Report mother to police", "No action", "Examine daughters"], "e": "Step 3: Step 3."}, {"k": 4, "s": "Leading direct cause of maternal death?", "o": ["Thrombosis", "Haemorrhage", "Sepsis", "Pre-eclampsia"], "e": "Step 4: Step 4."}, {"k": 5, "s": "Menopause diagnosis at 48?", "o": ["Clinical", "FSH ×2", "Ultrasound", "AMH"], "e": "Step 5: Step 5."}],
eworkplace:[{"k": 1, "s": "From 30 October 2026, employers must take…", "o": ["All reasonable steps", "Reasonable steps", "No steps", "Policy only"], "e": "Step 1: Step 2."}, {"k": 2, "s": "Standard for race equality in NHS staff?", "o": ["WRES", "WDES", "AIS", "PCREF"], "e": "Step 2: Step 3."}, {"k": 3, "s": "BAPIO v RCGP outcome?", "o": ["CSA lawful", "CSA unlawful", "CSA scrapped", "Not heard"], "e": "Step 3: Step 4."}, {"k": 4, "s": "Flexible working request from?", "o": ["Day one", "26 weeks", "1 year", "2 years"], "e": "Step 4: Step 5."}, {"k": 5, "s": "Colleague's sexual comments to a nurse?", "o": ["Act and raise it", "Ignore", "Wait for appraisal", "Tell patients"], "e": "Step 5: Step 1."}],
vebp:[{"k": 1, "s": "Three parts of EBP?", "o": ["Evidence, expertise, values", "Guidelines, audit, research", "Cost, safety, efficacy", "NICE, CKS, BNF"], "e": "Step 1: Step 1."}, {"k": 2, "s": "“C” in PICO?", "o": ["Comparison", "Cost", "Condition", "Context"], "e": "Step 2: Step 2."}, {"k": 3, "s": "Top of the 6S pyramid?", "o": ["Systems", "Studies", "Syntheses", "Synopses"], "e": "Step 3: Step 3."}, {"k": 4, "s": "Which is a POEM?", "o": ["Hip fracture", "Bone density", "HbA1c", "LDL"], "e": "Step 4: Step 4."}, {"k": 5, "s": "Last of the 5 As?", "o": ["Assess", "Apply", "Appraise", "Ask"], "e": "Step 5: Step 5."}],
vgrade:[{"k": 1, "s": "Best design for prognosis?", "o": ["Cohort", "RCT", "Case–control", "Case report"], "e": "Step 1: Step 1."}, {"k": 2, "s": "GRADE levels?", "o": ["Four", "Three", "Five", "Two"], "e": "Step 2: Step 2."}, {"k": 3, "s": "Studies disagree. Domain?", "o": ["Inconsistency", "Imprecision", "Indirectness", "Bias"], "e": "Step 3: Step 3."}, {"k": 4, "s": "NICE wording for weaker recommendation?", "o": ["Consider", "Offer", "Must", "Refer"], "e": "Step 4: Step 4."}, {"k": 5, "s": "Funding after a positive TA?", "o": ["Within 3 months", "Never", "2 years", "Voluntary"], "e": "Step 5: Step 5."}],
vappraise:[{"k": 1, "s": "Checklist for an RCT?", "o": ["CONSORT", "PRISMA", "STROBE", "STARD"], "e": "Step 1: Step 2."}, {"k": 2, "s": "Checklist for a case–control study?", "o": ["STROBE", "CONSORT", "PRISMA", "CHEERS"], "e": "Step 2: Step 3."}, {"k": 3, "s": "Tool for diagnostic study bias?", "o": ["QUADAS-2", "AMSTAR 2", "RoB 2", "CASP"], "e": "Step 3: Step 4."}, {"k": 4, "s": "First appraisal question?", "o": ["Valid?", "Significant?", "Recent?", "Funded?"], "e": "Step 4: Step 1."}, {"k": 5, "s": "Asymmetric funnel plot?", "o": ["Publication bias", "No bias", "Large effect", "Good blinding"], "e": "Step 5: Step 5."}],
vwisely:[{"k": 1, "s": "Research-to-practice gap?", "o": ["17 years", "6 months", "2 years", "50 years"], "e": "Step 1: Step 1."}, {"k": 2, "s": "Protecting from overmedicalisation?", "o": ["Quaternary prevention", "Primary", "Secondary", "Tertiary"], "e": "Step 2: Step 3."}, {"k": 3, "s": "Choosing Wisely questions?", "o": ["BRAN", "SOCRATES", "ICE", "SPIKES"], "e": "Step 3: Step 3."}, {"k": 4, "s": "Who enforces the ABPI Code?", "o": ["PMCPA", "MHRA", "GMC", "NICE"], "e": "Step 4: Step 5."}, {"k": 5, "s": "Best evidence-based implementation strategy?", "o": ["Audit and feedback", "Leaflets alone", "Penalties", "Posters"], "e": "Step 5: Step 2."}],
vethics:[{"k": 1, "s": "First code: consent essential?", "o": ["Nuremberg", "Helsinki", "Belmont", "Geneva"], "e": "Step 1: Step 1."}, {"k": 2, "s": "Comparing care with NICE targets needs a REC?", "o": ["No: audit", "Yes", "Only if published", "Only with MHRA"], "e": "Step 2: Step 2."}, {"k": 3, "s": "Who authorises drug trials?", "o": ["MHRA", "NICE", "GMC", "CQC"], "e": "Step 3: Step 3."}, {"k": 4, "s": "Patient leaves a trial?", "o": ["Allowed, care unaffected", "Not allowed", "Needs a reason", "Loses NHS care"], "e": "Step 4: Step 4."}, {"k": 5, "s": "Making up data?", "o": ["Fabrication", "Falsification", "Plagiarism", "Spin"], "e": "Step 5: Step 5."}],
vlearn:[{"k": 1, "s": "Andragogy?", "o": ["Knowles", "Kolb", "Miller", "Bloom"], "e": "Step 1: Step 1."}, {"k": 2, "s": "First stage of Kolb?", "o": ["Concrete experience", "Reflection", "Theory", "Experiment"], "e": "Step 2: Step 2."}, {"k": 3, "s": "Can do with help?", "o": ["Zone of proximal development", "Unconscious competence", "Novice", "Surface learning"], "e": "Step 3: Step 3."}, {"k": 4, "s": "SCA tests which Miller level?", "o": ["Shows how", "Knows", "Does", "Knows how"], "e": "Step 4: Step 4."}, {"k": 5, "s": "Consistent results?", "o": ["Reliability", "Validity", "Acceptability", "Impact"], "e": "Step 5: Step 5."}],
vteach:[{"k": 1, "s": "Pendleton step 1?", "o": ["Learner: what went well", "Teacher: what went wrong", "Action plan", "Teacher: what went well"], "e": "Step 1: Step 1."}, {"k": 2, "s": "“E” in SET-GO?", "o": ["What else did you see?", "Evaluate", "Explain", "Examine"], "e": "Step 2: Step 2."}, {"k": 3, "s": "First microskill?", "o": ["Get a commitment", "Give the answer", "Correct mistakes", "Teach a rule"], "e": "Step 3: Step 3."}, {"k": 4, "s": "Peyton step 1?", "o": ["Silent demonstration", "Learner performs", "Explain slowly", "Learner explains"], "e": "Step 4: Step 4."}, {"k": 5, "s": "Team arguing over roles?", "o": ["Storming", "Forming", "Norming", "Performing"], "e": "Step 5: Step 5."}],
vreflect:[{"k": 1, "s": "Last Gibbs stage?", "o": ["Action plan", "Description", "Feelings", "Analysis"], "e": "Step 1: Step 1."}, {"k": 2, "s": "Reflection in action?", "o": ["Schön", "Gibbs", "Kolb", "Knowles"], "e": "Step 2: Step 2."}, {"k": 3, "s": "Revalidation cycle?", "o": ["5 years", "1 year", "3 years", "10 years"], "e": "Step 3: Step 3."}, {"k": 4, "s": "Supporting information?", "o": ["Significant events", "Income", "List size", "Patients seen"], "e": "Step 4: Step 4."}, {"k": 5, "s": "Cynical, detached GP?", "o": ["Depersonalisation", "Exhaustion", "Low accomplishment", "Presenteeism"], "e": "Step 5: Step 5."}],
qcont:[{"k": 1, "s": "Same GP over years?", "o": ["Relational", "Informational", "Management", "Episodic"], "e": "Step 1: Step 1."}, {"k": 2, "s": "Continuity and mortality?", "o": ["Lower mortality", "No effect", "Higher mortality", "Unknown"], "e": "Step 2: Step 2."}, {"k": 3, "s": "Practice-level index from Exeter?", "o": ["SLICC", "UPC", "QRISK", "IMD"], "e": "Step 3: Step 3."}, {"k": 4, "s": "Who benefits most?", "o": ["Frail multimorbid older people", "Travellers", "One-off UTIs", "Sick notes"], "e": "Step 4: Step 4."}, {"k": 5, "s": "2026/27 PCN duty?", "o": ["Risk-stratify cohorts", "Nothing", "Abolish named GPs", "Children only"], "e": "Step 5: Step 5."}],
qquality:[{"k": 1, "s": "% with annual foot check?", "o": ["Process", "Structure", "Outcome", "Balancing"], "e": "Step 1: Step 1."}, {"k": 2, "s": "Darzi's three?", "o": ["Safety, effectiveness, experience", "Cost, speed, access", "STEEEP", "Structure, process, outcome"], "e": "Step 2: Step 2."}, {"k": 3, "s": "Fridge too warm: key question?", "o": ["Safe", "Effective", "Caring", "Responsive"], "e": "Step 3: Step 3."}, {"k": 4, "s": "Duty of candour regulation?", "o": ["20", "12", "251", "1"], "e": "Step 4: Step 4."}, {"k": 5, "s": "Exception coding to boost QOF?", "o": ["Gaming", "Positive action", "Benchmarking", "Audit"], "e": "Step 5: Step 5."}],
qsafety:[{"k": 1, "s": "Wrong drug clicked?", "o": ["Slip", "Lapse", "Mistake", "Violation"], "e": "Step 1: Step 1."}, {"k": 2, "s": "Understaffing and bad IT design?", "o": ["Latent conditions", "Active failure", "Violation", "Slip"], "e": "Step 2: Step 2."}, {"k": 3, "s": "Would a peer do the same?", "o": ["Substitution test", "Foresight test", "Health test", "Bolam"], "e": "Step 3: Step 3."}, {"k": 4, "s": "Learning from success?", "o": ["Safety-II", "Safety-I", "PSIRF", "RCA"], "e": "Step 4: Step 4."}, {"k": 5, "s": "Replaced NRLS?", "o": ["LFPSE", "Yellow Card", "PSIRF", "Datix"], "e": "Step 5: Step 5."}],
qdiag:[{"k": 1, "s": "Fast intuitive thinking?", "o": ["System 1", "System 2", "Bayes", "Heuristic-free"], "e": "Step 1: Step 1."}, {"k": 2, "s": "First impression sticks?", "o": ["Anchoring", "Availability", "Framing", "Momentum"], "e": "Step 2: Step 2."}, {"k": 3, "s": "Best debiasing step?", "o": ["“What else could it be?”", "See faster", "Skip examination", "Order everything"], "e": "Step 3: Step 3."}, {"k": 4, "s": "Who acts on a result?", "o": ["Requester", "Lab", "Receptionist", "Patient"], "e": "Step 4: Step 4."}, {"k": 5, "s": "“We'll call if abnormal”?", "o": ["Unsafe", "Best practice", "Required", "GDPR breach"], "e": "Step 5: Step 5."}],
qinterface:[{"k": 1, "s": "Discharge summary deadline?", "o": ["24 hours", "7 days", "14 days", "1 month"], "e": "Step 1: Step 1."}, {"k": 2, "s": "Hospital MRI result?", "o": ["Hospital tells patient", "GP chases", "Patient waits", "Nobody"], "e": "Step 2: Step 2."}, {"k": 3, "s": "Red-list drug request?", "o": ["Decline", "Prescribe", "Half dose", "Patient buys"], "e": "Step 3: Step 3."}, {"k": 4, "s": "Reconcile after discharge?", "o": ["Within 1 week", "3 months", "Annual review", "Never"], "e": "Step 4: Step 4."}, {"k": 5, "s": "FDS?", "o": ["28 days", "14 days", "62 days", "18 weeks"], "e": "Step 5: Step 5."}],
qrxsys:[{"k": 1, "s": "Items with an error?", "o": ["1 in 20", "1 in 2", "1 in 2,000", "None"], "e": "Step 1: Step 1."}, {"k": 2, "s": "Pharmacist + IT searches?", "o": ["PINCER", "eRD", "SMR", "EPS"], "e": "Step 2: Step 2."}, {"k": 3, "s": "Lithium level overdue?", "o": ["Check before issuing", "Issue anyway", "Stop", "6 months' supply"], "e": "Step 3: Step 3."}, {"k": 4, "s": "Care home, 14 drugs?", "o": ["SMR", "eRD", "Nothing", "A&E"], "e": "Step 4: Step 4."}, {"k": 5, "s": "Signing 80 unchecked repeats?", "o": ["Signer responsible", "Fine", "Pharmacist responsible", "Receptionist responsible"], "e": "Step 5: Step 5."}],
qqi:[{"k": 1, "s": "Three questions model?", "o": ["Model for Improvement", "SEIPS", "Donabedian", "Pendleton"], "e": "Step 1: Step 1."}, {"k": 2, "s": "“S” in PDSA?", "o": ["Study", "Solve", "Spread", "Standard"], "e": "Step 2: Step 2."}, {"k": 3, "s": "Unintended effect measure?", "o": ["Balancing", "Outcome", "Process", "Structure"], "e": "Step 3: Step 3."}, {"k": 4, "s": "Shift on a run chart?", "o": ["6+ points one side", "2 points", "3 points", "10 points"], "e": "Step 4: Step 4."}, {"k": 5, "s": "80/20 rule?", "o": ["Pareto", "Fishbone", "Process map", "SPC"], "e": "Step 5: Step 5."}],
qteam:[{"k": 1, "s": "Who's responsible after delegating?", "o": ["Delegating doctor for the decision", "Nobody", "Receptionist", "Patient"], "e": "Step 1: Step 2."}, {"k": 2, "s": "New PA title?", "o": ["Physician assistant", "Associate doctor", "Medical associate", "Clinical officer"], "e": "Step 2: Step 3."}, {"k": 3, "s": "NHS negligence claim cover?", "o": ["CNSGP", "MDO", "CQC", "ICB"], "e": "Step 3: Step 4."}, {"k": 4, "s": "GMC hearing support?", "o": ["MDO", "CNSGP", "NHS Resolution", "CQC"], "e": "Step 4: Step 4."}, {"k": 5, "s": "BMA safe daily contacts?", "o": ["About 25", "About 10", "About 60", "No limit"], "e": "Step 5: Step 5."}],
lstyles:[{"k": 1, "s": "“Come with me”?", "o": ["Authoritative", "Coercive", "Pacesetting", "Affiliative"], "e": "Step 1: Step 1."}, {"k": 2, "s": "Vision and four Is?", "o": ["Transformational", "Transactional", "Servant", "Situational"], "e": "Step 2: Step 2."}, {"k": 3, "s": "New receptionist needs?", "o": ["Directing", "Delegating", "Supporting", "Coaching"], "e": "Step 3: Step 3."}, {"k": 4, "s": "EI component?", "o": ["Self-regulation", "IQ", "Seniority", "Charisma"], "e": "Step 4: Step 4."}, {"k": 5, "s": "HLM dimensions?", "o": ["Nine", "Five", "Six", "Twelve"], "e": "Step 5: Step 5."}],
lteams:[{"k": 1, "s": "Creative, ignores details?", "o": ["Plant", "Implementer", "Shaper", "Specialist"], "e": "Step 1: Step 1."}, {"k": 2, "s": "Task, team, individual?", "o": ["Adair", "Belbin", "Maslow", "Herzberg"], "e": "Step 2: Step 2."}, {"k": 3, "s": "Pay in Herzberg?", "o": ["Hygiene", "Motivator", "Neither", "Both"], "e": "Step 3: Step 3."}, {"k": 4, "s": "Staff need close control?", "o": ["Theory X", "Theory Y", "Servant", "Situational"], "e": "Step 4: Step 4."}, {"k": 5, "s": "Lencioni's base?", "o": ["Absence of trust", "Results", "Conflict", "Commitment"], "e": "Step 5: Step 5."}],
lchange:[{"k": 1, "s": "Lewin's last stage?", "o": ["Refreeze", "Unfreeze", "Anchor", "Review"], "e": "Step 1: Step 1."}, {"k": 2, "s": "Kotter step 1?", "o": ["Urgency", "Vision", "Coalition", "Quick wins"], "e": "Step 2: Step 2."}, {"k": 3, "s": "Share of laggards?", "o": ["16%", "2.5%", "13.5%", "34%"], "e": "Step 3: Step 3."}, {"k": 4, "s": "SWOT internal elements?", "o": ["Strengths, weaknesses", "Opportunities, threats", "All four", "None"], "e": "Step 4: Step 4."}, {"k": 5, "s": "High power, low interest?", "o": ["Keep satisfied", "Manage closely", "Keep informed", "Monitor"], "e": "Step 5: Step 5."}],
lconflict:[{"k": 1, "s": "Win–win mode?", "o": ["Collaborating", "Competing", "Avoiding", "Accommodating"], "e": "Step 1: Step 1."}, {"k": 2, "s": "Your fallback?", "o": ["BATNA", "SWOT", "PDSA", "SBAR"], "e": "Step 2: Step 2."}, {"k": 3, "s": "Persecutor, victim, rescuer?", "o": ["Karpman", "Berne", "Belbin", "Tuckman"], "e": "Step 3: Step 3."}, {"k": 4, "s": "Partner intoxicated before surgery?", "o": ["Stop and escalate", "Wait", "Next meeting", "Ignore"], "e": "Step 4: Step 4."}, {"k": 5, "s": "Confidential advice on a struggling doctor?", "o": ["PPA", "CQC", "Healthwatch", "NHS 111"], "e": "Step 5: Step 5."}],
lbusiness:[{"k": 1, "s": "Law for partnerships?", "o": ["Partnership Act 1890", "Companies Act", "NHS Act", "Equality Act"], "e": "Step 1: Step 1."}, {"k": 2, "s": "Partner liable for all debts?", "o": ["Joint and several", "Limited", "None", "Only seniors"], "e": "Step 2: Step 2."}, {"k": 3, "s": "Global sum weighting?", "o": ["Carr–Hill", "QRISK", "Townsend", "IMD"], "e": "Step 3: Step 3."}, {"k": 4, "s": "Dispensing distance?", "o": ["1.6 km", "100 m", "5 km", "10 km"], "e": "Step 4: Step 4."}, {"k": 5, "s": "Lifetime allowance?", "o": ["Abolished 2024", "Doubled", "£1m", "Introduced"], "e": "Step 5: Step 5."}],
lemploy:[{"k": 1, "s": "Right to work check?", "o": ["Before starting", "After probation", "Within a month", "Never"], "e": "Step 1: Step 1."}, {"k": 2, "s": "Written statement?", "o": ["Day one", "2 months", "6 months", "On request"], "e": "Step 2: Step 2."}, {"k": 3, "s": "Holiday minimum?", "o": ["5.6 weeks", "4 weeks", "3 weeks", "6 weeks"], "e": "Step 3: Step 3."}, {"k": 4, "s": "SSP from April 2026?", "o": ["Day one", "Day 4", "Day 8", "2 weeks"], "e": "Step 4: Step 4."}, {"k": 5, "s": "Unfair dismissal from 2027?", "o": ["6 months", "2 years", "1 year", "Day one"], "e": "Step 5: Step 5."}],
lsafety:[{"k": 1, "s": "Written risk assessment from?", "o": ["5 employees", "1", "10", "50"], "e": "Step 1: Step 2."}, {"k": 2, "s": "Over-7-day injury report to?", "o": ["HSE", "CQC", "ICB", "GMC"], "e": "Step 2: Step 3."}, {"k": 3, "s": "Methotrexate sharps?", "o": ["Purple lid", "Orange lid", "Yellow lid", "Tiger"], "e": "Step 3: Step 4."}, {"k": 4, "s": "Vaccine fridge range?", "o": ["2–8 °C", "0–4 °C", "8–15 °C", "Room temp"], "e": "Step 4: Step 5."}, {"k": 5, "s": "Chemicals law?", "o": ["COSHH", "RIDDOR", "HSWA only", "Fire Order"], "e": "Step 5: Step 1."}],
lgovern:[{"k": 1, "s": "Who defined clinical governance?", "o": ["Scally and Donaldson", "Donabedian", "Reason", "Caldicott"], "e": "Step 1: Step 1."}, {"k": 2, "s": "L 4 × C 5?", "o": ["20", "9", "1", "45"], "e": "Step 2: Step 2."}, {"k": 3, "s": "Buying insurance?", "o": ["Transfer", "Treat", "Tolerate", "Terminate"], "e": "Step 3: Step 3."}, {"k": 4, "s": "Caldicott principles?", "o": ["Eight", "Six", "Seven", "Ten"], "e": "Step 4: Step 5."}, {"k": 5, "s": "UK GDPR role?", "o": ["DPO", "RO", "CDAO", "Medical examiner"], "e": "Step 5: Step 5."}],
phprev:[{"k": 1, "s": "Bowel screening is?", "o": ["Secondary prevention", "Primary prevention", "Tertiary prevention", "Primordial prevention"], "e": "Step 1: Step 2."}, {"k": 2, "s": "Salt cut in all bread?", "o": ["Population strategy", "High-risk strategy", "Quaternary prevention", "Tertiary prevention"], "e": "Step 2: Step 3."}, {"k": 3, "s": "Who writes the JSNA?", "o": ["Health and Wellbeing Board", "CQC", "UKHSA", "The PCN"], "e": "Step 3: Step 4."}, {"k": 4, "s": "Need versus neighbours?", "o": ["Comparative", "Normative", "Felt", "Expressed"], "e": "Step 4: Step 4."}, {"k": 5, "s": "Who commissions stop smoking services?", "o": ["Local authority", "NHS England", "The practice", "UKHSA"], "e": "Step 5: Step 5."}],
pchildimm:[{"k": 1, "s": "Rotavirus first dose latest?", "o": ["15 weeks", "8 weeks", "24 weeks", "1 year"], "e": "Step 1: Step 1."}, {"k": 2, "s": "Vaccines at 16 weeks?", "o": ["6-in-1 and PCV", "6-in-1 and MenB", "MMRV", "Hib/MenC"], "e": "Step 2: Step 2."}, {"k": 3, "s": "Removed from 1 year?", "o": ["Hib/MenC", "PCV", "MenB", "MMRV"], "e": "Step 3: Step 3."}, {"k": 4, "s": "Second MMRV given at?", "o": ["18 months", "1 year", "3 years 4 months", "14 years"], "e": "Step 4: Step 4."}, {"k": 5, "s": "RSV vaccine in pregnancy from?", "o": ["28 weeks", "16 weeks", "12 weeks", "36 weeks"], "e": "Step 5: Step 5."}],
padultimm:[{"k": 1, "s": "Flu start for most adults?", "o": ["1 October", "1 September", "1 August", "1 November"], "e": "Step 1: Step 1."}, {"k": 2, "s": "Pneumococcal at 65?", "o": ["PCV20", "PPV23", "PCV13", "MenACWY"], "e": "Step 2: Step 2."}, {"k": 3, "s": "Shingrix for 30-year-old on biologics?", "o": ["Eligible", "Wait until 50", "Contraindicated", "Zostavax instead"], "e": "Step 3: Step 3."}, {"k": 4, "s": "RSV for 84-year-old?", "o": ["Eligible", "Too old", "Only in care homes", "Annual dose"], "e": "Step 4: Step 4."}, {"k": 5, "s": "Asplenia needs?", "o": ["PCV, MenB, MenACWY, flu", "BCG", "Yellow fever", "MMR only"], "e": "Step 5: Step 5."}],
pvaccine:[{"k": 1, "s": "Live vaccine?", "o": ["Rotavirus", "Shingrix", "PCV", "HPV"], "e": "Step 1: Step 1."}, {"k": 2, "s": "R0 of 4: threshold?", "o": ["75%", "25%", "50%", "96%"], "e": "Step 2: Step 2."}, {"k": 3, "s": "Egg allergy and MMR?", "o": ["Give as normal", "Hospital only", "Omit", "Split doses"], "e": "Step 3: Step 3."}, {"k": 4, "s": "Interrupted course?", "o": ["Continue it", "Restart", "Check antibodies", "Abandon"], "e": "Step 4: Step 4."}, {"k": 5, "s": "“Nobody gets measles now”?", "o": ["Complacency", "Confidence", "Convenience", "Calculation"], "e": "Step 5: Step 5."}],
pprotect:[{"k": 1, "s": "Chickenpox exclusion?", "o": ["5 days from rash", "Until spots gone", "24 hours", "None"], "e": "Step 1: Step 1."}, {"k": 2, "s": "Pregnant, not immune, chickenpox contact?", "o": ["Antiviral from day 7", "Varicella vaccine", "Reassure", "Immediate aciclovir for 3 days"], "e": "Step 2: Step 2."}, {"k": 3, "s": "Highest malaria risk traveller?", "o": ["Visiting friends and relatives", "Business traveller", "Cruise passenger", "Skier"], "e": "Step 3: Step 3."}, {"k": 4, "s": "Free NHS travel vaccine?", "o": ["Typhoid", "Yellow fever", "Rabies", "Japanese encephalitis"], "e": "Step 4: Step 4."}, {"k": 5, "s": "Atovaquone–proguanil after return?", "o": ["7 days", "4 weeks", "1 day", "2 weeks"], "e": "Step 5: Step 5."}],
ptobacco:[{"k": 1, "s": "Smoke-free generation born from?", "o": ["1 January 2009", "1 January 2000", "2010", "2005"], "e": "Step 1: Step 1."}, {"k": 2, "s": "Most effective tobacco measure?", "o": ["Raising taxes", "Pack warnings", "Leaflets", "Mass media"], "e": "Step 2: Step 2."}, {"k": 3, "s": "Best quit approach?", "o": ["Support plus medication", "Willpower", "Leaflet", "Hypnosis"], "e": "Step 3: Step 3."}, {"k": 4, "s": "750 ml of 12% wine?", "o": ["9 units", "6 units", "12 units", "7.5 units"], "e": "Step 4: Step 4."}, {"k": 5, "s": "MUP in Wales from October 2026?", "o": ["65p", "50p", "None", "40p"], "e": "Step 5: Step 5."}],
pobesity:[{"k": 1, "s": "Sugar levy paid by?", "o": ["Producers", "Shoppers", "Cafés", "Schools"], "e": "Step 1: Step 1."}, {"k": 2, "s": "Children 5–18 need?", "o": ["Average 60 minutes a day", "150 minutes a week", "180 minutes a day", "30 minutes"], "e": "Step 2: Step 2."}, {"k": 3, "s": "Adult salt limit?", "o": ["6 g", "3 g", "10 g", "12 g"], "e": "Step 3: Step 3."}, {"k": 4, "s": "Obesity in South Asian adult from BMI?", "o": ["27.5", "30", "25", "35"], "e": "Step 4: Step 4."}, {"k": 5, "s": "Bariatric surgery is tier?", "o": ["4", "1", "2", "3"], "e": "Step 5: Step 5."}],
pclimate:[{"k": 1, "s": "Heat alert core season?", "o": ["1 June to 30 September", "All year", "1 May to 31 August", "1 July to 31 August"], "e": "Step 1: Step 2."}, {"k": 2, "s": "Red alert means?", "o": ["Risk to life for all", "Vulnerable only", "Preparedness", "Hospitals only"], "e": "Step 2: Step 2."}, {"k": 3, "s": "Reduces sweating?", "o": ["Anticholinergics", "Statins", "PPIs", "Levothyroxine"], "e": "Step 3: Step 3."}, {"k": 4, "s": "Biggest health burden pollutant?", "o": ["PM2.5", "CO2", "Radon", "Ozone"], "e": "Step 4: Step 4."}, {"k": 5, "s": "Cycling to work is a?", "o": ["Co-benefit", "Trade-off", "Harm", "Risk"], "e": "Step 5: Step 5."}],
cfever:[{"k": 1, "s": "Thermometer at 2 years?", "o": ["Tympanic or axillary", "Oral", "Rectal", "Forehead strip"], "e": "Step 1: Tympanic or axillary."}, {"k": 2, "s": "8-week-old, 38.2 °C?", "o": ["Red", "Amber", "Green", "Normal"], "e": "Step 2: Under 3 months, 38 °C or more."}, {"k": 3, "s": "Unexplained fever, well?", "o": ["Test urine", "Chest X-ray", "Lumbar puncture", "Nothing"], "e": "Step 3: Urine for all without a source."}, {"k": 4, "s": "Grunting child?", "o": ["Same-day assessment", "Review in 48 h", "Paracetamol", "Leaflet"], "e": "Step 4: Red feature."}, {"k": 5, "s": "Antipyretics prevent fits?", "o": ["No", "Yes", "Only ibuprofen", "Only both"], "e": "Step 5: They don't."}],
cmening:[{"k": 1, "s": "Early sign of septicaemia?", "o": ["Cold hands and feet", "Rash on day 3", "Neck stiffness only", "Photophobia only"], "e": "Step 1: Leg pain and cold peripheries."}, {"k": 2, "s": "Rash absent excludes meningitis?", "o": ["No", "Yes", "Only in infants", "Only in teenagers"], "e": "Step 2: Rash may be absent."}, {"k": 3, "s": "Benzylpenicillin age 4?", "o": ["600 mg", "300 mg", "1.2 g", "150 mg"], "e": "Step 3: 1–9 years."}, {"k": 4, "s": "Fever, confusion, seizure?", "o": ["Encephalitis", "Febrile seizure", "Migraine", "Croup"], "e": "Step 4: Hospital: aciclovir."}, {"k": 5, "s": "When to notify?", "o": ["On suspicion", "After culture", "After death", "Never"], "e": "Step 5: Clinical suspicion."}],
cseiz:[{"k": 1, "s": "Best diagnostic aid?", "o": ["Video", "EEG first", "CT", "Bloods"], "e": "Step 1: Video."}, {"k": 2, "s": "Lasting 20 minutes?", "o": ["Complex", "Simple", "Absence", "Normal"], "e": "Step 2: Over 15 minutes."}, {"k": 3, "s": "First febrile seizure?", "o": ["Same-day assessment", "Nothing", "EEG", "Start valproate"], "e": "Step 3: Usually."}, {"k": 4, "s": "Seizure at 5 minutes?", "o": ["Buccal midazolam", "Wait", "Ibuprofen", "Cold bath"], "e": "Step 4: Rescue."}, {"k": 5, "s": "Cries, goes blue, limp?", "o": ["Breath-holding", "Epilepsy", "Absence", "Syncope"], "e": "Step 5: Benign."}],
cbronch:[{"k": 1, "s": "Typical age?", "o": ["Under 2", "5–10", "Teenagers", "Adults"], "e": "Step 1: Under 2."}, {"k": 2, "s": "Key observation?", "o": ["Oxygen saturation", "Blood pressure", "Glucose", "Weight"], "e": "Step 2: Sats."}, {"k": 3, "s": "Sats 90%?", "o": ["Admit", "Home", "Salbutamol", "Steroid"], "e": "Step 3: Under 92%."}, {"k": 4, "s": "Treatment?", "o": ["Supportive", "Salbutamol", "Prednisolone", "Amoxicillin"], "e": "Step 4: Supportive."}, {"k": 5, "s": "Prevention?", "o": ["RSV vaccine in pregnancy", "Antibiotics", "Steroids", "None"], "e": "Step 5: From 28 weeks."}],
ccroup:[{"k": 1, "s": "Barking cough, 2 years?", "o": ["Croup", "Asthma", "Pertussis", "Bronchiolitis"], "e": "Step 1: Croup."}, {"k": 2, "s": "Drooling, toxic?", "o": ["Don't examine the throat", "Look with a spatula", "Throat swab", "Home"], "e": "Step 2: Epiglottitis."}, {"k": 3, "s": "Stridor at rest?", "o": ["Moderate", "Mild", "Normal", "Severe always"], "e": "Step 3: Moderate."}, {"k": 4, "s": "Dexamethasone dose?", "o": ["0.15 mg/kg", "1 mg/kg", "5 mg/kg", "None"], "e": "Step 4: Single dose."}, {"k": 5, "s": "Mild croup?", "o": ["Dexamethasone and home", "Admit all", "Antibiotics", "Nebulised salbutamol"], "e": "Step 5: With safety-net."}],
casthma:[{"k": 1, "s": "Wheeze only with colds?", "o": ["Viral wheeze", "Asthma", "Croup", "CF"], "e": "Step 1: Episodic."}, {"k": 2, "s": "FeNO threshold age 9?", "o": ["35 ppb", "50 ppb", "20 ppb", "100 ppb"], "e": "Step 2: 35."}, {"k": 3, "s": "Under 5 trial?", "o": ["Low-dose ICS 8–12 weeks", "Moderate-dose ICS", "Montelukast forever", "Oral steroid"], "e": "Step 3: Low dose."}, {"k": 4, "s": "9-year-old uncontrolled on ICS?", "o": ["Low-dose MART", "High-dose ICS", "LABA alone", "Theophylline"], "e": "Step 4: MART."}, {"k": 5, "s": "Follow-up after attack?", "o": ["Within 2 working days", "2 weeks", "3 months", "None"], "e": "Step 5: 2 days."}],
cent:[{"k": 1, "s": "Bulging red drum?", "o": ["AOM", "Glue ear", "Normal", "Wax"], "e": "Step 1: AOM."}, {"k": 2, "s": "Swelling behind the ear?", "o": ["Same day", "Routine", "Drops", "Nothing"], "e": "Step 2: Mastoiditis."}, {"k": 3, "s": "AOM with otorrhoea?", "o": ["Amoxicillin", "No antibiotic", "Delayed", "Steroid"], "e": "Step 3: Give antibiotic."}, {"k": 4, "s": "FeverPAIN 4?", "o": ["Immediate or delayed antibiotic", "No antibiotic", "Admit", "Swab only"], "e": "Step 4: 4–5."}, {"k": 5, "s": "Glue ear first?", "o": ["Watch 3 months", "Grommets now", "Antibiotics", "Steroids"], "e": "Step 5: Active observation."}],
cuti:[{"k": 1, "s": "Infant fever, no source?", "o": ["Test urine", "Nothing", "CXR", "LP"], "e": "Step 1: Test."}, {"k": 2, "s": "Collection?", "o": ["Clean catch", "Bag only", "Nappy squeeze", "Catheter routinely"], "e": "Step 2: Clean catch."}, {"k": 3, "s": "6-week-old with UTI?", "o": ["Refer", "Oral trimethoprim", "Wait", "Fluids"], "e": "Step 3: Under 3 months."}, {"k": 4, "s": "Lower UTI course?", "o": ["3 days", "14 days", "1 day", "28 days"], "e": "Step 4: 3 days."}, {"k": 5, "s": "Ultrasound when?", "o": ["Atypical or recurrent", "Every UTI", "Never", "Only boys"], "e": "Step 5: By criteria."}],
cjaund:[{"k": 1, "s": "Where to look?", "o": ["Sclerae, gums, skin", "Palms only", "Nails", "Hair"], "e": "Step 1: Natural light."}, {"k": 2, "s": "Jaundice at 12 hours?", "o": ["Same day", "Routine", "Day 5 check", "Nothing"], "e": "Step 2: Pathological."}, {"k": 3, "s": "Estimate by eye?", "o": ["No: measure", "Yes", "Only in dark skin", "Only day 3"], "e": "Step 3: Measure."}, {"k": 4, "s": "Prolonged in term baby?", "o": ["Over 14 days", "Over 3 days", "Over 28 days", "Over 7 days"], "e": "Step 4: 14."}, {"k": 5, "s": "Pale stools?", "o": ["Urgent referral", "Reassure", "Stop breastfeeding", "Phototherapy at home"], "e": "Step 5: Biliary atresia."}],
cnewborn:[{"k": 1, "s": "Four screens?", "o": ["Eyes, heart, hips, testes", "Ears only", "Bloods", "Urine"], "e": "Step 1: NIPE."}, {"k": 2, "s": "Absent red reflex?", "o": ["Urgent ophthalmology", "Review 1 year", "Optician", "Nothing"], "e": "Step 2: Within 2 weeks."}, {"k": 3, "s": "Weak femorals?", "o": ["Same day", "Routine", "1 year", "Nothing"], "e": "Step 3: Coarctation."}, {"k": 4, "s": "Breech baby?", "o": ["Hip ultrasound", "X-ray", "Nothing", "Splint"], "e": "Step 4: Risk factor."}, {"k": 5, "s": "Undescended at 3 months?", "o": ["Refer", "Wait to 2", "Hormones", "Nothing"], "e": "Step 5: Surgery by 12–18 months."}],
cfeed:[{"k": 1, "s": "Happy spitter?", "o": ["Reassure", "PPI", "Admit", "Change to soya"], "e": "Step 1: Reflux."}, {"k": 2, "s": "Colic?", "o": ["Reassure", "Simethicone", "PPI", "Antibiotics"], "e": "Step 2: Support parents."}, {"k": 3, "s": "Formula-fed reflux?", "o": ["Thickener", "PPI", "Domperidone", "Stop feeds"], "e": "Step 3: Thickener."}, {"k": 4, "s": "PPI when?", "o": ["GORD with distress or faltering growth", "All reflux", "Colic", "Never"], "e": "Step 4: GORD."}, {"k": 5, "s": "CMPA formula?", "o": ["Extensively hydrolysed", "Soya", "Goat", "Lactose-free"], "e": "Step 5: eHF."}],
cgrowth:[{"k": 1, "s": "Charts?", "o": ["UK-WHO", "Adult BMI", "None", "Any"], "e": "Step 1: UK-WHO."}, {"k": 2, "s": "Birth 25th, drops 2 spaces?", "o": ["Faltering", "Normal", "Obesity", "Familial"], "e": "Step 2: Faltering."}, {"k": 3, "s": "Key measure in short stature?", "o": ["Height velocity", "Weight", "Head size", "BMI"], "e": "Step 3: Velocity."}, {"k": 4, "s": "Obese child?", "o": ["Family-based programme", "Orlistat first", "Diet pills", "Ignore"], "e": "Step 4: Lifestyle."}, {"k": 5, "s": "Girl breasts at 7?", "o": ["Refer", "Normal", "Wait", "Weight loss"], "e": "Step 5: Precocious."}],
cdev:[{"k": 1, "s": "Not walking at 18 months, boy?", "o": ["Check CK", "Reassure", "Wait to 2", "Physio only"], "e": "Step 1: Duchenne."}, {"k": 2, "s": "Lost words at 2?", "o": ["Urgent referral", "Wait", "Speech leaflet", "Melatonin"], "e": "Step 2: Regression."}, {"k": 3, "s": "No words at 2?", "o": ["Hearing test", "MRI", "EEG", "Bloods"], "e": "Step 3: Hearing."}, {"k": 4, "s": "ADHD first support?", "o": ["Parent training", "Methylphenidate", "Melatonin", "Nothing"], "e": "Step 4: And refer."}, {"k": 5, "s": "On methylphenidate monitor?", "o": ["Height, weight, BP, pulse", "LFTs only", "ECG monthly", "Nothing"], "e": "Step 5: Plot growth."}],
climp:[{"k": 1, "s": "Night pain and pallor?", "o": ["Think malignancy", "Growing pains", "Normal", "Sprain"], "e": "Step 1: FBC."}, {"k": 2, "s": "Knee pain at 12?", "o": ["Examine the hip", "Knee X-ray only", "Reassure", "Physio"], "e": "Step 2: SUFE."}, {"k": 3, "s": "Under 3, acute limp?", "o": ["Same day", "Review in a week", "Ibuprofen", "Physio"], "e": "Step 3: Same day."}, {"k": 4, "s": "Well 5-year-old after a cold?", "o": ["Ibuprofen, review 48 h", "Admit", "Antibiotics", "MRI"], "e": "Step 4: Transient synovitis."}, {"k": 5, "s": "JIA extra referral?", "o": ["Eye screening", "Cardiology", "ENT", "Dental"], "e": "Step 5: Uveitis."}],
cgastro:[{"k": 1, "s": "Cold, mottled?", "o": ["Shock", "Mild", "Normal", "No dehydration"], "e": "Step 1: Emergency."}, {"k": 2, "s": "Bloody diarrhoea and pallor?", "o": ["HUS", "Viral", "Lactose", "Colic"], "e": "Step 2: Urgent bloods."}, {"k": 3, "s": "Clinical dehydration ORS?", "o": ["50 ml/kg over 4 h", "5 ml/kg", "100 ml/kg in 1 h", "Water only"], "e": "Step 3: Plus maintenance."}, {"k": 4, "s": "Failing ORS?", "o": ["Hospital", "Loperamide", "Coke", "Wait"], "e": "Step 4: Same day."}, {"k": 5, "s": "Exclusion?", "o": ["48 hours after last episode", "24 hours", "1 week", "None"], "e": "Step 5: UKHSA."}],
cconst:[{"k": 1, "s": "Delayed meconium?", "o": ["Hirschsprung's", "Idiopathic", "Normal", "CMPA"], "e": "Step 1: Refer."}, {"k": 2, "s": "PR exam by GP?", "o": ["No", "Yes", "Always", "If soiling"], "e": "Step 2: Specialist."}, {"k": 3, "s": "Day 1 age 3?", "o": ["2 sachets", "8 sachets", "1/2 sachet", "12 sachets"], "e": "Step 3: Paediatric macrogol."}, {"k": 4, "s": "Soft stools now?", "o": ["Continue, wean slowly", "Stop today", "Fibre only", "Enemas"], "e": "Step 4: Months."}, {"k": 5, "s": "No response in 3 months?", "o": ["Refer", "Stop", "X-ray", "Wait"], "e": "Step 5: Paediatrics."}],
cabdo:[{"k": 1, "s": "Paroxysms and pallor, 9 months?", "o": ["Intussusception", "Colic", "Constipation", "Reflux"], "e": "Step 1: Same day."}, {"k": 2, "s": "Green vomit?", "o": ["Same-day surgery", "Review tomorrow", "Antiemetic", "Formula change"], "e": "Step 2: Volvulus."}, {"k": 3, "s": "Teen boy, lower abdominal pain?", "o": ["Examine testes", "Antiemetic", "Stool culture", "Reassure"], "e": "Step 3: Torsion."}, {"k": 4, "s": "Coeliac test needs?", "o": ["Gluten for 6 weeks", "Fasting", "Stop gluten", "Nothing"], "e": "Step 4: Gluten."}, {"k": 5, "s": "Functional pain?", "o": ["Explain; stay at school", "Opioids", "Endoscopy", "Off school"], "e": "Step 5: Reassure."}],
crashes:[{"k": 1, "s": "Koplik spots?", "o": ["Measles", "Rubella", "Roseola", "Scarlet fever"], "e": "Step 1: Notify."}, {"k": 2, "s": "Well, petechiae after virus?", "o": ["Same-day FBC", "Reassure", "Steroids", "Wait"], "e": "Step 2: ITP?"}, {"k": 3, "s": "Fever 6 days, red eyes?", "o": ["Kawasaki: same day", "Measles", "Viral", "Conjunctivitis"], "e": "Step 3: IVIG."}, {"k": 4, "s": "Scarlet fever?", "o": ["Penicillin 10 days", "None", "Amoxicillin 3 days", "Aciclovir"], "e": "Step 4: Notify."}, {"k": 5, "s": "Chickenpox exclusion?", "o": ["Until crusted", "24 h", "48 h", "None"], "e": "Step 5: About 5 days."}],
callergy:[{"k": 1, "s": "Most useful?", "o": ["History", "IgG panel", "Hair test", "Vega"], "e": "Step 1: History."}, {"k": 2, "s": "Hives 10 minutes after egg?", "o": ["IgE", "Non-IgE", "Intolerance", "Viral"], "e": "Step 2: Immediate."}, {"k": 3, "s": "Adrenaline age 4?", "o": ["150 micrograms", "300", "500", "1 mg"], "e": "Step 3: 6 months–6 years."}, {"k": 4, "s": "How many AAIs?", "o": ["Two", "One", "Three", "None"], "e": "Step 4: MHRA."}, {"k": 5, "s": "After anaphylaxis?", "o": ["Allergy clinic", "Nothing", "Antihistamine only", "IgG test"], "e": "Step 5: Refer."}],
ct1dm:[{"k": 1, "s": "4 Ts?", "o": ["Toilet, thirsty, tired, thinner", "Temperature", "Teeth", "Tremor"], "e": "Step 1: Classic."}, {"k": 2, "s": "Next test?", "o": ["Capillary glucose", "HbA1c", "OGTT", "Fasting glucose"], "e": "Step 2: Same day."}, {"k": 3, "s": "Glucose 18, alert?", "o": ["Same-day referral", "Fasting test tomorrow", "Metformin", "Review in a week"], "e": "Step 3: Phone the team."}, {"k": 4, "s": "HbA1c target?", "o": ["48", "58", "64", "75"], "e": "Step 4: NG18."}, {"k": 5, "s": "Ill, not eating?", "o": ["Never stop insulin", "Stop insulin", "Halve all", "No checks"], "e": "Step 5: Ketones."}],
cflags:[{"k": 1, "s": "Repeated visits?", "o": ["Re-think", "Reassure", "Discharge", "Ignore"], "e": "Step 1: Red flag."}, {"k": 2, "s": "Petechiae and big spleen?", "o": ["Immediate", "48 h FBC", "2 weeks", "Routine"], "e": "Step 2: Leukaemia."}, {"k": 3, "s": "Pale, bone pain?", "o": ["Very urgent FBC", "Routine", "X-ray in 6 weeks", "Iron"], "e": "Step 3: 48 hours."}, {"k": 4, "s": "Morning vomiting with headache?", "o": ["Fundoscopy and neurology", "Paracetamol", "Eye test only", "Nothing"], "e": "Step 4: Brain tumour?"}, {"k": 5, "s": "Teen migraine, no response?", "o": ["Nasal sumatriptan", "Codeine", "Tramadol", "Aspirin"], "e": "Step 5: Licensed 12+."}],
cgenital:[{"k": 1, "s": "Undescended at 3 months?", "o": ["Refer", "Wait", "Hormones", "Ignore"], "e": "Step 1: Orchidopexy."}, {"k": 2, "s": "Sudden testis pain?", "o": ["Immediate surgery", "Ultrasound next week", "Antibiotics", "Analgesia"], "e": "Step 2: Torsion."}, {"k": 3, "s": "Hypospadias?", "o": ["Don't circumcise", "Circumcise", "Steroid cream", "Nothing"], "e": "Step 3: Refer."}, {"k": 4, "s": "FGM disclosed, 14?", "o": ["Report to police", "Record only", "Tell parents", "Nothing"], "e": "Step 4: Mandatory."}, {"k": 5, "s": "Bedwetting first line?", "o": ["Alarm", "Desmopressin always", "Oxybutynin", "Fluid restriction all day"], "e": "Step 5: Alarm."}],
cteen:[{"k": 1, "s": "When break confidentiality?", "o": ["Serious harm", "Parent asks", "Under 16", "Never"], "e": "Step 1: Tell them first."}, {"k": 2, "s": "Contraception framework?", "o": ["Fraser", "Bolam", "Montgomery", "MCA"], "e": "Step 2: Fraser."}, {"k": 3, "s": "12-year-old sexually active?", "o": ["Safeguarding", "Confidential", "Pill only", "Nothing"], "e": "Step 3: Under 13."}, {"k": 4, "s": "Most effective EC?", "o": ["Copper IUD", "Levonorgestrel", "Ulipristal", "Pill"], "e": "Step 4: Up to 5 days."}, {"k": 5, "s": "Chlamydia?", "o": ["Doxycycline 7 days", "Azithromycin 1 g", "Ceftriaxone", "Amoxicillin"], "e": "Step 5: BASHH."}],
cypmh:[{"k": 1, "s": "Ask about suicide?", "o": ["Yes, directly", "No", "Only parents", "Only if they raise it"], "e": "Step 1: Safe."}, {"k": 2, "s": "Mild depression?", "o": ["Watchful waiting", "Fluoxetine", "Sertraline", "Admit"], "e": "Step 2: 2 weeks."}, {"k": 3, "s": "First-line antidepressant?", "o": ["Fluoxetine", "Paroxetine", "Venlafaxine", "Amitriptyline"], "e": "Step 3: With therapy."}, {"k": 4, "s": "After self-harm?", "o": ["Assess needs; urgent CAMHS", "Risk score", "Leaflet only", "Discharge"], "e": "Step 4: NG225."}, {"k": 5, "s": "HR 38 in anorexia?", "o": ["Admit", "Routine CEDS", "Weigh weekly", "Fluoxetine"], "e": "Step 5: MEED red."}],
ltdm:[{"k": 1, "s": "HbA1c diabetes?", "o": ["48", "42", "53", "58"], "e": "Step 1: Repeat if no symptoms."}, {"k": 2, "s": "Pregnant woman?", "o": ["Use glucose (OGTT)", "HbA1c", "Fructosamine", "Urine"], "e": "Step 2: Unreliable."}, {"k": 3, "s": "HbA1c 44?", "o": ["Prevention programme", "Metformin", "Insulin", "Nothing"], "e": "Step 3: Prediabetes."}, {"k": 4, "s": "New T2DM, previous MI?", "o": ["Met + SGLT2i + semaglutide", "Metformin alone", "Gliclazide", "Pioglitazone"], "e": "Step 4: NG28 2026."}, {"k": 5, "s": "On dapagliflozin, vomiting?", "o": ["Check ketones; same day", "Double dose", "Reassure", "Gliclazide"], "e": "Step 5: Euglycaemic DKA."}],
ltdcare:[{"k": 1, "s": "Eye screening?", "o": ["Retinal photography", "GP fundoscopy", "Optician only", "None"], "e": "Step 1: NHS DESP."}, {"k": 2, "s": "Hot swollen foot, intact skin?", "o": ["Foot service in 1 working day", "Antibiotics", "Routine", "Gout"], "e": "Step 2: Charcot."}, {"k": 3, "s": "HbA1c on gliclazide?", "o": ["53", "48", "42", "64"], "e": "Step 3: Hypo risk."}, {"k": 4, "s": "Glucose 3.1, alert?", "o": ["15–20 g fast sugar", "Glucagon", "999", "Insulin"], "e": "Step 4: Recheck 15 min."}, {"k": 5, "s": "Vomiting on insulin?", "o": ["Never stop insulin", "Stop insulin", "Stop food", "Ignore"], "e": "Step 5: Seek help."}],
ltckd:[{"k": 1, "s": "Who to test?", "o": ["Diabetes", "Everyone", "Only over 80", "Only men"], "e": "Step 1: Risk groups."}, {"k": 2, "s": "eGFR 52, ACR 12?", "o": ["G3a A2", "G2 A1", "G3b A3", "Normal"], "e": "Step 2: Stage."}, {"k": 3, "s": "BP target, ACR 85?", "o": ["Under 130/80", "Under 150/90", "Under 140/90", "Under 120/70"], "e": "Step 3: 130/80."}, {"k": 4, "s": "T2DM, ACR 40, on ramipril?", "o": ["Add SGLT-2i", "Add ARB", "Stop ramipril", "Nothing"], "e": "Step 4: Offer."}, {"k": 5, "s": "KFRE 7%?", "o": ["Refer", "Monitor", "Stop statin", "Nothing"], "e": "Step 5: Over 5%."}],
ltcopd:[{"k": 1, "s": "Diagnosis?", "o": ["Post-BD FEV1/FVC under 0.7", "Peak flow", "CXR", "FeNO"], "e": "Step 1: Spirometry."}, {"k": 2, "s": "Rehab for?", "o": ["MRC 3+", "Everyone", "MRC 1", "None"], "e": "Step 2: And after admission."}, {"k": 3, "s": "No asthma features?", "o": ["LABA + LAMA", "LABA + ICS", "ICS alone", "Montelukast"], "e": "Step 3: NG115."}, {"k": 4, "s": "Exacerbation steroid?", "o": ["Pred 30 mg 5 days", "Pred 40 mg 14 days", "None", "IV only"], "e": "Step 4: 5 days."}, {"k": 5, "s": "Smoker, PaO₂ 7.0?", "o": ["No LTOT while smoking", "LTOT", "Ambulatory O₂", "CPAP"], "e": "Step 5: Fire risk."}],
ltasthma:[{"k": 1, "s": "FeNO 55 ppb?", "o": ["Asthma confirmed", "Normal", "COPD", "Repeat in a year"], "e": "Step 1: NG245."}, {"k": 2, "s": "New mild asthma?", "o": ["AIR", "SABA alone", "LABA", "Montelukast"], "e": "Step 2: Budesonide/formoterol."}, {"k": 3, "s": "Uncontrolled on AIR?", "o": ["Low-dose MART", "Add SABA", "Montelukast", "Oral steroid"], "e": "Step 3: Then moderate."}, {"k": 4, "s": "Before stepping up?", "o": ["Check technique", "Add drug", "Refer", "X-ray"], "e": "Step 4: Adherence too."}, {"k": 5, "s": "Attack steroid?", "o": ["Pred 40–50 mg 5 days", "Pred 30 mg", "None", "10 mg"], "e": "Step 5: At least 5 days."}],
ltthyroid:[{"k": 1, "s": "TSH high, T4 low?", "o": ["Primary hypothyroidism", "Pituitary", "Graves'", "Normal"], "e": "Step 1: Hashimoto's."}, {"k": 2, "s": "Dose under 65, well?", "o": ["1.6 mcg/kg", "25 mcg", "200 mcg", "5 mcg/kg"], "e": "Step 2: Full dose."}, {"k": 3, "s": "TSH 8, normal T4?", "o": ["Repeat in 3 months", "Treat now", "Refer", "Carbimazole"], "e": "Step 3: Often normalises."}, {"k": 4, "s": "Carbimazole, sore throat?", "o": ["Stop; same-day FBC", "Continue", "Antibiotics", "Lozenges"], "e": "Step 4: Agranulocytosis."}, {"k": 5, "s": "On pred 10 mg, flu?", "o": ["Double dose", "Stop", "Halve", "Same"], "e": "Step 5: Sick day rule 1."}],
ltbone:[{"k": 1, "s": "Wrist fracture after trip, 68?", "o": ["Fragility fracture", "Trauma", "Normal", "Sprain"], "e": "Step 1: Assess."}, {"k": 2, "s": "Tool?", "o": ["FRAX", "QRISK", "CHADS", "Wells"], "e": "Step 2: NOGG."}, {"k": 3, "s": "Low Z-score, 45-year-old man?", "o": ["Secondary causes", "Reassure", "Repeat in 5 years", "HRT"], "e": "Step 3: Bloods."}, {"k": 4, "s": "Alendronate technique?", "o": ["Plain water, upright 30 min", "With food", "At night", "With milk"], "e": "Step 4: Empty stomach."}, {"k": 5, "s": "Denosumab late?", "o": ["Give urgently", "Stop", "Wait 1 year", "Halve"], "e": "Step 5: Rebound fractures."}],
ltfalls:[{"k": 1, "s": "NG249 scope?", "o": ["65+ and 50–64 at higher risk", "Over 80 only", "Care homes only", "Everyone"], "e": "Step 1: 2025."}, {"k": 2, "s": "Collapse on stairs, no warning?", "o": ["Cardiac syncope", "Mechanical", "Vasovagal", "Normal"], "e": "Step 2: ECG."}, {"k": 3, "s": "Postural drop?", "o": ["20 systolic or 10 diastolic", "5 systolic", "40 systolic", "Any"], "e": "Step 3: With symptoms."}, {"k": 4, "s": "Best intervention?", "o": ["Strength and balance", "Vitamin D", "Hip protectors at home", "Bed rest"], "e": "Step 4: Evidence."}, {"k": 5, "s": "Apixaban, head injury?", "o": ["CT within 8 hours", "Observe at home", "Stop apixaban only", "Skull X-ray"], "e": "Step 5: NG232."}],
ltra:[{"k": 1, "s": "Morning stiffness, inflammatory?", "o": ["Over 30 minutes", "Under 10", "None", "Evening"], "e": "Step 1: Inflammatory."}, {"k": 2, "s": "Synovitis, RF negative?", "o": ["Refer urgently", "Reassure", "Repeat RF", "Steroids"], "e": "Step 2: Seronegative RA."}, {"k": 3, "s": "First-line DMARD?", "o": ["Methotrexate", "Biologic", "Prednisolone", "NSAID"], "e": "Step 3: Treat to target."}, {"k": 4, "s": "Methotrexate + UTI?", "o": ["Avoid trimethoprim", "Trimethoprim", "Co-trimoxazole", "Any"], "e": "Step 4: Folate antagonist."}, {"k": 5, "s": "Axial SpA first treatment?", "o": ["Exercise and NSAIDs", "Methotrexate", "Opioids", "Rest"], "e": "Step 5: Physio."}],
ltgout:[{"k": 1, "s": "Hot joint, fever, prosthesis?", "o": ["Same-day: septic", "Colchicine", "Rest", "Allopurinol"], "e": "Step 1: Exclude sepsis."}, {"k": 2, "s": "Colchicine + chest infection?", "o": ["Avoid clarithromycin", "Clarithromycin", "Erythromycin", "Any"], "e": "Step 2: Toxicity."}, {"k": 3, "s": "When start ULT?", "o": ["2–4 weeks after flare", "During every flare", "Never", "After 1 year"], "e": "Step 3: NG219."}, {"k": 4, "s": "Urate target with tophi?", "o": ["Under 300", "Under 360", "Under 420", "None"], "e": "Step 4: 300."}, {"k": 5, "s": "Knee OA first line?", "o": ["Exercise and weight loss", "Paracetamol", "Codeine", "Arthroscopy"], "e": "Step 5: NG226."}],
ltpmr:[{"k": 1, "s": "Bilateral shoulder stiffness, 70?", "o": ["PMR", "RA", "OA", "Frozen shoulder"], "e": "Step 1: Raised ESR."}, {"k": 2, "s": "Exclude myeloma?", "o": ["Protein electrophoresis", "CK", "TSH", "Anti-CCP"], "e": "Step 2: Before steroids."}, {"k": 3, "s": "PMR dose?", "o": ["15 mg", "60 mg", "5 mg", "40 mg"], "e": "Step 3: Then taper."}, {"k": 4, "s": "Jaw claudication?", "o": ["Pred 60 mg today", "15 mg", "Biopsy first", "NSAID"], "e": "Step 4: GCA."}, {"k": 5, "s": "With long steroids?", "o": ["Bone protection", "Aspirin", "Metformin", "Nothing"], "e": "Step 5: Alendronate."}],
ltepil:[{"k": 1, "s": "Seizure clue?", "o": ["Lateral tongue bite", "Incontinence", "Brief jerks", "Pallor"], "e": "Step 1: Plus confusion."}, {"k": 2, "s": "First seizure?", "o": ["Specialist within 2 weeks", "Start levetiracetam", "Nothing", "CT only"], "e": "Step 2: NG217."}, {"k": 3, "s": "Driving after first seizure?", "o": ["6 months off", "No restriction", "5 years", "1 month"], "e": "Step 3: If low risk."}, {"k": 4, "s": "Who starts drugs?", "o": ["Specialist", "GP", "Pharmacist", "Patient"], "e": "Step 4: Shared care."}, {"k": 5, "s": "On carbamazepine, contraception?", "o": ["Copper IUD or IUS", "Combined pill", "Implant", "POP"], "e": "Step 5: Enzyme inducer."}],
ltneuro:[{"k": 1, "s": "Parkinson's core feature?", "o": ["Bradykinesia", "Fasciculations", "Sensory loss", "Optic neuritis"], "e": "Step 1: Plus tremor or rigidity."}, {"k": 2, "s": "Suspected PD?", "o": ["Refer untreated", "Start levodopa", "DaTscan first", "Wait"], "e": "Step 2: NG71."}, {"k": 3, "s": "Nausea in PD?", "o": ["Domperidone", "Metoclopramide", "Prochlorperazine", "Haloperidol"], "e": "Step 3: Peripheral."}, {"k": 4, "s": "MS relapse with dysuria?", "o": ["Check urine first", "Steroids now", "MRI", "Nothing"], "e": "Step 4: Infection."}, {"k": 5, "s": "Fasciculations, brisk reflexes?", "o": ["MND", "MS", "PD", "Neuropathy"], "e": "Step 5: Urgent neurology."}],
ltcancer:[{"k": 1, "s": "Dysphagia, 35?", "o": ["Refer", "PPI and review", "Wait", "Barium later"], "e": "Step 1: Any age."}, {"k": 2, "s": "Change in bowel habit, 60?", "o": ["FIT", "Colonoscopy direct", "Nothing", "CA125"], "e": "Step 2: Test first."}, {"k": 3, "s": "FIT 15?", "o": ["Refer", "Repeat in a year", "Reassure", "CT"], "e": "Step 3: 10 or more."}, {"k": 4, "s": "Good referral?", "o": ["Explain and safety-net", "Say nothing", "Wait for results", "Discharge"], "e": "Step 4: Tell them why."}, {"k": 5, "s": "Vague symptoms, gut feeling?", "o": ["Non-specific symptoms pathway", "Nothing", "Routine", "Reassure"], "e": "Step 5: RDC."}],
ltsurv:[{"k": 1, "s": "Chemo day 10, 38.4 °C?", "o": ["Hospital now", "FBC tomorrow", "Paracetamol", "Oral antibiotics"], "e": "Step 1: Neutropenic sepsis."}, {"k": 2, "s": "Normal temperature excludes?", "o": ["No", "Yes", "If young", "If eating"], "e": "Step 2: If unwell."}, {"k": 3, "s": "Back pain + leg weakness, prostate cancer?", "o": ["MRI within 24 h", "Physio", "X-ray", "Analgesia"], "e": "Step 3: MSCC."}, {"k": 4, "s": "Cancer care review?", "o": ["Within 12 months", "5 years", "Never", "Weekly"], "e": "Step 4: QOF."}, {"k": 5, "s": "Antidepressant on tamoxifen?", "o": ["Sertraline or citalopram", "Paroxetine", "Fluoxetine", "Bupropion"], "e": "Step 5: CYP2D6."}],
ltpall:[{"k": 1, "s": "Identify?", "o": ["Surprise question", "QRISK", "FRAX", "CHA₂DS₂-VASc"], "e": "Step 1: GSF."}, {"k": 2, "s": "Benefits form?", "o": ["SR1", "DS1500 only", "FIT note", "MED3"], "e": "Step 2: 12 months."}, {"k": 3, "s": "Breakthrough?", "o": ["1/6 of 24 h dose", "1/2", "1/10", "Same as regular"], "e": "Step 3: CG140."}, {"k": 4, "s": "Opioid nausea?", "o": ["Haloperidol", "Cyclizine", "Ondansetron", "Metoclopramide"], "e": "Step 4: Chemical."}, {"k": 5, "s": "Terminal agitation?", "o": ["Midazolam", "Haloperidol only", "Morphine", "Hyoscine"], "e": "Step 5: Check retention."}],
ltpain:[{"k": 1, "s": "Fibromyalgia?", "o": ["Chronic primary pain", "Secondary", "Neuropathic", "Acute"], "e": "Step 1: NG193."}, {"k": 2, "s": "Saddle numbness?", "o": ["Same-day MRI", "Physio", "Opioids", "Review 2 weeks"], "e": "Step 2: Cauda equina."}, {"k": 3, "s": "Primary pain drug?", "o": ["Duloxetine", "Pregabalin", "Codeine", "Paracetamol"], "e": "Step 3: Antidepressant."}, {"k": 4, "s": "Diabetic neuropathy?", "o": ["Amitriptyline", "Tramadol", "Morphine", "Diclofenac"], "e": "Step 4: Or duloxetine, gabapentinoids."}, {"k": 5, "s": "Opioid taper?", "o": ["About 10% every 1–2 weeks", "Stop today", "50% weekly", "Double then stop"], "e": "Step 5: Opioids Aware."}],
opfrail:[{"k": 1, "s": "Which is a frailty syndrome?", "o": ["Delirium", "Hypertension", "Psoriasis", "Migraine"], "e": "Step 1: Also falls, immobility, incontinence, drug side effects."}, {"k": 2, "s": "Timed Up and Go suggesting frailty?", "o": ["Over 12 s", "Over 3 s", "Over 60 s", "Under 12 s"], "e": "Step 2: NICE NG56."}, {"k": 3, "s": "eFI 0.30?", "o": ["Moderate frailty", "Fit", "Mild", "Severe"], "e": "Step 3: 0.24–0.36."}, {"k": 4, "s": "CFS 7 means?", "o": ["Severe frailty: dependent for personal care", "Very fit", "Terminally ill", "Mild frailty"], "e": "Step 4: Stable but dependent."}, {"k": 5, "s": "Sudden decline in a frail man?", "o": ["Look for a cause", "Just frailty", "Care home", "No action"], "e": "Step 5: Never just frailty."}],
opfalls:[{"k": 1, "s": "Postural hypotension?", "o": ["Systolic fall 20 or more", "Systolic fall 5", "Diastolic rise 10", "Pulse rise 5"], "e": "Step 1: Or diastolic 10."}, {"k": 2, "s": "When to measure standing BP?", "o": ["1 and 3 minutes", "10 seconds", "10 minutes only", "Never"], "e": "Step 2: Lie 5 minutes first."}, {"k": 3, "s": "TLoC on exertion?", "o": ["Cardiology within 24 h", "Routine", "EEG", "Reassure"], "e": "Step 3: Red flag."}, {"k": 4, "s": "Doxazosin and dizziness on standing?", "o": ["Review the alpha-blocker", "Add midodrine", "CT head", "Increase dose"], "e": "Step 4: Stop culprit first."}, {"k": 5, "s": "Falls on turning head?", "o": ["Carotid sinus hypersensitivity", "Vasovagal", "BPPV only", "Epilepsy"], "e": "Step 5: Specialist assessment."}],
opdementia:[{"k": 1, "s": "Fluctuation, hallucinations, parkinsonism?", "o": ["Lewy body", "Vascular", "Alzheimer's", "Frontotemporal"], "e": "Step 1: Avoid antipsychotics."}, {"k": 2, "s": "Normal 6CIT but concern persists?", "o": ["Refer anyway", "Reassure", "Repeat in 5 years", "CT only"], "e": "Step 2: NG97."}, {"k": 3, "s": "Bloods before referral?", "o": ["B12 and folate", "Troponin", "PSA", "Amylase"], "e": "Step 3: Plus TFTs, HbA1c and others."}, {"k": 4, "s": "Moderate Alzheimer's?", "o": ["Donepezil", "Haloperidol", "Lecanemab on NHS", "Diazepam"], "e": "Step 4: AChEI."}, {"k": 5, "s": "Antipsychotic review?", "o": ["Within 6 weeks", "Never", "After 2 years", "Only if side effects"], "e": "Step 5: Reduce and stop."}],
opdelirium:[{"k": 1, "s": "Most often missed?", "o": ["Hypoactive", "Hyperactive", "Mixed", "Alcohol withdrawal"], "e": "Step 1: Quiet and drowsy."}, {"k": 2, "s": "4AT score 5?", "o": ["Possible delirium", "Normal", "Dementia confirmed", "Depression"], "e": "Step 2: 4 or more."}, {"k": 3, "s": "Positive dipstick, no urinary symptoms, 84?", "o": ["Look for another cause", "Treat UTI", "Catheter", "Admit"], "e": "Step 3: Asymptomatic bacteriuria."}, {"k": 4, "s": "First-line management?", "o": ["Non-drug measures", "Lorazepam", "Restraint", "Haloperidol for all"], "e": "Step 4: Treat cause."}, {"k": 5, "s": "Agitated delirium in Parkinson's?", "o": ["Avoid haloperidol", "Haloperidol 5 mg", "Stop levodopa", "Chlorpromazine"], "e": "Step 5: Specialist advice."}],
opcontinence:[{"k": 1, "s": "Leaks with coughing?", "o": ["Stress", "Urge", "Overflow", "Functional"], "e": "Step 1: Pelvic floor training."}, {"k": 2, "s": "Bladder diary length?", "o": ["3 days", "1 day", "2 weeks", "1 month"], "e": "Step 2: At least."}, {"k": 3, "s": "First line urge?", "o": ["Bladder training 6 weeks", "Oxybutynin", "Catheter", "Surgery"], "e": "Step 3: Then drugs."}, {"k": 4, "s": "Frail woman with OAB?", "o": ["Avoid oxybutynin", "Oxybutynin IR", "Diazepam", "Desmopressin"], "e": "Step 4: Confusion risk."}, {"k": 5, "s": "Before mirabegron?", "o": ["Check BP", "Check ECG", "Check lipids", "Check PSA"], "e": "Step 5: Avoid in severe uncontrolled hypertension."}],
oppain:[{"k": 1, "s": "MR 30 mg bd + 4 × 10 mg?", "o": ["MR 50 mg bd", "MR 30 mg bd", "MR 100 mg bd", "MR 20 mg bd"], "e": "Step 1: Total 100 mg."}, {"k": 2, "s": "Breakthrough dose?", "o": ["1/6 of 24 h dose", "1/2", "1/10", "Same as MR"], "e": "Step 2: As needed."}, {"k": 3, "s": "Oral morphine 60 mg/day to SC?", "o": ["30 mg morphine/24 h", "60 mg", "20 mg", "120 mg"], "e": "Step 3: Divide by 2."}, {"k": 4, "s": "Jerks and drowsy after AKI?", "o": ["Opioid toxicity", "Seizure", "Stroke", "Normal"], "e": "Step 4: Reduce dose."}, {"k": 5, "s": "Colic in obstruction?", "o": ["Hyoscine butylbromide", "Metoclopramide", "Senna", "Codeine"], "e": "Step 5: Antispasmodic."}],
opsymptoms:[{"k": 1, "s": "Gastric stasis?", "o": ["Metoclopramide", "Cyclizine", "Ondansetron", "Haloperidol"], "e": "Step 1: Prokinetic."}, {"k": 2, "s": "Hypercalcaemia nausea?", "o": ["Haloperidol", "Metoclopramide", "Domperidone", "Senna"], "e": "Step 2: Chemical."}, {"k": 3, "s": "Breathless, SpO2 96%?", "o": ["Fan and morphine", "Oxygen", "Nebuliser", "Nothing"], "e": "Step 3: Not hypoxic."}, {"k": 4, "s": "Complete obstruction with colic?", "o": ["Stop metoclopramide", "Add senna", "Increase metoclopramide", "Enema"], "e": "Step 4: Hyoscine instead."}, {"k": 5, "s": "Raised ICP vomiting?", "o": ["Dexamethasone", "Metoclopramide", "Senna", "Lorazepam"], "e": "Step 5: With cyclizine."}],
opemerg:[{"k": 1, "s": "Back pain and leg weakness in prostate cancer?", "o": ["MRI within 24 h", "MRI in 1 week", "X-ray", "Physio"], "e": "Step 1: Immediate referral."}, {"k": 2, "s": "Dexamethasone dose in MSCC?", "o": ["16 mg", "2 mg", "4 mg", "40 mg"], "e": "Step 2: Then oncology."}, {"k": 3, "s": "Chemo 8 days ago, unwell, temp 37.2?", "o": ["Send urgently", "Wait for bloods", "Paracetamol", "Review tomorrow"], "e": "Step 3: Sepsis without fever."}, {"k": 4, "s": "Thirst, constipation, confusion in myeloma?", "o": ["Hypercalcaemia", "Hyponatraemia", "Stroke", "Depression"], "e": "Step 4: Check calcium."}, {"k": 5, "s": "Swollen face and arms in lung cancer?", "o": ["SVCO", "Angioedema", "Heart failure", "Cellulitis"], "e": "Step 5: Urgent oncology."}],
oplastdays:[{"k": 1, "s": "Replaced the Liverpool Care Pathway?", "o": ["Five priorities of care", "GSF", "ReSPECT", "SPICT"], "e": "Step 1: 2014."}, {"k": 2, "s": "Secretions?", "o": ["Hyoscine butylbromide", "Morphine", "Midazolam", "Metoclopramide"], "e": "Step 2: Reposition too."}, {"k": 3, "s": "Terminal agitation?", "o": ["Midazolam", "Haloperidol only", "Diazepam PR only", "Restraint"], "e": "Step 3: Check bladder."}, {"k": 4, "s": "Statin in the last days?", "o": ["Stop", "Continue", "Double", "Switch to SC"], "e": "Step 4: Not needed."}, {"k": 5, "s": "ICD in a dying patient?", "o": ["Deactivate shocks", "Leave on", "Remove surgically", "Increase threshold"], "e": "Step 5: Pacing continues."}],
opnoncancer:[{"k": 1, "s": "Heart failure trajectory?", "o": ["Intermittent episodes with decline", "Steep decline", "Dwindling", "Stable"], "e": "Step 1: Death may be sudden."}, {"k": 2, "s": "COPD indicator?", "o": ["On LTOT, repeated admissions", "FEV1 85%", "One cough", "Uses salbutamol"], "e": "Step 2: SPICT."}, {"k": 3, "s": "Renal palliative opioid?", "o": ["Avoid morphine", "Morphine", "Codeine", "Tramadol"], "e": "Step 3: Fentanyl or alfentanil."}, {"k": 4, "s": "Advanced dementia, eating less?", "o": ["Careful hand feeding", "PEG", "NG tube", "IV fluids"], "e": "Step 4: No routine tube feeding."}, {"k": 5, "s": "Breathless at rest in heart failure?", "o": ["Low-dose opioid", "Oxygen for all", "NSAID", "Stop diuretic"], "e": "Step 5: Palliate."}],
oppoly:[{"k": 1, "s": "Amlodipine, then furosemide for ankle swelling?", "o": ["Prescribing cascade", "Good practice", "Heart failure", "Allergy"], "e": "Step 1: Stop amlodipine."}, {"k": 2, "s": "STOPP example?", "o": ["Benzodiazepine in someone who falls", "Statin after stroke", "Anticoagulant in AF", "ACEi in HF"], "e": "Step 2: START are omissions."}, {"k": 3, "s": "High anticholinergic burden drug?", "o": ["Oxybutynin", "Paracetamol", "Amlodipine", "Levothyroxine"], "e": "Step 3: Confusion."}, {"k": 4, "s": "Triple whammy?", "o": ["ACEi + diuretic + NSAID", "Statin + aspirin + PPI", "Beta-blocker + CCB + nitrate", "SSRI + PPI + statin"], "e": "Step 4: AKI."}, {"k": 5, "s": "Stopping a long-term benzodiazepine?", "o": ["Taper slowly", "Stop today", "Switch to zopiclone", "Double then stop"], "e": "Step 5: Withdrawal risk."}],
opresults:[{"k": 1, "s": "Hyponatraemia on indapamide and sertraline?", "o": ["Review both drugs", "Fluid load", "Ignore", "Add a thiazide"], "e": "Step 1: Check osmolality."}, {"k": 2, "s": "ALP high, GGT normal?", "o": ["Bone source", "Liver", "Alcohol", "Lab error"], "e": "Step 2: Paget's, metastases."}, {"k": 3, "s": "Potassium 6.7?", "o": ["Emergency", "Repeat in a month", "Stop statin", "Reassure"], "e": "Step 3: Or ECG changes."}, {"k": 4, "s": "DOAC dosing kidney measure?", "o": ["Creatinine clearance", "eGFR only", "Urea", "ACR"], "e": "Step 4: Cockcroft–Gault."}, {"k": 5, "s": "Confused 85-year-old, positive dipstick, no urinary symptoms?", "o": ["Look for other causes", "Trimethoprim", "Catheter", "Admit"], "e": "Step 5: Don't dipstick."}],
opvacc:[{"k": 1, "s": "Shingrix doses?", "o": ["Two", "One", "Three", "Yearly"], "e": "Step 1: 8 weeks to 6 months apart."}, {"k": 2, "s": "RSV for an 83-year-old?", "o": ["Eligible", "Not eligible", "Only if COPD", "Only in care home"], "e": "Step 2: Since April 2026."}, {"k": 3, "s": "Shingles vaccine on biologic?", "o": ["Shingrix", "Zostavax", "None", "Wait until off treatment"], "e": "Step 3: Non-live."}, {"k": 4, "s": "Pneumococcal at 65?", "o": ["PCV20", "PCV13", "MenACWY", "Hib"], "e": "Step 4: Replacing PPV23."}, {"k": 5, "s": "Autumn 2026 COVID at 70, well?", "o": ["Not eligible", "Eligible", "Two doses", "Only if a carer"], "e": "Step 5: 75+."}],
opcapacity:[{"k": 1, "s": "Capacious man refuses admission?", "o": ["Respect it; safety-net", "Admit anyway", "Ask son", "DoLS"], "e": "Step 1: Document."}, {"k": 2, "s": "Functional test includes?", "o": ["Retain the information", "Agree with the doctor", "Read and write", "Have no diagnosis"], "e": "Step 2: Long enough to decide."}, {"k": 3, "s": "ADRT refusing life-sustaining treatment?", "o": ["Written, signed, witnessed", "Verbal is fine", "GP must sign", "Registered with OPG"], "e": "Step 3: \"Even if life at risk\"."}, {"k": 4, "s": "No family, care home move?", "o": ["IMCA", "Coroner", "Police", "No one"], "e": "Step 4: Over 8 weeks."}, {"k": 5, "s": "Urgent DoLS lasts?", "o": ["7 days", "72 hours", "28 days", "1 year"], "e": "Step 5: Extendable once."}],
opethics:[{"k": 1, "s": "DNACPR not discussed to avoid upset?", "o": ["Unlawful unless harm", "Good practice", "Required", "Family only"], "e": "Step 1: Tracey 2014."}, {"k": 2, "s": "Family demand futile CPR?", "o": ["Explain; second opinion", "Do CPR", "Coroner", "Remove DNACPR"], "e": "Step 2: Can't demand."}, {"k": 3, "s": "Morphine may shorten life?", "o": ["Double effect: lawful", "Euthanasia", "Assisted suicide", "Negligence"], "e": "Step 3: Intent is relief."}, {"k": 4, "s": "Withdrawing CANH, all agree?", "o": ["No court needed", "Court always", "Coroner", "Police"], "e": "Step 4: Re Y 2018."}, {"k": 5, "s": "Assisted suicide law?", "o": ["Offence: Suicide Act 1961", "Legal since 2025", "Legal with 2 doctors", "Legal in hospices"], "e": "Step 5: Up to 14 years."}],
opacp:[{"k": 1, "s": "Surprise question timeframe?", "o": ["12 months", "1 week", "5 years", "6 months"], "e": "Step 1: GSF."}, {"k": 2, "s": "Faster benefits?", "o": ["SR1", "MED3", "FP10", "DS1500 only"], "e": "Step 2: Special rules."}, {"k": 3, "s": "Rapid decline, care at home?", "o": ["CHC fast track", "Self-fund", "Attendance Allowance only", "Nothing"], "e": "Step 3: No means test."}, {"k": 4, "s": "Binding part of ACP?", "o": ["Valid ADRT", "Advance statement", "Preferred place", "Funeral wishes"], "e": "Step 4: Refusals only."}, {"k": 5, "s": "Exhausted carer?", "o": ["Carer's assessment", "IMCA", "DoLS", "MHA"], "e": "Step 5: Local authority."}],
opdeath:[{"k": 1, "s": "Who completes the MCCD?", "o": ["Attending practitioner", "Medical examiner", "Registrar", "Coroner always"], "e": "Step 1: Since Sept 2024."}, {"k": 2, "s": "Died weeks after hip fracture?", "o": ["Coroner", "GP MCCD", "ME only", "No action"], "e": "Step 2: Injury."}, {"k": 3, "s": "Mesothelioma?", "o": ["Coroner", "GP MCCD", "HSE only", "Police"], "e": "Step 3: Industrial disease."}, {"k": 4, "s": "Where are pacemakers recorded?", "o": ["MCCD", "Form 4", "Form 5", "Not recorded"], "e": "Step 4: Forms removed."}, {"k": 5, "s": "Inform government departments once?", "o": ["Tell Us Once", "Cruse", "NHS 111", "OPG"], "e": "Step 5: Via registrar."}],
opsafeguard:[{"k": 1, "s": "S42 duty needs?", "o": ["Care needs, risk, can't protect self", "Age over 65", "Lack of capacity", "Police report"], "e": "Step 1: Local authority."}, {"k": 2, "s": "Son with LPA draining savings?", "o": ["Report to OPG and safeguarding", "Nothing", "GMC", "Cancel LPA yourself"], "e": "Step 2: Court can remove."}, {"k": 3, "s": "Pressure ulcers across a care home?", "o": ["Organisational abuse", "Financial", "Discriminatory", "Domestic"], "e": "Step 3: Inform CQC."}, {"k": 4, "s": "Covert medicines?", "o": ["Lacks capacity; best interests; pharmacist", "Any refusal", "Family request", "Never"], "e": "Step 4: Review regularly."}, {"k": 5, "s": "Economic abuse is in?", "o": ["Domestic Abuse Act 2021", "MCA 2005", "Suicide Act", "Children Act"], "e": "Step 5: 16+, personally connected."}],
alganaph:[{"k": 1, "s": "First drug in anaphylaxis?", "o": ["IM adrenaline", "Chlorphenamine", "Hydrocortisone", "Salbutamol"], "e": "Step 1: Antihistamines are not first-line."}, {"k": 2, "s": "Adult IM dose?", "o": ["500 micrograms", "1 mg", "150 micrograms", "50 micrograms"], "e": "Step 2: 0.5 mL of 1 mg/mL."}, {"k": 3, "s": "When to repeat?", "o": ["After 5 minutes", "After 30 minutes", "Never", "After 1 hour"], "e": "Step 3: If no improvement."}, {"k": 4, "s": "Which blood test confirms later?", "o": ["Mast cell tryptase", "Total IgE", "CRP", "Troponin"], "e": "Step 4: Timed samples."}, {"k": 5, "s": "How many auto-injectors?", "o": ["Two", "One", "Three", "None"], "e": "Step 5: Carried at all times."}],
algurt:[{"k": 1, "s": "Chronic urticaria lasts?", "o": ["Over 6 weeks", "Over 1 week", "Over 1 year", "Over 2 days"], "e": "Step 1: Most days."}, {"k": 2, "s": "Allergy tests in CSU?", "o": ["Not needed", "IgE panel", "IgG panel", "Patch tests"], "e": "Step 2: Usually autoimmune or idiopathic."}, {"k": 3, "s": "First-line?", "o": ["Daily non-sedating antihistamine", "Prednisolone", "Adrenaline", "Montelukast alone"], "e": "Step 3: Regular dosing."}, {"k": 4, "s": "Not controlled?", "o": ["Up to 4 times the dose", "Stop", "Add codeine", "Depot steroid"], "e": "Step 4: Off-label."}, {"k": 5, "s": "Swelling without wheals on ramipril?", "o": ["Stop the ACE inhibitor", "Increase it", "Switch to lisinopril", "Add antihistamine only"], "e": "Step 5: Can occur after years."}],
algfood:[{"k": 1, "s": "Itchy mouth with raw apple, hay fever?", "o": ["Pollen food syndrome", "Anaphylaxis", "Coeliac", "Lactose intolerance"], "e": "Step 1: Cooked is fine."}, {"k": 2, "s": "Hives 4 h after red meat, tick bites?", "o": ["Alpha-gal", "Peanut", "IBS", "Scombroid"], "e": "Step 2: Delayed."}, {"k": 3, "s": "Which test should never be used?", "o": ["Food IgG", "Specific IgE", "Skin prick", "Oral food challenge"], "e": "Step 3: Not valid."}, {"k": 4, "s": "Labelling law for prepacked food sold on site?", "o": ["Natasha's Law", "Caldicott", "Equality Act", "Care Act"], "e": "Step 4: Full ingredients."}, {"k": 5, "s": "Anaphylaxis jogging after wheat?", "o": ["Food-dependent exercise", "Asthma", "Panic", "Vasovagal"], "e": "Step 5: Cofactor."}],
algdrug:[{"k": 1, "s": "Diarrhoea on amoxicillin?", "o": ["Side effect", "Allergy", "Anaphylaxis", "SJS"], "e": "Step 1: Update the record."}, {"k": 2, "s": "Blisters and mouth ulcers?", "o": ["SJS/TEN: admit", "Antihistamine", "Continue drug", "Topical steroid"], "e": "Step 2: Stop the drug."}, {"k": 3, "s": "Rash, fever, eosinophilia at 3 weeks?", "o": ["DRESS", "Urticaria", "Viral rash", "Measles"], "e": "Step 3: Check LFTs."}, {"k": 4, "s": "HLA-B*15:02 before?", "o": ["Carbamazepine", "Abacavir", "Allopurinol", "Penicillin"], "e": "Step 4: Han Chinese, Thai."}, {"k": 5, "s": "Proportion of penicillin labels that are wrong?", "o": ["About 90%", "10%", "50%", "1%"], "e": "Step 5: Tested negative."}],
algrhin:[{"k": 1, "s": "When to start nasal steroids?", "o": ["2 weeks before the season", "Only on bad days", "After the season", "Never"], "e": "Step 1: Regular use."}, {"k": 2, "s": "Depot triamcinolone?", "o": ["Not recommended", "First line", "Monthly", "For children"], "e": "Step 2: Systemic harm."}, {"k": 3, "s": "Decongestant limit?", "o": ["5–7 days", "3 months", "1 year", "No limit"], "e": "Step 3: Rebound."}, {"k": 4, "s": "Unilateral blocked nose with blood?", "o": ["ENT referral", "Nasal steroid", "Antihistamine", "Reassure"], "e": "Step 4: Red flag."}, {"k": 5, "s": "Montelukast warning?", "o": ["Neuropsychiatric effects", "Hearing loss", "Hair loss", "Gout"], "e": "Step 5: MHRA."}],
algven:[{"k": 1, "s": "Arm swollen wrist to elbow, no other symptoms?", "o": ["Large local reaction", "Anaphylaxis", "Cellulitis", "DRESS"], "e": "Step 1: Low risk."}, {"k": 2, "s": "Needs auto-injector?", "o": ["Systemic reaction", "Large local", "Small lump", "Pain only"], "e": "Step 2: And refer."}, {"k": 3, "s": "Venom immunotherapy usual length?", "o": ["3–5 years", "1 week", "6 months", "Lifelong"], "e": "Step 3: TA246."}, {"k": 4, "s": "Hand eczema 2 days after gloves?", "o": ["Type IV latex", "Type I latex", "Anaphylaxis", "Urticaria"], "e": "Step 4: Patch test."}, {"k": 5, "s": "Latex cross-reacts with?", "o": ["Banana, kiwi, avocado", "Apple", "Wheat", "Milk"], "e": "Step 5: Latex–fruit."}],
algtest:[{"k": 1, "s": "Positive sIgE to a food eaten safely?", "o": ["Sensitisation only", "Allergy", "Anaphylaxis risk", "Coeliac"], "e": "Step 1: Keep eating it."}, {"k": 2, "s": "SPT and antihistamines?", "o": ["Stop first", "No effect", "Increase dose", "Use steroids"], "e": "Step 2: False negative."}, {"k": 3, "s": "Ara h 2 positive?", "o": ["True peanut risk", "Birch-related", "Meaningless", "Latex"], "e": "Step 3: Ara h 8 is birch."}, {"k": 4, "s": "Contact dermatitis test?", "o": ["Patch test", "SPT", "Tryptase", "IgG"], "e": "Step 4: Delayed."}, {"k": 5, "s": "Food IgG panel?", "o": ["Not valid", "Gold standard", "For anaphylaxis", "For coeliac"], "e": "Step 5: Shows exposure."}],
algimmune:[{"k": 1, "s": "First-line tests?", "o": ["FBC, Ig, SPEP, HIV", "Total IgE", "ANA", "Skin prick"], "e": "Step 1: Then refer."}, {"k": 2, "s": "Commonest primary immunodeficiency?", "o": ["IgA deficiency", "CVID", "SCID", "XLA"], "e": "Step 2: Often silent."}, {"k": 3, "s": "Recurrent meningococcal disease?", "o": ["Complement", "IgE", "IgA", "T cells"], "e": "Step 3: Late components."}, {"k": 4, "s": "Low IgG after rituximab?", "o": ["Secondary", "CVID", "XLA", "Normal"], "e": "Step 4: B-cell depletion."}, {"k": 5, "s": "Adult, bronchiectasis, low IgG and IgA?", "o": ["CVID", "IgA deficiency", "SCID", "CGD"], "e": "Step 5: Immunoglobulin replacement."}],
algspleen:[{"k": 1, "s": "Daily antibiotic after splenectomy?", "o": ["Phenoxymethylpenicillin", "Doxycycline", "Trimethoprim", "Ciprofloxacin"], "e": "Step 1: Macrolide if allergic."}, {"k": 2, "s": "Live vaccine?", "o": ["Nasal flu", "Shingrix", "Pneumococcal", "Hepatitis B"], "e": "Step 2: LAIV."}, {"k": 3, "s": "Steroid dose that stops live vaccines?", "o": ["Over 20 mg for over 14 days", "5 mg for a week", "Inhaled", "Topical"], "e": "Step 3: Or over 40 mg for a week."}, {"k": 4, "s": "Non-immune on azathioprine after chickenpox contact?", "o": ["Aciclovir day 7–14", "MMR", "Nothing", "Varicella vaccine"], "e": "Step 4: Oral antiviral."}, {"k": 5, "s": "Steroid Emergency Card?", "o": ["Pred 5 mg+ for 4 weeks+", "Any steroid", "Creams", "IV only"], "e": "Step 5: Adrenal crisis."}],
algabs:[{"k": 1, "s": "Most specific for SLE?", "o": ["Anti-dsDNA", "ANA", "RF", "AMA"], "e": "Step 1: Or anti-Sm."}, {"k": 2, "s": "Drug-induced lupus?", "o": ["Anti-histone", "Anti-dsDNA", "Anti-Jo-1", "TRAb"], "e": "Step 2: Hydralazine."}, {"k": 3, "s": "Anti-Ro in pregnancy?", "o": ["Congenital heart block", "Neural tube defect", "Cleft lip", "Macrosomia"], "e": "Step 3: Fetal monitoring."}, {"k": 4, "s": "More specific for RA?", "o": ["Anti-CCP", "RF", "ANA", "p-ANCA"], "e": "Step 4: NG100."}, {"k": 5, "s": "ANCA with haematuria?", "o": ["Same-day referral", "Routine", "Repeat in 3 months", "Reassure"], "e": "Step 5: Vasculitis."}],
"gy-aub":[
 {k:1,s:"A 38-year-old woman says her periods are so heavy she floods through clothes and misses work. What defines heavy menstrual bleeding for treatment decisions?",o:["Impact on her quality of life","Measured blood loss over 80 mL","Haemoglobin under 100 g/L","Periods lasting over 7 days"],e:"Step 1: HMB is judged by its impact on quality of life, not measured volume."},
 {k:2,s:"A 35-year-old with heavy periods has a normal pelvic exam. Which test should every woman with HMB have?",o:["Full blood count","Pelvic ultrasound","Coagulation screen","Endometrial biopsy"],e:"Step 2: FBC for all; ultrasound only if fibroids or pathology suspected."},
 {k:3,s:"A 61-year-old woman has a single episode of vaginal bleeding, 10 years after her last period. What next?",o:["Suspected cancer pathway referral (TVUS)","Vaginal oestrogen and review","Repeat if it recurs","Cervical smear"],e:"Step 3: PMB at 55+ needs a suspected cancer pathway referral."},
 {k:4,s:"A 40-year-old with HMB and no fibroids wants long-term treatment and contraception. First line?",o:["LNG-IUS (Mirena)","Tranexamic acid","Norethisterone 5 mg three times daily","Endometrial ablation"],e:"Step 4: LNG-IUS is first line for HMB."},
 {k:5,s:"A 44-year-old's HMB persists despite LNG-IUS and tranexamic acid; ultrasound shows a 5 cm fibroid distorting the cavity. Next?",o:["Refer to gynaecology","Add mefenamic acid and wait","Switch to the combined pill","Repeat ultrasound in a year"],e:"Step 5: failed treatment or large cavity-distorting fibroids need gynaecology."}
],
"gy-meno":[
 {k:1,s:"A 49-year-old has irregular periods, night sweats and poor sleep. What is the likely diagnosis?",o:["Perimenopause","Hyperthyroidism","Depression","PCOS"],e:"Step 1: typical perimenopausal symptoms at the average age."},
 {k:2,s:"A 48-year-old with flushes and irregular periods asks for an FSH test to confirm menopause. What do you advise?",o:["No test needed: diagnose clinically over 45","FSH on day 21","FSH twice 6 weeks apart","Oestradiol and LH"],e:"Step 2: over 45, diagnose clinically; FSH under 45 or for POI."},
 {k:3,s:"A 52-year-old with a uterus and BMI 34 wants HRT for flushes. Best regimen?",o:["Transdermal oestradiol gel plus micronised progesterone","Oral oestradiol alone","Tibolone","Vaginal estriol only"],e:"Step 3: transdermal oestrogen if BMI over 30 (VTE risk) plus a progestogen if uterus."},
 {k:4,s:"A 66-year-old has vaginal dryness and recurrent UTIs, no flushes. Treatment?",o:["Vaginal oestrogen (e.g. Vagifem)","Systemic HRT","Nitrofurantoin prophylaxis only","Oral fezolinetant"],e:"Step 4: vaginal oestrogen for genitourinary syndrome, safe long term."},
 {k:5,s:"A 47-year-old's last period was 8 months ago. When can she stop contraception?",o:["2 years after her last period","1 year after her last period","Now","At age 50"],e:"Step 5: under 50, contraception until 2 years after the last period."}
],
"gy-amen":[
 {k:1,s:"A 16-year-old has never had a period but has normal breast development. How is this classified?",o:["Primary amenorrhoea","Secondary amenorrhoea","Normal variant","Oligomenorrhoea"],e:"Step 1: no periods by 15 is primary amenorrhoea."},
 {k:2,s:"A 28-year-old's periods stopped 5 months ago. First investigation?",o:["Pregnancy test","Prolactin","Pelvic ultrasound","FSH"],e:"Step 2: always exclude pregnancy first."},
 {k:3,s:"A 34-year-old with 6 months of amenorrhoea and flushes has FSH 60 on two tests 6 weeks apart. Management?",o:["HRT or combined pill until about 51","Reassure and repeat in a year","Clomifene","Progestogen challenge only"],e:"Step 3: POI; hormone replacement until average menopause age for bone and heart."},
 {k:4,s:"A 22-year-old runner with BMI 17 has had no periods for 8 months; pregnancy test negative. Most likely cause?",o:["Hypothalamic amenorrhoea","PCOS","Prolactinoma","Premature ovarian insufficiency"],e:"Step 4: low weight and excess exercise cause hypothalamic amenorrhoea."},
 {k:5,s:"A 30-year-old has bloating, irritability and breast tenderness in the week before periods, confirmed on a 2-cycle diary. Lifestyle hasn't helped. Next option?",o:["Drospirenone-containing COC or an SSRI","Danazol","Progesterone pessaries","Diuretic"],e:"Step 5: PMS: COC (drospirenone) or SSRI (sertraline)."}
],
"gy-endo":[
 {k:1,s:"A 27-year-old has period pain not helped by naproxen, deep dyspareunia and painful bowel movements during periods. Likely diagnosis?",o:["Endometriosis","IBS","PID","Ovarian cyst"],e:"Step 1: classic triad of endometriosis symptoms."},
 {k:2,s:"A 40-year-old has heavy painful periods and a bulky tender uterus. Likely diagnosis?",o:["Adenomyosis","Endometrial cancer","Ovarian torsion","Vaginismus"],e:"Step 2: adenomyosis: heavy, painful periods with a bulky uterus."},
 {k:3,s:"A woman with suspected endometriosis has a normal pelvic exam and transvaginal ultrasound. What does this mean?",o:["Endometriosis is not excluded","Endometriosis is excluded","She needs a CA125 to confirm","Refer for laparoscopy urgently"],e:"Step 3: normal exam and scan don't exclude endometriosis."},
 {k:4,s:"A 25-year-old with suspected endometriosis doesn't want pregnancy. Initial management?",o:["NSAIDs plus a hormonal option (e.g. COC tricycling)","GnRH analogue","Laparoscopic excision","Opioids"],e:"Step 4: analgesia plus hormones (COC, desogestrel, LNG-IUS) first."},
 {k:5,s:"A 30-year-old with suspected endometriosis is trying to conceive. Next step?",o:["Refer to gynaecology","Start the combined pill","Continue NSAIDs and review in a year","Desogestrel"],e:"Step 5: fertility wishes are a reason to refer."}
],
"gy-pcos":[
 {k:1,s:"A 24-year-old has 4 periods a year and hirsutism. Ultrasound not done. Can PCOS be diagnosed?",o:["Yes: 2 of 3 Rotterdam criteria are met","No: ultrasound is required","No: testosterone must be over 5","Only after a glucose test"],e:"Step 1: irregular ovulation plus clinical androgen excess = 2 of 3."},
 {k:2,s:"A woman with suspected PCOS has testosterone 7 nmol/L and a deepening voice over 6 months. Action?",o:["Refer to exclude an androgen-secreting tumour","Diagnose PCOS and start COC","Start metformin","Repeat in 3 months"],e:"Step 2: rapid virilisation or very high testosterone is not PCOS."},
 {k:3,s:"A 30-year-old with PCOS and BMI 33. Which metabolic test should be offered?",o:["HbA1c or OGTT","Fasting insulin","Cortisol","Liver ultrasound"],e:"Step 3: screen for diabetes (and lipids, mood, OSA)."},
 {k:4,s:"A 26-year-old with PCOS has 2 periods a year and doesn't want the pill. What protects the endometrium?",o:["Progestogen withdrawal bleed every 3 months","Metformin","Clomifene","Spironolactone"],e:"Step 4: induce a withdrawal bleed at least every 3 months."},
 {k:5,s:"A 29-year-old with PCOS wants to conceive. First-line ovulation induction?",o:["Letrozole (specialist)","Clomifene alone in primary care","IVF","Metformin alone"],e:"Step 5: letrozole is first line, with weight loss."}
],
"gy-ovary":[
 {k:1,s:"A 58-year-old reports 6 weeks of bloating, early satiety and urinary frequency. Next test?",o:["CA125","FIT","Pelvic MRI","Colonoscopy"],e:"Step 1–2: persistent symptoms suggesting ovarian cancer: check CA125."},
 {k:2,s:"Her CA125 is 62 IU/mL. Next?",o:["Urgent pelvic and abdominal ultrasound","Suspected cancer referral without imaging","Repeat CA125 in 6 weeks","Reassure"],e:"Step 2: CA125 35+ → ultrasound."},
 {k:3,s:"A 70-year-old has ascites on examination. Next?",o:["Suspected cancer pathway referral directly","Check CA125 and wait","Start spironolactone","Routine ultrasound"],e:"Step 3: ascites or pelvic mass: refer directly."},
 {k:4,s:"A 32-year-old has sudden severe right iliac fossa pain with vomiting; she has a known 6 cm ovarian cyst. Action?",o:["Same-day gynaecology (torsion)","Analgesia and review in a week","CA125","Combined pill"],e:"Step 4: suspected torsion is an emergency."},
 {k:5,s:"A 29-year-old with endometriosis has CA125 of 48. What is the likely explanation?",o:["Endometriosis can raise CA125","She has ovarian cancer","Lab error","Pregnancy is excluded"],e:"Step 5: CA125 false positives include endometriosis, PID, pregnancy."}
],
"gy-cervix":[
 {k:1,s:"A 32-year-old has postcoital bleeding. Her smear last year was normal. What should you do first?",o:["Examine the cervix with a speculum","Reassure as smear was normal","Repeat the smear","Start the combined pill"],e:"Step 1/5: symptoms need examination; screening is not for symptoms."},
 {k:2,s:"A 40-year-old is HPV negative at screening. When is her next test?",o:["5 years","3 years","1 year","Not needed"],e:"Step 2: HPV negative, 25–64, every 5 years."},
 {k:3,s:"A 35-year-old is HPV positive with normal cytology. Next?",o:["Repeat test in 12 months","Colposcopy","Return to routine recall","Repeat in 3 months"],e:"Step 3: HPV+, cytology normal: repeat at 12 months."},
 {k:4,s:"A 30-year-old's sample is reported as inadequate. Next?",o:["Repeat in 3 months","Repeat in 12 months","Colposcopy","Routine recall"],e:"Step 4: inadequate sample: repeat in 3 months."},
 {k:5,s:"A 45-year-old has an irregular friable cervical lesion on speculum; her last smear was normal. Action?",o:["Suspected cancer pathway referral","Smear and await result","Treat as ectropion","Colposcopy routinely"],e:"Step 5: abnormal-looking cervix needs suspected cancer referral regardless of screening."}
],
"gy-discharge":[
 {k:1,s:"A 28-year-old has thin grey fishy discharge without itch; pH 5.5. Likely diagnosis?",o:["Bacterial vaginosis","Candida","Chlamydia","Trichomonas"],e:"Step 1: BV: fishy, thin, pH over 4.5."},
 {k:2,s:"A 22-year-old with new discharge has a new partner. Beyond treating symptoms, what else?",o:["STI testing (NAATs)","No further tests","HVS only","Urine dipstick"],e:"Step 2: assess STI risk and take NAATs."},
 {k:3,s:"A woman 20 weeks pregnant has vulval itch and thick white discharge. Treatment?",o:["Clotrimazole pessary for 7 days","Fluconazole 150 mg orally","Metronidazole","No treatment in pregnancy"],e:"Step 3: avoid oral fluconazole in pregnancy; use topical."},
 {k:4,s:"A 30-year-old has frothy yellow-green discharge; NAAT shows Trichomonas. Treatment?",o:["Metronidazole, treat partner, full STI screen","Clotrimazole","Doxycycline","Reassure"],e:"Step 4: TV is an STI: metronidazole plus partner treatment."},
 {k:5,s:"A 60-year-old has itchy, white, shiny vulval skin. Treatment?",o:["Clobetasol propionate with long-term follow-up","Clotrimazole cream","Hydrocortisone 1% only","Vaginal oestrogen only"],e:"Step 5: lichen sclerosus: potent steroid, monitor for cancer."}
],
"gy-incont":[
 {k:1,s:"A 45-year-old leaks urine when coughing or running. Type of incontinence?",o:["Stress","Urge","Overflow","Functional"],e:"Step 1: leakage with effort is stress incontinence."},
 {k:2,s:"Before treating urinary incontinence, what should she complete?",o:["A 3-day bladder diary","Urodynamics","Cystoscopy","Renal ultrasound"],e:"Step 2: bladder diary, dipstick, pelvic exam."},
 {k:3,s:"First-line treatment for her stress incontinence?",o:["Supervised pelvic floor training for 3+ months","Duloxetine","Mid-urethral sling","Solifenacin"],e:"Step 3: PFMT for at least 3 months."},
 {k:4,s:"An 82-year-old frail woman with urge incontinence hasn't improved with bladder training. Which drug to avoid?",o:["Oxybutynin","Mirabegron","Solifenacin","Trospium"],e:"Step 4: avoid oxybutynin in frail older women (anticholinergic burden)."},
 {k:5,s:"A 70-year-old has a dragging sensation and a lump at the introitus; she declines surgery. Option?",o:["Vaginal pessary (with vaginal oestrogen if atrophic)","Antimuscarinic","Antibiotics","No treatment available"],e:"Step 5: prolapse: PFMT, pessary or surgery."}
],
"br-symptoms":[
 {k:1,s:"A 23-year-old has a mobile, smooth, rubbery 1 cm breast lump. Most likely?",o:["Fibroadenoma","Breast cancer","Abscess","Lipoma"],e:"Step 1: young woman, mobile lump: fibroadenoma (consider non-urgent referral)."},
 {k:2,s:"A 34-year-old has an unexplained breast lump. Referral?",o:["Suspected cancer pathway","Non-urgent","Review after next period only","Ultrasound in primary care"],e:"Step 2: 30+ with an unexplained lump: suspected cancer pathway."},
 {k:3,s:"A 55-year-old has new one-sided nipple retraction. Referral?",o:["Suspected cancer pathway","Reassure","Routine breast clinic","Mammogram at next screening"],e:"Step 2: 50+ with nipple change or one-sided discharge."},
 {k:4,s:"A 62-year-old man has a firm lump under the areola. Action?",o:["Suspected cancer pathway","Reassure: gynaecomastia","Stop finasteride and review","Ultrasound routinely"],e:"Step 4: men 50+ with subareolar mass."},
 {k:5,s:"A breastfeeding woman has a red, painful, warm wedge on the breast and fever for 24 hours. Management?",o:["Continue feeding plus flucloxacillin","Stop breastfeeding","Same-day surgery","Co-amoxiclav and stop feeding"],e:"Step 5: infective mastitis: keep feeding, flucloxacillin."}
],
"br-screen":[
 {k:1,s:"A 72-year-old asks if she can still have breast screening. Answer?",o:["Yes, she can self-refer","No, screening stops at 70","Only if family history","Only with symptoms"],e:"Step 1: routine invites 50–71; older women can self-refer."},
 {k:2,s:"A 35-year-old worried about family history. First step?",o:["Take a 3-generation family history","Order a mammogram","BRCA test","Refer to breast clinic"],e:"Step 2: three-generation family history both sides."},
 {k:3,s:"Her mother had breast cancer at 64; no other relatives. Action?",o:["Reassure: near-population risk, no referral","Refer to genetics","Annual MRI","Tamoxifen"],e:"Step 3: one relative over 40: near-population risk."},
 {k:4,s:"Her sister had breast cancer at 36 and her aunt ovarian cancer. Action?",o:["Refer to family history clinic or genetics","Reassure","Mammogram now","Repeat history in 5 years"],e:"Step 4: young onset and ovarian cancer: refer."},
 {k:5,s:"A BRCA1 carrier aged 32 asks about options. Which is NOT offered?",o:["No surveillance until 50","Annual MRI","Risk-reducing surgery","Chemoprevention"],e:"Step 5: high-risk women get enhanced surveillance and risk-reducing options."}
],
"br-surv":[
 {k:1,s:"A woman treated for breast cancer has a swollen arm on the operated side. Likely cause?",o:["Lymphoedema","DVT always","Cellulitis always","Recurrence always"],e:"Step 1: lymphoedema is common after axillary treatment; refer to service."},
 {k:2,s:"A breast cancer survivor has new persistent back pain. Action?",o:["Urgent referral back to the breast team","Physio and review in 6 weeks","NSAIDs only","Reassure"],e:"Step 2: bone pain is a recurrence red flag."},
 {k:3,s:"A woman on anastrozole asks about bone health. What's needed?",o:["Baseline DXA and bone protection if indicated","Nothing","Stop anastrozole","Calcium only"],e:"Step 3: aromatase inhibitors cause bone loss."},
 {k:4,s:"A breast cancer survivor has troublesome hot flushes. Which is not recommended?",o:["Systemic HRT","CBT","Venlafaxine","Gabapentin"],e:"Step 4: avoid systemic HRT after breast cancer."},
 {k:5,s:"A woman on tamoxifen becomes depressed. Which antidepressant to avoid?",o:["Paroxetine","Sertraline","Citalopram","Mirtazapine"],e:"Step 5: paroxetine and fluoxetine reduce tamoxifen's effect."}
],
"gy-cancers":[
 {k:1,s:"Which is a risk factor for endometrial cancer?",o:["Tamoxifen use","Combined pill use","Multiparity","Smoking (protective)"],e:"Step 1: tamoxifen, obesity, unopposed oestrogen, Lynch."},
 {k:2,s:"A 62-year-old with PMB has endometrial thickness 7 mm on TVUS. Next?",o:["Endometrial biopsy","Reassure","Repeat scan in 6 months","Start HRT"],e:"Step 2: 4 mm or more needs biopsy."},
 {k:3,s:"A 38-year-old has intermenstrual bleeding and a normal-looking cervix; STI tests negative. Next?",o:["Investigate further (refer if persistent)","Ignore","Start HRT","Antibiotics"],e:"Step 3: persistent IMB needs investigation; abnormal cervix: cancer pathway."},
 {k:4,s:"A 74-year-old with lichen sclerosus has a new non-healing vulval ulcer. Action?",o:["Suspected cancer pathway","More clobetasol","Swab and antibiotics","Review in 3 months"],e:"Step 4: vulval ulcer or lump: cancer pathway."},
 {k:5,s:"A 51-year-old on HRT (oestrogen only) has a uterus. What's the risk?",o:["Endometrial cancer from unopposed oestrogen","None","Ovarian cancer only","Cervical cancer"],e:"Step 5: always add a progestogen if a uterus."}
],
"gy-intimate":[
 {k:1,s:"Before a vaginal examination, what must you do?",o:["Explain, get consent, offer a chaperone and record it","Proceed if clinically needed","Only offer a chaperone if male doctor","Get written consent"],e:"Step 1: GMC: consent and chaperone offer recorded."},
 {k:2,s:"Speculum shows a red velvety area around the os in a woman on the pill; no symptoms. Likely?",o:["Ectropion (benign)","Cervical cancer","Chlamydia","Polyp"],e:"Step 2: ectropion is benign and common with the pill."},
 {k:3,s:"A 15-year-old discloses she had FGM as a child abroad. What must you do?",o:["Report to police (101) within 1 month","Record only","Refer to FGM clinic only","Tell her mother"],e:"Step 3: mandatory reporting in under 18s."},
 {k:4,s:"A pregnant 30-year-old has type 3 FGM. Key action?",o:["Refer to specialist FGM clinic (deinfibulation) and assess risk to daughters","No action as adult","Police report","Caesarean booking only"],e:"Step 4: Enhanced Dataset, safeguarding, specialist clinic."},
 {k:5,s:"A trans man (has a cervix) aged 30 asks about cervical screening. Advice?",o:["Offer screening (organs present)","Not eligible","Only if on testosterone","Only HPV vaccine"],e:"Step 5: screening by organs present."}
],
"ma-contra":[
 {k:1,s:"Which method lasts 3 years?",o:["Nexplanon implant","Mirena IUS","Copper IUD","DMPA"],e:"Step 1: implant 3 years; DMPA every 13 weeks."},
 {k:2,s:"A 36-year-old smoking 20 a day wants the combined pill. UKMEC?",o:["UKMEC 4: don't use","UKMEC 2","UKMEC 1","UKMEC 3 only"],e:"Step 2: smoker 35+ with 15+/day is UKMEC 4."},
 {k:3,s:"A woman starts the combined pill on day 10 of her cycle. Extra precautions?",o:["Condoms for 7 days","None","2 days","Until next period"],e:"Step 3: outside days 1–5, 7 days extra cover."},
 {k:4,s:"Which is the most effective reversible contraception?",o:["Implant","Combined pill","Condoms","POP"],e:"Step 4: LARC methods are most effective."},
 {k:5,s:"A woman taking carbamazepine needs contraception. Best?",o:["Copper IUD, LNG-IUS or DMPA","Combined pill","Desogestrel","Implant"],e:"Step 5: enzyme inducers reduce pill and implant efficacy."}
],
"ma-ec":[
 {k:1,s:"A woman on the COC missed one pill (36 hours late) in week 2. Advice?",o:["Take it now; no EC or extra precautions","EC needed","Condoms 7 days","Restart pack"],e:"Step 1: one missed pill: just take it."},
 {k:2,s:"A woman on desogestrel took her pill 14 hours late. Advice?",o:["Take it, condoms for 2 days","No action","Condoms 7 days","Stop the pill"],e:"Step 2: desogestrel late over 12 h: 2 days cover."},
 {k:3,s:"A woman vomits 1 hour after taking levonorgestrel EC. Advice?",o:["Take another dose","No action","Copper IUD only","Wait and see"],e:"Step 3: vomiting within 3 h of EC: repeat dose."},
 {k:4,s:"Unprotected sex 4 days ago. Most effective EC?",o:["Copper IUD","Levonorgestrel","Ulipristal","None effective"],e:"Step 4: Cu-IUD up to 5 days, most effective."},
 {k:5,s:"A woman weighing 82 kg needs levonorgestrel EC. Dose?",o:["3 mg (double dose)","1.5 mg","750 micrograms","Not suitable"],e:"Step 5: BMI 26+ or 70 kg+: double dose."}
],
"ma-antenatal":[
 {k:1,s:"A woman with epilepsy on lamotrigine plans pregnancy. Folic acid dose?",o:["5 mg daily","400 micrograms","1 mg","Not needed"],e:"Step 1: high-risk: 5 mg."},
 {k:2,s:"Which test is part of booking bloods?",o:["HIV, hepatitis B and syphilis","OGTT","CA125","TFT for all"],e:"Step 2: infectious disease screening at booking."},
 {k:3,s:"A woman with BMI 34 and previous big baby is 25 weeks pregnant. Test?",o:["OGTT","HbA1c","Random glucose","None"],e:"Step 3: OGTT 24–28 weeks if GDM risk."},
 {k:4,s:"A 41-year-old primigravida with chronic hypertension is 10 weeks pregnant. What to start at 12 weeks?",o:["Aspirin 75–150 mg nightly","Labetalol for all","LMWH","Iron"],e:"Step 4: aspirin if pre-eclampsia risk."},
 {k:5,s:"A pregnant smoker. Best action?",o:["CO test and refer to stop smoking (NRT allowed)","Avoid NRT","No advice","Varenicline"],e:"Step 5: smoking cessation; NRT is acceptable."}
],
"ma-htndm":[
 {k:1,s:"A woman at 32 weeks has BP 148/96 and uPCR 45. Diagnosis?",o:["Pre-eclampsia","Gestational hypertension","Chronic hypertension","Normal"],e:"Step 1: hypertension after 20 weeks with proteinuria."},
 {k:2,s:"At 34 weeks a woman has headache, flashing lights and epigastric pain. Action?",o:["Same-day maternity assessment","Paracetamol and review","Antacids","Check BP next week"],e:"Step 3: pre-eclampsia symptoms: same day."},
 {k:3,s:"A pregnant woman with asthma needs antihypertensive treatment. Choice?",o:["Nifedipine","Labetalol","Ramipril","Losartan"],e:"Step 4: labetalol first unless asthma; then nifedipine."},
 {k:4,s:"At 26 weeks OGTT shows fasting 5.8. Diagnosis?",o:["Gestational diabetes","Normal","Type 1 diabetes","Repeat test"],e:"Step 4: fasting 5.6+ or 2-hour 7.8+."},
 {k:5,s:"GDM not controlled after 2 weeks of diet and exercise. Next?",o:["Metformin","Insulin first","Gliclazide","SGLT2 inhibitor"],e:"Step 5: diet, then metformin, then insulin."}
],
"ma-common":[
 {k:1,s:"An 8-week pregnant woman can't keep fluids down, has ketonuria and lost 6% weight. Action?",o:["Admit for IV fluids and antiemetics","Ginger","Review in a week","Ondansetron at home only"],e:"Step 1: hyperemesis criteria: admit."},
 {k:2,s:"First-line antiemetic for nausea in pregnancy?",o:["Cyclizine","Ondansetron","Domperidone","Metoclopramide"],e:"Step 2: cyclizine or promethazine first."},
 {k:3,s:"At 33 weeks a woman has itching of palms and soles, no rash. Test?",o:["Bile acids and LFTs","IgE","Skin scraping","Ferritin only"],e:"Step 3: obstetric cholestasis."},
 {k:4,s:"At 30 weeks a woman reports reduced fetal movements. Advice?",o:["Same-day maternity assessment","Listen with handheld Doppler","Wait 24 h","Eat something and recheck next week"],e:"Step 4: same day; no handheld Doppler."},
 {k:5,s:"Pregnant woman at 38 weeks with UTI. Avoid which antibiotic?",o:["Nitrofurantoin","Cefalexin","Amoxicillin (if sensitive)","None"],e:"Step 5: avoid nitrofurantoin near term."}
],
"ma-bleed":[
 {k:1,s:"7 weeks pregnant, light bleeding, left iliac fossa pain and shoulder tip pain. Concern?",o:["Ectopic pregnancy","Threatened miscarriage only","UTI","Normal"],e:"Step 1: shoulder tip pain suggests ectopic."},
 {k:2,s:"8 weeks pregnant with bleeding and mild pain. Refer to?",o:["Early pregnancy assessment service","Routine antenatal","GP review in a week","A&E only if heavy"],e:"Step 2: 6+ weeks or pain: EPAS."},
 {k:3,s:"5 weeks pregnant, light bleeding, no pain. Management?",o:["Repeat pregnancy test in 7–10 days","Urgent scan","Methotrexate","Anti-D"],e:"Step 3: under 6 weeks, no pain: expectant."},
 {k:4,s:"At 32 weeks painless bright red vaginal bleeding. Avoid?",o:["Digital vaginal examination","Same-day maternity","Speculum by obstetrician","Ultrasound"],e:"Step 4: possible praevia: no digital exam."},
 {k:5,s:"A woman has had 3 consecutive miscarriages. Next?",o:["Specialist recurrent miscarriage clinic (antiphospholipid antibodies)","Reassure","Progesterone in primary care","Wait for a fourth"],e:"Step 5: recurrent miscarriage: specialist investigation."}
],
"ma-meds":[
 {k:1,s:"Which drug is a known major teratogen?",o:["Sodium valproate","Sertraline","Labetalol","Paracetamol"],e:"Step 1: valproate causes NTDs and developmental harm."},
 {k:2,s:"A woman on lamotrigine finds she's 6 weeks pregnant. Advice?",o:["Don't stop abruptly; urgent specialist review, folic acid 5 mg","Stop immediately","Switch to valproate","Halve the dose"],e:"Step 2: never stop antiepileptics abruptly."},
 {k:3,s:"A non-immune pregnant woman had chickenpox contact 9 days ago. Action?",o:["Oral aciclovir/valaciclovir (days 7–14)","VZIG only","Nothing","Live varicella vaccine"],e:"Step 3: antivirals days 7–14 post exposure."},
 {k:4,s:"A 20-week pregnant teacher develops a rash. Approach?",o:["Follow UKHSA rash-in-pregnancy testing (measles, rubella, parvovirus)","Reassure","Steroids","Antibiotics"],e:"Step 4: test per UKHSA."},
 {k:5,s:"Which analgesic should be avoided after 20 weeks?",o:["Ibuprofen","Paracetamol","Codeine short-term","None"],e:"Step 5: avoid NSAIDs in later pregnancy."}
],
"ma-postnatal":[
 {k:1,s:"10 days postpartum: offensive lochia, fever, tender uterus. Likely?",o:["Endometritis","Normal lochia","UTI","Mastitis"],e:"Step 1: secondary PPH/endometritis: same-day."},
 {k:2,s:"Day 7 postpartum: confused, agitated, believes baby is evil. Action?",o:["Emergency psychiatric assessment","Reassure: baby blues","Talking therapies","Review in 2 weeks"],e:"Step 2: postpartum psychosis is an emergency."},
 {k:3,s:"At the 6-week check, a woman had pre-eclampsia. What must you check?",o:["BP and discuss lifelong CV risk","Nothing extra","OGTT","Urine culture"],e:"Step 3–4: BP review and CV risk."},
 {k:4,s:"After GDM, when to check glucose?",o:["6–13 weeks postpartum, then yearly","Never","Only if symptoms","At 1 year only"],e:"Step 4: postnatal glucose test then yearly HbA1c."},
 {k:5,s:"Breastfeeding mother at 4 weeks wants the combined pill. Advice?",o:["Wait until 6 weeks","Start now","Never while breastfeeding","Start at 3 weeks"],e:"Step 5: CHC from 6 weeks if breastfeeding."}
],
"ma-fert":[
 {k:1,s:"A couple have tried for 7 months; she's 29. When to investigate?",o:["After 1 year (unless known cause)","Now","After 2 years","Never in primary care"],e:"Step 1: subfertility is 1 year."},
 {k:2,s:"Which male factor harms fertility?",o:["Anabolic steroid use","Cycling","Boxers","Vitamin D"],e:"Step 2: anabolic steroids suppress sperm."},
 {k:3,s:"With a 28-day cycle, when to check progesterone?",o:["Day 21","Day 2","Day 14","Any day"],e:"Step 3: mid-luteal progesterone."},
 {k:4,s:"Woman with irregular cycles and subfertility. Tests?",o:["TFT, prolactin, FSH/LH, testosterone","Only day 21 progesterone","CA125","Karyotype"],e:"Step 4: look for PCOS and endocrine causes."},
 {k:5,s:"A 37-year-old has tried for 7 months. Refer?",o:["Yes: 36+ after 6 months","No: wait 12 months","Only if male factor","Only after HSG"],e:"Step 5: early referral if 36+."}
],
"ma-abortion":[
 {k:1,s:"Under the Abortion Act, the usual limit is:",o:["24 weeks with two doctors","12 weeks","20 weeks with one doctor","No limit"],e:"Step 1: 24 weeks, two doctors."},
 {k:2,s:"A woman wants an abortion. Must she see her GP?",o:["No: she can self-refer","Yes always","Only if under 18","Only after counselling"],e:"Step 2: self-referral allowed."},
 {k:3,s:"A GP conscientiously objects to abortion. What must they do?",o:["Tell the patient and refer on promptly","Refuse and advise against it","Delay to allow reflection","Nothing"],e:"Step 3: must not obstruct."},
 {k:4,s:"A 15-year-old requests abortion. Key assessment?",o:["Gillick competence and safeguarding","Parental consent required","Must be refused","Police report"],e:"Step 4: Gillick, safeguarding."},
 {k:5,s:"Early medical abortion uses:",o:["Mifepristone then misoprostol","Methotrexate","Ulipristal","Oxytocin"],e:"Step 5: mifepristone + misoprostol."}
],
"ma-newborn":[
 {k:1,s:"What's checked at the 6–8 week baby check?",o:["Hips, heart, eyes and testes","Only weight","Hearing only","Bloodspot"],e:"Step 1: NIPE components."},
 {k:2,s:"Baby jaundiced at 12 hours old. Action?",o:["Same-day assessment","Normal: review in a week","Sunlight","More feeds only"],e:"Step 2: jaundice in first 24 h is pathological."},
 {k:3,s:"3-week-old with jaundice, pale stools and dark urine. Action?",o:["Urgent referral (biliary atresia)","Reassure: breast milk jaundice","Phototherapy at home","Review at 6 weeks"],e:"Step 3: biliary atresia needs early surgery."},
 {k:4,s:"A breastfed baby. Which supplement?",o:["Vitamin D 8.5–10 micrograms daily","Iron","Vitamin K weekly","None"],e:"Step 4: vitamin D for breastfed babies."},
 {k:5,s:"When should cow's milk be the main drink?",o:["From 12 months","From 6 months","From 3 months","From 2 years"],e:"Step 5: cow's milk as main drink from 12 months."}
],
"ma-labour":[
 {k:1,s:"At 34 weeks, a gush of clear fluid. Action?",o:["Same-day maternity assessment","Wait for contractions","GP review tomorrow","Antibiotics at home"],e:"Step 1: suspected PROM: same day."},
 {k:2,s:"In PPROM, which antibiotic is given?",o:["Erythromycin","Co-amoxiclav","Ciprofloxacin","Doxycycline"],e:"Step 2: erythromycin."},
 {k:3,s:"3 weeks after birth, heavy bleeding with clots and fever. Action?",o:["Same-day assessment (secondary PPH)","Normal lochia","Iron and review","Tranexamic acid at home"],e:"Step 3: secondary PPH is urgent."},
 {k:4,s:"After a 3rd-degree tear, she has faecal urgency at 6 weeks. Action?",o:["Refer (pelvic floor or colorectal follow-up)","Reassure","Loperamide only","Ignore"],e:"Step 4: OASI follow-up."},
 {k:5,s:"When is VTE risk highest?",o:["Postnatal period","First trimester","Second trimester","Pre-conception"],e:"Step 5: VTE risk peaks postnatally."}
],
"ma-preexist":[
 {k:1,s:"A woman on levothyroxine has a positive pregnancy test. Action?",o:["Increase dose by 25–50 micrograms now","No change","Stop levothyroxine","Wait for TFT"],e:"Step 1: increase immediately."},
 {k:2,s:"A pregnant woman with asthma wants to stop inhalers. Advice?",o:["Continue: poor control is the risk","Stop steroids","Only use SABA","Switch to oral steroids"],e:"Step 2: continue treatment."},
 {k:3,s:"A 36-year-old with BMI 32, smoker, parity 3 and on IVF at booking. Thromboprophylaxis?",o:["LMWH from the first trimester (4+ risk factors)","From 28 weeks","Postnatal only","None"],e:"Step 3: 4+ risk factors: LMWH from first trimester."},
 {k:4,s:"Postnatal: 2 risk factors (age 36, caesarean). LMWH duration?",o:["10 days","6 weeks","None","3 months"],e:"Step 4: 2+ risk factors: 10 days."},
 {k:5,s:"How should domestic abuse be asked about in pregnancy?",o:["When she is alone","With partner present","Only if injuries","Never directly"],e:"Step 5: ask alone; DASH, MARAC."}
],
"ma-screening":[
 {k:1,s:"When is the combined screening test done?",o:["11+2 to 14+1 weeks","8–10 weeks","16–20 weeks","20 weeks"],e:"Step 1: combined test window."},
 {k:2,s:"Higher chance result 1 in 100. Which option has no miscarriage risk?",o:["NIPT","CVS","Amniocentesis","Cordocentesis"],e:"Step 2: NIPT is screening, no miscarriage risk."},
 {k:3,s:"SFH at 32 weeks below 10th centile. Action?",o:["Growth scan","Repeat in 4 weeks","Reassure","Induce labour"],e:"Step 3: SGA: growth scan."},
 {k:4,s:"A rhesus-negative woman at 16 weeks has abdominal trauma. Action?",o:["Anti-D within 72 hours","None until 28 weeks","Kleihauer only","Antibiotics"],e:"Step 4: sensitising event."},
 {k:5,s:"Advice to reduce stillbirth risk from 28 weeks?",o:["Go to sleep on your side","Sleep on your back","Reduce fluids","Avoid exercise"],e:"Step 5: side-sleeping from 28 weeks."}
],
"on-recog":[
 {k:1,s:"A 66-year-old has fatigue and a platelet count of 520. Why does this matter?",o:["Thrombocytosis can be a clue to cancer","It's always reactive","It means iron overload","It rules out cancer"],e:"Step 1: raised platelets, anaemia and raised calcium are cancer clues."},
 {k:2,s:"A 62-year-old has a change in bowel habit. Which direct-access test first?",o:["FIT","CT colonography","CEA","Barium enema"],e:"Step 2: FIT 10+ → suspected cancer pathway."},
 {k:3,s:"A child has unexplained petechiae and hepatosplenomegaly. Urgency?",o:["Immediate","Very urgent (48 h)","Suspected cancer pathway","Routine"],e:"Step 3: immediate referral."},
 {k:4,s:"A 70-year-old has 3 months of weight loss, fatigue and nausea; no site-specific features. Pathway?",o:["Non-specific symptoms (rapid diagnostic) pathway","Routine medical referral","Review in 6 months","Upper GI 2WW only"],e:"Step 4: NSS pathway for vague, concerning symptoms."},
 {k:5,s:"What is the Faster Diagnosis Standard?",o:["Cancer confirmed or ruled out within 28 days","Seen within 14 days","Treated within 62 days","Referred within 7 days"],e:"Step 5: 28-day FDS."}
],
"on-markers":[
 {k:1,s:"A 45-year-old with no symptoms asks for a CA125 'to screen'. Advice?",o:["Not for screening the general population","Check it annually","Check with ultrasound","Check CEA instead"],e:"Step 3: markers aren't population screening."},
 {k:2,s:"A man on finasteride has PSA 2.0. How to interpret?",o:["Double it (about 4.0)","Halve it","Ignore","Not valid"],e:"Step 5: finasteride halves PSA."},
 {k:3,s:"PSA was taken 2 days after a UTI. Action?",o:["Repeat after the infection has settled (about 6 weeks)","Refer urgently","Ignore","Start tamsulosin"],e:"Step 4: UTI raises PSA."},
 {k:4,s:"Which markers are used in testicular cancer?",o:["AFP, hCG and LDH","CEA and CA19-9","CA125","PSA"],e:"Step 2."},
 {k:5,s:"What is CEA mainly used for?",o:["Monitoring known colorectal cancer","Diagnosing bowel cancer","Screening","Ovarian cancer"],e:"Step 5: monitoring trends."}
],
"on-uppergi":[
 {k:1,s:"A 38-year-old has progressive dysphagia to solids over 2 months. Action?",o:["Urgent direct-access OGD","Trial PPI for 8 weeks","Barium swallow routine","Reassure: too young"],e:"Step 2: dysphagia at any age."},
 {k:2,s:"A 58-year-old has weight loss and dyspepsia. Action?",o:["Urgent OGD","H. pylori test and PPI only","Routine referral","CT abdomen"],e:"Step 2: 55+ with weight loss and dyspepsia."},
 {k:3,s:"A 67-year-old has painless jaundice. Action?",o:["Suspected cancer pathway","LFTs in 4 weeks","Gallstone ultrasound routinely","Hepatitis serology only"],e:"Step 3: 40+ with jaundice."},
 {k:4,s:"A 64-year-old has new diabetes and weight loss. Consider?",o:["Urgent CT for pancreatic cancer","Metformin only","HbA1c in 3 months","Reassure"],e:"Step 4: 60+ weight loss plus new diabetes."},
 {k:5,s:"A patient with cirrhosis needs HCC surveillance. How?",o:["6-monthly ultrasound ± AFP","Annual CT","CA19-9","None"],e:"Step 5."}
],
"on-emerg":[
 {k:1,s:"10 days after chemo, a woman has temperature 38.3°C and feels unwell. Action?",o:["Send to hospital immediately","FBC first","Oral antibiotics","Review tomorrow"],e:"Step 1: neutropenic sepsis: don't wait for FBC."},
 {k:2,s:"A man with prostate cancer has back pain and new leg weakness. Action?",o:["Urgent MRI within 24 h and dexamethasone 16 mg","Physio","MRI in 2 weeks","NSAIDs"],e:"Step 2: MSCC."},
 {k:3,s:"A lung cancer patient has facial swelling and distended neck veins. Likely?",o:["SVC obstruction","Angioedema","Heart failure","Cellulitis"],e:"Step 3: SVCO is urgent."},
 {k:4,s:"A myeloma patient is thirsty, constipated and confused. Likely?",o:["Hypercalcaemia: admit","Dehydration only","UTI","Opioid toxicity only"],e:"Step 4."},
 {k:5,s:"A patient with breast cancer has back pain only, no neurology. Imaging?",o:["MRI within 1 week","No imaging","MRI in 24 h","X-ray only"],e:"Step 2/5: pain without neuro → MRI within 1 week."}
],
"on-treatfx":[
 {k:1,s:"A patient on oxaliplatin develops tingling in hands and feet. Cause?",o:["Chemotherapy-induced neuropathy","B12 deficiency always","Diabetes","Stroke"],e:"Step 1: platinum drugs and taxanes."},
 {k:2,s:"A patient on pembrolizumab has 6 watery stools a day. Concern?",o:["Immune-related colitis","Viral gastroenteritis only","IBS","C. diff only"],e:"Step 2: immunotherapy colitis."},
 {k:3,s:"A patient mid-chemotherapy has a new symptom. Who to contact?",o:["Acute oncology helpline same day","GP next week","111","Wait for next cycle"],e:"Step 3."},
 {k:4,s:"A man on ADT for prostate cancer. What monitoring?",o:["Bone health (DXA)","Thyroid only","Eye checks","None"],e:"Step 5: ADT causes bone loss."},
 {k:5,s:"A patient on chemotherapy asks about vaccines. Which to avoid?",o:["Live vaccines (e.g. MMR)","Flu (inactivated)","COVID","Pneumococcal"],e:"Step 5: inactivated only."}
],
"on-children":[
 {k:1,s:"A 4-year-old is pale, bruised and has bone pain. Next?",o:["Very urgent FBC within 48 h","Vitamin D","Reassure: growing pains","Iron"],e:"Step 1/3: leukaemia features."},
 {k:2,s:"A 6-year-old has unexplained petechiae. Action?",o:["Immediate referral","FBC in 2 weeks","Reassure","Antihistamine"],e:"Step 2."},
 {k:3,s:"A 14-year-old has night pain and swelling at the knee. Action?",o:["X-ray within 48 h","Physio","NSAIDs and review","MRI routine"],e:"Step 3: bone tumour."},
 {k:4,s:"A baby's red reflex is absent in one eye. Action?",o:["Urgent ophthalmology","Repeat at 6 months","Reassure","Optician"],e:"Step 4: retinoblastoma."},
 {k:5,s:"A 22-year-old has a growing soft tissue lump over 5 cm. Action?",o:["Urgent ultrasound within 2 weeks","Reassure: lipoma","Review in 6 months","Excise in GP"],e:"Step 5: sarcoma."}
],
"on-screen":[
 {k:1,s:"Bowel screening in England offers:",o:["FIT every 2 years, 50–74","Colonoscopy at 55","FOBT annually from 40","Nothing"],e:"Step 1."},
 {k:2,s:"Lung screening targets:",o:["55–74 who have ever smoked","Everyone over 50","Only current smokers over 70","Asbestos workers only"],e:"Step 2."},
 {k:3,s:"A screening test shows improved 5-year survival but no fall in deaths. Likely bias?",o:["Lead-time bias","Selection bias","Recall bias","Confounding"],e:"Step 3: earlier diagnosis lengthens apparent survival."},
 {k:4,s:"Which vaccine prevents liver cancer?",o:["Hepatitis B","HPV","MMR","BCG"],e:"Step 4."},
 {k:5,s:"A 55-year-old man asks for a prostate screening test. Answer?",o:["No national programme; PSA after informed discussion","Mandatory annual PSA","Refuse","DRE only"],e:"Step 5."}
],
"on-surv":[
 {k:1,s:"A year after breast cancer treatment a woman has profound fatigue. Approach?",o:["Graded activity, support; check for treatable causes","Bed rest","Stimulants","Nothing"],e:"Steps 1, 3."},
 {k:2,s:"When should a cancer care review happen?",o:["Within 12 months of diagnosis","At 5 years","Only on request","At discharge"],e:"Step 2."},
 {k:3,s:"A survivor has new back pain. What's the approach?",o:["Low threshold to re-refer","Wait 6 weeks","Physio only","Reassure"],e:"Step 5."},
 {k:4,s:"Under the Equality Act, cancer is:",o:["A disability from diagnosis","Only a disability if terminal","Not covered","Covered after 12 months"],e:"Step 4."},
 {k:5,s:"Prescriptions for people with cancer in England are:",o:["Free (exemption certificate)","Charged","Half price","Free only for chemo"],e:"Step 5."}
],
"on-glance":[
 {k:1,s:"Threshold for referring unexplained visible haematuria?",o:["45+","60+","35+","Any age"],e:"Step 2."},
 {k:2,s:"PMB referral age threshold?",o:["55+","45+","65+","Any age"],e:"Step 3."},
 {k:3,s:"A 48-year-old with persistent hoarseness. Action?",o:["Suspected cancer pathway","Review in 3 months","Steroid inhaler","Voice rest"],e:"Step 4: 45+."},
 {k:4,s:"CRAB stands for features of:",o:["Myeloma","Lymphoma","CLL","Bone metastases from breast"],e:"Step 5."},
 {k:5,s:"A 35-year-old woman with a breast lump. Pathway?",o:["Suspected cancer pathway","Non-urgent","Mammogram routine","Review after period"],e:"Step 1: 30+."}
],
"rn-aki":[
 {k:1,s:"Creatinine rose from 80 to 130 over 36 hours. Is this AKI?",o:["Yes: rise of 26+ within 48 h","No","Only if oliguric","Only if 3× baseline"],e:"Step 1."},
 {k:2,s:"An elderly man with AKI and a palpable bladder. Likely cause?",o:["Post-renal obstruction","Pre-renal dehydration","Glomerulonephritis","Drug-induced"],e:"Step 2."},
 {k:3,s:"Which test should be done in every AKI?",o:["Urine dipstick","CT","Renal biopsy","CK"],e:"Step 3."},
 {k:4,s:"AKI with potassium 6.4. Action?",o:["Admit","Repeat in a week","Stop bananas","Calcium resonium at home"],e:"Step 4."},
 {k:5,s:"Which drug to pause in AKI?",o:["Ramipril","Paracetamol","Amlodipine","Omeprazole"],e:"Step 5: ACEi, ARB, diuretics, NSAIDs, metformin."}
],
"rn-uti":[
 {k:1,s:"An 85-year-old in a care home is confused; dipstick shows nitrites. No urinary symptoms. Action?",o:["Don't diagnose UTI on dipstick; look for other causes","Trimethoprim","Nitrofurantoin","Ciprofloxacin"],e:"Step 2: no dipstick over 65."},
 {k:2,s:"A 30-year-old woman with dysuria and frequency, eGFR 90. Treatment?",o:["Nitrofurantoin MR 100 mg twice daily for 3 days","Amoxicillin 7 days","Ciprofloxacin","No treatment possible"],e:"Step 4."},
 {k:3,s:"A 52-year-old man with dysuria. Duration of antibiotics?",o:["7 days and send culture","3 days","1 day","14 days"],e:"Steps 3, 4."},
 {k:4,s:"Fever, loin pain, vomiting but able to take oral meds. Treatment?",o:["Cefalexin 7 days, culture","Nitrofurantoin","Trimethoprim 3 days","No antibiotics"],e:"Step 5: nitrofurantoin doesn't reach kidney."},
 {k:5,s:"Postmenopausal woman with recurrent UTI. Before prophylaxis try?",o:["Vaginal oestrogen","Cranberry only","Fluids restriction","Methenamine first always"],e:"Step 5."}
],
"rn-haematuria":[
 {k:1,s:"How is non-visible haematuria defined?",o:["1+ blood on 2 of 3 dipsticks","Trace once","Any blood on dipstick","Red cells on microscopy once"],e:"Step 1."},
 {k:2,s:"A man on apixaban has visible haematuria. Action?",o:["Investigate as anyone else","Stop apixaban, no tests","Attribute to apixaban","Reduce dose"],e:"Step 2."},
 {k:3,s:"A 48-year-old with unexplained visible haematuria, UTI excluded. Action?",o:["Suspected cancer pathway","Repeat dip","Routine urology","Reassure"],e:"Step 3."},
 {k:4,s:"A 30-year-old with NVH, hypertension and proteinuria. Refer to?",o:["Nephrology","Urology 2WW","Gynaecology","None"],e:"Step 4: glomerular features."},
 {k:5,s:"A 28-year-old has a painless hard testicular lump. Action?",o:["Urgent ultrasound and referral","Antibiotics","Review in 3 months","Reassure"],e:"Step 5."}
],
"rn-luts":[
 {k:1,s:"Nocturia 4 times a night with large volumes; daytime normal. Think of?",o:["Nocturnal polyuria (e.g. heart failure, diabetes)","BPH only","Bladder cancer","Prostatitis"],e:"Step 1."},
 {k:2,s:"What tool scores male LUTS severity?",o:["IPSS","AUDIT","PHQ-9","GAD-7"],e:"Step 2."},
 {k:3,s:"Bothersome voiding LUTS despite lifestyle. Drug?",o:["Tamsulosin","Solifenacin","Finasteride alone first","Oxybutynin"],e:"Step 4."},
 {k:4,s:"Large prostate on DRE with ongoing symptoms on tamsulosin. Add?",o:["Finasteride","Oxybutynin","Furosemide","Sildenafil"],e:"Step 4."},
 {k:5,s:"Fever, perineal pain and dysuria in a man. Antibiotic duration?",o:["14 days (e.g. ciprofloxacin or trimethoprim)","3 days","7 days","None"],e:"Step 5."}
],
"rn-incont":[
 {k:1,s:"An elderly man dribbles constantly and has a palpable bladder. Type?",o:["Overflow","Stress","Urge","Functional"],e:"Step 1."},
 {k:2,s:"Before treatment, how long should a bladder diary be kept?",o:["At least 3 days","1 day","2 weeks","1 month"],e:"Step 2."},
 {k:3,s:"Incontinence with visible haematuria. Action?",o:["Refer (red flag)","Bladder training","Antimuscarinic","Pads only"],e:"Step 3."},
 {k:4,s:"First-line for urge incontinence?",o:["Bladder training for 6+ weeks","Mirabegron","Botox","Surgery"],e:"Step 4."},
 {k:5,s:"A 7-year-old wets the bed nightly; family motivated. First line?",o:["Enuresis alarm","Desmopressin","Oxybutynin","Restrict fluids all day"],e:"Step 5."}
],
"rn-stones":[
 {k:1,s:"Sudden loin-to-groin pain, writhing, blood on dip. Diagnosis?",o:["Renal colic","Appendicitis","Pyelonephritis","Muscular pain"],e:"Step 1."},
 {k:2,s:"A 68-year-old with first 'renal colic'. Must exclude?",o:["Leaking AAA","Testicular torsion","Diverticulitis only","Hernia"],e:"Step 2."},
 {k:3,s:"First-line analgesia for renal colic?",o:["NSAID (diclofenac)","Morphine","Paracetamol alone","Buscopan"],e:"Step 3."},
 {k:4,s:"Renal colic with fever and rigors. Action?",o:["Admit (infected obstructed kidney)","Antibiotics at home","CT in 24 h as outpatient","Reassure"],e:"Step 4."},
 {k:5,s:"Recurrent calcium stones. Advice?",o:["Drink 2.5–3 L daily, reduce salt","Reduce calcium intake drastically","Vitamin C supplements","Restrict fluids"],e:"Step 5."}
],
"rn-scrotal":[
 {k:1,s:"A 14-year-old has sudden testicular pain, vomiting, high-riding testis. Action?",o:["Immediate surgical referral","Ultrasound first","Antibiotics","Analgesia and review"],e:"Step 1."},
 {k:2,s:"A 25-year-old with gradual testicular pain and dysuria; STI risk. Treatment?",o:["Ceftriaxone + doxycycline (GUM)","Ofloxacin alone","Nitrofurantoin","No treatment"],e:"Step 2."},
 {k:3,s:"A painless change in the consistency of a testis. Action?",o:["Ultrasound and urgent referral","Reassure","Antibiotics","Recheck in 3 months"],e:"Step 3."},
 {k:4,s:"A man with sickle cell has an erection lasting 5 hours. Action?",o:["Emergency (priapism)","Wait","Analgesia","Sildenafil"],e:"Step 4."},
 {k:5,s:"A man on GTN spray asks for sildenafil. Advice?",o:["Contraindicated with nitrates","Fine","Halve the dose","Take 6 hours apart"],e:"Step 5."}
],
"rn-glom":[
 {k:1,s:"A 6-year-old has puffy eyes, frothy urine, low albumin. Action?",o:["Same-day paediatrics (nephrotic syndrome)","Antihistamine","Routine referral","Furosemide at home"],e:"Steps 1, 4."},
 {k:2,s:"Haematuria, proteinuria and rising creatinine over a week. Action?",o:["Same-day nephrology","Repeat in a month","Antibiotics","Reassure"],e:"Step 4."},
 {k:3,s:"Sinusitis, haemoptysis and AKI. Suspect?",o:["ANCA vasculitis","Pneumonia","Lupus","IgA nephropathy"],e:"Step 2."},
 {k:4,s:"A 35-year-old with hypertension, haematuria and family history of kidney failure. Test?",o:["Renal ultrasound (ADPKD)","CT KUB","Cystoscopy","ANCA"],e:"Step 5."},
 {k:5,s:"Creatinine rose 40% after starting ramipril. Consider?",o:["Renal artery stenosis","Normal","Increase dose","Add NSAID"],e:"Step 5."}
],
"rn-cath":[
 {k:1,s:"A catheterised man has bacteria on dipstick but no symptoms. Action?",o:["Don't treat","Treat with trimethoprim","Change catheter and treat","Prophylaxis"],e:"Step 1."},
 {k:2,s:"Symptomatic CAUTI, catheter in 3 weeks. Before antibiotics?",o:["Change the catheter and send a sample from the new one","Bladder washout","Nothing","Remove permanently"],e:"Step 1."},
 {k:3,s:"A dialysis patient's fistula has no thrill. Action?",o:["Same-day renal referral","Warm compress","Review next week","Aspirin"],e:"Step 3."},
 {k:4,s:"A transplant patient on tacrolimus has a chest infection. Which antibiotic to avoid?",o:["Clarithromycin","Amoxicillin","Doxycycline (check)","Co-amoxiclav"],e:"Step 4: raises tacrolimus levels."},
 {k:5,s:"In CKD 4, which analgesic to avoid?",o:["NSAIDs","Paracetamol","Low-dose codeine with caution","Topical capsaicin"],e:"Step 5."}
],
"rn-children":[
 {k:1,s:"A 2-month-old has fever 38.5°C. Action?",o:["Refer to paediatrics","Urine dip and oral antibiotics","Paracetamol and review","Reassure"],e:"Step 2: under 3 months → paediatrics."},
 {k:2,s:"Urine sample method for a toddler?",o:["Clean catch before antibiotics","Bag sample after antibiotics","No sample needed","Catheter routinely"],e:"Step 2."},
 {k:3,s:"A 5-year-old with cystitis. Treatment duration?",o:["3 days","7 days","10 days","Single dose"],e:"Step 3."},
 {k:4,s:"Which UTI needs ultrasound per NG224?",o:["Atypical or recurrent, or under 6 months","All UTIs","None","Only boys"],e:"Step 4."},
 {k:5,s:"A baby boy's testis isn't palpable at 3 months. Action?",o:["Refer","Reassure until 5","Ultrasound in GP","Hormones"],e:"Step 5."}
],
"rn-tests":[
 {k:1,s:"Which drug raises creatinine without harming the kidney?",o:["Trimethoprim","Amoxicillin","Paracetamol","Omeprazole"],e:"Step 1."},
 {k:2,s:"ACR of 4 on a random sample. Next?",o:["Repeat on early morning sample","Refer","Ignore","Start ACEi"],e:"Step 2."},
 {k:3,s:"ACR 80 in a diabetic. Action?",o:["Refer to nephrology (ACR 70+)","Repeat in a year","Reassure","Stop metformin"],e:"Step 2."},
 {k:4,s:"Best imaging for suspected kidney stones?",o:["Non-contrast CT KUB","Ultrasound always","IVU","MRI"],e:"Step 4."},
 {k:5,s:"A 25-year-old with one episode of haematospermia, no other symptoms. Action?",o:["Reassure: usually benign","Urgent 2WW","PSA and MRI","Antibiotics"],e:"Step 5."}
],
"en-throat":[
 {k:1,s:"FeverPAIN score of 5. Management?",o:["Phenoxymethylpenicillin","No antibiotic","Back-up antibiotic","Amoxicillin"],e:"Step 4."},
 {k:2,s:"Sore throat with trismus and uvula deviation. Diagnosis?",o:["Quinsy: same-day ENT","Tonsillitis","Glandular fever","Epiglottitis"],e:"Step 2."},
 {k:3,s:"A drooling, stridulous, toxic child. Action?",o:["Don't examine the throat; 999","Examine throat","Oral antibiotics","Nebulised salbutamol"],e:"Step 2."},
 {k:4,s:"A 17-year-old with glandular fever plays rugby. Advice?",o:["Avoid contact sport for 4 weeks","Play as normal","Stop for 1 week","Amoxicillin"],e:"Step 3."},
 {k:5,s:"Tonsillectomy criteria include:",o:["7 episodes in 1 year","2 episodes in a year","Any quinsy only","Snoring only"],e:"Step 5."}
],
"en-ear":[
 {k:1,s:"A 3-year-old with AOM for 1 day, otherwise well. Management?",o:["Analgesia; no or back-up antibiotic","Amoxicillin now","Ciprofloxacin drops","ENT referral"],e:"Step 2."},
 {k:2,s:"18-month-old with bilateral AOM. Treatment?",o:["Amoxicillin 5–7 days","No antibiotic","Clarithromycin first","Drops"],e:"Step 2: under 2 bilateral."},
 {k:3,s:"Itchy, painful ear canal with discharge. Treatment?",o:["Acetic acid spray or steroid-antibiotic drops","Oral amoxicillin","Olive oil","Ear syringing"],e:"Step 3."},
 {k:4,s:"An adult with one-sided glue ear. Action?",o:["ENT referral (exclude nasopharyngeal cancer)","Autoinflation","Reassure","Antibiotics"],e:"Step 4."},
 {k:5,s:"Earwax causing hearing loss. First line?",o:["Olive oil drops for 3–5 days","Immediate syringing","Cotton buds","Antibiotic drops"],e:"Step 5."}
],
"en-hearing":[
 {k:1,s:"Rinne negative in the left ear, Weber lateralises left. Type?",o:["Left conductive loss","Left sensorineural loss","Right conductive loss","Normal"],e:"Step 2."},
 {k:2,s:"Sudden right hearing loss 2 days ago, normal otoscopy. Action?",o:["ENT within 24 h","Audiology routine","Decongestant","Reassure"],e:"Step 3."},
 {k:3,s:"Unilateral tinnitus and asymmetric SNHL. Investigation?",o:["MRI (vestibular schwannoma)","CT sinus","Blood tests only","None"],e:"Step 4."},
 {k:4,s:"Pulsatile tinnitus. Action?",o:["Refer (vascular cause)","Reassure","Sound therapy","Betahistine"],e:"Step 4."},
 {k:5,s:"Which drug is ototoxic?",o:["Gentamicin","Amoxicillin","Paracetamol","Sertraline"],e:"Step 1/2."}
],
"en-vertigo":[
 {k:1,s:"Brief vertigo turning over in bed. Test?",o:["Dix-Hallpike","Romberg","Rinne","Head CT"],e:"Step 2."},
 {k:2,s:"Positive Dix-Hallpike. Treatment?",o:["Epley manoeuvre","Betahistine","Prochlorperazine long-term","MRI"],e:"Step 4."},
 {k:3,s:"Constant vertigo for 2 days after a cold, normal hearing. Diagnosis?",o:["Vestibular neuritis","Meniere's","BPPV","Labyrinthitis"],e:"Step 1."},
 {k:4,s:"Sudden vertigo, can't walk, dysarthria. Action?",o:["999 (posterior stroke)","Prochlorperazine","Epley","Review tomorrow"],e:"Step 3."},
 {k:5,s:"Betahistine is indicated for:",o:["Meniere's disease","BPPV","Vestibular neuritis","Any vertigo"],e:"Step 5."}
],
"en-nose":[
 {k:1,s:"Sinusitis for 5 days. Antibiotics?",o:["No: self-care","Yes: amoxicillin","Yes: doxycycline","Nasal steroids only"],e:"Step 3."},
 {k:2,s:"Sinusitis 12 days, no worse. Option?",o:["High-dose nasal steroid ± back-up antibiotic","Immediate co-amoxiclav","CT sinus","ENT referral"],e:"Step 3."},
 {k:3,s:"Periorbital swelling and double vision after sinusitis. Action?",o:["Same day (orbital cellulitis)","Oral antibiotics","Decongestant","Review in 48 h"],e:"Step 2."},
 {k:4,s:"Recurrent anterior nosebleeds in a child. Treatment?",o:["Naseptin cream","Cautery first","Tranexamic acid","FBC only"],e:"Step 4."},
 {k:5,s:"Nasal injury with a boggy septal swelling. Action?",o:["Same-day ENT (septal haematoma)","Review in 5–7 days","Ice","Reassure"],e:"Step 5."}
],
"en-headneck":[
 {k:1,s:"A 50-year-old smoker with hoarseness for 4 weeks. Action?",o:["Suspected cancer pathway","Voice rest","PPI","Review in 3 months"],e:"Step 2."},
 {k:2,s:"A mouth ulcer for 4 weeks. Action?",o:["Suspected cancer pathway","Chlorhexidine","Review in 3 months","Steroid paste"],e:"Step 3."},
 {k:3,s:"A white patch on the tongue that won't rub off. Action?",o:["Urgent dental referral","Nystatin","Reassure","Swab"],e:"Step 3."},
 {k:4,s:"Oral thrush in an asthmatic on beclometasone. Treatment and advice?",o:["Nystatin; rinse mouth after inhaler","Fluconazole long term","Stop inhaler","Antibiotics"],e:"Step 5."},
 {k:5,s:"Risk factor for oropharyngeal cancer in young non-smokers?",o:["HPV","EBV","H. pylori","CMV"],e:"Step 1."}
],
"en-voice":[
 {k:1,s:"Lump in throat, better when eating, no weight loss. Likely?",o:["Globus","Oesophageal cancer","Thyroid cancer","Pharyngeal pouch"],e:"Step 1."},
 {k:2,s:"Hoarseness over 3 weeks in a 35-year-old non-smoker. Next?",o:["Laryngoscopy (ENT)","Reassure","PPI only","Antibiotics"],e:"Step 2."},
 {k:3,s:"A parotid lump with facial weakness. Suspect?",o:["Malignancy","Stone","Mumps","Pleomorphic adenoma"],e:"Step 4."},
 {k:4,s:"Croup in a 2-year-old. Treatment?",o:["Dexamethasone 0.15 mg/kg","Amoxicillin","Salbutamol","No treatment"],e:"Step 5."},
 {k:5,s:"A laryngectomy patient is breathless. Give oxygen:",o:["To the stoma (and face)","Only via the face","Not at all","By nasal cannula"],e:"Step 5."}
],
"en-children":[
 {k:1,s:"A child snores with pauses, wets the bed and has poor attention. Action?",o:["Refer to ENT (OSA)","Melatonin","Reassure","Nasal steroid only"],e:"Step 1."},
 {k:2,s:"A 4-year-old with glue ear and hearing loss for 1 month. Action?",o:["Observe for 3 months","Grommets now","Antibiotics","Steroids"],e:"Step 2."},
 {k:3,s:"A child with foul one-sided nasal discharge. Suspect?",o:["Foreign body","Sinusitis","Adenoid hypertrophy","Allergy"],e:"Step 3."},
 {k:4,s:"A child put a button battery in the nose. Action?",o:["Emergency removal","Review tomorrow","Nasal drops","Wait for it to pass"],e:"Step 3."},
 {k:5,s:"A baby with noisy breathing since birth, feeding well. Likely?",o:["Laryngomalacia","Croup","Epiglottitis","Foreign body"],e:"Step 4."}
],
"en-dental":[
 {k:1,s:"A patient presents with toothache to the GP. Advice?",o:["See a dentist (or NHS 111)","Antibiotics","Tramadol","Refer to ENT"],e:"Step 1."},
 {k:2,s:"Floor of mouth swelling, drooling, difficulty breathing. Action?",o:["Emergency (Ludwig's angina)","Oral amoxicillin","Dentist next week","Mouthwash"],e:"Step 2."},
 {k:3,s:"Electric shock facial pain triggered by chewing. First line?",o:["Carbamazepine","Amitriptyline","Gabapentin","Codeine"],e:"Step 3."},
 {k:4,s:"Jaw ache and clicking. Management?",o:["Soft diet, NSAIDs, splint via dentist","Antibiotics","MRI","Surgery"],e:"Step 4."},
 {k:5,s:"Dry mouth on oxybutynin and amitriptyline. Cause?",o:["Anticholinergic drugs","Sjögren's only","Diabetes","Dehydration"],e:"Step 5."}
],
"hm-anaemia":[
 {k:1,s:"Hb 98, MCV 72. Next test?",o:["Ferritin","B12","Folate","Electrophoresis"],e:"Steps 1, 2."},
 {k:2,s:"A 66-year-old man with IDA. Action?",o:["GI investigation (OGD + colonoscopy)","Iron and recheck","Diet advice","Reassure"],e:"Step 3."},
 {k:3,s:"Which test for everyone with IDA?",o:["Coeliac serology","CA125","TFT","CT"],e:"Step 3."},
 {k:4,s:"Ferrous sulfate started. When recheck Hb?",o:["2–4 weeks","3 months","6 months","1 week"],e:"Step 4."},
 {k:5,s:"B12 deficiency with numb feet. Treatment?",o:["IM hydroxocobalamin, alternate days until improved","Oral B12","Folic acid first","Iron"],e:"Step 5."}
],
"hm-fbc":[
 {k:1,s:"A 68-year-old has back pain, anaemia and calcium 2.9. Test?",o:["Protein electrophoresis + free light chains","Bone scan","PSA only","Vitamin D"],e:"Step 4."},
 {k:2,s:"FBC shows blasts. Action?",o:["Same-day haematology","Repeat in a week","Iron","Reassure"],e:"Step 3."},
 {k:3,s:"A 75-year-old has lymphocytes 12, otherwise well. Likely?",o:["CLL","Infection","AML","Lymphoma"],e:"Step 5."},
 {k:4,s:"Itch after a hot bath, plethora, raised Hb. Suspect?",o:["Polycythaemia vera","Iron deficiency","CLL","Myeloma"],e:"Step 1."},
 {k:5,s:"Fatigue, bruising and recurrent infections in a 30-year-old. Next?",o:["Very urgent FBC (48 h)","Vitamin D","Antidepressant","Reassure"],e:"Step 2."}
],
"hm-anticoag":[
 {k:1,s:"AF with a mechanical mitral valve. Anticoagulant?",o:["Warfarin","Apixaban","Rivaroxaban","Aspirin"],e:"Step 1."},
 {k:2,s:"DOAC dose depends on:",o:["Creatinine clearance, age, weight","INR","Platelets only","Nothing"],e:"Step 2."},
 {k:3,s:"On warfarin, started clarithromycin. Effect?",o:["INR rises","INR falls","No effect","Bleeding impossible"],e:"Step 3."},
 {k:4,s:"INR 6.5, no bleeding. Action?",o:["Withhold 1–2 doses, reduce dose","Vitamin K IV","Hospital","Continue"],e:"Step 4."},
 {k:5,s:"INR 9, no bleeding. Action?",o:["Stop warfarin and give oral vitamin K","Continue","Withhold 1 dose only","Prothrombin complex"],e:"Step 4."}
],
"hm-haemoglob":[
 {k:1,s:"MCV 64, ferritin normal, Hb 118. Likely?",o:["Thalassaemia trait","Iron deficiency","B12 deficiency","CKD"],e:"Step 1."},
 {k:2,s:"A woman with lifelong heavy periods, nosebleeds and gum bleeding. Test for?",o:["von Willebrand disease","Haemophilia A","ITP","Thalassaemia"],e:"Step 2."},
 {k:3,s:"Sickle cell patient with chest pain, fever and low sats. Action?",o:["Hospital (acute chest syndrome)","Analgesia at home","Antibiotics only","Review tomorrow"],e:"Step 4."},
 {k:4,s:"Raised ferritin and transferrin saturation 60%. Next?",o:["HFE genotype","Liver biopsy","Repeat in a year","Iron"],e:"Step 5."},
 {k:5,s:"Long-term sickle cell care includes:",o:["Penicillin V, folic acid, vaccines, hydroxycarbamide","Iron supplements","Warfarin","Nothing"],e:"Step 4."}
],
"hm-film":[
 {k:1,s:"Anaemia, jaundice, high LDH, low haptoglobin. Suggests?",o:["Haemolysis","Iron deficiency","Hepatitis","Myeloma"],e:"Step 1."},
 {k:2,s:"Which test confirms autoimmune haemolysis?",o:["DAT (Coombs)","Ferritin","B12","Film only"],e:"Step 2."},
 {k:3,s:"A man of Mediterranean origin haemolyses after nitrofurantoin. Likely?",o:["G6PD deficiency","Spherocytosis","Thalassaemia","Sickle cell"],e:"Step 3."},
 {k:4,s:"Film shows schistocytes and low platelets. Action?",o:["Emergency (HUS/TTP/DIC)","Repeat","Iron","Reassure"],e:"Step 4."},
 {k:5,s:"Howell–Jolly bodies indicate:",o:["Hyposplenism: vaccines and penicillin","Iron deficiency","Lead","Normal"],e:"Step 5."}
],
"hm-nodes":[
 {k:1,s:"A tender 1 cm neck node after a cold. Action?",o:["Review in 2–6 weeks","Urgent biopsy","CT","Antibiotics"],e:"Step 1."},
 {k:2,s:"A hard 3 cm supraclavicular node with night sweats. Action?",o:["Suspected cancer pathway","Review in 6 weeks","Antibiotics","Steroids"],e:"Steps 2, 4."},
 {k:3,s:"Before lymphoma diagnosis, avoid:",o:["Steroids","Paracetamol","Blood tests","Ultrasound"],e:"Step 4."},
 {k:4,s:"Massive splenomegaly suggests:",o:["CML or myelofibrosis","Glandular fever","Heart failure","Gallstones"],e:"Step 5."},
 {k:5,s:"Which blood test for unexplained lymphadenopathy?",o:["HIV test","CA125","PSA","Troponin"],e:"Step 3."}
],
"hm-vte":[
 {k:1,s:"Swollen calf, Wells score 2. Next?",o:["Proximal leg ultrasound within 4 h","D-dimer only","Reassure","CT"],e:"Step 3."},
 {k:2,s:"Wells DVT unlikely. Next?",o:["D-dimer","Ultrasound","Anticoagulate","Discharge"],e:"Step 3."},
 {k:3,s:"Ultrasound can't be done until tomorrow. Action?",o:["Interim apixaban","No treatment","Aspirin","Wait"],e:"Step 4."},
 {k:4,s:"After a provoked DVT post surgery, test for thrombophilia?",o:["No","Yes, always","Only factor V","Only protein C"],e:"Step 5."},
 {k:5,s:"Antiphospholipid syndrome with VTE. Anticoagulant?",o:["Warfarin","Rivaroxaban","Apixaban","Aspirin alone"],e:"Step 5."}
],
"hm-pancyto":[
 {k:1,s:"A patient on methotrexate has pancytopenia. Action?",o:["Stop methotrexate; urgent review","Continue","Halve dose","Add folic acid only"],e:"Steps 2, 5."},
 {k:2,s:"A patient on carbimazole has sore throat and fever. Test?",o:["Urgent FBC (agranulocytosis)","Throat swab only","TFT","Nothing"],e:"Step 2."},
 {k:3,s:"An older adult with macrocytosis and cytopenias. Consider?",o:["Myelodysplasia","Iron deficiency","Thalassaemia","Normal ageing"],e:"Step 2."},
 {k:4,s:"Neutropenic and febrile. Action?",o:["Same-day hospital","Oral antibiotics","Repeat FBC tomorrow","Paracetamol"],e:"Step 4."},
 {k:5,s:"Who confirms MDS or aplastic anaemia?",o:["Haematologist via bone marrow biopsy","GP via FBC","Film only","Genetics"],e:"Step 5."}
],
"hm-pregkids":[
 {k:1,s:"At 20 weeks Hb is 101. Is she anaemic?",o:["Yes (under 105 in 2nd trimester)","No","Only under 100","Only under 110"],e:"Step 1."},
 {k:2,s:"Rhesus-negative woman bleeds at 18 weeks. Anti-D timing?",o:["Within 72 hours","At 28 weeks only","Not needed","After birth"],e:"Step 2."},
 {k:3,s:"At 36 weeks platelets 85, BP 160/100, RUQ pain. Likely?",o:["HELLP syndrome","Gestational thrombocytopenia","ITP","Normal"],e:"Step 3."},
 {k:4,s:"A toddler drinks 1 litre of cow's milk daily and is pale. Likely?",o:["Iron deficiency anaemia","Leukaemia","Thalassaemia","Lead poisoning"],e:"Step 4."},
 {k:5,s:"A well child has petechiae 2 weeks after a viral illness; FBC platelets 20, otherwise normal. Likely?",o:["ITP (refer same day)","Leukaemia certain","Meningococcal","Normal"],e:"Step 4: ITP but needs same-day assessment."}
],
"cv-chd":[
 {k:1,s:"A 4-year-old with a fever has a soft systolic murmur at the left sternal edge that changes when lying down; otherwise well. Likely?",o:["Innocent murmur","VSD","Aortic stenosis","PDA"],e:"Step 1: the S's of an innocent murmur."},
 {k:2,s:"A baby has weak femoral pulses and a high right arm BP. Suspect?",o:["Coarctation of the aorta","ASD","PDA","Innocent murmur"],e:"Step 2: radiofemoral delay."},
 {k:3,s:"Which heart lesion is typical in Down syndrome?",o:["AVSD","Coarctation","Ebstein's","Pulmonary stenosis"],e:"Step 3."},
 {k:4,s:"A 4-week-old sweats and tires with feeds and isn't gaining weight; murmur present. Action?",o:["Same-day paediatrics (heart failure)","Change formula","Review in 2 weeks","Reassure"],e:"Step 4."},
 {k:5,s:"A child has fever for 6 days, red lips, conjunctivitis and rash. Treatment?",o:["IV immunoglobulin + aspirin, echo","Amoxicillin","Steroids alone","Antihistamine"],e:"Step 5: Kawasaki."}
],
"cv-vasc":[
 {k:1,s:"Sudden tearing chest pain to the back, BP 170/100 right arm, 140/90 left. Action?",o:["999 (aortic dissection)","GTN and review","ECG and troponin in surgery","Analgesia"],e:"Step 1."},
 {k:2,s:"After a left carotid TIA, ultrasound shows 75% symptomatic stenosis. Management?",o:["Endarterectomy within 2 weeks","Aspirin only","Repeat scan in 6 months","Warfarin"],e:"Step 2."},
 {k:3,s:"A 45-year-old woman with new Raynaud's, finger ulcers and tight skin. Next?",o:["ANA, ESR, FBC and refer","Reassure","Nifedipine only","Beta-blocker"],e:"Step 3: secondary Raynaud's."},
 {k:4,s:"Primary Raynaud's not controlled by warmth and stopping smoking. Drug?",o:["Modified-release nifedipine","Propranolol","Aspirin","Amlodipine is contraindicated"],e:"Step 4."},
 {k:5,s:"BP falls from 140/80 lying to 115/70 standing at 2 minutes. First step?",o:["Review drugs (e.g. doxazosin, diuretics)","Start fludrocortisone","Midodrine","Admit"],e:"Step 5."}
],
"st-sens":[
 {k:1,s:"A test is positive in 90 of 100 people with disease. What is this?",o:["Sensitivity 90%","Specificity 90%","PPV 90%","NPV 90%"],e:"Step 2: TP/(TP+FN)."},
 {k:2,s:"Of 200 people without disease, 180 test negative. Specificity?",o:["90%","80%","10%","95%"],e:"Step 3: TN/(TN+FP)=180/200."},
 {k:3,s:"A highly sensitive test is negative. What can you conclude?",o:["Disease is effectively ruled out (SnNout)","Disease is ruled in","Nothing","Repeat"],e:"Step 4."},
 {k:4,s:"Prevalence of a disease doubles. What happens to sensitivity?",o:["Unchanged","Doubles","Halves","Falls"],e:"Step 5."},
 {k:5,s:"Sensitivity 80%, specificity 90%. LR+?",o:["8","0.22","0.8","9"],e:"Step 5: 0.8/(1−0.9)=8."}
],
"st-ppv":[
 {k:1,s:"TP 40, FP 60, FN 10, TN 890. PPV?",o:["40%","80%","94%","99%"],e:"Step 2: 40/(40+60)."},
 {k:2,s:"Using the same table, NPV?",o:["About 99%","40%","80%","90%"],e:"Step 3: 890/900."},
 {k:3,s:"A test is used in a low-prevalence screening population. Effect on PPV?",o:["Falls","Rises","Unchanged","Doubles"],e:"Step 4."},
 {k:4,s:"Why does screening low-risk people cause harm?",o:["Many false positives","Many false negatives","Low sensitivity","High PPV"],e:"Step 5."},
 {k:5,s:"NICE NG12 refers for suspected cancer when the PPV of symptoms is:",o:["3% or more","10%","1%","50%"],e:"Step 5."}
],
"ad-contract":[
 {k:1,s:"Which contract can be held by a private company, often time-limited?",o:["APMS","GMS","PMS","QOF"],e:"Step 1."},
 {k:2,s:"Global sum payments are weighted by:",o:["Carr–Hill formula","QOF points","Number of GPs","List turnover only"],e:"Step 2."},
 {k:3,s:"QOF is:",o:["A voluntary incentive scheme","A mandatory contract","A CQC inspection","An enhanced service"],e:"Step 3."},
 {k:4,s:"A patient declines a diabetes review after 3 invitations. QOF term?",o:["Personalised care adjustment","Exception","Removal","Breach"],e:"Step 4."},
 {k:5,s:"PCNs typically cover:",o:["30,000–50,000 patients","5,000","500,000","1 million"],e:"Step 5."}
],
"lt-principles":[
 {k:1,s:"An 81-year-old with 7 conditions and 14 medicines, 3 admissions this year. Approach?",o:["NG56 tailored approach: ask goals and priorities","Add more drugs to reach targets","Refer to every specialist","Discharge from care"],e:"Step 3."},
 {k:2,s:"What helps reduce treatment burden?",o:["Combined reviews in one appointment","Separate clinics for each condition","More frequent bloods","More referrals"],e:"Step 2."},
 {k:3,s:"A frail patient's HbA1c target can be:",o:["Relaxed (personalised care adjustment)","Always 48","Ignored completely","Lower than 48"],e:"Step 5."},
 {k:4,s:"A lonely older patient with multiple LTCs. Option?",o:["Social prescribing","Antidepressant first","Admission","Nothing"],e:"Step 5."},
 {k:5,s:"Care planning should be:",o:["Shared decision-making around their goals","Led by QOF targets only","Specialist-led","Fixed annually"],e:"Step 4."}
],
"lt-polypharm":[
 {k:1,s:"An 80-year-old on amlodipine develops ankle swelling and is started on furosemide. What is this?",o:["Prescribing cascade","Appropriate care","Drug interaction","Allergy"],e:"Step 1."},
 {k:2,s:"Which tool helps identify inappropriate drugs in older people?",o:["STOPP/START","FRAX","QRISK3","CHA₂DS₂-VASc"],e:"Step 2."},
 {k:3,s:"A patient with diarrhoea and vomiting on metformin, ramipril and dapagliflozin. Advice?",o:["Pause them until eating and drinking (sick day rules)","Double fluids only","Continue all","Stop permanently"],e:"Step 3."},
 {k:4,s:"Lithium monitoring includes:",o:["Levels every 3 months; U&E, TFT, calcium every 6 months","Annual levels only","FBC monthly","None once stable"],e:"Step 4."},
 {k:5,s:"Amiodarone monitoring includes:",o:["TFT and LFT every 6 months","Lithium levels","Annual ECG only","Glucose"],e:"Step 5."}
],
"lt-diabetes":[
 {k:1,s:"HbA1c 44 in a 52-year-old. What register?",o:["Non-diabetic hyperglycaemia","Type 2 diabetes","None","Pre-diabetes isn't recorded"],e:"Step 1."},
 {k:2,s:"Which is one of the 8 care processes?",o:["Urine ACR","CA125","ECG","Spirometry"],e:"Step 2."},
 {k:3,s:"A type 2 diabetic on gliclazide. HbA1c target?",o:["53","48","58","64"],e:"Step 3."},
 {k:4,s:"A type 2 diabetic with heart failure on metformin. Add?",o:["SGLT2 inhibitor (dapagliflozin)","Pioglitazone","Gliclazide","Saxagliptin"],e:"Step 4."},
 {k:5,s:"NDH management:",o:["NHS Diabetes Prevention Programme and yearly HbA1c","Metformin for all","No follow-up","Insulin"],e:"Step 5."}
],
"lt-cardiorenal":[
 {k:1,s:"How is CKD confirmed?",o:["Two results at least 3 months apart","One eGFR under 60","Ultrasound","ACR once"],e:"Step 1."},
 {k:2,s:"BP target for an 84-year-old with hypertension:",o:["Under 150/90","Under 130/80","Under 140/90","Under 120/80"],e:"Step 2."},
 {k:3,s:"HFrEF on ramipril and bisoprolol, still symptomatic. Add?",o:["Spironolactone and/or dapagliflozin","Amlodipine","Diltiazem","Nothing"],e:"Step 3."},
 {k:4,s:"CKD with ACR 35, diabetic. Add?",o:["ACE inhibitor (ramipril) and SGLT2 inhibitor","Nothing","Furosemide","NSAID"],e:"Step 4."},
 {k:5,s:"KFRE 5-year risk 7%. Action?",o:["Refer to nephrology","Recheck in 5 years","Reassure","Stop statin"],e:"Step 5."}
],
"lt-resp":[
 {k:1,s:"COPD is confirmed by:",o:["Post-bronchodilator FEV₁/FVC under 0.7","FeNO 50","CXR","Peak flow only"],e:"Step 1."},
 {k:2,s:"An asthmatic uses salbutamol 5 times a week. What does this mean?",o:["Poor control: review and step up","Good control","Normal","Reduce ICS"],e:"Step 3."},
 {k:3,s:"After an asthma attack treated in A&E, review within:",o:["2 working days","2 weeks","1 month","At annual review"],e:"Step 4."},
 {k:4,s:"COPD MRC 3 with breathlessness. Offer?",o:["Pulmonary rehabilitation","Home oxygen","Theophylline","Antibiotics"],e:"Step 5."},
 {k:5,s:"Asthma not controlled on low-dose MART. Next?",o:["Moderate-dose MART","Add theophylline","Oral steroids long term","Stop ICS"],e:"Step 4."}
],
"lt-mskendo":[
 {k:1,s:"A woman on levothyroxine starts iron tablets. Advice?",o:["Take 4 hours apart","Take together","Stop levothyroxine","Double dose"],e:"Step 1."},
 {k:2,s:"A woman has taken alendronic acid for 5 years. Action?",o:["Review for drug holiday","Continue for life","Stop and never review","Switch to denosumab"],e:"Step 2."},
 {k:3,s:"A patient wants to stop denosumab. Advice?",o:["Not without a follow-on bisphosphonate","Fine to stop","Taper over a month","Switch to calcium"],e:"Step 2: rebound fractures."},
 {k:4,s:"Gout urate target with tophi?",o:["Under 300","Under 360","Under 420","Under 500"],e:"Step 3."},
 {k:5,s:"Starting allopurinol, how to prevent flares?",o:["Colchicine cover","Stop it if flares","Aspirin","Diuretics"],e:"Step 3."}
],
"lt-neuromh":[
 {k:1,s:"A 24-year-old woman on valproate. What must be in place?",o:["Pregnancy Prevention Programme","Annual EEG","Nothing","Folic acid only"],e:"Step 1."},
 {k:2,s:"A Parkinson's patient admitted can't take levodopa orally. Risk?",o:["Neuroleptic malignant-like syndrome","Nothing","Seizures","Hypoglycaemia"],e:"Step 2."},
 {k:3,s:"Dementia care plan review should be:",o:["Face-to-face at least yearly","Every 5 years","Phone only","Not needed"],e:"Step 3."},
 {k:4,s:"Patients with SMI need an annual:",o:["Physical health check","EEG","MRI","Psychiatric admission"],e:"Step 4."},
 {k:5,s:"A 22-year-old starts sertraline. When to review?",o:["Within 1 week","2 weeks","4 weeks","3 months"],e:"Step 5: under 25 or suicide risk."}
],
"ol-osteo":[
 {k:1,s:"A 68-year-old fractures her wrist falling from standing. Next?",o:["Assess fracture risk (FRAX) ± DEXA","Reassure","Calcium only","X-ray spine"],e:"Steps 1, 2."},
 {k:2,s:"DEXA T-score −2.7. Diagnosis?",o:["Osteoporosis","Osteopenia","Normal","Osteomalacia"],e:"Step 2."},
 {k:3,s:"New vertebral fracture in a 60-year-old. Additional test?",o:["Myeloma screen","CA125","TFT only","HbA1c"],e:"Step 3."},
 {k:4,s:"How should alendronic acid be taken?",o:["Fasting, upright, with water, 30 min before food","With breakfast","At night","With milk"],e:"Step 4."},
 {k:5,s:"A woman on zoledronic acid for 3 years. Action?",o:["Review for drug holiday","Continue indefinitely","Switch to oral","Stop all bone care"],e:"Step 5."}
],
"ol-nutrition":[
 {k:1,s:"MUST score 2. Risk?",o:["High risk of malnutrition","Low","Medium","Not applicable"],e:"Step 1."},
 {k:2,s:"First step for malnourished older person?",o:["Food first (fortified food)","Oral supplements first","PEG","Appetite stimulants"],e:"Step 2."},
 {k:3,s:"Sudden distortion of straight lines in one eye. Action?",o:["Macular clinic within 1 week","Optician routine","Reassure","Glasses"],e:"Step 3."},
 {k:4,s:"Older person with insomnia. First line?",o:["CBT-I and sleep hygiene","Zopiclone","Diazepam","Promethazine"],e:"Step 4."},
 {k:5,s:"Driving licence renewal begins at:",o:["70, then every 3 years","65","75","80"],e:"Step 5."}
],
"dm-other":[
 {k:1,s:"Coin-shaped itchy plaques on legs. Treatment?",o:["Emollients plus potent steroid","Hydrocortisone 1%","Antifungal","Antibiotics"],e:"Step 1: discoid eczema."},
 {k:2,s:"A 20-year-old with sweaty palms, not at night. First line?",o:["Aluminium chloride 20%","Botulinum","Oxybutynin","Sympathectomy"],e:"Step 2."},
 {k:3,s:"New generalised night sweats in a 50-year-old. Action?",o:["Investigate (TB, lymphoma, thyroid)","Aluminium chloride","Reassure","HRT"],e:"Step 3."},
 {k:4,s:"Itchy bottom at night in a child. Treat household with?",o:["Mebendazole","Hydrocortisone","Clotrimazole","Permethrin"],e:"Step 4."},
 {k:5,s:"High-risk patient for pressure ulcers. Reposition every:",o:["4 hours","6 hours","12 hours","24 hours"],e:"Step 5."}
],
"ms-back":[
 {k:1,s:"Back pain with saddle numbness and urinary retention. Action?",o:["Immediate emergency MRI","Physio","NSAIDs","Review in 2 weeks"],e:"Step 2."},
 {k:2,s:"Acute non-specific back pain. Imaging?",o:["None","X-ray","MRI","CT"],e:"Step 3."},
 {k:3,s:"First-line drug for back pain?",o:["NSAID (ibuprofen/naproxen)","Paracetamol alone","Gabapentin","Diazepam"],e:"Step 5."},
 {k:4,s:"Sciatica: which drug is NOT recommended?",o:["Gabapentin","Ibuprofen","Codeine short term","Naproxen"],e:"Step 5."},
 {k:5,s:"High STarT Back score. Add?",o:["Psychological approaches with exercise","Opioids","Belts","Acupuncture"],e:"Step 4."}
],
"ms-oa":[
 {k:1,s:"A 60-year-old with knee pain on walking and 15 min morning stiffness. Imaging?",o:["Not needed: clinical diagnosis","X-ray","MRI","CT"],e:"Step 1."},
 {k:2,s:"Core treatment for everyone with OA?",o:["Therapeutic exercise","Paracetamol","Opioids","Injection"],e:"Step 3."},
 {k:3,s:"First-line drug for knee OA?",o:["Topical NSAID","Paracetamol","Codeine","Glucosamine"],e:"Step 4."},
 {k:4,s:"A flare of knee OA needing short-term relief. Option?",o:["Intra-articular steroid","Antibiotics","Hyaluronic acid","Strong opioid"],e:"Step 5."},
 {k:5,s:"Referral for joint replacement should be based on:",o:["Symptoms and function","BMI","Age","X-ray severity"],e:"Step 5."}
],
"ms-regional":[
 {k:1,s:"Shoulder stiffness with loss of external rotation in a diabetic. Diagnosis?",o:["Frozen shoulder","Rotator cuff tear","OA","Bursitis"],e:"Step 1."},
 {k:2,s:"Night tingling of thumb and index finger in pregnancy. First line?",o:["Night wrist splint","Surgery","Gabapentin","Steroid injection always"],e:"Step 4."},
 {k:3,s:"Heel pain on first steps in the morning. Diagnosis?",o:["Plantar fasciitis","Achilles rupture","Gout","Stress fracture"],e:"Step 3."},
 {k:4,s:"Steroid injection consent should mention:",o:["Flare, skin atrophy, raised glucose","No side effects","Permanent cure","Infection only"],e:"Step 5."},
 {k:5,s:"Which drug raises tendinopathy risk?",o:["Ciprofloxacin","Amoxicillin","Paracetamol","Omeprazole"],e:"Step 5."}
],
"ms-children":[
 {k:1,s:"A 13-year-old overweight boy has knee pain and a limp. Suspect?",o:["SUFE: frog-leg X-ray","Osgood–Schlatter","Growing pains","Perthes"],e:"Steps 1, 3."},
 {k:2,s:"A 4-year-old is febrile and won't weight-bear. Action?",o:["Same-day (septic arthritis)","Ibuprofen and review","X-ray in a week","Reassure"],e:"Step 2."},
 {k:3,s:"A well 5-year-old limps after a cold, afebrile. Likely?",o:["Transient synovitis","Perthes","SUFE","Septic arthritis"],e:"Step 1."},
 {k:4,s:"DDH risk factors include:",o:["Breech, family history, firstborn girl","Prematurity only","Boys","Caesarean"],e:"Step 4."},
 {k:5,s:"Night leg pain in both legs, normal exam, running normally. Likely?",o:["Growing pains","Leukaemia","Osteosarcoma","JIA"],e:"Step 5."}
],
"ms-gca":[
 {k:1,s:"A 72-year-old has temporal headache and jaw claudication, no visual symptoms. Action?",o:["Prednisolone 40–60 mg today and fast-track referral","Wait for biopsy before steroids","ESR only","Triptan"],e:"Step 2."},
 {k:2,s:"Same patient with transient visual loss. Action?",o:["Same-day ophthalmology","Routine rheumatology","Aspirin only","Review tomorrow"],e:"Step 2."},
 {k:3,s:"Long-term prednisolone. Add?",o:["Bone protection, PPI if needed, steroid card","Nothing","Calcium only","Insulin"],e:"Step 3."},
 {k:4,s:"A child with purpura on buttocks, joint pain, abdominal pain. Check?",o:["Urine dipstick and BP","CK","ESR only","Platelets only"],e:"Step 3."},
 {k:5,s:"Isolated raised ALP, normal calcium, bone pain. Suspect?",o:["Paget's disease","Osteomalacia","Myeloma","Hyperparathyroidism"],e:"Step 4."}
],
"ms-neck":[
 {k:1,s:"Clumsy hands, unsteady gait, brisk reflexes. Diagnosis?",o:["Cervical myelopathy: urgent spinal referral","Radiculopathy","Carpal tunnel","Peripheral neuropathy"],e:"Step 2."},
 {k:2,s:"Neck pain radiating down the arm in a C6 dermatome. Likely?",o:["Cervical radiculopathy","Myelopathy","Shoulder OA","Angina"],e:"Step 1."},
 {k:3,s:"After a minor fall, which rule decides C-spine imaging?",o:["Canadian C-spine rule","Wells","CRB-65","Ottawa ankle"],e:"Step 3."},
 {k:4,s:"Achilles tendinopathy. First line?",o:["Eccentric loading 12 weeks","Steroid injection into tendon","Rest for 6 months","Surgery"],e:"Step 5."},
 {k:5,s:"Radiculopathy with progressive weakness. Action?",o:["Refer urgently","Physio only","Reassure","NSAIDs for 3 months"],e:"Step 4."}
],
"ms-septic":[
 {k:1,s:"Hot swollen knee, temperature 37.2, CRP normal. Action?",o:["Same-day assessment; aspirate before antibiotics","Reassure (normal CRP)","Oral antibiotics","Steroid injection"],e:"Step 1."},
 {k:2,s:"A knee replacement now painful and oozing. Action?",o:["Same-day orthopaedics","Oral flucloxacillin","Physio","Steroid injection"],e:"Step 2."},
 {k:3,s:"Arthritis 2 weeks after chlamydia. Management?",o:["NSAIDs; treat STI and partners","Steroid injection only","Methotrexate","Nothing"],e:"Step 3."},
 {k:4,s:"A 15-year-old with night pain and swelling around the knee. Action?",o:["X-ray within 48 h","Physio","Reassure","MRI routine"],e:"Step 4."},
 {k:5,s:"A patient on methotrexate develops cellulitis. Action?",o:["Hold methotrexate during infection","Continue","Double dose","Switch to steroids"],e:"Step 5."}
],
"ms-tests":[
 {k:1,s:"Most specific antibody for RA?",o:["Anti-CCP","RF","ANA","ANCA"],e:"Step 1."},
 {k:2,s:"When to measure urate after a gout flare?",o:["2+ weeks after it settles","During the flare","Never","Same day"],e:"Step 2."},
 {k:3,s:"Best imaging for tendon or effusion?",o:["Ultrasound","X-ray","CT","Bone scan"],e:"Step 3."},
 {k:4,s:"Muscle pain on atorvastatin, CK 6× normal. Action?",o:["Stop the statin","Continue","Add CoQ10","Reduce dose only"],e:"Step 5."},
 {k:5,s:"A 4-year-old boy uses hands to climb up his legs to stand. Test?",o:["CK (Duchenne)","TFT","ESR","Vitamin D"],e:"Step 5."}
],
"sh-chlam":[
 {k:1,s:"Best sample for chlamydia in women?",o:["Vulvovaginal swab (NAAT)","Urine","HVS","Blood"],e:"Step 2."},
 {k:2,s:"Unprotected sex 5 days ago, wants testing. Advice?",o:["Test now and repeat at 2 weeks","Test now is reliable","Wait 3 months","No testing"],e:"Step 3."},
 {k:3,s:"Chlamydia treatment (not pregnant)?",o:["Doxycycline 100 mg twice daily 7 days","Azithromycin 1 g","Amoxicillin","Ceftriaxone"],e:"Step 4."},
 {k:4,s:"Chlamydia in pregnancy. Treatment?",o:["Azithromycin with test of cure","Doxycycline","Ciprofloxacin","None"],e:"Step 4."},
 {k:5,s:"A 20-year-old treated for chlamydia. Retest when?",o:["3 months","1 week","1 year","Not needed"],e:"Step 5."}
],
"sh-gc":[
 {k:1,s:"Before treating gonorrhoea, take:",o:["Culture","Blood test","Urine dip","Nothing"],e:"Step 2."},
 {k:2,s:"Gonorrhoea treatment?",o:["Ceftriaxone 1 g IM","Ciprofloxacin","Doxycycline","Azithromycin alone"],e:"Step 3."},
 {k:3,s:"Pelvic pain, cervical motion tenderness, negative swabs. Action?",o:["Treat as PID","Reassure","Wait for repeat swabs","Ultrasound only"],e:"Step 4."},
 {k:4,s:"PID outpatient regimen?",o:["Ceftriaxone IM + doxycycline + metronidazole 14 days","Amoxicillin 7 days","Metronidazole alone","Azithromycin"],e:"Step 4."},
 {k:5,s:"Pregnant with PID. Action?",o:["Admit","Outpatient","No treatment","Doxycycline"],e:"Step 4."}
],
"sh-ulcers":[
 {k:1,s:"Multiple painful vulval ulcers and dysuria. Likely?",o:["Genital herpes","Syphilis","Chancroid","Warts"],e:"Step 1."},
 {k:2,s:"Herpes first episode. Treatment?",o:["Aciclovir 400 mg three times daily 5 days","Penicillin","Podophyllotoxin","No treatment"],e:"Step 3."},
 {k:3,s:"A painless penile ulcer. Next?",o:["Syphilis testing (swab, serology) and HIV","Aciclovir","Reassure","Antifungal"],e:"Step 2."},
 {k:4,s:"Genital warts in pregnancy. Avoid?",o:["Podophyllotoxin","Cryotherapy","Observation","Imiquimod is first line in pregnancy"],e:"Step 5."},
 {k:5,s:"First-episode genital herpes at 32 weeks. Delivery?",o:["Caesarean recommended","Vaginal","Induction now","No change"],e:"Step 5."}
],
"sh-hiv":[
 {k:1,s:"A 30-year-old has fever, rash and sore throat 3 weeks after condomless sex. Consider?",o:["HIV seroconversion: test","Glandular fever only","Strep throat","Measles"],e:"Step 1."},
 {k:2,s:"4th-generation HIV test window period?",o:["45 days","2 weeks","3 months","6 months"],e:"Step 2."},
 {k:3,s:"Shingles in a 35-year-old. Offer?",o:["HIV test (indicator condition)","Nothing","Varicella vaccine","Steroids"],e:"Step 1."},
 {k:4,s:"A patient on ritonavir-boosted ART needs a statin. Avoid?",o:["Simvastatin","Atorvastatin (low dose with care)","Pravastatin","Rosuvastatin"],e:"Step 5."},
 {k:5,s:"On cobicistat-boosted ART, starts fluticasone nasal spray, now cushingoid. Why?",o:["Interaction raising steroid levels","Allergy","Coincidence","HIV progression"],e:"Step 5."}
],
"sh-prep":[
 {k:1,s:"PrEP drug?",o:["Tenofovir disoproxil + emtricitabine","Doxycycline","Aciclovir","Azithromycin"],e:"Step 1."},
 {k:2,s:"Before starting PrEP, check:",o:["HIV test and renal function","LFT only","ECG","Nothing"],e:"Step 2."},
 {k:3,s:"Exposure 80 hours ago. PEPSE?",o:["Too late (72 h maximum)","Start now","Start within a week","Only if source positive"],e:"Step 3."},
 {k:4,s:"Which vaccine is offered to eligible GBMSM for gonorrhoea?",o:["4CMenB","MMR","BCG","Hepatitis E"],e:"Step 4."},
 {k:5,s:"PEPSE course length?",o:["28 days","7 days","3 months","Single dose"],e:"Step 3."}
],
"sh-young":[
 {k:1,s:"A 15-year-old wants contraception. Framework?",o:["Fraser criteria","Must tell parents","Refuse","Police report"],e:"Step 1."},
 {k:2,s:"A 12-year-old is sexually active. Action?",o:["Safeguarding referral always","Contraception and confidentiality","Reassure","Tell school only"],e:"Step 2."},
 {k:3,s:"A 15-year-old has a 24-year-old 'boyfriend' who buys her gifts. Concern?",o:["Child sexual exploitation","Normal relationship","None","Contraception only"],e:"Step 3."},
 {k:4,s:"Assaulted 2 days ago. Where to refer?",o:["SARC (forensic within 7 days)","GP only","Police only","A&E only"],e:"Step 5."},
 {k:5,s:"Assault 60 hours ago, unknown HIV status assailant. Offer?",o:["PEPSE (within 72 h) and EC","Nothing","HIV test only","Antibiotics only"],e:"Step 5."}
],
"sh-sexdys":[
 {k:1,s:"Gradual-onset ED, no morning erections, smoker. Check?",o:["BP, HbA1c, lipids, QRISK","Nothing","Prolactin only","Urine dip"],e:"Step 2."},
 {k:2,s:"ED treatment?",o:["Sildenafil or tadalafil","Testosterone for all","Finasteride","SSRI"],e:"Step 4."},
 {k:3,s:"A man on isosorbide mononitrate asks for sildenafil. Advice?",o:["Contraindicated","Fine","Lower dose","Take at night"],e:"Step 4."},
 {k:4,s:"A postmenopausal woman with dyspareunia and dryness. Treatment?",o:["Vaginal oestrogen","Sildenafil","Testosterone first","Antifungal"],e:"Step 5."},
 {k:5,s:"Premature ejaculation. Licensed drug?",o:["Dapoxetine","Tadalafil","Finasteride","Amitriptyline"],e:"Step 4."}
],
"sh-trans":[
 {k:1,s:"An adult asks for referral to gender services. Process?",o:["Refer directly to a gender identity clinic","Psychiatry first","Refuse","Endocrinology"],e:"Step 2."},
 {k:2,s:"A trans man on testosterone. Key blood test?",o:["Haematocrit","Prolactin","CA125","PSA"],e:"Step 3."},
 {k:3,s:"A trans woman on oestradiol. Key risk?",o:["VTE","Polycythaemia","Hypoglycaemia","Gout"],e:"Step 3."},
 {k:4,s:"A trans man (has a cervix) on testosterone asks about contraception. Advice?",o:["Testosterone isn't contraceptive; use a non-oestrogen method","No need","Combined pill","Testosterone is enough"],e:"Step 5."},
 {k:5,s:"Screening for a trans woman with breast tissue on oestrogen?",o:["Offer breast screening","Never","Cervical screening","Only if family history"],e:"Step 4."}
],
"ey-red":[
 {k:1,s:"A gritty, sticky red eye with normal vision. Likely?",o:["Infective conjunctivitis","Uveitis","Angle closure","Keratitis"],e:"Step 1."},
 {k:2,s:"Painful red eye, haloes, vomiting, fixed mid-dilated pupil. Action?",o:["Emergency ophthalmology (angle closure)","Chloramphenicol","Antiemetic","Review tomorrow"],e:"Step 4."},
 {k:3,s:"Contact lens wearer with painful red eye. Action?",o:["Stop lenses; same-day ophthalmology","Chloramphenicol and review in a week","Antihistamine","Reassure"],e:"Step 4."},
 {k:4,s:"A child with conjunctivitis. School exclusion?",o:["Not needed","1 week","Until drops finished","48 hours"],e:"Step 5."},
 {k:5,s:"Which should a GP never start for red eye?",o:["Topical steroids","Chloramphenicol","Lubricants","Antihistamine drops"],e:"Step 5."}
],
"ey-sudden":[
 {k:1,s:"Flashes, floaters and a curtain over vision. Action?",o:["Same-day ophthalmology (detachment)","Routine optician","Reassure","MRI"],e:"Step 4."},
 {k:2,s:"New floaters only, no curtain. Urgency?",o:["Within 24 h","Same hour","Routine","Not needed"],e:"Step 4."},
 {k:3,s:"Over 50, headache, jaw claudication, sudden visual loss. Action?",o:["Prednisolone now and same-day ophthalmology","Wait for ESR","Aspirin only","Triptan"],e:"Step 5."},
 {k:4,s:"Transient monocular visual loss lasting minutes. Action?",o:["Aspirin 300 mg and TIA pathway","Reassure","Optician","MRI routine"],e:"Step 5."},
 {k:5,s:"A 28-year-old with painful eye movement and colour desaturation. Likely?",o:["Optic neuritis","Migraine","Glaucoma","Detachment"],e:"Step 1."}
],
"ey-chronic":[
 {k:1,s:"Glare from headlights and gradual blur in a 75-year-old. Likely?",o:["Cataract","AMD","Glaucoma","Detachment"],e:"Step 1."},
 {k:2,s:"Optometrist finds IOP 26. Action?",o:["Refer","Repeat in 5 years","Start timolol in GP","Reassure"],e:"Step 2."},
 {k:3,s:"Sudden distortion in a known dry AMD patient. Urgency?",o:["Macular clinic within 1 week","Routine","Not needed","Same hour"],e:"Step 3."},
 {k:4,s:"Glaucoma patient with asthma. Avoid?",o:["Timolol","Latanoprost","SLT","Brimonidine"],e:"Step 4."},
 {k:5,s:"A partially sighted patient sees vivid people and knows they're not real. Likely?",o:["Charles Bonnet syndrome","Psychosis","Dementia","Delirium"],e:"Step 5."}
],
"ey-lids":[
 {k:1,s:"A swollen eyelid with painful eye movements and reduced vision. Action?",o:["Same-day admission (orbital cellulitis)","Oral co-amoxiclav","Warm compresses","Review tomorrow"],e:"Step 2."},
 {k:2,s:"Preseptal cellulitis in an adult, no orbital signs. Treatment?",o:["Oral co-amoxiclav","Admit","No treatment","Chloramphenicol drops"],e:"Step 3."},
 {k:3,s:"Gritty eyes with crusty lid margins. Treatment?",o:["Lid hygiene long term","Steroid drops","Oral antibiotics","Surgery"],e:"Step 4."},
 {k:4,s:"Ptosis with a small pupil and neck pain. Suspect?",o:["Horner's (carotid dissection)","III nerve palsy","Myasthenia","Bell's palsy"],e:"Step 5."},
 {k:5,s:"A pearly lid lump present for 6 months. Action?",o:["Refer (possible BCC)","Warm compresses","Reassure","Antibiotics"],e:"Step 5."}
],
"ey-children":[
 {k:1,s:"At the 6-week check, red reflex absent in one eye. Action?",o:["Urgent ophthalmology","Repeat at 3 months","Reassure","Optician"],e:"Step 1."},
 {k:2,s:"A 5-month-old has an intermittent squint. Action?",o:["Refer","Reassure","Patch","Glasses"],e:"Step 2."},
 {k:3,s:"Amblyopia treatment?",o:["Glasses, patching or atropine","Surgery only","Nothing","Antibiotics"],e:"Step 3."},
 {k:4,s:"A 2-month-old with a watery sticky eye, white conjunctiva. Likely?",o:["Nasolacrimal duct obstruction","Neonatal conjunctivitis","Glaucoma","Allergy"],e:"Step 4."},
 {k:5,s:"A 10-day-old with red swollen eyelids and pus. Action?",o:["Same-day (neonatal conjunctivitis)","Massage","Chloramphenicol and review in a week","Reassure"],e:"Step 4."}
],
"ey-injury":[
 {k:1,s:"Alkali splashed in the eye. First action?",o:["Irrigate 20–30 min immediately","Refer before irrigating","Chloramphenicol","Eye pad"],e:"Step 2."},
 {k:2,s:"Hammering metal on metal, now gritty eye. Action?",o:["Same-day imaging (possible intraocular FB)","Fluorescein and reassure","Chloramphenicol only","Eye pad"],e:"Step 3."},
 {k:3,s:"Group 1 driving: number plate distance?",o:["20 metres","10 metres","40 metres","5 metres"],e:"Step 4."},
 {k:4,s:"Hydroxychloroquine for 5 years. Action?",o:["Annual retinal screening","Nothing","Stop drug","Monthly eye checks"],e:"Step 5."},
 {k:5,s:"TB patient on ethambutol notices colour vision change. Concern?",o:["Optic neuropathy","Cataract","Glaucoma","Normal"],e:"Step 5."}
],
"ey-refraction":[
 {k:1,s:"When does presbyopia usually start?",o:["Around 45","25","65","Childhood"],e:"Step 1."},
 {k:2,s:"High myopia increases risk of:",o:["Retinal detachment","Cataract only","Angle closure","AMD only"],e:"Step 1."},
 {k:3,s:"Diabetic retinopathy screening starts at age:",o:["12","18","5","At diagnosis only if over 40"],e:"Step 3."},
 {k:4,s:"BP 220/130 with retinal haemorrhages and papilloedema. Action?",o:["Same-day assessment","Start amlodipine and review in 2 weeks","ABPM","Reassure"],e:"Step 4."},
 {k:5,s:"Night blindness and tunnel vision in a young adult. Likely?",o:["Retinitis pigmentosa","Glaucoma","Cataract","Keratoconus"],e:"Step 2."}
],
"ey-neuro":[
 {k:1,s:"Painful III nerve palsy with dilated pupil. Action?",o:["999 (aneurysm)","Routine neurology","Review tomorrow","Steroids"],e:"Step 3."},
 {k:2,s:"Bitemporal hemianopia suggests a lesion at:",o:["Optic chiasm (pituitary)","Occipital lobe","Retina","Optic tract"],e:"Step 5."},
 {k:3,s:"Swinging torch test shows RAPD. Meaning?",o:["Optic nerve disease","Cataract","Normal","III palsy"],e:"Step 2."},
 {k:4,s:"Headache with bilateral papilloedema. Action?",o:["Same-day assessment","Routine","Triptan","Reassure"],e:"Step 4."},
 {k:5,s:"Homonymous hemianopia after stroke. Driving?",o:["Must tell the DVLA","No restriction","Drive with glasses","Only Group 2 affected"],e:"Step 5."}
],
"nd-autism":[
 {k:1,s:"A 2-year-old with language delay. First test?",o:["Hearing test","MRI","Genetic tests","EEG"],e:"Step 2."},
 {k:2,s:"A 3-year-old loses words she had. Action?",o:["Urgent referral (regression)","Wait 6 months","Speech therapy only","Reassure"],e:"Step 2."},
 {k:3,s:"An adult scores 7 on AQ-10. Action?",o:["Refer for autism assessment","Reassure","Start SSRI","Repeat in a year"],e:"Step 3."},
 {k:4,s:"Drug treatment for core autism features?",o:["None","Risperidone","Methylphenidate","Melatonin"],e:"Step 5."},
 {k:5,s:"An autistic adult has new behaviour change. Risk?",o:["Diagnostic overshadowing: look for physical cause","Attribute to autism","Increase antipsychotic","Ignore"],e:"Step 5."}
],
"nd-adhd":[
 {k:1,s:"Symptoms of ADHD must be present in:",o:["More than one setting","School only","Home only","The last month only"],e:"Step 1."},
 {k:2,s:"Before starting stimulants, record:",o:["HR, BP, height, weight, cardiac history","EEG","MRI","LFT only"],e:"Step 2."},
 {k:3,s:"First-line drug for a 9-year-old with ADHD?",o:["Methylphenidate","Atomoxetine","Risperidone","Melatonin"],e:"Step 4."},
 {k:4,s:"Adult with ADHD. Drug options?",o:["Lisdexamfetamine or methylphenidate","Risperidone","SSRIs","Benzodiazepines"],e:"Step 4."},
 {k:5,s:"Monitoring on stimulants:",o:["HR, BP, weight (height in children) every 6 months","Annual ECG only","LFT monthly","None"],e:"Step 5."}
],
"nd-delay":[
 {k:1,s:"Delay in motor and language skills. Term?",o:["Global developmental delay","Specific delay","Normal variant","Autism"],e:"Step 1."},
 {k:2,s:"A 10-month-old has a strong hand preference. Concern?",o:["Cerebral palsy","Normal","Left-handedness","Autism"],e:"Step 2."},
 {k:3,s:"An 18-month-old boy is not walking. Test?",o:["CK","TFT only","MRI","Karyotype only"],e:"Step 3."},
 {k:4,s:"Tourette's requires:",o:["Multiple motor and at least one vocal tic for over a year","Vocal tics only","Tics for 1 month","Coprolalia"],e:"Step 4."},
 {k:5,s:"A child with clumsiness and poor handwriting, normal intellect. Likely?",o:["Developmental coordination disorder","Cerebral palsy","Muscular dystrophy","Autism"],e:"Step 5."}
],
"nd-adults":[
 {k:1,s:"A 35-year-old woman with lifelong social exhaustion, anxiety and masking. Consider?",o:["Autism","Personality disorder only","Depression only","Nothing"],e:"Step 1."},
 {k:2,s:"Associated with neurodivergence?",o:["Joint hypermobility and PoTS","Gout","Psoriasis","Glaucoma"],e:"Step 2."},
 {k:3,s:"Screening tool for adult ADHD?",o:["ASRS","AQ-10","PHQ-9","AUDIT"],e:"Step 3."},
 {k:4,s:"A reasonable adjustment for an autistic patient?",o:["First appointment and a quiet waiting area","Longer wait in reception","Phone only","No adjustments"],e:"Step 4."},
 {k:5,s:"Which law requires reasonable adjustments?",o:["Equality Act 2010","Mental Health Act","Care Act","Children Act"],e:"Step 5."}
],
"nd-language":[
 {k:1,s:"A child pronounces words unclearly but understands well. Problem?",o:["Speech","Language","Hearing only","Autism"],e:"Step 1."},
 {k:2,s:"First investigation for speech delay?",o:["Hearing test","MRI","Genetic test","EEG"],e:"Step 3."},
 {k:3,s:"A child has no words at 18 months. Action?",o:["Refer to SLT","Wait until 3","Reassure","Bilingual home: ignore"],e:"Step 4."},
 {k:4,s:"A child in a bilingual home has delayed speech. Is bilingualism the cause?",o:["No","Yes","Only in boys","Only if 3 languages"],e:"Step 5."},
 {k:5,s:"Common reversible cause of speech delay?",o:["Glue ear","Autism","DLD","Dyslexia"],e:"Step 3."}
],
"ld-checks":[
 {k:1,s:"Annual LD health checks start at age:",o:["14","18","5","25"],e:"Step 2."},
 {k:2,s:"A common avoidable cause of death in LD?",o:["Aspiration pneumonia","Skin cancer","Gout","Glaucoma"],e:"Step 1."},
 {k:3,s:"Down syndrome annual test?",o:["TFT","CA125","PSA","DEXA"],e:"Step 4."},
 {k:4,s:"A man with Down syndrome, 48, has new forgetfulness. Consider?",o:["Early Alzheimer's","Normal ageing","Laziness","Hearing only"],e:"Step 4."},
 {k:5,s:"Behaviour change in a non-verbal adult with LD. First?",o:["Look for physical cause (pain, constipation)","Increase antipsychotic","Psychiatry referral","Ignore"],e:"Step 1/3."}
],
"ld-capacity":[
 {k:1,s:"An adult refuses treatment you think is unwise. Capacity?",o:["Unwise decision doesn't mean lack of capacity","Lacks capacity","Must be sectioned","Override"],e:"Step 1."},
 {k:2,s:"Which is part of the capacity test?",o:["Understand, retain, weigh, communicate","Agree with the doctor","IQ over 70","Literacy"],e:"Step 2."},
 {k:3,s:"Capacity is:",o:["Decision- and time-specific","Permanent","Global","Assessed yearly"],e:"Step 3."},
 {k:4,s:"Patient lacks capacity and has a health and welfare LPA. Who decides?",o:["The attorney","The GP","The family","The court"],e:"Step 4."},
 {k:5,s:"No family for a serious medical decision. Involve?",o:["IMCA","Police","Social worker only","No one"],e:"Step 5."}
],
"ld-stomp":[
 {k:1,s:"A man with LD hits his head repeatedly. First consider?",o:["Pain (dental, ear) or illness","Antipsychotic","Restraint","Psychiatric admission"],e:"Step 1."},
 {k:2,s:"Approach to behaviour that challenges?",o:["Physical causes first, then functional assessment","Medicate first","Ignore","Restrain"],e:"Step 2."},
 {k:3,s:"Main non-drug intervention?",o:["Positive behaviour support","Isolation","Punishment","Sedation"],e:"Step 3."},
 {k:4,s:"STOMP stands for:",o:["Stopping over-medication of people with LD or autism","A drug","Seizure treatment","A screening test"],e:"Step 5."},
 {k:5,s:"Risperidone started for severe aggression. Review at?",o:["6 weeks; stop if no benefit","1 year","Never","When carer asks"],e:"Step 5."}
],
"ld-causes":[
 {k:1,s:"A child with LD, small eyes, smooth philtrum, thin upper lip. Consider?",o:["Fetal alcohol spectrum disorder","Down syndrome","Fragile X","CP"],e:"Step 1."},
 {k:2,s:"Cerebral palsy is:",o:["Non-progressive","Progressive","Genetic only","Curable"],e:"Step 2."},
 {k:3,s:"A child with spastic CP needs:",o:["Hip surveillance","Annual MRI","Cardiac screening","No follow-up"],e:"Step 3."},
 {k:4,s:"Spasticity treatment options:",o:["Physio, baclofen, botulinum toxin","Steroids","Antibiotics","None"],e:"Step 3."},
 {k:5,s:"First-line genetic test for unexplained LD?",o:["Chromosomal microarray","Karyotype only","HLA typing","None"],e:"Step 5."}
],
"ld-life":[
 {k:1,s:"Transition planning to adult services starts at:",o:["14","18","16","21"],e:"Step 1."},
 {k:2,s:"A woman with LD wants contraception. Key consideration?",o:["Capacity and consent","Parental consent","Refuse","Sterilise"],e:"Step 1."},
 {k:3,s:"Adults with Down syndrome may develop dementia from:",o:["Their 40s","Their 70s","Never","Childhood"],e:"Step 3."},
 {k:4,s:"An elderly parent caring for her son with LD. Offer?",o:["Carer's assessment (Care Act)","Nothing","Respite only on request","Admission"],e:"Step 4."},
 {k:5,s:"A man with LD has capacity to choose an attorney. Plan?",o:["Help him make an LPA","Wait until he loses capacity","Court of Protection","Not possible"],e:"Step 5."}
],
"gn-inherit":[
 {k:1,s:"Father has an autosomal dominant condition. Risk to each child?",o:["50%","25%","100%","0%"],e:"Step 1."},
 {k:2,s:"Both parents carriers of CF. Chance a child is affected?",o:["25%","50%","75%","0%"],e:"Step 1."},
 {k:3,s:"Carrier mother of an X-linked condition. Risk to sons?",o:["50% affected","25%","100%","0%"],e:"Step 2."},
 {k:4,s:"A condition passed only through the mother:",o:["Mitochondrial","X-linked","Autosomal dominant","Autosomal recessive"],e:"Step 2."},
 {k:5,s:"After a family variant is found, relatives are offered:",o:["Cascade testing","Nothing","Whole genome sequencing","Annual MRI"],e:"Step 4."}
],
"gn-cancerfh":[
 {k:1,s:"A woman with breast cancer at 35 and ovarian cancer in her mother. Suspect?",o:["BRCA","Lynch","FH","Li-Fraumeni only"],e:"Step 1."},
 {k:2,s:"Lynch syndrome raises risk of:",o:["Colorectal and endometrial cancer","Breast only","Lung","Melanoma"],e:"Step 3."},
 {k:3,s:"Lynch carrier surveillance?",o:["Colonoscopy every 2 years, daily aspirin","Annual CT","Mammogram","None"],e:"Step 3."},
 {k:4,s:"Cholesterol 9.2 and father had MI at 45. Action?",o:["Assess for FH (Simon Broome/DLCN), refer lipid clinic","QRISK3","Diet only","Recheck in 5 years"],e:"Step 4."},
 {k:5,s:"FH first treatment?",o:["Atorvastatin 80 mg","Atorvastatin 20 mg","Ezetimibe alone","Fibrate"],e:"Step 5."}
],
"gn-pgx":[
 {k:1,s:"A Han Chinese patient needs carbamazepine. Test first?",o:["HLA-B*15:02","DPYD","CYP2D6","HLA-B*57:01"],e:"Step 1."},
 {k:2,s:"Before capecitabine, test for:",o:["DPYD","HLA-B*58:01","TPMT","G6PD"],e:"Step 2."},
 {k:3,s:"A CYP2C19 poor metaboliser after stroke on clopidogrel. Effect?",o:["Clopidogrel less effective","More bleeding","No effect","Toxicity"],e:"Step 3."},
 {k:4,s:"Why avoid codeine in children under 12?",o:["CYP2D6 ultra-rapid metabolism risk","Allergy","Ineffective","Addiction"],e:"Step 3."},
 {k:5,s:"m.1555A>G causes deafness with:",o:["Aminoglycosides","Macrolides","Penicillins","Quinolones"],e:"Step 4."}
],
"gn-chromo":[
 {k:1,s:"Short stature, primary amenorrhoea and coarctation. Likely?",o:["Turner syndrome","Klinefelter","Down syndrome","Fragile X"],e:"Step 3."},
 {k:2,s:"Tall man with small testes and infertility. Test?",o:["Karyotype (Klinefelter)","Prolactin only","Semen only","MRI"],e:"Step 4."},
 {k:3,s:"A child with heart defect, cleft palate and low calcium. Consider?",o:["22q11 deletion","Down syndrome","Turner","Edwards"],e:"Step 5."},
 {k:4,s:"A woman with POI whose nephew has LD. Consider?",o:["Fragile X premutation","Turner","BRCA","Down syndrome"],e:"Step 5."},
 {k:5,s:"First-line genetic test for suspected chromosomal disorder via genetics?",o:["Chromosomal microarray","Ultrasound","CT","Blood film"],e:"Step 5."}
],
"gn-single":[
 {k:1,s:"A 23-year-old collapsed and died suddenly while running. Action for relatives?",o:["Refer to inherited cardiac conditions clinic","Reassure","Annual ECG in GP","Nothing"],e:"Step 4."},
 {k:2,s:"A boy with motor delay and very high CK. Likely?",o:["Duchenne muscular dystrophy","CP","Hypothyroidism","Normal"],e:"Step 2."},
 {k:3,s:"Recurrent nosebleeds and telangiectasia with family history. Suspect?",o:["HHT","von Willebrand","ITP","Haemophilia"],e:"Step 1."},
 {k:4,s:"Red flag for a genetic condition?",o:["Multiple relatives with early-onset disease","One elderly relative with cancer","Hypertension at 70","Smoking"],e:"Step 3."},
 {k:5,s:"ADPKD treatment to slow progression (specialist)?",o:["Tolvaptan","Spironolactone","Furosemide","Metformin"],e:"Step 5."}
],
"gn-tests":[
 {k:1,s:"A test in a healthy person for future risk of Huntington's is:",o:["Predictive","Diagnostic","Carrier","Pharmacogenomic"],e:"Step 1."},
 {k:2,s:"Before predictive testing, the patient needs:",o:["Genetic counselling","Nothing","Psychiatric review","Insurance check"],e:"Step 2."},
 {k:3,s:"Newborn bloodspot is taken on:",o:["Day 5","Day 1","Day 14","6 weeks"],e:"Step 3."},
 {k:4,s:"A patient brings a direct-to-consumer BRCA result. Action?",o:["Confirm in an NHS laboratory before acting","Act immediately","Ignore","Mastectomy referral"],e:"Step 4."},
 {k:5,s:"Under the Code on Genetic Testing and Insurance, insurers can ask about:",o:["Huntington's for large life policies","Any test","BRCA","None at all"],e:"Step 5."}
],
"en-dxdm":[
 {k:1,s:"A 55-year-old with no symptoms has HbA1c 50. Diagnosis?",o:["Repeat HbA1c to confirm","Diabetes confirmed","NDH","Normal"],e:"Step 1: without symptoms, repeat."},
 {k:2,s:"A 30-year-old woman with iron deficiency has HbA1c 45 but thirst. Best test?",o:["Glucose (HbA1c unreliable)","Repeat HbA1c","OGTT in 6 months","Nothing"],e:"Step 2: anaemia distorts HbA1c."},
 {k:3,s:"A slim 35-year-old with weight loss and ketonuria, glucose 22. Action?",o:["Same-day referral (possible type 1)","Start metformin","Repeat HbA1c","Diet advice"],e:"Step 3."},
 {k:4,s:"A 66-year-old with new diabetes and weight loss. Action?",o:["CT pancreas within 2 weeks","Metformin and review","HbA1c in 3 months","Reassure"],e:"Step 4."},
 {k:5,s:"New type 2 diabetes. First steps?",o:["Education, register, care processes, then drugs","Insulin","Gliclazide","Nothing for a year"],e:"Step 5."}
],
"en-ndh":[
 {k:1,s:"HbA1c 44. Classification?",o:["Non-diabetic hyperglycaemia","Diabetes","Normal","Impaired renal function"],e:"Step 1."},
 {k:2,s:"NHS Health Check age range?",o:["40–74","18–40","50–80","Over 75"],e:"Step 2."},
 {k:3,s:"Management of NDH?",o:["NHS Diabetes Prevention Programme","Metformin for all","Insulin","Nothing"],e:"Step 3."},
 {k:4,s:"How often to retest HbA1c in NDH?",o:["Yearly","Every 5 years","Monthly","Never"],e:"Step 4."},
 {k:5,s:"HbA1c rising in NDH despite lifestyle. Consider?",o:["Metformin","Gliclazide","Insulin","SGLT2"],e:"Step 5."}
],
"en-t2tgt":[
 {k:1,s:"Target HbA1c for a type 2 diabetic on metformin only?",o:["48","53","58","64"],e:"Step 1."},
 {k:2,s:"A frail 88-year-old with hypos on gliclazide. Target?",o:["Relax target","Lower to 42","Keep 48","Add insulin"],e:"Step 2."},
 {k:3,s:"A newly diagnosed obese type 2 diabetic asks about remission. Advice?",o:["10–15 kg weight loss (low-calorie programme)","Insulin","Not possible","Surgery only"],e:"Step 3."},
 {k:4,s:"Metformin with eGFR 28. Action?",o:["Stop metformin","Maximum 2 g","Maximum 1 g","No change"],e:"Step 4."},
 {k:5,s:"Patient on metformin has diarrhoea and vomiting. Advice?",o:["Pause metformin until eating and drinking","Double dose","Continue","Switch to gliclazide"],e:"Step 5."}
],
"en-dmsafe":[
 {k:1,s:"On dapagliflozin, vomiting, glucose 9. Concern?",o:["Euglycaemic DKA: check ketones","Normal","Hypoglycaemia","Gastroenteritis only"],e:"Step 1."},
 {k:2,s:"Perineal pain, fever and swelling on empagliflozin. Suspect?",o:["Fournier's gangrene","Thrush","UTI","Haemorrhoids"],e:"Step 2."},
 {k:3,s:"Pioglitazone is contraindicated in:",o:["Heart failure","Hypertension","Gout","Asthma"],e:"Step 3."},
 {k:4,s:"On tirzepatide, which contraceptive is less reliable?",o:["Oral pill","Implant","IUS","Copper IUD"],e:"Step 4."},
 {k:5,s:"Insulin should be prescribed by:",o:["Brand","Generic name","Units only","Syringe volume"],e:"Step 5."}
],
"en-insT2":[
 {k:1,s:"Type 2 diabetic with HbA1c 80 on triple therapy. Consider?",o:["Insulin","Add a fourth tablet","Diet only","Nothing"],e:"Step 1."},
 {k:2,s:"Usual starting insulin in type 2?",o:["Basal NPH (Humulin I)","Rapid-acting with meals","Premixed only","IV insulin"],e:"Step 2."},
 {k:3,s:"On basal insulin, HbA1c still 76. Next?",o:["Add mealtime or switch to premixed","Increase basal indefinitely","Stop metformin","Add gliclazide"],e:"Step 3."},
 {k:4,s:"On starting insulin, what to do with metformin?",o:["Continue","Stop","Halve","Swap to pioglitazone"],e:"Step 4."},
 {k:5,s:"A patient on insulin drives a car. Must they tell DVLA?",o:["Yes","No","Only for Group 2","Only after a hypo"],e:"Step 5."}
],
"en-t1":[
 {k:1,s:"A 45-year-old with weight loss and ketones, glucose 19. Action?",o:["Same-day referral","Metformin","Repeat HbA1c","Gliclazide"],e:"Step 1."},
 {k:2,s:"Type 1 regimen?",o:["Basal-bolus with carb counting","Twice-daily premixed only","Metformin","Basal only"],e:"Step 2."},
 {k:3,s:"Glucose monitoring for adults with type 1?",o:["CGM for all","Finger-prick only","HbA1c only","Urine testing"],e:"Step 3."},
 {k:4,s:"Type 1 diabetic, vomiting, not eating. Insulin?",o:["Never stop; check ketones","Stop insulin","Halve basal and stop bolus","Switch to tablets"],e:"Step 4."},
 {k:5,s:"Type 1 diabetic aged 42. Statin?",o:["Offer (over 40)","No","Only if LDL high","Only if smoker"],e:"Step 5."}
],
"en-hypo":[
 {k:1,s:"Glucose 3.6 with sweating. Is this a hypo?",o:["Yes (under 4)","No","Only if under 3","Only if unconscious"],e:"Step 1."},
 {k:2,s:"Conscious hypo. Treatment?",o:["15–20 g fast carbohydrate, recheck in 10–15 min","Glucagon","Chocolate","Nothing"],e:"Step 2."},
 {k:3,s:"Unconscious diabetic, glucose 1.8. Action?",o:["IM glucagon 1 mg, 999, nothing by mouth","Give sugary drink","Wait","Insulin"],e:"Step 3."},
 {k:4,s:"Recurrent hypos in a type 1 with weight loss and pigmentation. Consider?",o:["Addison's disease","Over-eating","Hyperthyroidism","Normal"],e:"Step 4."},
 {k:5,s:"Elderly on gliclazide with hypos. Action?",o:["Reduce or stop gliclazide","Add more","Snacks only","Add insulin"],e:"Step 5."}
],
"en-sick":[
 {k:1,s:"A type 2 diabetic has diarrhoea and fever. Risks?",o:["AKI, DKA, hypos, HHS","None","Only dehydration","Only infection"],e:"Step 1."},
 {k:2,s:"On insulin while unwell, check glucose:",o:["Every 2–4 hours","Once daily","Weekly","Not needed"],e:"Step 2."},
 {k:3,s:"Which is a SADMANS drug to pause?",o:["Ramipril","Amlodipine","Atorvastatin","Omeprazole"],e:"Step 3."},
 {k:4,s:"Type 1 with ketones 3.4. Action?",o:["Emergency (999)","Extra water","Review tomorrow","Stop insulin"],e:"Step 4."},
 {k:5,s:"When to restart paused drugs?",o:["24–48 h after eating and drinking normally","Immediately","1 week","Never"],e:"Step 5."}
],
"en-dka":[
 {k:1,s:"Type 1 with abdominal pain, vomiting and deep breathing. Suspect?",o:["DKA","Gastroenteritis","Appendicitis","Hypo"],e:"Step 1."},
 {k:2,s:"DKA criteria include:",o:["Ketones 3+ and pH under 7.3","Glucose 30+","Osmolality 320+","Lactate"],e:"Step 2."},
 {k:3,s:"Elderly type 2, confused, glucose 42, ketones 0.8. Likely?",o:["HHS","DKA","Hypo","Stroke"],e:"Step 3."},
 {k:4,s:"Suspected DKA in surgery. Action?",o:["999 transfer without waiting for bloods","Bloods then decide","Oral fluids","Stop all insulin"],e:"Step 4."},
 {k:5,s:"Recurrent DKA in a teenager. Consider?",o:["Insulin omission","Wrong type","Gastroparesis","Normal"],e:"Step 5."}
],
"en-dkd":[
 {k:1,s:"Diabetic with ACR 5 once. Next?",o:["Repeat to confirm","Start ACEi","Refer","Ignore"],e:"Step 1."},
 {k:2,s:"Confirmed ACR 8 in a diabetic. Start?",o:["ACE inhibitor or ARB","Both ACEi and ARB","Amlodipine","Nothing"],e:"Step 2."},
 {k:3,s:"ACR 40 on ramipril. Add?",o:["SGLT2 inhibitor","Losartan","Furosemide","Spironolactone"],e:"Step 3."},
 {k:4,s:"BP target with ACR 80?",o:["Under 130/80","Under 140/90","Under 150/90","Under 120/70"],e:"Step 4."},
 {k:5,s:"Diabetic with eGFR 25. Action?",o:["Refer to nephrology","Reassure","Stop statin","Add NSAID"],e:"Step 5."}
],
"en-dvla":[
 {k:1,s:"Group 1 driver started on gliclazide. Tell DVLA?",o:["No","Yes","Only if hypo","Only Group 2"],e:"Step 1."},
 {k:2,s:"Group 1 driver, 2 severe hypos while awake this year. Driving?",o:["Must stop and tell DVLA","Continue","Only daytime","Only short trips"],e:"Step 2."},
 {k:3,s:"Hypo unawareness in a driver. Advice?",o:["Stop driving and tell DVLA","Carry sweets","Drive with a passenger","No change"],e:"Step 3."},
 {k:4,s:"Glucose 4.6 before driving. Advice?",o:["Eat a snack first","Drive","Don't drive for 45 minutes","Inject insulin"],e:"Step 4."},
 {k:5,s:"Hypo while driving. Action?",o:["Stop, move to passenger seat, wait 45 min after recovery","Drive slowly home","Eat while driving","Call DVLA immediately"],e:"Step 5."}
],
"en-dmpreg":[
 {k:1,s:"Type 1 diabetic with HbA1c 90 wants pregnancy. Advice?",o:["Avoid pregnancy until improved","Go ahead","Stop insulin","Only folic acid needed"],e:"Step 1."},
 {k:2,s:"Folic acid dose for diabetic women planning pregnancy?",o:["5 mg","400 micrograms","1 mg","None"],e:"Step 2."},
 {k:3,s:"Type 2 diabetic on metformin, ramipril and atorvastatin is pregnant. Stop?",o:["Ramipril and atorvastatin","Metformin","Insulin","None"],e:"Step 3."},
 {k:4,s:"From 12 weeks, diabetic pregnant women should take:",o:["Aspirin 75–150 mg","Iron","Warfarin","Labetalol"],e:"Step 4."},
 {k:5,s:"After birth, type 1 insulin should be:",o:["Reduced immediately","Increased","Stopped","Unchanged"],e:"Step 5."}
],
"en-dmspec":[
 {k:1,s:"A diabetic fasting for Ramadan on gliclazide. Advice?",o:["Take it at iftar","Take at suhoor","Double dose","Stop"],e:"Step 1."},
 {k:2,s:"Diabetic started on morning prednisolone. Glucose peaks when?",o:["Afternoon/evening","Morning","Overnight","No effect"],e:"Step 2."},
 {k:3,s:"Before elective surgery, HbA1c should be:",o:["Under 69","Under 48","Under 86","Irrelevant"],e:"Step 3."},
 {k:4,s:"Frail 90-year-old diabetic. Approach?",o:["Relax targets, deprescribe sulfonylurea","Tighten targets","Add insulin","More monitoring"],e:"Step 4."},
 {k:5,s:"Type 1 diabetic in last days of life. Insulin?",o:["Keep basal insulin","Stop all insulin","Increase","Bolus only"],e:"Step 5."}
],
"en-othdm":[
 {k:1,s:"A slim 22-year-old with diabetes, parent and grandparent affected, no ketones. Suspect?",o:["MODY","Type 1","Type 2","LADA"],e:"Step 1."},
 {k:2,s:"A slim 45-year-old's 'type 2' fails tablets in a year; GAD positive. Likely?",o:["LADA","MODY","Type 2","Type 3c"],e:"Step 2."},
 {k:3,s:"Test to separate type 1 from type 2 later on?",o:["C-peptide","HbA1c","Ferritin","TFT"],e:"Step 3."},
 {k:4,s:"HNF1A MODY treatment?",o:["Low-dose sulfonylurea","Insulin","Metformin","None"],e:"Step 4."},
 {k:5,s:"Diabetes after chronic pancreatitis. Treatment?",o:["Insulin plus pancreatic enzymes","Metformin only","SGLT2","Diet"],e:"Step 5."}
],
"en-tfts":[
 {k:1,s:"TSH 12, fT4 low. Diagnosis?",o:["Primary hypothyroidism","Hyperthyroidism","Subclinical","Pituitary"],e:"Step 1."},
 {k:2,s:"TSH low-normal and fT4 low. Consider?",o:["Pituitary disease (check cortisol first)","Primary hypothyroidism","Normal","Thyroiditis"],e:"Step 2."},
 {k:3,s:"TSH 7, fT4 normal. Next?",o:["Repeat in 3 months with TPO","Levothyroxine","Refer","Ignore forever"],e:"Step 3."},
 {k:4,s:"Patient takes biotin. Before TFTs?",o:["Stop 2 days before","Take double","Nothing","Fast"],e:"Step 4."},
 {k:5,s:"On amiodarone, TFTs:",o:["Every 6 months","Annually","Never","Weekly"],e:"Step 5."}
],
"en-hyperT":[
 {k:1,s:"Low TSH, high fT4, eye signs. Test?",o:["TRAb","TPO only","Ultrasound","Calcitonin"],e:"Step 1."},
 {k:2,s:"Palpitations while awaiting endocrinology. Give?",o:["Propranolol","Carbimazole in all","Amiodarone","Digoxin"],e:"Step 2."},
 {k:3,s:"On carbimazole, sore throat and fever. Action?",o:["Stop it, urgent FBC","Antibiotics","Continue","Throat swab only"],e:"Step 3."},
 {k:4,s:"After radioiodine, avoid pregnancy for:",o:["6 months","1 month","2 years","No restriction"],e:"Step 4."},
 {k:5,s:"Graves' with eye disease. Advice?",o:["Stop smoking","Start radioiodine","Nothing","Antibiotics"],e:"Step 5."}
],
"en-thypreg":[
 {k:1,s:"On levothyroxine, now pregnant. Action?",o:["Increase by 25–50 micrograms now","Wait for bloods","No change","Stop"],e:"Step 1."},
 {k:2,s:"TSH monitoring in pregnancy:",o:["Every 4–6 weeks to ~20 weeks","Once","Every 3 months","Postnatally only"],e:"Step 2."},
 {k:3,s:"Hyperthyroid in first trimester. Drug?",o:["Propylthiouracil","Carbimazole","Radioiodine","None"],e:"Step 3."},
 {k:4,s:"Past Graves' treated with radioiodine, now pregnant. Check?",o:["TRAb","TPO","Calcitonin","Nothing"],e:"Step 4."},
 {k:5,s:"After birth, levothyroxine dose:",o:["Return to pre-pregnancy dose","Keep pregnancy dose","Stop","Double"],e:"Step 5."}
],
"en-nodule":[
 {k:1,s:"A thyroid nodule. First test?",o:["TFTs","FNA","CT","Calcitonin"],e:"Step 1."},
 {k:2,s:"Unexplained thyroid lump. Referral?",o:["Suspected cancer pathway","Routine","Review in 6 months","Ultrasound in GP"],e:"Step 2."},
 {k:3,s:"Thyroid lump with stridor. Action?",o:["Immediate referral","2-week wait","Routine","Antibiotics"],e:"Step 2."},
 {k:4,s:"Red flag for thyroid cancer?",o:["Hoarseness","Painful tender goitre","Hyperthyroidism","Female"],e:"Step 3."},
 {k:5,s:"Medullary thyroid cancer. Family?",o:["RET screening","No action","BRCA testing","Annual TFT"],e:"Step 5."}
],
"en-adrenal":[
 {k:1,s:"Known Addison's, vomiting and collapsed. Action?",o:["Hydrocortisone 100 mg IM and 999","Oral hydrocortisone","Fluids only","Wait"],e:"Step 1."},
 {k:2,s:"Suspected adrenal insufficiency. Test?",o:["8–9am cortisol","Random cortisol at 4pm","ACTH only","Dexamethasone test"],e:"Step 2."},
 {k:3,s:"Primary adrenal insufficiency replacement?",o:["Hydrocortisone + fludrocortisone","Prednisolone only","Fludrocortisone only","Dexamethasone"],e:"Step 3."},
 {k:4,s:"Addison's with fever. Advice?",o:["Double hydrocortisone (sick day rules)","Stop it","No change","Halve"],e:"Step 4."},
 {k:5,s:"On prednisolone 5 mg for 6 months. Needs?",o:["Steroid Emergency Card","Nothing","DEXA only","Stop abruptly"],e:"Step 5."}
],
"en-cush":[
 {k:1,s:"Cushingoid features. First exclude?",o:["Exogenous steroids (inhaled, topical, oral)","Pituitary tumour","Adrenal cancer","Alcohol"],e:"Step 1."},
 {k:2,s:"Most discriminating sign of Cushing's?",o:["Proximal myopathy and wide purple striae","Obesity","Acne","Hypertension"],e:"Step 2."},
 {k:3,s:"Screening test?",o:["Overnight 1 mg dexamethasone suppression","Random cortisol","ACTH","Synacthen"],e:"Step 3."},
 {k:4,s:"Rapid Cushing's with low potassium. Suspect?",o:["Ectopic ACTH: urgent","Pituitary","Steroid use","Obesity"],e:"Step 4."},
 {k:5,s:"High-dose long-term steroids. Avoid?",o:["Live vaccines","Inactivated flu","Calcium","Vitamin D"],e:"Step 5."}
],
"en-prl":[
 {k:1,s:"Raised prolactin. First test?",o:["Pregnancy test","MRI","Visual fields","Cortisol"],e:"Step 1."},
 {k:2,s:"Mildly raised prolactin. Next?",o:["Repeat at rest; macroprolactin","MRI","Cabergoline","Ignore"],e:"Step 2."},
 {k:3,s:"On risperidone with raised prolactin. Option?",o:["Switch to aripiprazole via psychiatry","Cabergoline","Stop abruptly","MRI"],e:"Step 3."},
 {k:4,s:"Prolactin 6,000 with headaches. Action?",o:["Urgent endocrinology","Repeat in 3 months","Reassure","Cabergoline in GP"],e:"Step 4."},
 {k:5,s:"Prolactinoma treatment?",o:["Cabergoline","Surgery first","Radiotherapy","Metformin"],e:"Step 5."}
],
"en-pit":[
 {k:1,s:"Enlarged hands, coarse face, sweating. Screen?",o:["IGF-1","GH random","Prolactin","Cortisol"],e:"Step 1."},
 {k:2,s:"After severe PPH, failure to lactate and fatigue. Suspect?",o:["Sheehan's (hypopituitarism)","Postnatal depression","Anaemia","Thyroiditis"],e:"Step 2."},
 {k:3,s:"Hypopituitarism tests include:",o:["9am cortisol, fT4, LH/FSH, prolactin","HbA1c","PSA","CA125"],e:"Step 3."},
 {k:4,s:"Thunderclap headache and diplopia, known pituitary tumour. Action?",o:["Emergency (apoplexy), hydrocortisone","Triptan","MRI routine","Reassure"],e:"Step 4."},
 {k:5,s:"Hypopituitarism replacement order?",o:["Hydrocortisone before levothyroxine","Levothyroxine first","Testosterone first","Together"],e:"Step 5."}
],
"en-endoHTN":[
 {k:1,s:"Hypertension with potassium 3.2 on no diuretics. Test?",o:["Aldosterone-to-renin ratio","Metanephrines","Cortisol","Renal ultrasound"],e:"Steps 1, 2."},
 {k:2,s:"Episodic headache, sweating, palpitations, high BP. Test?",o:["Plasma or urine metanephrines","ARR","TFT","Cortisol"],e:"Step 3."},
 {k:3,s:"Bilateral adrenal hyperplasia with aldosteronism. Treatment?",o:["Spironolactone","Adrenalectomy","ACEi","Beta-blocker"],e:"Step 4."},
 {k:4,s:"Phaeochromocytoma. Which first?",o:["Alpha-blocker","Beta-blocker","Diuretic","ACEi"],e:"Step 5."},
 {k:5,s:"Who to test for primary aldosteronism?",o:["Resistant hypertension","Everyone","Only elderly","Only diabetics"],e:"Step 1."}
],
"en-avp":[
 {k:1,s:"Polyuria 4 L/day. First exclude?",o:["Diabetes, high calcium, low potassium","DI","Prostate","UTI only"],e:"Step 1."},
 {k:2,s:"Test for DI?",o:["Paired serum and urine osmolality","Urine dip only","HbA1c","MRI first"],e:"Step 2."},
 {k:3,s:"Long-term lithium and polyuria. Cause?",o:["Nephrogenic DI","Cranial DI","Diabetes","Psychogenic"],e:"Step 3."},
 {k:4,s:"Desmopressin risk?",o:["Hyponatraemia","Hypernatraemia","Hyperkalaemia","Hypoglycaemia"],e:"Step 5."},
 {k:5,s:"DI patient admitted. Desmopressin?",o:["Never omit","Stop","Halve","Switch to IV fluids"],e:"Step 5."}
],
"en-hpt":[
 {k:1,s:"Calcium 3.6. Action?",o:["Admit","Repeat in a week","Stop calcium","Reassure"],e:"Step 1."},
 {k:2,s:"High calcium with raised PTH. Likely?",o:["Primary hyperparathyroidism","Malignancy","Myeloma","Vitamin D toxicity"],e:"Step 2."},
 {k:3,s:"High calcium, suppressed PTH, 70-year-old. Next?",o:["Myeloma screen and look for cancer","Parathyroidectomy","Reassure","Cinacalcet"],e:"Steps 2, 3."},
 {k:4,s:"On bendroflumethiazide with high calcium. Action?",o:["Stop it and recheck","Continue","Add calcium","Refer immediately"],e:"Step 4."},
 {k:5,s:"Primary HPT with calcium 2.9 and stones. Management?",o:["Parathyroidectomy","Observe","Cinacalcet first","Vitamin D"],e:"Step 5."}
],
"en-hypoca":[
 {k:1,s:"Calcium 1.7 with tingling. Action?",o:["Emergency","Oral calcium and review","Repeat","Vitamin D only"],e:"Step 1."},
 {k:2,s:"Low calcium not correcting. Check?",o:["Magnesium","Potassium","Sodium","Glucose"],e:"Step 2."},
 {k:3,s:"Vitamin D level 20. Status?",o:["Deficient","Insufficient","Normal","Toxic"],e:"Step 3."},
 {k:4,s:"Vitamin D deficiency treatment?",o:["Loading ~300,000 IU over 6–10 weeks then maintenance","400 IU daily only","Calcitriol","Single 50,000 IU"],e:"Step 4."},
 {k:5,s:"Before denosumab or zoledronate:",o:["Correct vitamin D","Nothing","Stop calcium","DXA"],e:"Step 5."}
],
"en-osteo":[
 {k:1,s:"On prednisolone 7.5 mg for 4 months. Bone risk?",o:["Increased; assess and protect","None","Only if over 80","Only men"],e:"Step 1."},
 {k:2,s:"FRAX 10-year major fracture risk 12%. Next?",o:["DXA","Treat without DXA","Reassure","Calcium only"],e:"Step 2."},
 {k:3,s:"Previous hip fracture, 82. Treat?",o:["Yes","Only if T −2.5","No","Only HRT"],e:"Step 3."},
 {k:4,s:"Alendronate instructions?",o:["Empty stomach, upright 30 minutes","With food","At bedtime","With calcium"],e:"Step 4."},
 {k:5,s:"On denosumab, wants to stop. Advice?",o:["Never stop abruptly; follow-on bisphosphonate","Stop now","Taper","Switch to calcium"],e:"Step 5."}
],
"en-paget":[
 {k:1,s:"A 72-year-old with bowing of tibia and bone pain. Suspect?",o:["Paget's disease","Osteomalacia","Myeloma","OA"],e:"Step 1."},
 {k:2,s:"Biochemistry of Paget's?",o:["Raised ALP, normal calcium","High calcium","Low phosphate","High GGT"],e:"Step 2."},
 {k:3,s:"Imaging?",o:["X-ray and bone scan","MRI only","DXA","CT"],e:"Step 3."},
 {k:4,s:"Treatment for painful Paget's?",o:["IV zoledronate","Steroids","Calcitonin","Nothing"],e:"Step 4."},
 {k:5,s:"Paget's with new severe pain and swelling. Concern?",o:["Osteosarcoma","Flare","OA","Fracture only"],e:"Step 5."}
],
"en-biochem":[
 {k:1,s:"A healthy person has a slightly abnormal result. Why?",o:["Reference range covers 95%","Disease certain","Lab error always","Ignore all"],e:"Step 1."},
 {k:2,s:"How to interpret a result?",o:["With the patient and previous values","In isolation","Only vs range","Ignore trends"],e:"Step 2."},
 {k:3,s:"Potassium 6.8, sample delayed overnight. Action?",o:["Repeat promptly (possible spurious)","Admit","Ignore","Calcium resonium"],e:"Step 3."},
 {k:4,s:"Lab phones a critical result. Action?",o:["Assess the same day","Next week","File","Letter"],e:"Step 4."},
 {k:5,s:"Who is responsible for a test result?",o:["The requester","The lab","The patient","Reception"],e:"Step 5."}
],
"en-hypona":[
 {k:1,s:"Sodium 122. Severity?",o:["Severe","Mild","Moderate","Normal"],e:"Step 1."},
 {k:2,s:"Low sodium with glucose 35. Consider?",o:["Pseudohyponatraemia","SIADH","Addison's","Thiazide"],e:"Step 2."},
 {k:3,s:"Sodium 128 on citalopram and bendroflumethiazide. Action?",o:["Stop/review culprit drugs, recheck","Admit","Salt tablets","Fluid load"],e:"Step 3."},
 {k:4,s:"SIADH management?",o:["Fluid restriction and find cause","IV saline","Desmopressin","Diuretics"],e:"Step 4."},
 {k:5,s:"Maximum correction rate?",o:["8–10 mmol/L in 24 h","20 mmol/L","2 mmol/L","No limit"],e:"Step 5."}
],
"en-hyperna":[
 {k:1,s:"Care home resident with sodium 152. Cause?",o:["Water loss (dehydration)","Salt excess","SIADH","Thiazide"],e:"Step 1."},
 {k:2,s:"Hypernatraemia check:",o:["Urea, glucose, calcium, lithium","PSA","CA125","TFT only"],e:"Step 2."},
 {k:3,s:"Sodium 154 and confused. Action?",o:["Admit","Oral water at home","Repeat next week","Salt restriction"],e:"Step 3."},
 {k:4,s:"Prevention in care homes?",o:["Hydration plans","Salt tablets","Fluid restriction","Diuretics"],e:"Step 4."},
 {k:5,s:"Maximum lowering rate?",o:["About 10 mmol/L a day","30 mmol/L","No limit","1 mmol/L"],e:"Step 5."}
],
"en-hyperk":[
 {k:1,s:"Potassium 6.6. Severity?",o:["Severe","Mild","Moderate","Normal"],e:"Step 1."},
 {k:2,s:"Potassium 6.2 with a haemolysed sample. Action?",o:["Repeat promptly; ECG","Admit","Ignore","Stop all drugs"],e:"Step 2."},
 {k:3,s:"Potassium 6.7. Action?",o:["Same-day hospital","Repeat in a week","Diet","Stop bananas"],e:"Step 3."},
 {k:4,s:"On trimethoprim and ramipril, K 6.0. Stop?",o:["Trimethoprim","Amlodipine","Statin","PPI"],e:"Step 4."},
 {k:5,s:"K 5.3 before starting ramipril. Start?",o:["No (over 5.0)","Yes","Half dose","With spironolactone"],e:"Step 5."}
],
"en-hypok":[
 {k:1,s:"Potassium 2.4. Action?",o:["Admit","Oral supplement","Banana","Repeat"],e:"Step 1."},
 {k:2,s:"Hypokalaemia: always check:",o:["Magnesium","Calcium","Sodium only","Glucose"],e:"Step 2."},
 {k:3,s:"K 3.2 on furosemide. Action?",o:["Oral potassium and review diuretic","Admit","IV","Ignore"],e:"Step 3."},
 {k:4,s:"Low Mg on omeprazole with low K. Order?",o:["Replace magnesium first","Potassium first","Stop both","IV potassium"],e:"Step 4."},
 {k:5,s:"Hypertension with low potassium. Test?",o:["Aldosterone-to-renin ratio","Metanephrines","TFT","Cortisol"],e:"Step 5."}
],
"en-drugmet":[
 {k:1,s:"Abnormal result. First?",o:["Look for a drug cause","Refer","Repeat","Ignore"],e:"Step 1."},
 {k:2,s:"Low magnesium cause?",o:["PPIs","Statins","Metformin","ACEi"],e:"Step 2."},
 {k:3,s:"Started olanzapine. Monitoring?",o:["Weight weekly for 6 weeks; glucose and lipids at 12 weeks","Annual only","None","ECG weekly"],e:"Step 3."},
 {k:4,s:"Lithium patient prescribed ibuprofen. Risk?",o:["Lithium toxicity","No effect","Low lithium","Hypoglycaemia"],e:"Step 4."},
 {k:5,s:"Prescribing cascade example?",o:["Amlodipine oedema treated with furosemide","Statin for high LDL","Metformin for diabetes","PPI with NSAID"],e:"Step 5."}
],
"en-lft":[
 {k:1,s:"ALP high, GGT normal. Source?",o:["Bone","Liver","Muscle","Gut"],e:"Step 1."},
 {k:2,s:"Raised ALT for 3 months. Next?",o:["Liver screen and ultrasound","Liver biopsy","Repeat in a year","Reassure"],e:"Step 2."},
 {k:3,s:"Painless jaundice in a 50-year-old. Action?",o:["Suspected cancer pathway","Repeat LFTs","Reassure","Ultrasound routinely"],e:"Step 3."},
 {k:4,s:"Isolated raised bilirubin, worse when fasting. Likely?",o:["Gilbert's","Hepatitis","Gallstones","Haemolysis"],e:"Step 4."},
 {k:5,s:"Fatty liver: statin?",o:["Safe","Contraindicated","Half dose","Only fibrates"],e:"Step 5."}
],
"en-masld":[
 {k:1,s:"MASLD often presents with:",o:["No symptoms","Jaundice","Ascites","Pain"],e:"Step 1."},
 {k:2,s:"FIB-4 1.1. Risk?",o:["Low","High","Indeterminate","Cirrhosis"],e:"Step 2."},
 {k:3,s:"Low-risk MASLD retest?",o:["Every 3 years","Monthly","Never","Yearly biopsy"],e:"Step 3."},
 {k:4,s:"Main treatment?",o:["7–10% weight loss","Statin stop","Ursodeoxycholic acid","Liver transplant"],e:"Step 4."},
 {k:5,s:"MASLD with type 2 diabetes. Useful drugs?",o:["GLP-1 RA, SGLT2i, pioglitazone","Gliclazide only","Insulin only","None"],e:"Step 5."}
],
"en-fhtg":[
 {k:1,s:"Cholesterol 8.5, father MI at 48. Assess for?",o:["FH (no QRISK3)","QRISK3","Diet only","Fibrate"],e:"Step 1."},
 {k:2,s:"Simon Broome criteria met. Action?",o:["Refer for genetics and cascade testing","Repeat in 5 years","Diet","Reassure"],e:"Step 2."},
 {k:3,s:"FH first-line drug?",o:["High-intensity statin","Ezetimibe","Fibrate","Omega-3"],e:"Step 3."},
 {k:4,s:"Triglycerides 24. Action?",o:["Urgent referral (pancreatitis risk)","Repeat in a year","Diet only","Statin"],e:"Step 4."},
 {k:5,s:"Secondary cause of high lipids?",o:["Hypothyroidism","Hyperthyroidism","Anaemia","Asthma"],e:"Step 5."}
],
"en-urate":[
 {k:1,s:"Urate 450, never had gout. Treat?",o:["No ULT","Allopurinol","Febuxostat","Colchicine"],e:"Step 1."},
 {k:2,s:"Hyperuricaemia: also check?",o:["U&E, HbA1c, lipids, QRISK3","PSA","CA125","TFT only"],e:"Step 2."},
 {k:3,s:"Recurrent gout flares. ULT target?",o:["Under 360","Under 500","Under 600","Any"],e:"Step 3."},
 {k:4,s:"Starting allopurinol in CKD. Dose?",o:["50 mg, titrate","300 mg","900 mg","Avoid"],e:"Step 4."},
 {k:5,s:"On azathioprine. Avoid?",o:["Allopurinol","Colchicine","Naproxen","Paracetamol"],e:"Step 5."}
],
"en-obes":[
 {k:1,s:"BMI threshold for obesity in South Asian adults?",o:["27.5","30","25","35"],e:"Step 1."},
 {k:2,s:"Before discussing weight:",o:["Ask permission","Lecture","Prescribe","Refer"],e:"Step 2."},
 {k:3,s:"Calorie deficit target?",o:["About 600 kcal/day","1,500","200","None"],e:"Step 3."},
 {k:4,s:"Lifestyle not enough. Next?",o:["Tier 3 specialist (medicines)","Bariatric surgery directly","Orlistat for all","Stop"],e:"Step 4."},
 {k:5,s:"Bariatric surgery eligibility?",o:["BMI 40+, or 35+ with comorbidity","BMI 30","Any BMI","BMI 50 only"],e:"Step 5."}
],
"en-wlmed":[
 {k:1,s:"Orlistat BMI threshold?",o:["30 (28 with risk factors)","25","35","40"],e:"Step 1."},
 {k:2,s:"Under 5% weight loss at 6 months on orlistat. Action?",o:["Stop","Continue","Double","Add semaglutide"],e:"Step 2."},
 {k:3,s:"On semaglutide, severe epigastric pain radiating to back. Suspect?",o:["Pancreatitis","Reflux","Gallbladder only","Muscle"],e:"Step 3."},
 {k:4,s:"Stop semaglutide before pregnancy:",o:["2 months","1 week","6 months","Not needed"],e:"Step 4."},
 {k:5,s:"After bariatric surgery, B12:",o:["3-monthly IM","Not needed","Oral only","Annual"],e:"Step 5."}
],
"en-hypog":[
 {k:1,s:"Symptom of male hypogonadism?",o:["Loss of morning erections","Weight loss","Polyuria","Tremor"],e:"Step 1."},
 {k:2,s:"When to measure testosterone?",o:["Fasting, 7–11am, repeated","Any time","Evening","After a meal"],e:"Step 2."},
 {k:3,s:"Obese man with low testosterone. First?",o:["Treat obesity and review drugs","Testosterone","Clomifene","MRI"],e:"Step 3."},
 {k:4,s:"Man wanting children asks for testosterone. Advice?",o:["Not if wanting fertility","Yes","Only gel","Only short term"],e:"Step 4."},
 {k:5,s:"On testosterone, haematocrit 56%. Action?",o:["Stop","Continue","Increase","Add aspirin"],e:"Step 4."}
],
"en-gyno":[
 {k:1,s:"Central rubbery breast disc in a 15-year-old boy. Likely?",o:["Pubertal gynaecomastia","Cancer","Abscess","Lipoma"],e:"Step 1."},
 {k:2,s:"55-year-old man with hard unilateral subareolar lump. Action?",o:["2-week pathway","Reassure","Stop spironolactone","Ultrasound routine"],e:"Step 2."},
 {k:3,s:"Gynaecomastia bloods include:",o:["hCG and AFP","CA125","PSA","Troponin"],e:"Step 3."},
 {k:4,s:"Gynaecomastia on spironolactone. Switch to?",o:["Eplerenone","Furosemide","Amiloride","Indapamide"],e:"Step 4."},
 {k:5,s:"Hirsutism with testosterone 6 and virilisation. Action?",o:["Urgent referral","COC","Eflornithine","Reassure"],e:"Step 5."}
],
"en-haemo":[
 {k:1,s:"Screen for haemochromatosis with:",o:["Fasting transferrin saturation","Ferritin alone","Iron","Hb"],e:"Step 1."},
 {k:2,s:"High ferritin, normal TSAT. Meaning?",o:["Not iron overload (inflammation, alcohol, MASLD)","Haemochromatosis","Anaemia","Error"],e:"Step 2."},
 {k:3,s:"Ferritin 1,400 with raised ALT. Action?",o:["Hepatology referral","Venesection only","Repeat","Reassure"],e:"Step 3."},
 {k:4,s:"Treatment?",o:["Venesection","Iron chelation first","Vitamin C","Iron"],e:"Step 4."},
 {k:5,s:"Advice for haemochromatosis?",o:["Avoid iron and vitamin C supplements","Take iron","High red meat","No alcohol limit"],e:"Step 5."}
],
"en-tatt":[
 {k:1,s:"Tired all the time with weight loss and night sweats. Concern?",o:["Red flags: investigate","Psychosocial","Sleep","Normal"],e:"Step 1."},
 {k:2,s:"Which test is in the tiredness panel?",o:["Coeliac serology","CA125","PSA","Troponin"],e:"Step 2."},
 {k:3,s:"Tired with unexplained weight loss, normal bloods. Pathway?",o:["Rapid Diagnostic Centre","Reassure","Repeat bloods","Antidepressant"],e:"Step 3."},
 {k:4,s:"Tired on long-term metformin. Check?",o:["B12","Vitamin D only","Lactate","Copper"],e:"Step 4."},
 {k:5,s:"Tired, pigmented, low BP, low sodium. Don't miss?",o:["Addison's","Depression","Anaemia","Hypothyroidism"],e:"Step 5."}
],
"en-net":[
 {k:1,s:"Flushing, diarrhoea and wheeze. Test?",o:["Urine 5-HIAA","Cortisol","Metanephrines","TFT"],e:"Step 1."},
 {k:2,s:"Recurrent hypos, high insulin and high C-peptide. Likely?",o:["Insulinoma","Injected insulin","Sulfonylurea always","Addison's"],e:"Step 2."},
 {k:3,s:"Refractory peptic ulcers. Consider?",o:["Gastrinoma","H. pylori only","NSAIDs","Stress"],e:"Step 3."},
 {k:4,s:"MEN1 involves:",o:["Parathyroid, pituitary, pancreas","Thyroid, phaeo","Adrenal only","Breast"],e:"Step 4."},
 {k:5,s:"NET symptom control?",o:["Octreotide or lanreotide","Steroids","Insulin","Propranolol"],e:"Step 5."}
],
"nr-local":[
 {k:1,s:"Wasting, fasciculation and absent reflexes. Lesion type?",o:["LMN","UMN","Cerebellar","Functional"],e:"Step 1."},
 {k:2,s:"Left facial weakness with right arm weakness. Where?",o:["Brainstem","Left cortex","Spinal cord","Peripheral nerve"],e:"Step 2: crossed signs."},
 {k:3,s:"Bilateral leg weakness with a sensory level at T10. Where?",o:["Spinal cord","Brain","Nerve root","Muscle"],e:"Step 3."},
 {k:4,s:"Absent ankle jerk. Root?",o:["S1","L3","C7","L5"],e:"Step 4."},
 {k:5,s:"Ascending leg weakness with areflexia over 3 days. Action?",o:["Admit (GBS)","Physio","Bloods and review","MRI routine"],e:"Step 5."}
],
"nr-weak":[
 {k:1,s:"Weakness worse at the end of the day, droopy eyelids. Think?",o:["Myasthenia gravis","Stroke","GBS","MND"],e:"Step 1."},
 {k:2,s:"Tingling around mouth and both hands during panic. Cause?",o:["Hyperventilation","Stroke","MS","Neuropathy"],e:"Step 2."},
 {k:3,s:"Glove and stocking numbness. Blood tests include:",o:["B12, HbA1c, TSH, electrophoresis","Troponin","CA125","PSA"],e:"Step 3."},
 {k:4,s:"Bilateral leg weakness with urinary retention. Action?",o:["Emergency MRI","Bloods","Physio","Review in a week"],e:"Step 4."},
 {k:5,s:"Numb feet on long-term metformin and omeprazole. Check?",o:["B12","Vitamin D","Magnesium only","Zinc"],e:"Step 5."}
],
"nr-headrf":[
 {k:1,s:"Sudden worst-ever headache peaking in 1 minute. Suspect?",o:["SAH","Migraine","Tension","Cluster"],e:"Step 1."},
 {k:2,s:"Whole household has headaches, better outdoors. Suspect?",o:["Carbon monoxide","Flu","Migraine","Stress"],e:"Step 2."},
 {k:3,s:"Headache in a 68-year-old with jaw claudication. Test?",o:["ESR/CRP","CT head","LP","Nothing"],e:"Step 3."},
 {k:4,s:"Fever, neck stiffness, non-blanching rash. Action?",o:["Benzylpenicillin and 999","Oral amoxicillin","Bloods","Paracetamol"],e:"Step 4."},
 {k:5,s:"Opioids for primary headache?",o:["Avoid","First line","For migraine","For TTH"],e:"Step 5."}
],
"nr-migraine":[
 {k:1,s:"Unilateral throbbing headache 8 hours with nausea and photophobia. Diagnosis?",o:["Migraine","TTH","Cluster","SAH"],e:"Step 1."},
 {k:2,s:"Typical migraine, normal exam, wants a scan. Advice?",o:["No scan; diary","CT","MRI","LP"],e:"Step 2."},
 {k:3,s:"Acute migraine treatment in adults?",o:["Triptan + NSAID ± antiemetic","Opioid","Ergot","Nothing"],e:"Step 3."},
 {k:4,s:"5 migraines a month, asthmatic. Prevention?",o:["Amitriptyline or topiramate","Propranolol","Codeine","Sumatriptan daily"],e:"Step 4."},
 {k:5,s:"Migraine with aura asking for contraception. Avoid?",o:["Combined pill","IUS","Implant","POP"],e:"Step 5."}
],
"nr-tth":[
 {k:1,s:"Bilateral pressing headache, no nausea, not worse with activity. Likely?",o:["Tension-type","Migraine","Cluster","SAH"],e:"Step 1."},
 {k:2,s:"Headache 20 days a month taking paracetamol daily. Likely?",o:["Medication overuse headache","Migraine","Brain tumour","Sinusitis"],e:"Step 2."},
 {k:3,s:"Chronic TTH. Non-drug option?",o:["Acupuncture","Triptan","Opioid","Nothing"],e:"Step 3."},
 {k:4,s:"MOH from paracetamol. Action?",o:["Stop abruptly; warn of temporary worsening","Taper over months","Switch to codeine","Add triptan"],e:"Step 4."},
 {k:5,s:"Chronic TTH prophylaxis?",o:["Amitriptyline","Propranolol","Topiramate","Codeine"],e:"Step 5."}
],
"nr-cluster":[
 {k:1,s:"Excruciating one-sided orbital pain 45 min, nightly, man. Likely?",o:["Cluster headache","Migraine","TN","Glaucoma"],e:"Step 1."},
 {k:2,s:"Accompanying features?",o:["Same-side watery eye and blocked nose","Nausea and photophobia","Aura","Jaw pain"],e:"Step 2."},
 {k:3,s:"Acute treatment?",o:["100% oxygen and SC sumatriptan","Paracetamol","Oral sumatriptan","Ibuprofen"],e:"Step 3."},
 {k:4,s:"Avoid during a bout:",o:["Alcohol","Caffeine","Exercise","Sleep"],e:"Step 4."},
 {k:5,s:"Prevention (specialist)?",o:["Verapamil with ECG","Propranolol","Amitriptyline","Topiramate"],e:"Step 5."}
],
"nr-tn":[
 {k:1,s:"Seconds of electric facial pain triggered by eating. Diagnosis?",o:["Trigeminal neuralgia","Dental abscess","TMJ","Cluster"],e:"Step 1."},
 {k:2,s:"Red flag in TN?",o:["Facial numbness","Pain on chewing","Age 65","Female"],e:"Step 2."},
 {k:3,s:"First line?",o:["Carbamazepine","Gabapentin","Amitriptyline","Codeine"],e:"Step 3."},
 {k:4,s:"On carbamazepine, check:",o:["FBC, sodium, LFTs","HbA1c","TFT","PSA"],e:"Step 4."},
 {k:5,s:"On carbamazepine and the pill. Concern?",o:["Enzyme induction reduces pill efficacy","None","More side effects","Hypoglycaemia"],e:"Step 5."}
],
"nr-gca":[
 {k:1,s:"Who to suspect GCA in?",o:["Over 50 with new headache","Under 30","Children","Any migraine"],e:"Step 1."},
 {k:2,s:"CRP normal but classic GCA symptoms. Action?",o:["Treat anyway","Exclude GCA","Repeat CRP","MRI"],e:"Step 2."},
 {k:3,s:"GCA with jaw claudication. Dose?",o:["Prednisolone 60 mg","40 mg","20 mg","10 mg"],e:"Step 3."},
 {k:4,s:"GCA without visual loss. Specialist when?",o:["Fast-track 1–3 days","2 weeks","Routine","Same hour"],e:"Step 4."},
 {k:5,s:"Steroid duration in GCA?",o:["Taper over 12–18 months","2 weeks","Lifelong","1 month"],e:"Step 5."}
],
"nr-iih":[
 {k:1,s:"Obese young woman, daily headache, pulsatile tinnitus. Suspect?",o:["IIH","Migraine","TTH","Sinusitis"],e:"Step 1."},
 {k:2,s:"IIH with papilloedema. Action?",o:["Same-day assessment","Acetazolamide in GP","Weight loss only","Optician"],e:"Step 2."},
 {k:3,s:"Drugs to stop in IIH?",o:["Tetracyclines, retinoids","Paracetamol","SSRIs","PPIs"],e:"Step 3."},
 {k:4,s:"Core IIH management?",o:["Weight loss 5–15%","Steroids","Triptans","Opioids"],e:"Step 4."},
 {k:5,s:"Acetazolamide side effect?",o:["Tingling and taste change","Weight gain","Hypertension","Tremor"],e:"Step 5."}
],
"nr-sah":[
 {k:1,s:"Thunderclap headache now settled. Action?",o:["Same-day emergency referral","Reassure","Triptan","Review tomorrow"],e:"Step 1."},
 {k:2,s:"Normal neuro exam in suspected SAH means:",o:["Doesn't exclude SAH","Excludes SAH","Migraine","Discharge"],e:"Step 2."},
 {k:3,s:"CT 8 hours after onset normal. Next?",o:["LP at 12 hours","Discharge","MRI","Repeat CT"],e:"Step 3."},
 {k:4,s:"Postpartum woman, headache and seizure. Suspect?",o:["CVST","Eclampsia only","Migraine","Epilepsy"],e:"Step 4."},
 {k:5,s:"After CVST, contraception?",o:["No oestrogen","Combined pill fine","Any","None needed"],e:"Step 5."}
],
"nr-tumour":[
 {k:1,s:"New seizure in a 55-year-old. Consider?",o:["Brain tumour","Epilepsy only","Syncope","Normal"],e:"Step 1."},
 {k:2,s:"Headache on waking with vomiting and papilloedema. Suggests?",o:["Raised ICP","Migraine","TTH","Sinusitis"],e:"Step 2."},
 {k:3,s:"Progressive limb weakness over weeks. Imaging?",o:["Direct-access MRI within 2 weeks","None","CT in 6 months","X-ray"],e:"Step 3."},
 {k:4,s:"Headache alone, normal exam. Scan?",o:["No","CT","MRI","LP"],e:"Step 4."},
 {k:5,s:"On dexamethasone for brain tumour, monitor:",o:["Glucose","Potassium only","TFT","LFT only"],e:"Step 5."}
],
"nr-stroke":[
 {k:1,s:"Sudden vertigo, ataxia and diplopia. Think?",o:["Posterior circulation stroke","BPPV","Migraine","Labyrinthitis"],e:"Step 1."},
 {k:2,s:"Suspected stroke in surgery. Check first?",o:["Glucose","ECG","Cholesterol","CT"],e:"Step 2."},
 {k:3,s:"Symptoms ongoing. Give aspirin?",o:["No: 999 first","Yes, 300 mg","Yes, 75 mg","Clopidogrel"],e:"Step 3."},
 {k:4,s:"Thrombolysis window?",o:["4.5 hours","24 hours","1 hour","12 hours"],e:"Step 4."},
 {k:5,s:"After stroke, can drive a car after:",o:["1 month if recovered","1 year","Never","1 week"],e:"Step 5."}
],
"nr-tia":[
 {k:1,s:"Transient left arm weakness 20 min, now resolved. Diagnosis?",o:["TIA","Stroke","Migraine","Seizure"],e:"Step 1."},
 {k:2,s:"Mimic to exclude in TIA?",o:["Hypoglycaemia","Hypertension","Asthma","AF"],e:"Step 2."},
 {k:3,s:"TIA today. Action?",o:["Aspirin 300 mg, specialist within 24 h","ABCD2 score","Clopidogrel only","Routine"],e:"Step 3."},
 {k:4,s:"TIA on apixaban. Action?",o:["No aspirin; same-day imaging","Aspirin","Stop apixaban","Routine"],e:"Step 4."},
 {k:5,s:"After TIA, antiplatelet?",o:["Clopidogrel + aspirin 21 days then clopidogrel","Aspirin alone lifelong","Warfarin","Nothing"],e:"Step 5."}
],
"nr-afterstroke":[
 {k:1,s:"Ischaemic stroke, no AF. After 2 weeks of aspirin?",o:["Clopidogrel 75 mg","Aspirin 75 mg","Warfarin","Nothing"],e:"Step 1."},
 {k:2,s:"Secondary prevention statin?",o:["Atorvastatin 80 mg","Atorvastatin 20 mg","Simvastatin 10 mg","None"],e:"Step 2."},
 {k:3,s:"After haemorrhagic stroke, key?",o:["BP control","Aspirin","Warfarin","Clopidogrel"],e:"Step 3."},
 {k:4,s:"Common after stroke?",o:["Depression (1 in 3)","Hyperthyroidism","Gout","Asthma"],e:"Step 4."},
 {k:5,s:"Post-stroke spasticity first?",o:["Stretching and physio","Surgery","Opioids","Rest"],e:"Step 5."}
],
"nr-headinj":[
 {k:1,s:"Head injury on apixaban, no LOC. Action?",o:["Hospital (anticoagulated)","Home advice","Review tomorrow","Stop apixaban"],e:"Step 1."},
 {k:2,s:"Unconscious after head injury. Action?",o:["Ambulance","Drive to A&E","Observe at home","GP visit"],e:"Step 2."},
 {k:3,s:"Discharged home after head injury. Needs?",o:["Responsible adult for 24 h and written advice","Nothing","CT later","Sleep"],e:"Step 3."},
 {k:4,s:"Concussion in a footballer. Return to sport?",o:["At least 21 days, graded","Next match","1 week","3 months"],e:"Step 4."},
 {k:5,s:"Older man, new confusion 3 weeks after a fall. Suspect?",o:["Chronic subdural: same-day CT","Dementia","UTI","Delirium only"],e:"Step 5."}
],
"nr-mening":[
 {k:1,s:"Elderly with fever and confusion only. Consider?",o:["Meningitis","UTI only","Dementia","Stroke"],e:"Step 1."},
 {k:2,s:"Fever with behaviour change and seizure. Suspect?",o:["Encephalitis","Meningitis only","Delirium","Epilepsy"],e:"Step 2."},
 {k:3,s:"Pre-hospital antibiotic for suspected meningitis?",o:["Benzylpenicillin 1.2 g IM/IV","Amoxicillin oral","Ceftriaxone oral","None"],e:"Step 3."},
 {k:4,s:"Contacts of meningococcal disease get:",o:["Ciprofloxacin via health protection","Nothing","Penicillin V","Vaccine only"],e:"Step 4."},
 {k:5,s:"Encephalitis hospital treatment?",o:["IV aciclovir","Oral aciclovir","Steroids only","Ceftriaxone only"],e:"Step 5."}
],
"nr-cord":[
 {k:1,s:"Bilateral sciatica and saddle numbness. Suspect?",o:["Cauda equina","Disc prolapse only","Sciatica","Piriformis"],e:"Step 1."},
 {k:2,s:"Breast cancer, band-like thoracic pain worse at night. Suspect?",o:["MSCC","Muscular","Shingles","Angina"],e:"Step 2."},
 {k:3,s:"Suspected CES, normal bladder scan. Action?",o:["Still emergency MRI","Reassure","Physio","Review tomorrow"],e:"Step 3."},
 {k:4,s:"MSCC with leg weakness. Steroid?",o:["Dexamethasone 16 mg","Prednisolone 5 mg","Hydrocortisone","None"],e:"Step 4."},
 {k:5,s:"All patients with sciatica should get:",o:["Written CES safety-net","MRI","Opioids","Steroids"],e:"Step 5."}
],
"nr-gbs":[
 {k:1,s:"Ascending weakness with absent reflexes. Diagnosis?",o:["GBS","MS","MND","Myasthenia"],e:"Step 1."},
 {k:2,s:"Common trigger?",o:["Campylobacter diarrhoea","Vaccines always","Stress","Exercise"],e:"Step 2."},
 {k:3,s:"Suspected GBS. Action?",o:["Same-day admission","Outpatient neurology","Physio","Steroids"],e:"Step 3."},
 {k:4,s:"Monitor breathing in GBS with:",o:["FVC","Oxygen sats","Peak flow","Respiratory rate only"],e:"Step 4."},
 {k:5,s:"GBS treatment?",o:["IVIg or plasma exchange","Steroids","Antibiotics","Pyridostigmine"],e:"Step 5."}
],
"nr-delirium":[
 {k:1,s:"Acute fluctuating confusion with inattention. Likely?",o:["Delirium","Dementia","Depression","Psychosis"],e:"Step 1."},
 {k:2,s:"Screening tool?",o:["4AT","PHQ-9","MMSE","AUDIT"],e:"Step 2."},
 {k:3,s:"Confused 85-year-old. Urine dip?",o:["Not used over 65","Yes, diagnose UTI","Only if nitrites","Always"],e:"Step 3."},
 {k:4,s:"First management?",o:["Non-drug care, find the cause","Haloperidol","Lorazepam","Restraint"],e:"Step 4."},
 {k:5,s:"Patient with capacity refuses admission. Action?",o:["Respect it; plan care at home","Section","Admit anyway","Sedate"],e:"Step 5."}
],
"nr-tloc":[
 {k:1,s:"Collapse after standing in a hot queue with sweating and nausea first. Likely?",o:["Vasovagal syncope","Seizure","Cardiac","Hypoglycaemia"],e:"Step 1."},
 {k:2,s:"Everyone with blackout needs:",o:["12-lead ECG and lying/standing BP","EEG","CT","MRI"],e:"Step 2."},
 {k:3,s:"Uncomplicated faint, normal ECG. Action?",o:["Reassure","Cardiology","EEG","Ban driving"],e:"Step 3."},
 {k:4,s:"Collapse during exercise. Action?",o:["Cardiology within 24 h","Reassure","EEG","Tilt test routine"],e:"Step 4."},
 {k:5,s:"Collapse with tongue biting and confusion after. Refer?",o:["First-seizure clinic within 2 weeks","Cardiology","Reassure","EEG in GP"],e:"Step 5."}
],
"nr-firstsz":[
 {k:1,s:"Seizure feature?",o:["Lateral tongue bite and post-ictal confusion","Pallor and quick recovery","Chest pain","Sweating before"],e:"Step 1."},
 {k:2,s:"First seizure after a night out drinking. Check?",o:["Provoking causes (alcohol, sleep, glucose)","EEG","MRI","Nothing"],e:"Step 2."},
 {k:3,s:"Seizure lasting 6 minutes. Action?",o:["Buccal midazolam and 999","Wait","Diazepam oral","Recovery position only"],e:"Step 3."},
 {k:4,s:"Recovered after first seizure. Refer?",o:["First-seizure clinic within 2 weeks","A&E","Routine","None"],e:"Step 4."},
 {k:5,s:"Car driving after first unprovoked seizure?",o:["Stop 6 months; tell DVLA","Continue","1 month","5 years"],e:"Step 5."}
],
"nr-epwomen":[
 {k:1,s:"On carbamazepine needing contraception. Best?",o:["Cu-IUD, IUS or injection","Combined pill","POP","Implant"],e:"Step 1."},
 {k:2,s:"Emergency contraception on carbamazepine?",o:["Cu-IUD or levonorgestrel 3 mg","Ulipristal","Levonorgestrel 1.5 mg","None"],e:"Step 2."},
 {k:3,s:"Valproate in a woman of 25 needs:",o:["Pregnancy prevention programme","Nothing","Annual EEG","Folic acid only"],e:"Step 3."},
 {k:4,s:"Preferred antiseizure drugs in pregnancy?",o:["Lamotrigine or levetiracetam","Valproate","Phenytoin","Topiramate"],e:"Step 4."},
 {k:5,s:"Pregnant on lamotrigine. Levels?",o:["Fall: monitor","Rise","Unchanged","Irrelevant"],e:"Step 5."}
],
"nr-epemerg":[
 {k:1,s:"Status epilepticus definition?",o:["5+ minutes or repeated without recovery","30 minutes","1 minute","2 seizures a day"],e:"Step 1."},
 {k:2,s:"First aid during a seizure?",o:["Protect head, nothing in mouth","Hold down","Put spoon in mouth","Give water"],e:"Step 2."},
 {k:3,s:"Adult buccal midazolam dose?",o:["10 mg","2.5 mg","20 mg","5 mg"],e:"Step 3."},
 {k:4,s:"Seizure in water. Action?",o:["999","Observe","Midazolam only","Home"],e:"Step 4."},
 {k:5,s:"SUDEP should be discussed with:",o:["Everyone with epilepsy","Only children","Only uncontrolled","No one"],e:"Step 5."}
],
"nr-tremor":[
 {k:1,s:"Tremor worse holding a cup, better with alcohol. Type?",o:["Essential (postural)","Parkinsonian","Cerebellar","Asterixis"],e:"Step 1."},
 {k:2,s:"New tremor. Bloods?",o:["TSH, glucose, U&E, LFT, calcium","PSA","CA125","Troponin"],e:"Step 2."},
 {k:3,s:"Fine tremor on salbutamol and caffeine. First?",o:["Remove drug and caffeine causes","Propranolol","Neurology","Primidone"],e:"Step 3."},
 {k:4,s:"Essential tremor in an asthmatic. Drug?",o:["Primidone","Propranolol","Levodopa","Clonazepam"],e:"Step 4."},
 {k:5,s:"Coarse tremor and vomiting on lithium. Action?",o:["Same-day (toxicity)","Propranolol","Reduce dose and review","Ignore"],e:"Step 5."}
],
"nr-ataxia":[
 {k:1,s:"Positive Romberg. Type of ataxia?",o:["Sensory","Cerebellar","Vestibular","Functional"],e:"Step 1."},
 {k:2,s:"Unsteady gait. Tests?",o:["B12, TSH, LFTs, drug levels","PSA","CA125","HbA1c only"],e:"Step 2."},
 {k:3,s:"Alcoholic with ataxia and confusion. Give first?",o:["Thiamine (Pabrinex)","Glucose","Chlordiazepoxide","Nothing"],e:"Step 3."},
 {k:4,s:"Gait apraxia, urinary incontinence and memory loss. Suspect?",o:["Normal pressure hydrocephalus","Parkinson's","Alzheimer's","Stroke"],e:"Step 4."},
 {k:5,s:"Recurrent falls on zopiclone. Action?",o:["Stop sedatives; falls assessment","Add more","Hip protectors only","Nothing"],e:"Step 5."}
],
"nr-movement":[
 {k:1,s:"Orofacial movements after years of antipsychotics. Diagnosis?",o:["Tardive dyskinesia","Dystonia","Chorea","Tremor"],e:"Step 1."},
 {k:2,s:"Acute torticollis after metoclopramide. Cause?",o:["Drug-induced dystonia","Stroke","Muscle strain","Functional"],e:"Step 2."},
 {k:3,s:"Treatment of acute dystonia?",o:["Procyclidine; stop the drug","Haloperidol","Diazepam only","Nothing"],e:"Step 3."},
 {k:4,s:"Fever, rigidity, high CK on haloperidol. Suspect?",o:["NMS: emergency","Flu","Serotonin syndrome","Tetanus"],e:"Step 4."},
 {k:5,s:"Huntington's predictive testing requires:",o:["Genetic counselling first","Nothing","MRI","Psychiatric review only"],e:"Step 5."}
],
"nr-rls":[
 {k:1,s:"Urge to move legs in the evening, relieved by walking. Diagnosis?",o:["Restless legs","Neuropathy","Cramps","Claudication"],e:"Step 1."},
 {k:2,s:"Key blood test?",o:["Ferritin","CK","PSA","Vitamin D"],e:"Step 2."},
 {k:3,s:"First management?",o:["Sleep hygiene, cut caffeine and alcohol","Pramipexole","Opioids","Clonazepam"],e:"Step 3."},
 {k:4,s:"Ferritin 40 with RLS. Action?",o:["Iron (under 75)","Nothing","Gabapentin","Ropinirole"],e:"Step 4."},
 {k:5,s:"On ropinirole, symptoms earlier and worse. Action?",o:["Augmentation: switch, don't increase","Increase dose","Add more","Stop all"],e:"Step 5."}
],
"nr-ms":[
 {k:1,s:"Young woman with painful visual loss and electric shocks on neck flexion. Suspect?",o:["MS","Migraine","Cervical spondylosis","Stroke"],e:"Step 1."},
 {k:2,s:"Diagnosis of MS?",o:["Neurology (McDonald criteria)","MRI alone in GP","Bloods","LP in GP"],e:"Step 2."},
 {k:3,s:"Suspected MS relapse. First exclude?",o:["Infection (UTI)","Stroke","Depression","Thyroid"],e:"Step 3."},
 {k:4,s:"MS bladder symptoms. First?",o:["Post-void residual","Antimuscarinic","Catheter","Antibiotics"],e:"Step 4."},
 {k:5,s:"On DMTs, avoid:",o:["Live vaccines","Flu vaccine","COVID vaccine","Vitamin D"],e:"Step 5."}
],
"nr-mnd":[
 {k:1,s:"Asymmetric weakness, wasting and fasciculation, no sensory loss. Suspect?",o:["MND","MS","Myasthenia","GBS"],e:"Step 1."},
 {k:2,s:"MND signs?",o:["Mixed UMN and LMN","Sensory loss","Ptosis","Sphincter loss early"],e:"Step 2."},
 {k:3,s:"Suspected MND. Referral?",o:["Urgent neurology","Routine","Physio","None"],e:"Step 3."},
 {k:4,s:"Disease-modifying drug?",o:["Riluzole","Pyridostigmine","Levodopa","Baclofen"],e:"Step 4."},
 {k:5,s:"Discuss early:",o:["NIV, gastrostomy, advance decisions","Nothing","Surgery","Exercise"],e:"Step 5."}
],
"nr-mg":[
 {k:1,s:"Ptosis and diplopia worse in the evening. Suspect?",o:["Myasthenia gravis","III palsy","Horner's","Stroke"],e:"Step 1."},
 {k:2,s:"Test?",o:["AChR antibodies","ANCA","CK","ESR"],e:"Step 2."},
 {k:3,s:"MG with difficulty swallowing and breathing. Action?",o:["Emergency","Pyridostigmine","Routine","Steroids"],e:"Step 3."},
 {k:4,s:"First symptomatic drug?",o:["Pyridostigmine","Prednisolone high dose","Azathioprine","Riluzole"],e:"Step 4."},
 {k:5,s:"Antibiotic to avoid in MG?",o:["Gentamicin","Amoxicillin","Cefalexin","Doxycycline"],e:"Step 5."}
],
"nr-myopathy":[
 {k:1,s:"Proximal weakness on long-term prednisolone. Likely?",o:["Steroid myopathy","MND","GBS","MS"],e:"Step 1."},
 {k:2,s:"Raised CK after gym. Action?",o:["Repeat after 7 days without exercise","Stop statin","Refer","Ignore"],e:"Step 2."},
 {k:3,s:"Statin with muscle aches and CK 3× ULN, tolerable. Action?",o:["Continue","Stop","Double dose","Refer"],e:"Step 3."},
 {k:4,s:"Dark urine, very high CK, AKI. Action?",o:["Emergency (rhabdomyolysis)","Fluids at home","Repeat CK","Stop statin only"],e:"Step 4."},
 {k:5,s:"On simvastatin, starting clarithromycin. Action?",o:["Pause the statin","Continue","Double statin","Switch to fusidic acid"],e:"Step 5."}
],
"nr-bells":[
 {k:1,s:"Facial weakness sparing the forehead. Think?",o:["UMN: stroke","Bell's palsy","Ramsay Hunt","Parotid"],e:"Step 1."},
 {k:2,s:"Facial palsy with ear vesicles. Diagnosis?",o:["Ramsay Hunt","Bell's","Stroke","Otitis media"],e:"Step 2."},
 {k:3,s:"Bell's palsy within 72 h. Treatment?",o:["Prednisolone","Aciclovir alone","Nothing","Antibiotics"],e:"Step 3."},
 {k:4,s:"Eye care in Bell's?",o:["Lubricant drops, ointment, tape at night","Nothing","Patch only","Steroid drops"],e:"Step 4."},
 {k:5,s:"No improvement at 3 weeks. Action?",o:["ENT referral","Wait 1 year","More steroids","MRI in GP"],e:"Step 5."}
],
"nr-cranial":[
 {k:1,s:"Eye down and out with ptosis. Nerve?",o:["III","IV","VI","VII"],e:"Step 1."},
 {k:2,s:"Double vision goes when covering either eye. Type?",o:["Binocular","Monocular","Functional","None"],e:"Step 2."},
 {k:3,s:"Painful III palsy with dilated pupil. Action?",o:["Emergency (aneurysm)","Routine","Diabetes check","Steroids"],e:"Step 3."},
 {k:4,s:"VI palsy with morning headache. Suspect?",o:["Raised ICP","Microvascular","Migraine","MS"],e:"Step 4."},
 {k:5,s:"Sudden diplopia. Driving?",o:["Stop; tell DVLA","Continue","Patch one eye","Only daytime"],e:"Step 5."}
],
"nr-neuropathy":[
 {k:1,s:"Glove and stocking numbness, absent ankle jerks. Type?",o:["Peripheral polyneuropathy","Radiculopathy","Myelopathy","Stroke"],e:"Step 1."},
 {k:2,s:"Neuropathy bloods include:",o:["Protein electrophoresis","PSA","CA125","Troponin"],e:"Step 2."},
 {k:3,s:"Rapidly progressive asymmetric neuropathy. Action?",o:["Urgent referral","Bloods and review in 3 months","Reassure","Physio"],e:"Step 3."},
 {k:4,s:"Diabetic foot ulcer. Refer?",o:["Foot service within 1 working day","Routine podiatry","Antibiotics only","Dressing"],e:"Step 4."},
 {k:5,s:"Painful diabetic neuropathy. Drug?",o:["Amitriptyline, duloxetine, gabapentin or pregabalin","Codeine","Tramadol first","NSAID"],e:"Step 5."}
],
"nr-cts":[
 {k:1,s:"Night tingling in thumb, index and middle fingers, shaking helps. Diagnosis?",o:["Carpal tunnel","Ulnar neuropathy","C8 radiculopathy","MS"],e:"Step 1."},
 {k:2,s:"CTS. Bloods?",o:["TFTs and HbA1c","PSA","CA125","CK"],e:"Step 2."},
 {k:3,s:"First-line treatment?",o:["Night splint","Surgery","Gabapentin","NSAIDs"],e:"Step 3."},
 {k:4,s:"Thenar wasting. Action?",o:["Refer for surgery","Splint","Injection","Reassure"],e:"Step 4."},
 {k:5,s:"Foot drop after sitting cross-legged. Nerve?",o:["Common peroneal","Sciatic","Femoral","Tibial"],e:"Step 5."}
],
"nr-neuropain":[
 {k:1,s:"Burning pain 4 months after shingles. Diagnosis?",o:["Postherpetic neuralgia","Recurrence","Cellulitis","Muscle pain"],e:"Step 1."},
 {k:2,s:"First-line options?",o:["Amitriptyline, duloxetine, gabapentin or pregabalin","Codeine","Tramadol","NSAIDs"],e:"Step 2."},
 {k:3,s:"Localised neuropathic pain, avoiding tablets. Option?",o:["Capsaicin cream","Lidocaine IV","Steroid","Opioid patch"],e:"Step 3."},
 {k:4,s:"Gabapentinoids are:",o:["Schedule 3 controlled drugs","Uncontrolled","Schedule 2","OTC"],e:"Step 4."},
 {k:5,s:"Severe pain, swelling and colour change after wrist fracture. Suspect?",o:["CRPS","Cellulitis","DVT","Gout"],e:"Step 5."}
],
"nr-vertigo":[
 {k:1,s:"Vertigo with hearing loss after a virus. Diagnosis?",o:["Labyrinthitis","Neuritis","BPPV","Meniere's"],e:"Step 1."},
 {k:2,s:"Test for BPPV?",o:["Dix-Hallpike","Romberg","Rinne","Weber"],e:"Step 2."},
 {k:3,s:"Vertigo, can't walk, dysarthria. Action?",o:["999","Epley","Betahistine","Review tomorrow"],e:"Step 3."},
 {k:4,s:"Vestibular neuritis. Prochlorperazine for how long?",o:["Up to 3 days","3 months","Lifelong","Not used"],e:"Step 4."},
 {k:5,s:"Betahistine for:",o:["Meniere's","BPPV","Neuritis","All vertigo"],e:"Step 5."}
],
"nr-memory":[
 {k:1,s:"Daughter reports her mother forgetting for 18 months, worsening. Approach?",o:["Informant history and assessment","Reassure","Donepezil","CT"],e:"Step 1."},
 {k:2,s:"Brief cognitive test?",o:["6CIT or Mini-Cog","PHQ-9","GAD-7","AUDIT"],e:"Step 2."},
 {k:3,s:"Memory problems on oxybutynin. First?",o:["Review anticholinergic drugs","Refer","MRI","Donepezil"],e:"Step 3."},
 {k:4,s:"Who arranges brain imaging?",o:["Memory clinic","GP routinely","Neurology","A&E"],e:"Step 4."},
 {k:5,s:"Early dementia diagnosis. Plan?",o:["LPA, advance care plan, DVLA, carers","Nothing","Care home","Driving fine"],e:"Step 5."}
],
"nr-demmgmt":[
 {k:1,s:"Dementia patient newly agitated. First?",o:["Look for pain, infection, constipation","Haloperidol","Risperidone","Lorazepam"],e:"Step 1."},
 {k:2,s:"Pain assessment in non-verbal dementia?",o:["PAINAD or Abbey","VAS","PHQ-9","4AT"],e:"Step 2."},
 {k:3,s:"Lewy body dementia. Drug?",o:["Donepezil or rivastigmine","Haloperidol","Memantine first","Nothing"],e:"Step 3."},
 {k:4,s:"Antipsychotic in dementia. Review at?",o:["6 weeks","1 year","Never","3 days"],e:"Step 4."},
 {k:5,s:"Covert medication requires:",o:["Best interests decision","Family agreement only","Nothing","Court"],e:"Step 5."}
],
"nr-wernicke":[
 {k:1,s:"Heavy drinker with confusion. Triad needed to suspect Wernicke's?",o:["No: any one feature","Yes, all three","Only eye signs","Only ataxia"],e:"Step 1."},
 {k:2,s:"At risk of Wernicke's?",o:["Hyperemesis gravidarum","Hypertension","Asthma","Gout"],e:"Step 2."},
 {k:3,s:"Suspected Wernicke's. Action?",o:["Emergency IV Pabrinex","Oral thiamine","Glucose first","Wait"],e:"Step 3."},
 {k:4,s:"Prophylaxis for at-risk drinkers?",o:["Oral thiamine 200–300 mg daily","B12","Folic acid only","Nothing"],e:"Step 4."},
 {k:5,s:"Detox with history of withdrawal seizures?",o:["Inpatient","Community","None","Home alone"],e:"Step 5."}
],
"nr-fnd":[
 {k:1,s:"Weak leg with positive Hoover's sign. Diagnosis?",o:["Functional neurological disorder","Stroke","MS","Malingering"],e:"Step 1."},
 {k:2,s:"Dissociative seizures usually have:",o:["Eyes closed","Eyes open","Tongue bitten laterally","Short duration"],e:"Step 2."},
 {k:3,s:"FND is:",o:["Real and involuntary","Faked","Psychosis","Rare"],e:"Step 3."},
 {k:4,s:"Motor FND treatment?",o:["Specialist physiotherapy","Steroids","Antiseizure drugs","Surgery"],e:"Step 4."},
 {k:5,s:"Avoid in FND?",o:["Repeat tests and opioids","Explanation","Physio","Therapy"],e:"Step 5."}
],
"nr-mecfs":[
 {k:1,s:"Fatigue worse days after exertion. Feature of?",o:["ME/CFS (post-exertional malaise)","Depression","Anaemia","Normal"],e:"Step 1."},
 {k:2,s:"Diagnose ME/CFS in adults at:",o:["3 months","6 weeks","1 year","2 weeks"],e:"Step 2."},
 {k:3,s:"ME/CFS tests include:",o:["CK and coeliac serology","MRI","EEG","PSA"],e:"Step 3."},
 {k:4,s:"Referral?",o:["Specialist ME/CFS team","Psychiatry","Rheumatology","None"],e:"Step 4."},
 {k:5,s:"Not recommended?",o:["Graded exercise therapy","Energy management","CBT support","Sleep advice"],e:"Step 5."}
],
"nr-sleepy":[
 {k:1,s:"Epworth score 14. Meaning?",o:["Excessive sleepiness","Normal","Insomnia","Fatigue only"],e:"Step 1."},
 {k:2,s:"Sudden muscle weakness with laughter. Suggests?",o:["Narcolepsy (cataplexy)","Epilepsy","Syncope","FND"],e:"Step 2."},
 {k:3,s:"Sleepy shift worker. First?",o:["Look at drugs, mood, shift work","Modafinil","CPAP","MRI"],e:"Step 3."},
 {k:4,s:"Excessively sleepy. Driving?",o:["Don't drive","Fine","Only short trips","Coffee first"],e:"Step 4."},
 {k:5,s:"OSA treatment?",o:["CPAP","Modafinil","Zopiclone","Oxygen"],e:"Step 5."}
],
"nr-dvla":[
 {k:1,s:"Who notifies the DVLA?",o:["The patient","The GP always","The hospital","The police"],e:"Step 1."},
 {k:2,s:"Epilepsy, car driver. Seizure-free period?",o:["12 months","6 months","3 months","5 years"],e:"Step 2."},
 {k:3,s:"TIA, car driver. Stop for?",o:["1 month","6 months","1 year","No restriction"],e:"Step 3."},
 {k:4,s:"Dissociative seizures. Car driving?",o:["3 months","No restriction","1 year","Never"],e:"Step 4."},
 {k:5,s:"Patient refuses to stop driving after a seizure. Action?",o:["Persuade, warn, then tell DVLA (inform patient)","Nothing","Tell police","Tell employer"],e:"Step 5."}
],
"nr-longterm":[
 {k:1,s:"MS patient's spasticity suddenly worse. First?",o:["Look for UTI, constipation, pressure sores","Increase baclofen","Botulinum","Admit"],e:"Step 1."},
 {k:2,s:"Spasticity drug?",o:["Baclofen","Pyridostigmine","Levodopa","Riluzole"],e:"Step 2."},
 {k:3,s:"Baclofen risk?",o:["Withdrawal if stopped abruptly","Hypoglycaemia","Bleeding","Hypertension"],e:"Step 3."},
 {k:4,s:"Neurogenic bladder. First?",o:["Post-void residual","Antimuscarinic","Catheter","Antibiotics"],e:"Step 4."},
 {k:5,s:"Advance care planning in progressive neuro disease:",o:["Early","At end of life only","Never","When asked"],e:"Step 5."}
],
"nr-cp":[
 {k:1,s:"Adult with CP has decline in mobility. Approach?",o:["Find a cause (CP doesn't progress)","Accept as CP","Physio only","Nothing"],e:"Step 1."},
 {k:2,s:"Non-verbal adult with CP becomes distressed. Consider?",o:["Pain, fracture, reflux","Psychosis","Normal","Behaviour"],e:"Step 2."},
 {k:3,s:"Swollen limb in a non-verbal adult with CP. Action?",o:["X-ray (fracture risk)","Ignore","Antibiotics","Physio"],e:"Step 3."},
 {k:4,s:"Annual review for adults with CP and LD?",o:["Annual health check","Nothing","Neurology yearly","EEG"],e:"Step 4."},
 {k:5,s:"Drooling treatment?",o:["Glycopyrronium","Atropine eye drops orally always","Hyoscine IV","Nothing"],e:"Step 5."}
],
"nr-referrals":[
 {k:1,s:"Which needs 999?",o:["Suspected SAH","Migraine","Tremor","Neuropathy"],e:"Step 1."},
 {k:2,s:"First seizure, recovered. Urgency?",o:["Urgent (within 2 weeks)","999","Routine","None"],e:"Step 2."},
 {k:3,s:"Adult with progressive sub-acute deficit. Imaging?",o:["Direct-access MRI within 2 weeks","CT routine","None","X-ray"],e:"Step 3."},
 {k:4,s:"EEG in primary care?",o:["No","Yes for all blackouts","For headaches","For dementia"],e:"Step 4."},
 {k:5,s:"Before ordering any test ask:",o:["Will it change management?","Is it cheap?","Does patient want it?","Is it available?"],e:"Step 5."}
],
"ch-falter":[
 {k:1,s:"Baby lost 12% of birthweight by day 5. Concern?",o:["Faltering growth (over 10%)","Normal","Normal up to 15%","Only if jaundiced"],e:"Step 1."},
 {k:2,s:"Infant drops across 2 centile spaces. Concern?",o:["Faltering growth","Normal","Only if 3 spaces","Measurement error always"],e:"Step 2."},
 {k:3,s:"Faltering infant. First assessment?",o:["Observe a feed, food diary, urine culture","CT abdomen","Sweat test","Bone age"],e:"Step 3."},
 {k:4,s:"Toddler drinking 1.2 L milk a day, poor appetite. Advice?",o:["Limit milk to about 500 mL; regular meals","More milk","Supplements","Formula"],e:"Step 4."},
 {k:5,s:"Not improving despite support; signs of neglect. Action?",o:["Paediatrics and safeguarding","Wait","Dietitian only","Discharge"],e:"Step 5."}
],
"ch-puberty":[
 {k:1,s:"First sign of puberty in girls?",o:["Breast development","Periods","Pubic hair","Growth spurt"],e:"Step 1."},
 {k:2,s:"A girl of 7 with breast development. Classification?",o:["Precocious puberty","Normal","Delayed","Thelarche only always"],e:"Step 2."},
 {k:3,s:"Boy with pubic hair but prepubertal testes. Suggests?",o:["Adrenal cause (not central)","Central puberty","Normal","Tumour of testis"],e:"Step 3."},
 {k:4,s:"Precocious puberty with headaches and visual change. Action?",o:["Urgent referral","Reassure","Routine","Bone age only"],e:"Step 4."},
 {k:5,s:"Boy aged 8 with puberty. Refer?",o:["Yes, all boys (MRI)","No","Only if family history","Only if tall"],e:"Step 5."}
],
"ch-bloodspot":[
 {k:1,s:"Blood spot timing?",o:["Day 5","Day 1","Day 14","6 weeks"],e:"Step 1."},
 {k:2,s:"Condition on the blood spot?",o:["MCADD","Coeliac","Asthma","DDH"],e:"Step 2."},
 {k:3,s:"Born at 30 weeks. Extra test?",o:["Repeat thyroid at 28 days or discharge","None","Sweat test","Repeat all at 1 year"],e:"Step 3."},
 {k:4,s:"Missed blood spot at 6 months. Action?",o:["Offer it (up to 1 year)","Too late","Only CF","Refer"],e:"Step 4."},
 {k:5,s:"Positive congenital hypothyroidism. Action?",o:["Urgent levothyroxine","Repeat in 3 months","Watch","Iodine"],e:"Step 5."}
],
"ch-hearing":[
 {k:1,s:"Newborn hearing screen first test?",o:["AOAE","AABR","Audiogram","Tympanometry"],e:"Step 1."},
 {k:2,s:"Sensorineural hearing loss cause?",o:["Congenital CMV","Glue ear","Wax","Perforation"],e:"Step 2."},
 {k:3,s:"Parent worried about hearing. Action?",o:["Audiology referral","Reassure","Wait 6 months","Grommets"],e:"Step 3."},
 {k:4,s:"After bacterial meningitis. Hearing test within?",o:["4 weeks","1 year","6 months","Not needed"],e:"Step 4."},
 {k:5,s:"Glue ear for 1 month. Action?",o:["Observe 3 months","Grommets","Antibiotics","Steroids"],e:"Step 5."}
],
"ch-vision":[
 {k:1,s:"Cause of amblyopia?",o:["Squint","Myopia in adults","Cataract in elderly","Glaucoma"],e:"Step 1."},
 {k:2,s:"Vision screening at:",o:["4–5 years","Birth only","10 years","2 years"],e:"Step 2."},
 {k:3,s:"White pupil in a photo. Action?",o:["Urgent ophthalmology","Optician","Reassure","Repeat photo"],e:"Step 3."},
 {k:4,s:"Treat amblyopia ideally before age:",o:["About 7","12","18","2"],e:"Step 4."},
 {k:5,s:"Amblyopia first treatment?",o:["Glasses","Patching","Surgery","Drops"],e:"Step 5."}
],
"ch-vitd":[
 {k:1,s:"Risk factor for vitamin D deficiency?",o:["Breastfed without drops","Formula-fed","Lots of outdoor play","Fair skin"],e:"Step 1."},
 {k:2,s:"Toddler with bowed legs and wide wrists. Suspect?",o:["Rickets","Blount's always","Normal","Fracture"],e:"Step 2."},
 {k:3,s:"Rickets bloods?",o:["Low phosphate, high ALP and PTH","High calcium","Low ALP","Normal PTH"],e:"Step 3."},
 {k:4,s:"Infant with hypocalcaemic seizure. Action?",o:["Same day","Oral vitamin D","Routine","Calcium supplements at home"],e:"Step 4."},
 {k:5,s:"After treating deficiency:",o:["Supplement the whole family","Stop all","Recheck annually only","Nothing"],e:"Step 5."}
],
"ch-imms":[
 {k:1,s:"Vaccines at 8 weeks?",o:["6-in-1, MenB, rotavirus","MMR","HPV","BCG only"],e:"Step 1."},
 {k:2,s:"At 1 year?",o:["MenB, PCV, MMRV","6-in-1","Rotavirus","HPV"],e:"Step 2."},
 {k:3,s:"HPV vaccine given at:",o:["12–13 (1 dose)","8 weeks","3 years","18"],e:"Step 3."},
 {k:4,s:"True contraindication to vaccine?",o:["Previous anaphylaxis to it","Cold","Prematurity","Egg allergy for MMR"],e:"Step 4."},
 {k:5,s:"Missed second 6-in-1. Action?",o:["Continue; never restart","Restart course","Skip","Give MMR instead"],e:"Step 5."}
],
"ch-sepsis":[
 {k:1,s:"Every febrile child, ask:",o:["Could this be sepsis?","Is it viral?","Antibiotics?","Is it teething?"],e:"Step 1."},
 {k:2,s:"High-risk sepsis sign?",o:["Mottled skin and won't wake","Runny nose","Cough","Temperature 38"],e:"Step 2."},
 {k:3,s:"Under 1, HR 170. Meaning?",o:["High risk","Normal","Moderate","Low"],e:"Step 3."},
 {k:4,s:"High-risk sepsis, ambulance 90 minutes away. Action?",o:["Give antibiotics first","Wait","Paracetamol","Oral fluids"],e:"Step 4."},
 {k:5,s:"Moderate risk sepsis. Action?",o:["Same-day assessment","Home","Review in a week","Antibiotics at home"],e:"Step 5."}
],
"ch-enceph":[
 {k:1,s:"Fever, confusion and focal seizure. Suspect?",o:["Encephalitis","Febrile convulsion","Meningitis only","Migraine"],e:"Step 1."},
 {k:2,s:"Teenager with psychosis, seizures and odd movements. Suspect?",o:["Autoimmune (anti-NMDA) encephalitis","Schizophrenia","Drugs","FND"],e:"Step 2."},
 {k:3,s:"Suspected encephalitis. Action?",o:["999","Oral aciclovir","Review tomorrow","Antibiotics only"],e:"Step 3."},
 {k:4,s:"Hospital treatment on suspicion?",o:["IV aciclovir","Oral steroids","Ceftriaxone only","Nothing until results"],e:"Step 4."},
 {k:5,s:"Anti-NMDA encephalitis in a girl. Look for?",o:["Ovarian teratoma","Thyroid","Pituitary","Adrenal"],e:"Step 5."}
],
"ch-bls":[
 {k:1,s:"Child arrest cause?",o:["Hypoxia usually","Cardiac usually","Trauma always","Drugs"],e:"Step 1."},
 {k:2,s:"After opening the airway, no breathing. Next?",o:["5 rescue breaths","15 compressions","Call only","AED"],e:"Step 2."},
 {k:3,s:"Paediatric CPR ratio (lay)?",o:["15:2","30:2","5:1","3:1"],e:"Step 3."},
 {k:4,s:"Alone without a phone. Action?",o:["1 minute CPR then call","Call first","Leave to find help immediately","Wait"],e:"Step 4."},
 {k:5,s:"Infant choking, ineffective cough. Action?",o:["5 back blows then 5 chest thrusts","Abdominal thrusts","Blind finger sweep","Water"],e:"Step 5."}
],
"ch-headinj":[
 {k:1,s:"Toddler fell, cried at once, now normal. Likely?",o:["Minor head injury","Needs CT","Admit","Safeguarding"],e:"Step 1."},
 {k:2,s:"Bruising behind the ear after head injury. Suggests?",o:["Base of skull fracture","Minor","Ear infection","Normal"],e:"Step 2."},
 {k:3,s:"Head injury with vomiting twice. Action?",o:["ED","Home","GP review tomorrow","Paracetamol"],e:"Step 3."},
 {k:4,s:"Tense fontanelle after head injury. CT within:",o:["1 hour","24 hours","1 week","Not needed"],e:"Step 4."},
 {k:5,s:"Head injury in a non-mobile 4-month-old. Consider?",o:["Safeguarding","Rolling off bed","Normal","Rickets"],e:"Step 5."}
],
"ch-poison":[
 {k:1,s:"Teenager took 20 paracetamol. Consider?",o:["Deliberate self-harm","Accident","Normal","Nothing"],e:"Step 1."},
 {k:2,s:"Most dangerous ingestion?",o:["Button battery","Silica gel","Crayon","Small amount of toothpaste"],e:"Step 2."},
 {k:3,s:"Information source for poisoning?",o:["TOXBASE / NPIS","Google","BNF only","Pharmacy"],e:"Step 3."},
 {k:4,s:"Swallowed button battery, well. Action?",o:["A&E now","Wait for it to pass","Induce vomiting","X-ray next week"],e:"Step 4."},
 {k:5,s:"Paracetamol overdose: level timed at:",o:["4 hours","1 hour","12 hours","Immediately"],e:"Step 5."}
],
"ch-scarlet":[
 {k:1,s:"Sandpaper rash, strawberry tongue, fever. Diagnosis?",o:["Scarlet fever","Measles","Kawasaki","Roseola"],e:"Step 1."},
 {k:2,s:"Scarlet fever diagnosis?",o:["Clinical","Swab always","Bloods","ASO"],e:"Step 2."},
 {k:3,s:"Treatment?",o:["Phenoxymethylpenicillin 10 days","Amoxicillin 5 days","None","Clarithromycin 10 days"],e:"Step 3."},
 {k:4,s:"Return to school after:",o:["24 h of antibiotics","1 week","When rash goes","Immediately"],e:"Step 4."},
 {k:5,s:"After chickenpox, child very unwell with severe limb pain. Suspect?",o:["Invasive group A strep: 999","Normal","Cellulitis","Growing pains"],e:"Step 5."}
],
"ch-kawasaki":[
 {k:1,s:"Fever 6 days, red eyes, red lips, rash, swollen hands. Diagnosis?",o:["Kawasaki","Scarlet fever","Measles","Viral"],e:"Step 1."},
 {k:2,s:"Infant with prolonged fever and irritability only. Consider?",o:["Incomplete Kawasaki","Teething","Colic","UTI only"],e:"Step 2."},
 {k:3,s:"Kawasaki. Action?",o:["Same-day paediatrics","Routine","Antibiotics","Paracetamol"],e:"Step 3."},
 {k:4,s:"On aspirin for Kawasaki, avoid:",o:["Ibuprofen","Paracetamol","Fluids","Vaccines"],e:"Step 4."},
 {k:5,s:"MMRV after IVIG:",o:["Delay 11 months","Give immediately","Never","1 week"],e:"Step 5."}
],
"ch-pertussis":[
 {k:1,s:"Cough 3 weeks with paroxysms and vomiting, well between. Suspect?",o:["Pertussis","Asthma","Croup","Bronchiolitis"],e:"Step 1."},
 {k:2,s:"Baby with apnoea and cough. Action?",o:["Admit","Antibiotics at home","Review","Nebuliser"],e:"Step 2."},
 {k:3,s:"Child with cough for 4 weeks. Test?",o:["Oral fluid antibody","PCR","CXR","None"],e:"Step 3."},
 {k:4,s:"Infant under 1 month. Antibiotic?",o:["Azithromycin","Clarithromycin","Amoxicillin","Erythromycin"],e:"Step 4."},
 {k:5,s:"School exclusion with antibiotics?",o:["48 hours","21 days","None","1 week"],e:"Step 5."}
],
"ch-tb":[
 {k:1,s:"Painless matted neck nodes, weight loss, night sweats. Consider?",o:["TB","Reactive nodes","Mumps","Cat scratch only"],e:"Step 1."},
 {k:2,s:"Child diagnosed with TB. Also?",o:["Find the adult source","Nothing","Vaccinate","Repeat CXR"],e:"Step 2."},
 {k:3,s:"Latent TB test?",o:["Mantoux or IGRA with normal X-ray","CXR only","Sputum","Biopsy"],e:"Step 3."},
 {k:4,s:"BCG given at:",o:["28 days after normal SCID result","Birth day 1","1 year","Teenage"],e:"Step 4."},
 {k:5,s:"Active TB treatment?",o:["2 months RIPE then 4 months RI","6 months isoniazid","Amoxicillin","3 months RI"],e:"Step 5."}
],
"ch-glue":[
 {k:1,s:"3-year-old with speech delay and dull drum, no pain. Likely?",o:["Glue ear","AOM","Wax","Cholesteatoma"],e:"Step 1."},
 {k:2,s:"Tympanogram?",o:["Flat","Peaked","Normal","Not used"],e:"Step 2."},
 {k:3,s:"First management?",o:["Observe 3 months","Grommets","Antibiotics","Steroids"],e:"Step 3."},
 {k:4,s:"Ineffective treatments?",o:["Antibiotics, steroids, antihistamines","Autoinflation","Observation","Hearing aids"],e:"Step 4."},
 {k:5,s:"Persistent bilateral glue ear with hearing loss. Refer?",o:["ENT","Audiology only","None","Paediatrics"],e:"Step 5."}
],
"ch-throat":[
 {k:1,s:"Sore throat with cough and runny nose. Likely?",o:["Viral","Strep","Quinsy","EBV"],e:"Step 1."},
 {k:2,s:"Scoring tool?",o:["FeverPAIN","Wells","CRB-65","PHQ-9"],e:"Step 2."},
 {k:3,s:"FeverPAIN 1. Antibiotics?",o:["No","Immediate","Back-up","Always"],e:"Step 3."},
 {k:4,s:"Avoid amoxicillin if:",o:["Glandular fever possible","Penicillin allergy only","Under 5","Fever"],e:"Step 4."},
 {k:5,s:"Tonsillectomy criteria?",o:["7 in 1 year, 5/yr ×2, 3/yr ×3","2 in a year","Snoring","Any quinsy"],e:"Step 5."}
],
"ch-eye":[
 {k:1,s:"Itchy watery eyes both sides with hay fever. Type?",o:["Allergic","Bacterial","Viral","Orbital"],e:"Step 1."},
 {k:2,s:"Eye swelling with painful eye movements. Action?",o:["Same day (orbital)","Oral antibiotics","Drops","Review in 48 h"],e:"Step 2."},
 {k:3,s:"Conjunctivitis: school exclusion?",o:["None","48 hours","Until clear","1 week"],e:"Step 3."},
 {k:4,s:"Antibiotic for bacterial conjunctivitis?",o:["Chloramphenicol drops","Oral amoxicillin","Steroid drops","Gentamicin oral"],e:"Step 4."},
 {k:5,s:"Sticky eye in a 10-day-old with pus. Action?",o:["Swab and refer same day","Chloramphenicol","Massage","Reassure"],e:"Step 5."}
],
"ch-nodes":[
 {k:1,s:"Soft mobile 1 cm neck node after a cold. Likely?",o:["Reactive","Lymphoma","TB","Leukaemia"],e:"Step 1."},
 {k:2,s:"Red flag node?",o:["Supraclavicular","Tender","Under 1 cm","Recent cold"],e:"Step 2."},
 {k:3,s:"Concerning node. Test?",o:["FBC and film within 48 h","Ultrasound in 3 months","Nothing","Antibiotics"],e:"Step 3."},
 {k:4,s:"Node with petechiae and hepatosplenomegaly. Action?",o:["Immediate referral","FBC","Antibiotics","Review"],e:"Step 4."},
 {k:5,s:"Unexplained node, should you give steroids?",o:["No","Yes","Only if large","Prednisolone 5 days"],e:"Step 5."}
],
"ch-viw":[
 {k:1,s:"3-year-old wheezes only with colds. Diagnosis?",o:["Viral-induced wheeze","Asthma","Bronchiolitis","Croup"],e:"Step 1."},
 {k:2,s:"Severe sign?",o:["Sats under 92%","Mild cough","Wheeze","Runny nose"],e:"Step 2."},
 {k:3,s:"Treatment?",o:["Salbutamol via spacer, up to 10 puffs","Nebulised steroid","Antibiotics","Montelukast"],e:"Step 3."},
 {k:4,s:"Oral steroids for mild VIW?",o:["Not routinely","Always","Prednisolone 5 days","Dexamethasone"],e:"Step 4."},
 {k:5,s:"Frequent VIW. Trial?",o:["Low-dose ICS or montelukast","Oral steroids","Antibiotics","Nothing"],e:"Step 5."}
],
"ch-pneum":[
 {k:1,s:"Child with fever, fast breathing and abdominal pain. Consider?",o:["Lower lobe pneumonia","Appendicitis only","UTI","Constipation"],e:"Step 1."},
 {k:2,s:"Diagnosis at home?",o:["Clinical (no routine CXR)","CXR","Bloods","Sputum"],e:"Step 2."},
 {k:3,s:"Severe sign needing same-day?",o:["Sats under 92% or grunting","Cough","Fever 38","Mild tachypnoea"],e:"Step 3."},
 {k:4,s:"Mild pneumonia treatment?",o:["Amoxicillin 5 days","Clarithromycin 14 days","Co-amoxiclav IV","None"],e:"Step 4."},
 {k:5,s:"Still febrile after 48 h antibiotics. Consider?",o:["Empyema","Normal","Viral","Asthma"],e:"Step 5."}
],
"ch-cough":[
 {k:1,s:"Wet cough 6 weeks in a well child. Suspect?",o:["Protracted bacterial bronchitis","Asthma","Habit cough","Normal"],e:"Step 1."},
 {k:2,s:"Honking cough that stops in sleep. Likely?",o:["Habit cough","PBB","Pertussis","Asthma"],e:"Step 2."},
 {k:3,s:"Cough since a choking episode. Action?",o:["Investigate (foreign body)","Reassure","Antibiotics","Steroids"],e:"Step 3."},
 {k:4,s:"PBB treatment?",o:["Co-amoxiclav or amoxicillin 2 weeks","5 days","Steroid","No treatment"],e:"Step 4."},
 {k:5,s:"OTC cough medicines under 6?",o:["Avoid","Fine","Only honey-based","Only at night"],e:"Step 5."}
],
"ch-stridor":[
 {k:1,s:"Stridor is noise on:",o:["Inspiration","Expiration","Coughing only","Swallowing"],e:"Step 1."},
 {k:2,s:"Toxic child, drooling, sitting forward. Action?",o:["999; don't examine throat","Look in throat","Oral antibiotics","Nebuliser"],e:"Step 2."},
 {k:3,s:"Sudden choking then unilateral wheeze, CXR normal. Action?",o:["Same day (FB not excluded)","Reassure","Antibiotics","Review"],e:"Step 3."},
 {k:4,s:"Stridor since birth, thriving. Likely?",o:["Laryngomalacia","Croup","Epiglottitis","FB"],e:"Step 4."},
 {k:5,s:"Bead in nose. First try?",o:["Parent's kiss","Forceps in GP","Nasal spray","Wait"],e:"Step 5."}
],
"ch-osa":[
 {k:1,s:"Child snores with pauses and wets bed. Suspect?",o:["OSA","Enuresis only","Asthma","Normal"],e:"Step 1."},
 {k:2,s:"Peak age?",o:["2–8","Teenage","Under 1","Any"],e:"Step 2."},
 {k:3,s:"Normal overnight oximetry. Excludes OSA?",o:["No","Yes","Only in obese","Only in Down"],e:"Step 3."},
 {k:4,s:"Child with OSA and big tonsils. Treatment?",o:["Adenotonsillectomy (ENT)","CPAP first","Steroid spray","Nothing"],e:"Step 4."},
 {k:5,s:"After tonsillectomy, avoid:",o:["Codeine","Paracetamol","Ibuprofen","Fluids"],e:"Step 5."}
],
"ch-cf":[
 {k:1,s:"Newborn with meconium ileus. Consider?",o:["Cystic fibrosis","Hirschsprung's only","Pyloric stenosis","Normal"],e:"Step 1."},
 {k:2,s:"Diagnostic test?",o:["Sweat chloride 60+","Spirometry","CXR","Blood spot only"],e:"Step 2."},
 {k:3,s:"CF care?",o:["CF centre MDT","GP only","Respiratory clinic once","None"],e:"Step 3."},
 {k:4,s:"Pancreatic enzymes taken:",o:["With every meal and snack","Once daily","At night","Only with fat"],e:"Step 4."},
 {k:5,s:"CF child coughing blood. Action?",o:["Contact CF centre","Reassure","Antibiotics only","Steroids"],e:"Step 5."}
],
"ch-reflux":[
 {k:1,s:"Happy, thriving 6-week-old with effortless posseting. Likely?",o:["Physiological reflux","GORD","Pyloric stenosis","CMPA"],e:"Step 1."},
 {k:2,s:"Infant arches and twists neck after feeds. Name?",o:["Sandifer syndrome","Seizure","Torticollis","Colic"],e:"Step 2."},
 {k:3,s:"Red flag?",o:["Green (bilious) vomit","Posseting","Hiccups","Burping"],e:"Step 3."},
 {k:4,s:"Formula-fed reflux. First?",o:["Review volume, smaller frequent feeds","PPI","Thickener and PPI","Switch to soya"],e:"Step 4."},
 {k:5,s:"PPI used for:",o:["4 weeks if distress or faltering growth","All reflux","Lifelong","Never"],e:"Step 5."}
],
"ch-cmpa":[
 {k:1,s:"Hives within minutes of formula. Type?",o:["IgE-mediated","Non-IgE","Lactose intolerance","Reflux"],e:"Step 1."},
 {k:2,s:"Suspected non-IgE CMPA. Diagnosis?",o:["Exclude 2–4 weeks then reintroduce","Skin prick test","IgE blood test","Biopsy"],e:"Step 2."},
 {k:3,s:"Breastfed baby with CMPA. Mother?",o:["Dairy-free + calcium and vitamin D","Stop breastfeeding","Soya formula","Nothing"],e:"Step 3."},
 {k:4,s:"Severe CMPA with anaphylaxis. Formula?",o:["Amino acid formula","Extensively hydrolysed","Soya","Goat's milk"],e:"Step 4."},
 {k:5,s:"Reintroduce milk using:",o:["Milk ladder at 9–12 months","At 5 years","Never","Straight cow's milk at 6 months"],e:"Step 5."}
],
"ch-foodall":[
 {k:1,s:"First step in suspected food allergy?",o:["Allergy-focused history","Skin prick test","IgE panel","Exclusion diet"],e:"Step 1."},
 {k:2,s:"Positive IgE to peanut, eats peanut without symptoms. Meaning?",o:["Sensitised, not allergic","Allergic","Anaphylaxis risk","Error"],e:"Step 2."},
 {k:3,s:"Anaphylaxis to nuts. Action?",o:["Adrenaline, 999, allergy referral","Antihistamine only","Avoid nuts only","Steroids"],e:"Step 3."},
 {k:4,s:"Non-IgE allergy management?",o:["Elimination then reintroduction","Skin testing","Adrenaline","Nothing"],e:"Step 4."},
 {k:5,s:"When to introduce egg and peanut?",o:["Around 6 months","After 3 years","After 1 year","Never in atopic families"],e:"Step 5."}
],
"ch-colic":[
 {k:1,s:"Thriving 5-week-old crying 4 hours a day. Diagnosis?",o:["Infantile colic","CMPA","Reflux","Sepsis"],e:"Step 1."},
 {k:2,s:"Colic usually ends by:",o:["3–4 months","1 year","2 weeks","6 months"],e:"Step 2."},
 {k:3,s:"Examination should include:",o:["Hernias, testes, hair tourniquet, bruising","Bloods","CXR","Urine culture"],e:"Step 3."},
 {k:4,s:"Key advice for parents?",o:["Never shake; OK to walk away (ICON)","Give simeticone","Switch formula","Cry it out"],e:"Step 4."},
 {k:5,s:"Medicines for colic?",o:["None recommended","Simeticone","Lactase","PPI"],e:"Step 5."}
],
"ch-pyloric":[
 {k:1,s:"4-week-old with projectile non-bilious vomiting, hungry after. Suspect?",o:["Pyloric stenosis","Reflux","Malrotation","Gastroenteritis"],e:"Step 1."},
 {k:2,s:"Risk factor?",o:["First-born boy","Girl","Formula","Prematurity"],e:"Step 2."},
 {k:3,s:"Typical bloods?",o:["Hypochloraemic hypokalaemic alkalosis","Acidosis","High potassium","Normal"],e:"Step 3."},
 {k:4,s:"Action?",o:["Same-day referral","Thickener","PPI","Review in a week"],e:"Step 4."},
 {k:5,s:"Green vomit instead suggests:",o:["Malrotation","Pyloric stenosis","Reflux","Colic"],e:"Step 5."}
],
"ch-append":[
 {k:1,s:"Central pain moving to RIF with anorexia. Suspect?",o:["Appendicitis","Gastroenteritis","Mesenteric adenitis","Constipation"],e:"Step 1."},
 {k:2,s:"Under 5s with appendicitis often present:",o:["Atypically and late","Classically","With diarrhoea only","Never"],e:"Step 2."},
 {k:3,s:"Teenage girl with RIF pain. Test?",o:["Pregnancy test","CA125","FBC only","Ultrasound only"],e:"Step 3."},
 {k:4,s:"Suspected appendicitis. Action?",o:["Same-day surgical referral","Antibiotics","Laxatives","Review tomorrow"],e:"Step 4."},
 {k:5,s:"Analgesia before referral?",o:["Yes (doesn't mask signs)","No","Only paracetamol","Only after surgeon"],e:"Step 5."}
],
"ch-fap":[
 {k:1,s:"8-year-old with periumbilical pain for 3 months, well and growing. Likely?",o:["Functional abdominal pain","IBD","Appendicitis","Coeliac"],e:"Step 1."},
 {k:2,s:"Red flag?",o:["Night pain waking the child","Pain at school","Periumbilical","Stress"],e:"Step 2."},
 {k:3,s:"Baseline tests?",o:["FBC, CRP, coeliac serology, urine","CT","Endoscopy","None"],e:"Step 3."},
 {k:4,s:"Management?",o:["Explain gut–brain link, keep at school","Remove from school","Opioids","Repeated tests"],e:"Step 4."},
 {k:5,s:"Episodes of pain with pallor and vomiting, well between. Name?",o:["Abdominal migraine","FAP","IBS","Appendicitis"],e:"Step 5."}
],
"ch-coeliac":[
 {k:1,s:"Child with iron deficiency and faltering growth. Test?",o:["Coeliac serology","CT","Sweat test","Stool culture"],e:"Step 1."},
 {k:2,s:"Which group should be tested for coeliac?",o:["Type 1 diabetes","Asthma","Eczema","Migraine"],e:"Step 2."},
 {k:3,s:"Before serology:",o:["Eat gluten for 6 weeks","Stop gluten","Fast","Nothing"],e:"Step 3."},
 {k:4,s:"Positive tTG. Next?",o:["Paediatric gastroenterology","Start GF diet","Repeat","Reassure"],e:"Step 4."},
 {k:5,s:"Coeliac vaccine recommended?",o:["Pneumococcal","BCG","Hep A","Typhoid"],e:"Step 5."}
],
"ch-ibd":[
 {k:1,s:"Teen with weight loss, delayed puberty and perianal tags. Suspect?",o:["Crohn's","IBS","Coeliac","Anorexia"],e:"Step 1."},
 {k:2,s:"Bloody diarrhoea with urgency. Suspect?",o:["Ulcerative colitis","Crohn's always","IBS","Gastroenteritis only"],e:"Step 2."},
 {k:3,s:"Useful stool test?",o:["Faecal calprotectin","FIT","Ova","Elastase"],e:"Step 3."},
 {k:4,s:"Suspected IBD. Referral?",o:["Urgent paediatric gastroenterology","Routine","None","Adult team"],e:"Step 4."},
 {k:5,s:"First-line induction for paediatric Crohn's?",o:["Exclusive enteral nutrition","Steroids always","Surgery","Infliximab"],e:"Step 5."}
],
"ch-hirsch":[
 {k:1,s:"Newborn hasn't passed meconium at 48 h with distension. Suspect?",o:["Hirschsprung disease","Normal","Pyloric stenosis","CMPA"],e:"Step 1."},
 {k:2,s:"Constipation from birth with ribbon stools. Consider?",o:["Hirschsprung","Functional constipation","Coeliac","Hypothyroidism"],e:"Step 2."},
 {k:3,s:"Constipation since birth. Action?",o:["Urgent referral","Macrogol only","Diet","Reassure"],e:"Step 3."},
 {k:4,s:"Fever, distension and explosive diarrhoea. Suspect?",o:["Enterocolitis: 999","Gastroenteritis","Overflow","CMPA"],e:"Step 4."},
 {k:5,s:"Diagnosis?",o:["Rectal suction biopsy","Barium enema only","Bloods","Ultrasound"],e:"Step 5."}
],
"ch-prbleed":[
 {k:1,s:"Toddler with pain on defecation and blood on paper. Likely?",o:["Anal fissure","Polyp","Meckel's","IBD"],e:"Step 1."},
 {k:2,s:"18-month-old with painless large maroon bleed. Suspect?",o:["Meckel's diverticulum","Fissure","Polyp","CMPA"],e:"Step 2."},
 {k:3,s:"Rectal bleed in a child. Rectal exam?",o:["No (inspect only)","Yes always","Only if over 5","Only with consent"],e:"Step 3."},
 {k:4,s:"Bloody diarrhoea then pallor and reduced urine. Suspect?",o:["HUS: same day","Gastroenteritis","Fissure","Polyp"],e:"Step 4."},
 {k:5,s:"Fissure management?",o:["Treat constipation (macrogol)","Surgery","Steroid cream","Antibiotics"],e:"Step 5."}
],
"ch-hernia":[
 {k:1,s:"Groin lump on crying; can't get above it. Diagnosis?",o:["Inguinal hernia","Hydrocele","Node","Undescended testis"],e:"Step 1."},
 {k:2,s:"Scrotal swelling, can get above, transilluminates. Diagnosis?",o:["Hydrocele","Hernia","Torsion","Tumour"],e:"Step 2."},
 {k:3,s:"Firm tender irreducible groin lump with vomiting. Action?",o:["Emergency","Routine","Reassure","Ultrasound"],e:"Step 3."},
 {k:4,s:"Infant inguinal hernia. Referral?",o:["Urgent","Routine","Wait until 5","None"],e:"Step 4."},
 {k:5,s:"Umbilical hernia in a 2-year-old. Action?",o:["Reassure; refer if persists after 4–5","Surgery now","Strapping","Coin"],e:"Step 5."}
],
"ch-neosepsis":[
 {k:1,s:"Early-onset neonatal sepsis organisms?",o:["GBS and E. coli","Staph aureus","Pneumococcus","Listeria only"],e:"Step 1."},
 {k:2,s:"Sign of neonatal sepsis?",o:["Poor feeding, temperature under 36","Good feeding","Normal temp excludes","Rash only"],e:"Step 2."},
 {k:3,s:"Risk factor?",o:["Maternal GBS","Caesarean","Breastfeeding","Term birth"],e:"Step 3."},
 {k:4,s:"2-month-old with temperature 38.2. Action?",o:["Same-day paediatrics","Paracetamol","Review tomorrow","Oral antibiotics"],e:"Step 4."},
 {k:5,s:"Relative with a cold sore. Advice?",o:["No kissing the baby, hand hygiene","Fine","Aciclovir for baby","Stay away 1 day"],e:"Step 5."}
],
"ch-birthmark":[
 {k:1,s:"Haemangioma timing?",o:["Appears after birth, grows to ~5 months, shrinks","Present at birth, permanent","Grows lifelong","Appears at puberty"],e:"Step 1."},
 {k:2,s:"High-risk haemangioma site?",o:["Near the eye","Back","Arm","Leg"],e:"Step 2."},
 {k:3,s:"Beard-area haemangioma with noisy breathing. Action?",o:["Same day (airway)","Propranolol in GP","Wait","Laser"],e:"Step 3."},
 {k:4,s:"6 café-au-lait macules. Suspect?",o:["NF1","Normal","McCune-Albright only","Tuberous sclerosis"],e:"Step 4."},
 {k:5,s:"Port-wine stain on forehead. Consider?",o:["Sturge–Weber","Haemangioma","NF1","Normal"],e:"Step 5."}
],
"ch-newborn":[
 {k:1,s:"Small white spots on baby's nose. Name?",o:["Milia","Thrush","Acne","Infection"],e:"Step 1."},
 {k:2,s:"Hypoglycaemia risk in newborn?",o:["Diabetic mother","Term AGA baby","Breastfed","Girl"],e:"Step 2."},
 {k:3,s:"Purulent eye in a 10-day-old. Action?",o:["Same day (ophthalmia neonatorum)","Massage","Saline","Review in a week"],e:"Step 3."},
 {k:4,s:"Nappy rash with satellite lesions in creases. Treatment?",o:["Clotrimazole","Zinc only","Hydrocortisone alone","Antibiotics"],e:"Step 4."},
 {k:5,s:"Sticky eye from blocked tear duct. Advice?",o:["Massage; usually clears by 12 months","Antibiotics","Urgent referral","Surgery"],e:"Step 5."}
],
"ch-epilepsy":[
 {k:1,s:"Infant with clusters of jerks and loss of skills. Action?",o:["Urgent referral (infantile spasms)","Reassure","Colic","EEG routine"],e:"Step 1."},
 {k:2,s:"Morning jerks in a teenager. Likely?",o:["Juvenile myoclonic epilepsy","Rolandic","Absence","Tics"],e:"Step 2."},
 {k:3,s:"Normal EEG excludes epilepsy?",o:["No","Yes","Only in under 5s","Only after sleep"],e:"Step 3."},
 {k:4,s:"First afebrile seizure in a child. Referral?",o:["Specialist within 2 weeks","Routine","None","A&E only"],e:"Step 4."},
 {k:5,s:"Absence epilepsy first-line?",o:["Ethosuximide","Carbamazepine","Phenytoin","Gabapentin"],e:"Step 5."}
],
"ch-bhs":[
 {k:1,s:"Toddler cries, holds breath, goes blue and limp. Likely?",o:["Cyanotic breath-holding spell","Seizure","Cardiac","Choking"],e:"Step 1."},
 {k:2,s:"Pale limp collapse after a bumped head with brief jerks. Likely?",o:["Reflex anoxic seizure","Epilepsy","Concussion","Cardiac arrest"],e:"Step 2."},
 {k:3,s:"Breath-holding spells occur:",o:["Always triggered, never from sleep","During sleep","Spontaneously","In adults"],e:"Step 3."},
 {k:4,s:"Test to do?",o:["ECG","EEG","MRI","CT"],e:"Step 4."},
 {k:5,s:"Treatment if iron deficient?",o:["Iron","Antiepileptic","Nothing","Antihistamine"],e:"Step 5."}
],
"ch-tics":[
 {k:1,s:"Brief repetitive blinking with an urge, suppressible. Diagnosis?",o:["Tic","Seizure","Chorea","OCD"],e:"Step 1."},
 {k:2,s:"Tourette requires:",o:["Motor + vocal tics over 1 year","Coprolalia","Vocal only","1 month"],e:"Step 2."},
 {k:3,s:"Screen for:",o:["ADHD, OCD, anxiety","Diabetes","Asthma","Coeliac"],e:"Step 3."},
 {k:4,s:"First management?",o:["Reassure; CBIT if troublesome","Aripiprazole","Haloperidol","Ignore school"],e:"Step 4."},
 {k:5,s:"Child with tics and ADHD. Stimulants?",o:["Usually OK","Contraindicated","Make tics permanent","Never"],e:"Step 5."}
],
"ch-cp":[
 {k:1,s:"Cause of CP?",o:["Brain injury to the developing brain (e.g. HIE)","Genetic muscle disease","Spinal injury","Infection in adulthood"],e:"Step 1."},
 {k:2,s:"Early sign of CP?",o:["Hand preference before 1 year","Late teeth","Big head","Rash"],e:"Step 2."},
 {k:3,s:"Loss of skills in suspected CP. Meaning?",o:["Not CP: investigate","Typical CP","Normal","Behaviour"],e:"Step 3."},
 {k:4,s:"CP surveillance?",o:["Hip X-rays","Annual MRI","EEG","Echo"],e:"Step 4."},
 {k:5,s:"Baclofen risk?",o:["Withdrawal if stopped abruptly","Hypoglycaemia","Bleeding","None"],e:"Step 5."}
],
"ch-dmd":[
 {k:1,s:"4-year-old boy with late walking and frequent falls. Suspect?",o:["Duchenne","CP","Normal","Clumsiness"],e:"Step 1."},
 {k:2,s:"Sign?",o:["Gowers' sign","Babinski","Romberg","Kernig"],e:"Step 2."},
 {k:3,s:"Test?",o:["CK","TFT","EMG in GP","MRI"],e:"Step 3."},
 {k:4,s:"Duchenne inheritance. Test?",o:["Carrier testing for mother and sisters","Father","No one","Brothers only"],e:"Step 4."},
 {k:5,s:"Before steroids:",o:["Give live vaccines","Stop vaccines","Nothing","MRI"],e:"Step 5."}
],
"ch-autism":[
 {k:1,s:"Autism core features?",o:["Social communication differences + repetitive behaviours","Hyperactivity","Learning disability","Tics"],e:"Step 1."},
 {k:2,s:"18-month-old not pointing or responding to name. Action?",o:["Refer for assessment","Reassure","Wait until 3","M-CHAT diagnosis"],e:"Step 2."},
 {k:3,s:"First test for speech delay?",o:["Hearing test","EEG","MRI","Genetics"],e:"Step 3."},
 {k:4,s:"While awaiting assessment:",o:["Start support (SLT, school)","Wait for diagnosis","Nothing","Medication"],e:"Step 4."},
 {k:5,s:"Sleep problems in autism. Specialist option?",o:["Melatonin","Zopiclone","Promethazine","Diazepam"],e:"Step 5."}
],
"ch-adhd":[
 {k:1,s:"ADHD symptoms must be present before age:",o:["12","5","18","3"],e:"Step 1."},
 {k:2,s:"Differential for inattention?",o:["Hearing loss, OSA, absences","Asthma","Eczema","Constipation"],e:"Step 2."},
 {k:3,s:"Moderate ADHD symptoms. First?",o:["10 weeks watchful waiting or parent training","Methylphenidate","Refer for drugs","Nothing"],e:"Step 3."},
 {k:4,s:"Under 5 with ADHD. Drugs?",o:["Not without specialist","Methylphenidate","Atomoxetine","Melatonin"],e:"Step 4."},
 {k:5,s:"Monitoring on stimulants?",o:["Height, weight, pulse, BP","EEG","ECG weekly","LFT"],e:"Step 5."}
],
"ch-ld":[
 {k:1,s:"Learning disability differs from dyslexia because:",o:["Global reduced intellectual and adaptive function","It's reading only","It's temporary","It's behavioural"],e:"Step 1."},
 {k:2,s:"Common genetic cause of LD in boys?",o:["Fragile X","Turner","CF","Haemophilia"],e:"Step 2."},
 {k:3,s:"Child with global delay. Tests?",o:["Microarray, fragile X, thyroid, CK","MRI only","EEG","Nothing"],e:"Step 3."},
 {k:4,s:"Annual health checks from age:",o:["14","18","5","10"],e:"Step 4."},
 {k:5,s:"STOMP means:",o:["Review psychotropic medicines","Stop all medicines","Start antipsychotics","Screening test"],e:"Step 5."}
],
"ch-speech":[
 {k:1,s:"2-year-old with 15 words. Delayed?",o:["Yes (expect 50 words and 2-word phrases)","No","Only if a boy","Only if bilingual"],e:"Step 1."},
 {k:2,s:"Speech delay. First?",o:["Hearing test","SLT only","MRI","Wait"],e:"Step 2."},
 {k:3,s:"Speech delay with poor eye contact and no pointing. Consider?",o:["Autism","Glue ear only","Normal","Tongue tie"],e:"Step 3."},
 {k:4,s:"Refer to:",o:["Speech and language therapy","ENT","Neurology","Psychiatry"],e:"Step 4."},
 {k:5,s:"Bilingual family asks to stop home language. Advice?",o:["Keep the home language","Stop it","English only","Switch at school"],e:"Step 5."}
],
"ch-sleep":[
 {k:1,s:"Child with poor sleep and loud snoring. Consider?",o:["OSA","Behavioural only","ADHD","Normal"],e:"Step 1."},
 {k:2,s:"Toddler wakes and needs feeding back to sleep. Cause?",o:["Sleep associations","Hunger","Illness","Reflux"],e:"Step 2."},
 {k:3,s:"Bedtime resistance. Technique?",o:["Gradual retreat or controlled checking","Melatonin","Sedating antihistamine","Co-sleeping"],e:"Step 3."},
 {k:4,s:"Night terrors. Advice?",o:["Don't wake the child","Wake them","Melatonin","Diazepam"],e:"Step 4."},
 {k:5,s:"Melatonin for a child?",o:["Specialist only","GP first line","OTC","Never"],e:"Step 5."}
],
"ch-selfharm":[
 {k:1,s:"Strongest predictor of suicide in young people?",o:["Previous self-harm","Exam stress","Acne","Sport"],e:"Step 1."},
 {k:2,s:"How to ask about suicide?",o:["Directly about intent and plans","Avoid the subject","Only with parents","Questionnaire only"],e:"Step 2."},
 {k:3,s:"Teen took 8 paracetamol 2 hours ago, feels fine. Action?",o:["ED","Home","Level tomorrow","Charcoal at home"],e:"Step 3."},
 {k:4,s:"Risk assessment should use:",o:["Psychosocial assessment (not risk scores)","SAD PERSONS score","PHQ-9 only","Nothing"],e:"Step 4."},
 {k:5,s:"Prescribing for a self-harming teen?",o:["Small quantities; no TCAs or opioids","Large supply","Amitriptyline","Codeine"],e:"Step 5."}
],
"ch-ed":[
 {k:1,s:"Teen restricts food with fear of weight gain. Diagnosis?",o:["Anorexia nervosa","Bulimia","ARFID","Coeliac"],e:"Step 1."},
 {k:2,s:"Physical risk assessment includes:",o:["HR, lying/standing BP, temperature, SUSS test","Only BMI","Only weight","PHQ-9"],e:"Step 2."},
 {k:3,s:"Bloods/tests?",o:["ECG, potassium, phosphate, magnesium, glucose","Only FBC","CA125","None"],e:"Step 3."},
 {k:4,s:"HR 38 and fainting in a teen with anorexia. Action?",o:["Same-day admission","CEDS routine","Dietitian","Review in a week"],e:"Step 4."},
 {k:5,s:"First-line treatment for anorexia in teens?",o:["Family therapy (FT-AN)","SSRI alone","COCP","Olanzapine"],e:"Step 5."}
],
"ch-bully":[
 {k:1,s:"Bullying is:",o:["Repeated, intentional, power imbalance","A single argument","Normal","Only physical"],e:"Step 1."},
 {k:2,s:"Clue to bullying?",o:["School refusal and tummy aches","Good grades","Sleep well","More friends"],e:"Step 2."},
 {k:3,s:"Bullied teen. Must screen:",o:["Mood, self-harm, suicide","Asthma","Vision","BP"],e:"Step 3."},
 {k:4,s:"Cyberbullying advice?",o:["Keep evidence, block, report","Delete everything","Reply back","Ignore"],e:"Step 4."},
 {k:5,s:"Nude image of a teen shared online. Tool?",o:["Report Remove (and police)","Nothing","Delete phone","Contact school only"],e:"Step 5."}
],
"ch-substance":[
 {k:1,s:"Assessing a teen about drug use:",o:["See alone, HEADSSS, explain confidentiality","With parents always","Questionnaire only","Avoid"],e:"Step 1."},
 {k:2,s:"Teen with cyclical vomiting eased by hot showers. Suspect?",o:["Cannabis hyperemesis","Migraine","Gastroenteritis","Pregnancy"],e:"Step 2."},
 {k:3,s:"Teen with new phones, cash and missing school. Concern?",o:["Criminal exploitation","Normal","Bullying","Gambling only"],e:"Step 3."},
 {k:4,s:"Smoking teen. Offer?",o:["Stop-smoking support","Nothing","Vape","Varenicline under 18"],e:"Step 4."},
 {k:5,s:"Nitrous oxide user with numb legs. Treatment?",o:["Hydroxocobalamin","Folic acid","Thiamine","Steroids"],e:"Step 5."}
],
"ch-enuresis":[
 {k:1,s:"Child dry for a year now bedwetting. Type?",o:["Secondary enuresis","Primary","Normal","Daytime"],e:"Step 1."},
 {k:2,s:"Secondary enuresis. Consider?",o:["UTI, constipation, diabetes, stress, abuse","Normal","Genetic","Small bladder"],e:"Step 2."},
 {k:3,s:"Dipstick for bedwetting if:",o:["Recent onset or daytime symptoms","Always","Never","Only under 5"],e:"Step 3."},
 {k:4,s:"Bedwetting under 5. Action?",o:["Reassure","Alarm","Desmopressin","Refer"],e:"Step 4."},
 {k:5,s:"Motivated 8-year-old. First line?",o:["Enuresis alarm","Desmopressin","Oxybutynin","Fluid restriction"],e:"Step 5."}
],
"ch-daywet":[
 {k:1,s:"Daytime dryness usually by:",o:["3–4 years","2","6","8"],e:"Step 1."},
 {k:2,s:"Continuous dribbling in a girl. Consider?",o:["Ectopic ureter","OAB","UTI","Normal"],e:"Step 2."},
 {k:3,s:"Examine in daytime wetting:",o:["Spine and leg neurology","Ears","Chest","Eyes"],e:"Step 3."},
 {k:4,s:"First treatment?",o:["Treat constipation","Oxybutynin","Alarm","Desmopressin"],e:"Step 4."},
 {k:5,s:"No response at 3 months. Action?",o:["Continence service","Oxybutynin in GP","Wait","Surgery"],e:"Step 5."}
],
"ch-undesc":[
 {k:1,s:"Undescended testes often descend by:",o:["3 months","2 years","5 years","Never"],e:"Step 1."},
 {k:2,s:"Imaging for undescended testis?",o:["Not needed (no ultrasound)","Ultrasound","MRI","CT"],e:"Step 2."},
 {k:3,s:"Bilateral impalpable testes at birth. Action?",o:["Review within 24 h (DSD)","Wait 3 months","Reassure","Ultrasound"],e:"Step 3."},
 {k:4,s:"Still undescended at 3 months. Refer to be seen by:",o:["6 months","2 years","5 years","1 month"],e:"Step 4."},
 {k:5,s:"Orchidopexy by:",o:["12 months","5 years","Puberty","3 months"],e:"Step 5."}
],
"ch-foreskin":[
 {k:1,s:"4-year-old's foreskin won't retract, good stream. Advice?",o:["Normal: reassure","Circumcise","Steroid cream","Force retract"],e:"Step 1."},
 {k:2,s:"White scarred foreskin ring. Diagnosis?",o:["BXO (refer)","Normal","Thrush","Balanitis"],e:"Step 2."},
 {k:3,s:"Balanitis first?",o:["Saline bathing, hygiene","Circumcision","Steroids","Oral antibiotics always"],e:"Step 3."},
 {k:4,s:"Circumcision indications?",o:["BXO, recurrent balanitis or UTI","Non-retractile foreskin at 3","Hygiene","Ballooning"],e:"Step 4."},
 {k:5,s:"Infant hydrocele. Advice?",o:["Usually resolves by 1–2 years","Surgery now","Aspirate","Urgent"],e:"Step 5."}
],
"ch-hypospad":[
 {k:1,s:"Urethral opening on the underside with hooded foreskin. Diagnosis?",o:["Hypospadias","Epispadias","Phimosis","Normal"],e:"Step 1."},
 {k:2,s:"Hypospadias. Circumcision?",o:["No (foreskin used in repair)","Yes","Only if requested","Before repair"],e:"Step 2."},
 {k:3,s:"Ambiguous genitalia at birth. Action?",o:["Same day","Routine","Wait","Reassure"],e:"Step 3."},
 {k:4,s:"Asymptomatic labial adhesions in a 2-year-old. Action?",o:["Reassure","Separate manually","Surgery","Antibiotics"],e:"Step 4."},
 {k:5,s:"Symptomatic labial adhesions. Treatment?",o:["Topical oestrogen 2–6 weeks","Steroid","Surgery","Antifungal"],e:"Step 5."}
],
"ch-hsp":[
 {k:1,s:"6-year-old with purpura on buttocks, joint pain, abdominal pain after a cold. Diagnosis?",o:["HSP (IgA vasculitis)","ITP","Meningococcal","Leukaemia"],e:"Step 1."},
 {k:2,s:"Febrile and unwell with purpura. Treat as?",o:["Meningococcal first","HSP","ITP","Viral"],e:"Step 2."},
 {k:3,s:"Tests in HSP?",o:["FBC/film, BP, urine dipstick","CT","Echo","LP"],e:"Step 3."},
 {k:4,s:"Analgesia?",o:["Paracetamol (NSAIDs only if kidneys normal)","Ibuprofen always","Opioids","Aspirin"],e:"Step 4."},
 {k:5,s:"HSP follow-up?",o:["BP and urine for 6 months","None","1 week","Annual"],e:"Step 5."}
],
"ch-nephrotic":[
 {k:1,s:"3-year-old with puffy eyes treated for 'allergy', not improving. Consider?",o:["Nephrotic syndrome","Allergy","Conjunctivitis","Sinusitis"],e:"Step 1."},
 {k:2,s:"Nephrotic findings?",o:["Protein 3+, albumin under 25","Blood 3+","Low cholesterol","High BP only"],e:"Step 2."},
 {k:3,s:"Action?",o:["Same-day paediatrics","Routine","Diuretics in GP","Antihistamine"],e:"Step 3."},
 {k:4,s:"Treatment?",o:["Prednisolone 60 mg/m²","Furosemide","ACEi","Antibiotics"],e:"Step 4."},
 {k:5,s:"Relapse defined as:",o:["Dipstick 3+ for 3 days","Weight gain","Any protein","Puffy eyes once"],e:"Step 5."}
],
"ch-gn":[
 {k:1,s:"Cola-coloured urine, oedema, high BP. Type?",o:["Nephritic","Nephrotic","UTI","Stones"],e:"Step 1."},
 {k:2,s:"Haematuria 2 weeks after strep throat. Likely?",o:["Post-strep GN","IgA nephropathy","UTI","HSP"],e:"Step 2."},
 {k:3,s:"Red urine with negative dipstick. Cause?",o:["Pigment (beetroot, drugs)","Haematuria","Infection","Stones"],e:"Step 3."},
 {k:4,s:"Low C3 suggests:",o:["Post-strep GN","IgA","Alport","Nephrotic"],e:"Step 4."},
 {k:5,s:"PSGN: C3 normalises by:",o:["8 weeks","1 week","1 year","Never"],e:"Step 5."}
],
"ch-hus":[
 {k:1,s:"Bloody diarrhoea after a farm visit. Organism?",o:["STEC O157","Salmonella","Rotavirus","Norovirus"],e:"Step 1."},
 {k:2,s:"5 days later: pallor and reduced urine. Suspect?",o:["HUS","Dehydration","ITP","Leukaemia"],e:"Step 2."},
 {k:3,s:"Bloody diarrhoea in a child. Test?",o:["Stool for STEC","Nothing","Colonoscopy","CT"],e:"Step 3."},
 {k:4,s:"Suspected STEC. Avoid?",o:["Antibiotics, loperamide, NSAIDs","Fluids","Paracetamol","Rest"],e:"Step 4."},
 {k:5,s:"Under 5 with STEC. Nursery?",o:["Exclude until clearance","48 h after symptoms","No exclusion","1 week"],e:"Step 5."}
],
"ch-ddh":[
 {k:1,s:"DDH risk factor?",o:["Breech at 36+ weeks","Boy","Caesarean","Prematurity"],e:"Step 1."},
 {k:2,s:"Newborn hip tests?",o:["Barlow and Ortolani","Trendelenburg","Thomas","FABER"],e:"Step 2."},
 {k:3,s:"Breech baby with normal hip exam. Action?",o:["Hip ultrasound by 6 weeks","None","X-ray","Refer at 1 year"],e:"Step 3."},
 {k:4,s:"Over 4–6 months, imaging?",o:["X-ray","Ultrasound","MRI","None"],e:"Step 4."},
 {k:5,s:"DDH treatment under 6 months?",o:["Pavlik harness","Surgery","Plaster","Nothing"],e:"Step 5."}
],
"ch-osteomy":[
 {k:1,s:"Fever with point tenderness of distal femur. Suspect?",o:["Osteomyelitis","Growing pains","Sprain","Septic hip"],e:"Step 1."},
 {k:2,s:"Early X-ray in osteomyelitis is often:",o:["Normal","Diagnostic","Showing fracture","Periosteal reaction always"],e:"Step 2."},
 {k:3,s:"Suspected osteomyelitis. Action?",o:["Same-day referral","Oral antibiotics and wait","X-ray in a week","Analgesia"],e:"Step 3."},
 {k:4,s:"Organism to test in under 4s?",o:["Kingella (PCR)","Pseudomonas","Salmonella","TB"],e:"Step 4."},
 {k:5,s:"Antibiotic duration?",o:["About 3 weeks (IV then oral)","5 days","3 months","1 day"],e:"Step 5."}
],
"ch-jia":[
 {k:1,s:"JIA requires arthritis for:",o:["6+ weeks","1 week","6 months","1 day"],e:"Step 1."},
 {k:2,s:"Oligoarticular JIA in a young ANA-positive girl. Risk?",o:["Uveitis","Heart failure","Kidney failure","Diabetes"],e:"Step 2."},
 {k:3,s:"Blood tests in JIA?",o:["Supportive; FBC to exclude leukaemia","Diagnostic","Not needed","RF diagnostic"],e:"Step 3."},
 {k:4,s:"Suspected JIA. Referral?",o:["Urgent paediatric rheumatology","Routine","Physio","None"],e:"Step 4."},
 {k:5,s:"JIA DMARD?",o:["Methotrexate weekly + folic acid","Hydroxychloroquine","Gold","Prednisolone long term"],e:"Step 5."}
],
"ch-osgood":[
 {k:1,s:"12-year-old footballer with tibial tuberosity pain. Diagnosis?",o:["Osgood-Schlatter","Sever's","SUFE","Osteosarcoma"],e:"Step 1."},
 {k:2,s:"Bilateral leg pain at night, normal exam. Likely?",o:["Growing pains","JIA","Leukaemia","Fracture"],e:"Step 2."},
 {k:3,s:"Knee pain in a child. Always examine:",o:["The hip","The ankle","The spine only","The other knee only"],e:"Step 3."},
 {k:4,s:"Red flag?",o:["One-sided night pain waking","Pain after sport","Bilateral","Better with rubbing"],e:"Step 4."},
 {k:5,s:"Osgood management?",o:["Reassure, modify activity, ice","Surgery","Plaster","Steroid injection"],e:"Step 5."}
],
"ch-pulled":[
 {k:1,s:"2-year-old after being swung by the arms won't use the arm. Likely?",o:["Pulled elbow","Fracture","Shoulder dislocation","Septic arthritis"],e:"Step 1."},
 {k:2,s:"Arm position?",o:["Held by side, pronated","Flexed","Abducted","Swollen"],e:"Step 2."},
 {k:3,s:"X-ray needed if:",o:["Fall, swelling, or not using arm after reduction","Always","Never","Under 2"],e:"Step 3."},
 {k:4,s:"Reduction technique?",o:["Hyperpronation","Traction","Supination only","Splint"],e:"Step 4."},
 {k:5,s:"Prevention advice?",o:["Lift under the arms","Lift by hands","Sling","No advice"],e:"Step 5."}
],
"ch-fracture":[
 {k:1,s:"Bulge of the distal radius cortex. Name?",o:["Buckle fracture","Greenstick","Physeal","Displaced"],e:"Step 1."},
 {k:2,s:"Fracture assessment includes:",o:["Joints above and below, neurovascular check","Bloods","CT","Nothing"],e:"Step 2."},
 {k:3,s:"Buckle fracture treatment?",o:["Removable splint, no follow-up","Plaster 6 weeks","Surgery","Fracture clinic"],e:"Step 3."},
 {k:4,s:"Supracondylar fracture in a 6-year-old. Action?",o:["Emergency","Fracture clinic next week","Splint","Sling"],e:"Step 4."},
 {k:5,s:"Rib fracture in a 4-month-old. Action?",o:["Safeguarding (skeletal survey)","Analgesia","Strapping","Reassure"],e:"Step 5."}
],
"ch-variants":[
 {k:1,s:"Knock knees in a 5-year-old. Normal?",o:["Yes (2–7)","No","Only if symmetric and 10","Rickets"],e:"Step 1."},
 {k:2,s:"Red flag in leg variants?",o:["Asymmetry","Symmetry","Age-appropriate","Painless"],e:"Step 2."},
 {k:3,s:"Persistent toe walking. Consider?",o:["CP, Duchenne, autism","Normal","Flat feet","Rickets"],e:"Step 3."},
 {k:4,s:"Tall teen with long limbs and lens dislocation. Suspect?",o:["Marfan","EDS","Normal","Klinefelter"],e:"Step 4."},
 {k:5,s:"Flexible flat feet in a 4-year-old. Treatment?",o:["Reassure (no insoles)","Insoles","Special shoes","Surgery"],e:"Step 5."}
],
"ch-scoliosis":[
 {k:1,s:"Adolescent idiopathic scoliosis is usually:",o:["Painless","Painful","Neurological","Congenital"],e:"Step 1."},
 {k:2,s:"Screening test?",o:["Adams forward bend","Straight leg raise","Schober","Romberg"],e:"Step 2."},
 {k:3,s:"Check alongside scoliosis:",o:["Neurology, skin, leg lengths","Eyes","Heart","Hearing"],e:"Step 3."},
 {k:4,s:"Red flag in scoliosis?",o:["Pain or left thoracic curve","Right thoracic","Teen girl","Painless"],e:"Step 4."},
 {k:5,s:"Back pain in a teen gymnast. Consider?",o:["Spondylolysis","Scoliosis","Normal","Disc"],e:"Step 5."}
],
"ch-eczema":[
 {k:1,s:"Infant eczema site?",o:["Cheeks","Flexures only","Palms","Scalp only"],e:"Step 1."},
 {k:2,s:"Emollient amount for a child?",o:["250–500 g a week","50 g","1 kg a day","As little as possible"],e:"Step 2."},
 {k:3,s:"Moderate eczema on the body. Steroid?",o:["Moderate (clobetasone, Eumovate)","Potent on face","Hydrocortisone only","None"],e:"Step 3."},
 {k:4,s:"Frequent flares. Strategy?",o:["Weekend therapy","Daily potent","Stop steroids","Antibiotics"],e:"Step 4."},
 {k:5,s:"Painful punched-out erosions in eczema. Action?",o:["Same day, aciclovir","Flucloxacillin","More steroid","Emollient"],e:"Step 5."}
],
"ch-skininf":[
 {k:1,s:"Localised impetigo. First line?",o:["Hydrogen peroxide 1%","Oral flucloxacillin","Fusidic acid always","No treatment"],e:"Step 1."},
 {k:2,s:"Impetigo exclusion?",o:["Until crusted or 48 h after antibiotics","1 week","None","Until healed"],e:"Step 2."},
 {k:3,s:"Molluscum. Treatment?",o:["None needed","Cryotherapy","Antibiotics","Steroids"],e:"Step 3."},
 {k:4,s:"Head lice treatment only if:",o:["Live lice found","Itch","Nits","School letter"],e:"Step 4."},
 {k:5,s:"Scabies. Treatment?",o:["Permethrin, whole household, repeat at 7 days","Child only","Antihistamine","Steroid"],e:"Step 5."}
],
"ch-urt":[
 {k:1,s:"Wheals lasting under 24 h after a cold. Likely?",o:["Acute urticaria (viral)","Anaphylaxis","Chronic urticaria","Vasculitis"],e:"Step 1."},
 {k:2,s:"Urticaria with wheeze and hoarseness. Action?",o:["IM adrenaline","Antihistamine","Steroid cream","Review"],e:"Step 2."},
 {k:3,s:"Chronic spontaneous urticaria. Allergy tests?",o:["Not needed","Always","Food panel","Skin prick"],e:"Step 3."},
 {k:4,s:"Antihistamine for a 1-year-old?",o:["Cetirizine","Chlorphenamine routinely","Loratadine","Fexofenadine"],e:"Step 4."},
 {k:5,s:"Recurrent angioedema without hives. Test?",o:["C4 (hereditary angioedema)","IgE","Tryptase","FBC"],e:"Step 5."}
],
"ch-obesity":[
 {k:1,s:"Child BMI on 99th centile. Classification?",o:["Obese","Overweight","Normal","Severe only at 99.6"],e:"Step 1."},
 {k:2,s:"Obese child with acanthosis nigricans. Test?",o:["HbA1c","TFT only","Cortisol","Lipids only"],e:"Step 2."},
 {k:3,s:"Obese child with short stature. Consider?",o:["Endocrine cause","Normal","Diet","Genetic only"],e:"Step 3."},
 {k:4,s:"Approach?",o:["Family-based programme","Child-only diet","Medication","Surgery"],e:"Step 4."},
 {k:5,s:"Severe obesity with complications. Refer?",o:["Specialist service","Orlistat in GP","Bariatric","Nothing"],e:"Step 5."}
],
"ch-hypothy":[
 {k:1,s:"Congenital hypothyroidism signs?",o:["Prolonged jaundice, constipation, big tongue","Diarrhoea","Weight loss","Tremor"],e:"Step 1."},
 {k:2,s:"Screening?",o:["Blood spot TSH day 5","Cord blood","Heel prick at 6 weeks","None"],e:"Step 2."},
 {k:3,s:"Positive screen. Levothyroxine within:",o:["14 days","3 months","1 year","24 hours mandatory"],e:"Step 3."},
 {k:4,s:"Annual TFTs in:",o:["Down syndrome","Asthma","Eczema","Epilepsy"],e:"Step 4."},
 {k:5,s:"Levothyroxine not given with:",o:["Soya, iron or calcium","Water","Milk feed","Food"],e:"Step 5."}
],
"ch-cancer":[
 {k:1,s:"Pallor, bruising and bone pain. Suspect?",o:["Leukaemia","Growing pains","ITP","Viral"],e:"Step 1."},
 {k:2,s:"Petechiae with hepatosplenomegaly. Action?",o:["Same day/immediate","FBC in 2 weeks","Reassure","Antibiotics"],e:"Step 2."},
 {k:3,s:"Abdominal mass in a toddler. Referral within:",o:["48 hours","2 weeks","Routine","Same hour"],e:"Step 3."},
 {k:4,s:"White pupil. Action?",o:["Urgent ophthalmology","Optician","Reassure","Photo again"],e:"Step 4."},
 {k:5,s:"Fever during chemotherapy. Action?",o:["Immediate hospital","Antibiotics at home","Paracetamol","Review tomorrow"],e:"Step 5."}
],
"ch-anaemia":[
 {k:1,s:"Toddler drinking lots of cow's milk, pale. Likely?",o:["Iron deficiency","Leukaemia","Sickle","Thalassaemia"],e:"Step 1."},
 {k:2,s:"Microcytic with normal ferritin. Consider?",o:["Thalassaemia trait","Iron deficiency","Leukaemia","Lead"],e:"Step 2."},
 {k:3,s:"Iron treatment: continue for:",o:["3 months after normal","1 week","Until Hb normal","Lifelong"],e:"Step 3."},
 {k:4,s:"Sickle cell child care?",o:["Penicillin V, folic acid, vaccines","Iron","Nothing","Aspirin"],e:"Step 4."},
 {k:5,s:"Sickle cell child with fever 38.5. Action?",o:["Hospital","Paracetamol at home","Oral antibiotics","Review tomorrow"],e:"Step 5."}
],
"ch-bruising":[
 {k:1,s:"Bruise on a 3-month-old who can't roll. Concern?",o:["Yes: safeguarding","Normal","Rickets","Clumsy"],e:"Step 1."},
 {k:2,s:"Accidental bruises are usually on:",o:["Shins and bony fronts","Ears","Neck","Buttocks"],e:"Step 2."},
 {k:3,s:"Unexplained bruising. Tests?",o:["FBC, film, PT, APTT, fibrinogen","Nothing","X-ray","CT"],e:"Step 3."},
 {k:4,s:"Concerning bruising. Action?",o:["Safeguarding lead and social care","Wait","Reassure","Letter"],e:"Step 4."},
 {k:5,s:"Bleeding disorder found. Excludes abuse?",o:["No","Yes","Usually","Only if severe"],e:"Step 5."}
],
"ch-itp":[
 {k:1,s:"Well 5-year-old with petechiae after a cold. Likely?",o:["ITP","Leukaemia","HSP","Meningococcal"],e:"Step 1."},
 {k:2,s:"Petechiae with lymph nodes and pallor. Think?",o:["Leukaemia","ITP","Viral","HSP"],e:"Step 2."},
 {k:3,s:"Suspected ITP. Test?",o:["Same-day FBC and film","FBC in 2 weeks","Bone marrow","Nothing"],e:"Step 3."},
 {k:4,s:"ITP management mostly?",o:["Watch and wait","Steroids","IVIG","Splenectomy"],e:"Step 4."},
 {k:5,s:"Avoid in ITP?",o:["NSAIDs and aspirin","Paracetamol","Vaccines","School"],e:"Step 5."}
],
"ch-down":[
 {k:1,s:"Down syndrome by translocation. Next?",o:["Parental karyotype","Nothing","Repeat","MRI"],e:"Step 1."},
 {k:2,s:"Newborn with Down syndrome needs:",o:["Echo","EEG","MRI","Nothing"],e:"Step 2."},
 {k:3,s:"Annual test in Down syndrome?",o:["TFT","CA125","PSA","Ferritin"],e:"Step 3."},
 {k:4,s:"Child with Down syndrome, neck pain and weakness. Suspect?",o:["Atlantoaxial instability","Torticollis","Muscle strain","Normal"],e:"Step 4."},
 {k:5,s:"Annual vaccine?",o:["Flu","BCG","HPV","MMR"],e:"Step 5."}
],
"ch-genetic":[
 {k:1,s:"Short girl with delayed puberty. Suspect?",o:["Turner","Klinefelter","Fragile X","Normal"],e:"Step 1."},
 {k:2,s:"Boy with LD, autism, long face, large ears. Suspect?",o:["Fragile X","Down","Turner","Normal"],e:"Step 2."},
 {k:3,s:"Test for fragile X?",o:["FMR1 DNA test","Karyotype","Microarray only","Bloods"],e:"Step 3."},
 {k:4,s:"Turner surveillance?",o:["Echo, renal US, TFT","None","EEG","Spirometry"],e:"Step 4."},
 {k:5,s:"Klinefelter treatment?",o:["Testosterone","Oestrogen","GH","None"],e:"Step 5."}
],
"ch-murmur":[
 {k:1,s:"Soft systolic murmur, posture-dependent, well child. Likely?",o:["Innocent","VSD","AS","PDA"],e:"Step 1."},
 {k:2,s:"Red flag murmur feature?",o:["Diastolic","Soft","Short","Systolic"],e:"Step 2."},
 {k:3,s:"Infant sweating with feeds, fast breathing, big liver. Suspect?",o:["Heart failure","Reflux","Colic","Bronchiolitis"],e:"Step 3."},
 {k:4,s:"Day 4 baby goes blue and collapses. Action?",o:["999 (duct closing)","Oxygen at home","Review","Reflux"],e:"Step 4."},
 {k:5,s:"Endocarditis prophylaxis for dental work?",o:["Not routine","Always","Only VSD","Only ASD"],e:"Step 5."}
],
"ch-faint":[
 {k:1,s:"Faint after standing in assembly with warning dizziness. Likely?",o:["Vasovagal","Cardiac","Seizure","Hypoglycaemia"],e:"Step 1."},
 {k:2,s:"Red flag?",o:["Collapse during exercise or swimming","Warning symptoms","Hot room","Standing"],e:"Step 2."},
 {k:3,s:"Family history concern?",o:["Sudden death under 40","Old age death","Diabetes","Asthma"],e:"Step 3."},
 {k:4,s:"Test for all children with faint?",o:["12-lead ECG","EEG","Echo","CT"],e:"Step 4."},
 {k:5,s:"Red flags present. Advice until seen?",o:["No exercise or swimming alone","Normal activities","More fluids only","Nothing"],e:"Step 5."}
],
"ch-squint":[
 {k:1,s:"Intermittent squint at 6 weeks. Action?",o:["Normal under 3 months","Refer","Patch","Glasses"],e:"Step 1."},
 {k:2,s:"Wide nasal bridge, symmetrical light reflexes. Likely?",o:["Pseudosquint","True squint","Amblyopia","VI palsy"],e:"Step 2."},
 {k:3,s:"Squint exam includes:",o:["Corneal reflex, cover test, red reflex","Fundoscopy only","Visual fields","Tonometry"],e:"Step 3."},
 {k:4,s:"Sudden squint with headache. Action?",o:["Same day","Orthoptics","Reassure","Patch"],e:"Step 4."},
 {k:5,s:"Squint treatment?",o:["Glasses, patching or atropine, surgery","Nothing","Exercises only","Steroids"],e:"Step 5."}
],
"ch-abuse":[
 {k:1,s:"Commonest form of child maltreatment?",o:["Neglect","Physical","Sexual","Emotional"],e:"Step 1."},
 {k:2,s:"When you suspect abuse:",o:["Refer","Consider and wait","Ignore","Ask the parents first"],e:"Step 2."},
 {k:3,s:"Suspected abuse. Social care referral:",o:["Same day","Within a week","Next month","Only with consent"],e:"Step 3."},
 {k:4,s:"Child discloses abuse and asks for secrecy. Response?",o:["Don't promise secrecy","Promise","Tell parents","Ignore"],e:"Step 4."},
 {k:5,s:"Written referral after phone referral within:",o:["48 hours","1 week","1 month","Not needed"],e:"Step 5."}
],
"ch-wnb":[
 {k:1,s:"Term for children missing appointments?",o:["Was not brought","DNA","Defaulted","No-show"],e:"Step 1."},
 {k:2,s:"Child repeatedly not brought. Action?",o:["Don't automatically discharge","Discharge","Ignore","Letter only"],e:"Step 2."},
 {k:3,s:"Every WNB should be:",o:["Reviewed by a clinician","Filed","Ignored","Fined"],e:"Step 3."},
 {k:4,s:"WNB in a child on a protection plan. Action?",o:["Tell the social worker","Nothing","Letter","Discharge"],e:"Step 4."},
 {k:5,s:"Persistent WNB causing harm. Considered?",o:["Medical neglect","Normal","Choice","Admin issue"],e:"Step 5."}
],
"ch-cse":[
 {k:1,s:"15-year-old 'consents' to sex with a 25-year-old for gifts. Is it CSE?",o:["Yes","No","Only if violence","Only if under 13"],e:"Step 1."},
 {k:2,s:"County lines is a form of:",o:["Criminal exploitation","Bullying","Gang membership by choice","Normal"],e:"Step 2."},
 {k:3,s:"FGM disclosed by a 14-year-old. Who reports to police?",o:["The professional, personally, within 1 month","Safeguarding lead","School","Parents"],e:"Step 3."},
 {k:4,s:"Adult woman with FGM has daughters. Action?",o:["Check daughters (safeguarding)","Nothing","Police","Record only"],e:"Step 4."},
 {k:5,s:"Children's NRM referral needs consent?",o:["No","Yes","Parents' consent","Court"],e:"Step 5."}
],
"ch-pr":[
 {k:1,s:"Unmarried father on the birth certificate (2010). PR?",o:["Yes","No","Only with court","Only if living together"],e:"Step 1."},
 {k:2,s:"Grandmother bringing the child. PR?",o:["Only by court order","Yes automatically","Yes if carer","Yes if parent away"],e:"Step 2."},
 {k:3,s:"Consent from one PR holder:",o:["Usually enough","Never enough","Both always required","Court needed"],e:"Step 3."},
 {k:4,s:"Parents disagree on MMR. Resolution?",o:["Court","GP decides","Mother decides","Wait until 16"],e:"Step 4."},
 {k:5,s:"Emergency with no PR holder. Action?",o:["Treat in best interests","Wait","Refuse","Police"],e:"Step 5."}
],
"ch-teensh":[
 {k:1,s:"Most chlamydia in teens is:",o:["Asymptomatic","Painful","Visible","Rare"],e:"Step 1."},
 {k:2,s:"12-year-old asks for EC. Action?",o:["Safeguarding referral always","EC only","Confidential","Refuse"],e:"Step 2."},
 {k:3,s:"Most effective EC?",o:["Copper IUD","Levonorgestrel","Ulipristal","Combined pill"],e:"Step 3."},
 {k:4,s:"Pregnancy test after unprotected sex at:",o:["3 weeks","1 week","Next day","6 weeks"],e:"Step 4."},
 {k:5,s:"Chlamydia treatment?",o:["Doxycycline 7 days","Azithromycin 3 days","Amoxicillin","Ceftriaxone"],e:"Step 5."}
],
"ch-periods":[
 {k:1,s:"Irregular periods 1 year after menarche. Action?",o:["Normal: reassure","Investigate","COC","Refer"],e:"Step 1."},
 {k:2,s:"Heavy periods since menarche with nosebleeds. Consider?",o:["von Willebrand","Normal","PCOS","Fibroids"],e:"Step 2."},
 {k:3,s:"Heavy periods. Bloods?",o:["FBC, ferritin","TFT only","CA125","None"],e:"Step 3."},
 {k:4,s:"Period pain first line?",o:["NSAIDs (mefenamic acid, naproxen)","Codeine","COC first","Tramadol"],e:"Step 4."},
 {k:5,s:"No periods at 16 with breasts. Action?",o:["Refer","Wait","COC","Reassure"],e:"Step 5."}
],
"ch-gender":[
 {k:1,s:"Gender dysphoria means:",o:["Distress from gender incongruence","Mental illness","Sexuality","Phase"],e:"Step 1."},
 {k:2,s:"First approach?",o:["Listen, support, see alone","Refer immediately for hormones","Dismiss","Parents only"],e:"Step 2."},
 {k:3,s:"Assessment should include:",o:["Suicide and self-harm risk","Hormone levels","Karyotype","MRI"],e:"Step 3."},
 {k:4,s:"Referral to:",o:["Regional CYP Gender Service","Adult GIC","Endocrinology","Psychiatry only"],e:"Step 4."},
 {k:5,s:"Puberty blockers under 18?",o:["Only within the PATHWAYS trial","GP can prescribe","Freely available","Private only"],e:"Step 5."}
],
"ch-sids":[
 {k:1,s:"SIDS peak age?",o:["2–4 months","1 year","Newborn","6–12 months"],e:"Step 1."},
 {k:2,s:"Safe sleep advice?",o:["Back to sleep, feet to foot","Front","Side","Pillows"],e:"Step 2."},
 {k:3,s:"Never sleep with baby on:",o:["Sofa or armchair","Cot","Moses basket","Crib"],e:"Step 3."},
 {k:4,s:"Bed-sharing risky if parent:",o:["Smokes or has drunk alcohol","Breastfeeds","Is tired","Is young"],e:"Step 4."},
 {k:5,s:"Dummy advice?",o:["Once breastfeeding established","Never","From birth","Only at day"],e:"Step 5."}
],
"ch-rxkids":[
 {k:1,s:"Children's dose reference?",o:["BNFC","BNF adult","Google","Packet"],e:"Step 1."},
 {k:2,s:"Codeine is contraindicated under:",o:["12","5","18","2"],e:"Step 2."},
 {k:3,s:"Child pain first line?",o:["Paracetamol or ibuprofen","Codeine","Tramadol","Morphine"],e:"Step 3."},
 {k:4,s:"Fever management goal?",o:["Treat distress, not the number","Bring temperature to normal","Alternate antipyretics always","Tepid sponging"],e:"Step 4."},
 {k:5,s:"Liquid prescription should state:",o:["Dose in mg and mL with strength","Teaspoons","Drops","Just mg"],e:"Step 5."}
],
"ch-refugee":[
 {k:1,s:"GP registration for an asylum-seeking child requires:",o:["Nothing (no ID needed)","Passport","Address proof","Immigration status"],e:"Step 1."},
 {k:2,s:"Unaccompanied child health assessment within:",o:["20 working days","1 year","6 months","1 day"],e:"Step 2."},
 {k:3,s:"Unknown vaccine history. Treat as:",o:["Unimmunised: catch up","Fully immunised","Ignore","Blood tests first"],e:"Step 3."},
 {k:4,s:"Fever after travel from a malarial area. Test?",o:["Malaria","Nothing","Dengue only","Flu"],e:"Step 4."},
 {k:5,s:"Consultation communication?",o:["Professional interpreter","Child interprets","Family member","Google Translate"],e:"Step 5."}
],
"ch-palliative":[
 {k:1,s:"Palliative care for children starts:",o:["At diagnosis of a life-limiting condition","At end of life","When parents ask","At 18"],e:"Step 1."},
 {k:2,s:"Example life-limiting condition?",o:["Duchenne muscular dystrophy","Asthma","Eczema","Glue ear"],e:"Step 2."},
 {k:3,s:"Advance care plan should be shared with:",o:["OOH and ambulance","No one","School only","Parents only"],e:"Step 3."},
 {k:4,s:"Expected child death. Process?",o:["Verify, MCCD, child death review","Police","Coroner always","Nothing"],e:"Step 4."},
 {k:5,s:"Transition planning starts at:",o:["13–14","18","16","21"],e:"Step 5."}
],
"ch-epistaxis":[
 {k:1,s:"Commonest site of nosebleeds in children?",o:["Little's area","Posterior","Septum top","Turbinate"],e:"Step 1."},
 {k:2,s:"Red flag?",o:["Teen boy with one-sided obstruction and bleeding","Picking","Cold","Dry air"],e:"Step 2."},
 {k:3,s:"First aid?",o:["Lean forward, pinch 10–15 min","Lean back","Ice on neck","Tissue up nose"],e:"Step 3."},
 {k:4,s:"Recurrent nosebleeds. Treatment?",o:["Naseptin cream","Cautery first","Tranexamic acid","Nothing"],e:"Step 4."},
 {k:5,s:"Nosebleeds in an infant. Consider?",o:["Safeguarding","Normal","Dry air","Picking"],e:"Step 5."}
],
"ch-dental":[
 {k:1,s:"Check in every child:",o:["Dentist registration","Fluoride level","X-rays","Orthodontics"],e:"Step 1."},
 {k:2,s:"Toothpaste for a 2-year-old?",o:["Smear of 1,000+ ppm","Pea of 1,450","None","Adult amount"],e:"Step 2."},
 {k:3,s:"Prevent caries:",o:["No bedtime bottle, less sugar","More juice","Rinse after brushing","Night milk"],e:"Step 3."},
 {k:4,s:"Dental abscess, child well. Action?",o:["Urgent dentist","Antibiotics","Hospital","Nothing"],e:"Step 4."},
 {k:5,s:"Facial swelling with trismus. Action?",o:["Hospital","Dentist routine","Oral antibiotics","Analgesia"],e:"Step 5."}
],
"ch-htn":[
 {k:1,s:"Hypertension in children defined by:",o:["95th centile on 3 occasions","140/90","130/80","Any single high reading"],e:"Step 1."},
 {k:2,s:"Cuff size?",o:["80–100% of arm circumference","Adult","Small always","Any"],e:"Step 2."},
 {k:3,s:"Hypertension in a young child is usually:",o:["Secondary (renal, coarctation)","Primary","White coat","Obesity"],e:"Step 3."},
 {k:4,s:"Investigations include:",o:["Femoral pulses, urinalysis, U&E, renal US","Nothing","EEG","CT head"],e:"Step 4."},
 {k:5,s:"Child with high BP and headache with visual change. Action?",o:["Emergency","Recheck in a week","Amlodipine","ABPM"],e:"Step 5."}
],
"mh-dep":[
 {k:1,s:"Depression requires symptoms for at least:",o:["2 weeks","2 days","6 months","1 year"],e:"Step 1."},
 {k:2,s:"PHQ-9 of 18. Severity?",o:["More severe","Less severe","Normal","Minimal"],e:"Step 2."},
 {k:3,s:"Less severe depression first line?",o:["Guided self-help or group CBT","Sertraline","Mirtazapine","Admission"],e:"Step 3."},
 {k:4,s:"More severe depression. Offer?",o:["CBT/IPT plus antidepressant (e.g. sertraline)","Exercise alone","Benzodiazepine","Nothing"],e:"Step 4."},
 {k:5,s:"Antidepressant continue after remission for:",o:["At least 6 months","2 weeks","Lifelong","1 month"],e:"Step 5."}
],
"mh-antidep":[
 {k:1,s:"SSRI side effect in older people on diuretics?",o:["Hyponatraemia","Hyperkalaemia","Hypoglycaemia","Hypercalcaemia"],e:"Step 1/2."},
 {k:2,s:"Sertraline with tramadol. Risk?",o:["Serotonin syndrome","Hypotension","Bradycardia","Liver failure"],e:"Step 2."},
 {k:3,s:"No response to sertraline at 4 weeks. Next?",o:["Increase dose or switch","Stop","Add benzodiazepine","Wait 6 months"],e:"Step 3."},
 {k:4,s:"Clonus, fever and diarrhoea on SSRI + triptan. Action?",o:["Stop, emergency","Continue","Add propranolol","Paracetamol"],e:"Step 4."},
 {k:5,s:"Worst discontinuation symptoms?",o:["Paroxetine and venlafaxine","Fluoxetine","Sertraline","Mirtazapine"],e:"Step 5."}
],
"mh-selfharm":[
 {k:1,s:"Strongest predictor of suicide?",o:["Previous self-harm","Male gender","Unemployment","Age"],e:"Step 1."},
 {k:2,s:"Assessing suicide risk, ask about:",o:["Plans, means, hopelessness, protective factors","Only mood","Only past history","Nothing direct"],e:"Step 2."},
 {k:3,s:"Use a risk scale to predict suicide?",o:["No","Yes, SAD PERSONS","Yes, PHQ-9","Yes, GAD-7"],e:"Step 3."},
 {k:4,s:"Took 15 sertraline 3 hours ago, well. Action?",o:["ED","Home with review","Charcoal at home","Phone tomorrow"],e:"Step 4."},
 {k:5,s:"Prescribing for someone at risk?",o:["Small quantities; avoid TCAs","Large supply","Amitriptyline","Codeine"],e:"Step 5."}
],
"mh-anxiety":[
 {k:1,s:"Excessive worry for 8 months with tension and poor sleep. Diagnosis?",o:["GAD","Panic disorder","Depression","PTSD"],e:"Step 1."},
 {k:2,s:"Exclude before diagnosing anxiety:",o:["Thyroid, arrhythmia, caffeine","Diabetes only","Asthma","Gout"],e:"Step 2."},
 {k:3,s:"Mild GAD. First?",o:["Psychoeducation and guided self-help","Sertraline","Diazepam","Pregabalin"],e:"Step 3."},
 {k:4,s:"GAD, failed self-help. Drug?",o:["Sertraline","Diazepam","Propranolol long-term","Quetiapine"],e:"Step 4."},
 {k:5,s:"Benzodiazepines in panic disorder?",o:["Avoid","First line","Long term","As needed"],e:"Step 5."}
],
"mh-ocdptsd":[
 {k:1,s:"Intrusive thoughts with hand-washing rituals and insight. Diagnosis?",o:["OCD","Psychosis","GAD","PTSD"],e:"Step 1."},
 {k:2,s:"BDD carries high risk of:",o:["Suicide","Diabetes","Dementia","Epilepsy"],e:"Step 2."},
 {k:3,s:"OCD therapy?",o:["CBT with ERP","Psychodynamic","Counselling","EMDR"],e:"Step 3."},
 {k:4,s:"PTSD therapy?",o:["Trauma-focused CBT or EMDR","Debriefing","Benzodiazepine","Nothing"],e:"Step 4."},
 {k:5,s:"OCD drug?",o:["Sertraline or fluoxetine","Diazepam","Lithium","Haloperidol"],e:"Step 5."}
],
"mh-bipolar":[
 {k:1,s:"Mania requires:",o:["7+ days (or admission)","4 days","1 day","2 weeks"],e:"Step 1."},
 {k:2,s:"Manic patient on sertraline. Action?",o:["Stop antidepressant; urgent specialist","Increase","Continue","Add another"],e:"Step 2."},
 {k:3,s:"Lithium level timing?",o:["12 hours post-dose","Pre-dose morning only any time","2 hours post-dose","Random"],e:"Step 3."},
 {k:4,s:"On lithium with coarse tremor and diarrhoea. Action?",o:["Stop and same-day level","Propranolol","Loperamide","Continue"],e:"Step 4."},
 {k:5,s:"Raises lithium levels?",o:["NSAIDs","Paracetamol","Amoxicillin","Omeprazole"],e:"Step 5."}
],
"mh-psychosis":[
 {k:1,s:"Peak onset of schizophrenia?",o:["Late teens to 20s","50s","Childhood","70s"],e:"Step 1."},
 {k:2,s:"First psychosis. Exclude?",o:["Organic and drug causes","Nothing","Diabetes","Asthma"],e:"Step 2."},
 {k:3,s:"First-episode psychosis. Refer?",o:["Urgent EIP","Routine","CMHT next year","None"],e:"Step 3."},
 {k:4,s:"Before antipsychotic, baseline:",o:["Weight, BP, HbA1c, lipids, prolactin","Nothing","EEG","MRI"],e:"Step 4."},
 {k:5,s:"Clozapine, sore throat and fever. Test?",o:["Urgent FBC (neutropenia)","Throat swab","Nothing","Level"],e:"Step 5."}
],
"mh-ed":[
 {k:1,s:"Binge and purge with normal weight. Likely?",o:["Bulimia","Anorexia","BED","ARFID"],e:"Step 1."},
 {k:2,s:"Screening tool?",o:["SCOFF","AUDIT","PHQ-9","4AT"],e:"Step 2."},
 {k:3,s:"Risk assessment framework?",o:["MEED","CRB-65","Wells","NEWS2"],e:"Step 3."},
 {k:4,s:"Anorexia with HR 38 and syncope. Action?",o:["Same-day admission","Routine ED service","Dietitian","Review"],e:"Step 4."},
 {k:5,s:"Refeeding risk. Monitor?",o:["Phosphate","Calcium","Sodium only","Glucose only"],e:"Step 5."}
],
"mh-perinatal":[
 {k:1,s:"Tearful on day 4 postpartum, improving. Likely?",o:["Baby blues","Postnatal depression","Psychosis","Thyroiditis"],e:"Step 1."},
 {k:2,s:"Pregnant with bipolar. Referral?",o:["Perinatal mental health team","None","Routine","Psychiatry after birth"],e:"Step 2."},
 {k:3,s:"Screening at booking?",o:["Whooley questions","PHQ-15","AUDIT","4AT"],e:"Step 3."},
 {k:4,s:"Mild postnatal depression?",o:["Guided self-help or fast-track CBT","Admission","Lithium","Nothing"],e:"Step 4."},
 {k:5,s:"Antidepressant while breastfeeding?",o:["Sertraline","Fluoxetine first","Lithium","Doxepin"],e:"Step 5."}
],
"mh-pd":[
 {k:1,s:"Personality disorders start:",o:["In adolescence","After 50","After trauma at any age","In childhood only"],e:"Step 1."},
 {k:2,s:"BPD feature?",o:["Fear of abandonment and emotional instability","Hallucinations","Grandiosity","Memory loss"],e:"Step 2."},
 {k:3,s:"At each crisis:",o:["Assess risk","Increase drugs","Discharge","Ignore"],e:"Step 3."},
 {k:4,s:"GP approach?",o:["Consistent clinician, scheduled reviews","Many clinicians","Avoid","Only crises"],e:"Step 4."},
 {k:5,s:"BPD treatment?",o:["DBT or MBT","Antipsychotics long term","Benzodiazepines","Lithium"],e:"Step 5."}
],
"mh-insomnia":[
 {k:1,s:"Insomnia for 5 months. Classification?",o:["Long-term","Short-term","Acute","Normal"],e:"Step 1."},
 {k:2,s:"First assessment?",o:["Sleep diary 2 weeks","Zopiclone trial","Polysomnography","EEG"],e:"Step 2."},
 {k:3,s:"First-line treatment for long-term insomnia?",o:["CBT-I","Zopiclone","Melatonin","Diazepam"],e:"Step 3."},
 {k:4,s:"Hypnotic duration if used?",o:["3–7 days","4 weeks","3 months","Long term"],e:"Step 4."},
 {k:5,s:"Stopping long-term hypnotic?",o:["Taper gradually","Stop abruptly","Switch to diazepam always","Never"],e:"Step 5."}
],
"mh-mha":[
 {k:1,s:"Person lacks capacity for a physical illness decision. Framework?",o:["MCA","MHA","Children Act","Care Act"],e:"Step 1."},
 {k:2,s:"Section for treatment up to 6 months?",o:["s3","s2","s4","s136"],e:"Step 2."},
 {k:3,s:"Emergency section needing one doctor?",o:["s4","s2","s3","s5(4)"],e:"Step 3."},
 {k:4,s:"GP's role in MHA assessment?",o:["Request, give information, may be second doctor","Approved Mental Health Professional","Sign alone","None"],e:"Step 4."},
 {k:5,s:"Can a person with capacity be detained under MHA?",o:["Yes","No","Only children","Only with consent"],e:"Step 5."}
],
"mh-cyp":[
 {k:1,s:"Depression in teens may present as:",o:["Irritability","Euphoria","Weight gain only","Fever"],e:"Step 1."},
 {k:2,s:"Assessing a teenager:",o:["See alone, HEADSSS, ask about self-harm","With parents only","Questionnaire only","Avoid"],e:"Step 2."},
 {k:3,s:"Mild depression in a teen. First?",o:["Watchful waiting 2 weeks then digital/group CBT","Fluoxetine","CAMHS urgent","Admission"],e:"Step 3."},
 {k:4,s:"Teen self-harmed with suicidal intent. Action?",o:["Urgent CAMHS or ED","Routine","School","Nothing"],e:"Step 4."},
 {k:5,s:"Antidepressant in teens?",o:["Fluoxetine via specialist with therapy","Sertraline in GP","Venlafaxine","None ever"],e:"Step 5."}
],
"mh-somatic":[
 {k:1,s:"Persistent symptoms without structural disease. Are they real?",o:["Yes","No","Faked","Psychosis"],e:"Step 1."},
 {k:2,s:"Feigning for external gain is:",o:["Malingering","Factitious","Somatic","Dissociative"],e:"Step 2."},
 {k:3,s:"Investigation approach?",o:["Proportionate, once","Repeated","None","Every visit"],e:"Step 3."},
 {k:4,s:"Management?",o:["Positive explanation, one GP, scheduled reviews","Multiple referrals","Opioids","Discharge"],e:"Step 4."},
 {k:5,s:"Health anxiety therapy?",o:["CBT","Benzodiazepines","Antipsychotics","Reassurance repeatedly"],e:"Step 5."}
],
"mh-grief":[
 {k:1,s:"Widow hears her husband's voice at night. Normal?",o:["Yes, common in grief","Psychosis","Dementia","Delirium"],e:"Step 1."},
 {k:2,s:"Prolonged grief disorder is over:",o:["6 months and impairing","2 weeks","1 month","5 years"],e:"Step 2."},
 {k:3,s:"Bereaved patient. Screen?",o:["Depression, suicide, PTSD","Diabetes","Thyroid","Nothing"],e:"Step 3."},
 {k:4,s:"Support?",o:["Cruse; grief-focused therapy if prolonged","Debriefing","Benzodiazepines","Admission"],e:"Step 4."},
 {k:5,s:"Antidepressants for normal grief?",o:["No","Yes","Short term","Always"],e:"Step 5."}
],
"mh-assess":[
 {k:1,s:"MSE includes:",o:["Appearance, mood, thought, perception, cognition, insight","Bloods","BP","ECG"],e:"Step 1."},
 {k:2,s:"Visual hallucinations suggest:",o:["Organic cause","Schizophrenia","Depression","OCD"],e:"Step 2."},
 {k:3,s:"Drug causing mood change in a child with asthma?",o:["Montelukast","Salbutamol","Beclometasone","Prednisolone 1 day"],e:"Step 3."},
 {k:4,s:"First psychosis tests include:",o:["Drug screen","CT always","EEG always","Nothing"],e:"Step 4."},
 {k:5,s:"ECT is used for:",o:["Severe life-threatening depression","Anxiety","OCD","Mild depression"],e:"Step 5."}
],
"mh-da":[
 {k:1,s:"Coercive control is:",o:["A form of domestic abuse","Normal relationship","Only physical","Not a crime"],e:"Step 1."},
 {k:2,s:"Asking about abuse should be:",o:["Alone, with a professional interpreter","With partner","Via family","By letter"],e:"Step 2."},
 {k:3,s:"DASH score 15. Action?",o:["MARAC referral","Leaflet","Nothing","Police only"],e:"Step 3."},
 {k:4,s:"Immediate danger. Action?",o:["999","IDVA referral","Letter","Next appointment"],e:"Step 4."},
 {k:5,s:"Documenting abuse:",o:["Carefully, protect records","Leave out","Share with partner","Summary only"],e:"Step 5."}
],
"sb-smoking":[
 {k:1,s:"Very Brief Advice:",o:["Ask, Advise, Act","Ask, Assess, Arrange","Warn","Ignore"],e:"Step 1."},
 {k:2,s:"Most effective approach?",o:["Stop-smoking service: support + medication","Willpower","Leaflet","Nicotine gum alone"],e:"Step 2."},
 {k:3,s:"Varenicline start:",o:["1–2 weeks before quit date","On quit date","After quitting","1 month after"],e:"Step 3."},
 {k:4,s:"Avoid bupropion in:",o:["Seizure risk","Asthma","Hypertension","Diabetes"],e:"Step 4."},
 {k:5,s:"Patient on clozapine stops smoking. Effect?",o:["Clozapine levels rise","Fall","No change","Seizures from low levels"],e:"Step 5."}
],
"sb-alcohol":[
 {k:1,s:"AUDIT score suggesting dependence?",o:["20+","8+","5+","40"],e:"Step 1."},
 {k:2,s:"Bloods in heavy drinkers?",o:["LFT, GGT, MCV","PSA","TFT","Lipids only"],e:"Step 2."},
 {k:3,s:"Harmful drinker not dependent. Action?",o:["Brief intervention","Detox","Acamprosate","Nothing"],e:"Step 3."},
 {k:4,s:"Detox with history of DTs. Setting?",o:["Inpatient","Community","Home alone","None"],e:"Step 4."},
 {k:5,s:"Relapse prevention drug?",o:["Acamprosate or naltrexone","Chlordiazepoxide","Thiamine","Diazepam"],e:"Step 5."}
],
"sb-drugs":[
 {k:1,s:"Pinpoint pupils and slow breathing. Suspect?",o:["Opioid overdose","Cocaine","Alcohol","Cannabis"],e:"Step 1."},
 {k:2,s:"For people who inject drugs, offer:",o:["BBV tests and hepatitis B vaccine","Nothing","PSA","CT"],e:"Step 2."},
 {k:3,s:"Opioid substitution?",o:["Methadone or buprenorphine","Tramadol","Codeine","Diazepam"],e:"Step 3."},
 {k:4,s:"Everyone at risk of opioid overdose should have:",o:["Take-home naloxone","Flumazenil","Diazepam","Nothing"],e:"Step 4."},
 {k:5,s:"Methadone risk?",o:["QT prolongation","Hypertension","Hypoglycaemia","Bradycardia only"],e:"Step 5."}
],
"sb-depmeds":[
 {k:1,s:"Dependence-forming drug?",o:["Pregabalin","Paracetamol","Amoxicillin","Metformin"],e:"Step 1."},
 {k:2,s:"Review of long-term opioid includes:",o:["Morphine-equivalent dose","Nothing","Only pain","Only refill"],e:"Step 2."},
 {k:3,s:"Opioids for chronic primary pain?",o:["No","Yes","Low dose","Only weak"],e:"Step 3."},
 {k:4,s:"Reducing several dependence drugs?",o:["One at a time, gradually","All at once","Stop abruptly","Never"],e:"Step 4."},
 {k:5,s:"Benzodiazepine maximum duration?",o:["2–4 weeks","3 months","1 year","Indefinite"],e:"Step 5."}
],
"sb-families":[
 {k:1,s:"Dual diagnosis increases:",o:["Suicide risk","Life expectancy","Recovery","Nothing"],e:"Step 1."},
 {k:2,s:"Assessment includes:",o:["AUDIT, drug history, BBVs, LFTs, mood","Only urine","Nothing","CT"],e:"Step 2."},
 {k:3,s:"Parent with drug use and children at home at risk. Action?",o:["Safeguarding referral","Nothing","Letter","Wait"],e:"Step 3."},
 {k:4,s:"Pregnant on methadone. Advice?",o:["Continue OST; specialist","Stop","Taper fast","Switch to heroin"],e:"Step 4."},
 {k:5,s:"Chemsex drug?",o:["GHB","Paracetamol","Caffeine","Alcohol"],e:"Step 5."}
],
"sb-gambling":[
 {k:1,s:"Sign of problem gambling?",o:["Chasing losses","Winning","Occasional lottery","Bingo"],e:"Step 1."},
 {k:2,s:"Screening tool?",o:["PGSI","AUDIT","SCOFF","PHQ-9"],e:"Step 2."},
 {k:3,s:"New gambling on ropinirole. Action?",o:["Review drug (impulse control)","Increase","Ignore","Add SSRI"],e:"Step 3."},
 {k:4,s:"Treatment?",o:["CBT; NHS gambling clinic","Naltrexone licensed","Nothing","Antipsychotic"],e:"Step 4."},
 {k:5,s:"Licensed medicine for gambling?",o:["None","Naltrexone","Acamprosate","Lithium"],e:"Step 5."}
],
"sb-club":[
 {k:1,s:"Cocaine chest pain. Avoid?",o:["Beta-blockers","Aspirin","GTN","Benzodiazepines"],e:"Step 1."},
 {k:2,s:"GHB risk?",o:["Coma and severe withdrawal","Hypertension","Bladder damage","Hyperthermia only"],e:"Step 2."},
 {k:3,s:"Ketamine causes:",o:["Bladder damage","B12 myelopathy","Psychosis only","Liver failure"],e:"Step 3."},
 {k:4,s:"Anabolic steroids affect:",o:["Fertility and haematocrit","Bladder","Bones","Eyes"],e:"Step 4."},
 {k:5,s:"Opioid overdose at a party. Action?",o:["999 and naloxone","Coffee","Cold shower","Sleep it off"],e:"Step 5."}
],
"uc-sepsis":[
 {k:1,s:"Infection with abnormal obs. Ask:",o:["Could this be sepsis?","Viral?","Allergy?","Anxiety?"],e:"Step 1."},
 {k:2,s:"High-risk sepsis sign?",o:["RR 25+ or new confusion","Temperature 37.8","HR 95","Cough"],e:"Step 2."},
 {k:3,s:"Score to use?",o:["NEWS2","CRB-65","Wells","FeverPAIN"],e:"Step 3."},
 {k:4,s:"High risk, transfer over 1 h. Action?",o:["Antibiotics before transfer","Wait","Oral antibiotics","Paracetamol"],e:"Step 4."},
 {k:5,s:"Low risk sepsis. Action?",o:["Safety-net","Admit","IV antibiotics","Nothing"],e:"Step 5."}
],
"uc-chestpain":[
 {k:1,s:"Tearing chest pain to back with arm BP difference. Suspect?",o:["Aortic dissection","ACS","PE","Pneumothorax"],e:"Step 1."},
 {k:2,s:"Normal ECG excludes ACS?",o:["No","Yes","Only if young","Only if pain gone"],e:"Step 2."},
 {k:3,s:"Ongoing chest pain with ST elevation. Action?",o:["999 + aspirin 300 mg","Troponin","GTN and review","Clopidogrel"],e:"Step 3."},
 {k:4,s:"Chest pain 2 days ago, now pain-free. Action?",o:["Same-day hospital","Primary care troponin","Routine","Reassure"],e:"Step 4."},
 {k:5,s:"Troponin in primary care for recent pain?",o:["No","Yes","Only if pain-free","Only ECG normal"],e:"Step 5."}
],
"uc-stroke":[
 {k:1,s:"TIA definition?",o:["Complete resolution","Symptoms over 24 h","Any headache","Partial resolution"],e:"Step 1."},
 {k:2,s:"Always check in suspected stroke:",o:["Capillary glucose","Cholesterol","TFT","HbA1c"],e:"Step 2."},
 {k:3,s:"Symptoms ongoing. Action?",o:["999","Aspirin","GP review","TIA clinic"],e:"Step 3."},
 {k:4,s:"TIA 2 days ago. Action?",o:["Aspirin 300 mg; specialist within 24 h","Routine","ABCD2","Nothing"],e:"Step 4."},
 {k:5,s:"TIA on warfarin. Action?",o:["Urgent admission","Aspirin","Routine","Stop warfarin"],e:"Step 5."}
],
"uc-headache":[
 {k:1,s:"Sudden headache peaking in seconds. Suspect?",o:["SAH","Migraine","Cluster","Tension"],e:"Step 1."},
 {k:2,s:"Several family members with headache in winter. Suspect?",o:["Carbon monoxide","Flu","Migraine","Stress"],e:"Step 2."},
 {k:3,s:"Examine:",o:["Fundi, BP, temperature, neuro","Ears only","Abdomen","Nothing"],e:"Step 3."},
 {k:4,s:"Fever and rash with headache. Action?",o:["Benzylpenicillin + 999","Oral antibiotics","Paracetamol","Review"],e:"Step 4."},
 {k:5,s:"GCA treatment timing?",o:["Same day","After biopsy","Next week","After ESR"],e:"Step 5."}
],
"uc-collapse":[
 {k:1,s:"Collapse with lateral tongue bite and confusion. Likely?",o:["Seizure","Vasovagal","Cardiac","Hypoglycaemia"],e:"Step 1."},
 {k:2,s:"Cardiac red flag?",o:["Exertional collapse","Prodrome","Hot room","Standing"],e:"Step 2."},
 {k:3,s:"Every blackout needs:",o:["12-lead ECG","EEG","CT","MRI"],e:"Step 3."},
 {k:4,s:"Cardiac red flags. Specialist within:",o:["24 hours","2 weeks","3 months","Routine"],e:"Step 4."},
 {k:5,s:"Seizure lasting 6 minutes. Action?",o:["Buccal midazolam + 999","Wait","Oral diazepam","Recovery only"],e:"Step 5."}
],
"uc-abdomen":[
 {k:1,s:"Colicky pain, vomiting, distension, no flatus. Suspect?",o:["Bowel obstruction","Gastroenteritis","IBS","Gallstones"],e:"Step 1."},
 {k:2,s:"Woman of childbearing age with abdominal pain. Test?",o:["Pregnancy test","CA125","FIT","LFT"],e:"Step 2."},
 {k:3,s:"70-year-old with back pain, hypotension, pulsatile mass. Action?",o:["999 (AAA)","Analgesia","Ultrasound routine","Review"],e:"Step 3."},
 {k:4,s:"Peritonitis signs. Action?",o:["Same-day surgical admission","Antibiotics","Review tomorrow","Laxatives"],e:"Step 4."},
 {k:5,s:"Renal colic analgesia?",o:["NSAID (diclofenac)","Morphine first","Paracetamol only","Buscopan"],e:"Step 5."}
],
"uc-headinj":[
 {k:1,s:"Lucid interval after head injury. Suspect?",o:["Extradural haematoma","Concussion","Chronic subdural","Migraine"],e:"Step 1."},
 {k:2,s:"Refer to ED if:",o:["More than one vomit","Mild headache","Bruise","Cried"],e:"Step 2."},
 {k:3,s:"Head injury on anticoagulant. Action?",o:["ED","Home","Review","Stop anticoagulant"],e:"Step 3."},
 {k:4,s:"GCS 11 after head injury. Action?",o:["999","ED by car","Observe","Review tomorrow"],e:"Step 4."},
 {k:5,s:"Discharge requires:",o:["Written advice, adult for 24 h","Nothing","CT","Sleep"],e:"Step 5."}
],
"uc-injury":[
 {k:1,s:"Fall on outstretched hand, snuffbox tenderness, normal X-ray. Action?",o:["Immobilise; fracture clinic","Reassure","Sling","Physio"],e:"Steps 1, 4."},
 {k:2,s:"When is an ankle X-ray needed?",o:["Ottawa rules positive","Swelling only","Bruising","Always"],e:"Step 2."},
 {k:3,s:"Tight swollen calf after tibial fracture, pain on passive stretch. Suspect?",o:["Compartment syndrome","DVT","Cellulitis","Sprain"],e:"Step 3."},
 {k:4,s:"Positive Simmonds' test. Diagnosis?",o:["Achilles rupture","Ankle sprain","Plantar fasciitis","Calf strain"],e:"Steps 1, 4."},
 {k:5,s:"Child with knee pain. Always:",o:["Examine the hip","X-ray knee","MRI","Splint"],e:"Step 5."}
],
"uc-wounds":[
 {k:1,s:"White painless burn. Depth?",o:["Full thickness","Superficial","Partial","Epidermal"],e:"Step 1."},
 {k:2,s:"Refer burns in children if over:",o:["2% TBSA","10%","5%","20%"],e:"Step 2."},
 {k:3,s:"Burn first aid?",o:["Cool running water 20 minutes","Ice","Butter","Cream"],e:"Step 3."},
 {k:4,s:"Cat bite breaking skin. Antibiotic?",o:["Co-amoxiclav 3 days","None","Flucloxacillin","Penicillin V"],e:"Step 4."},
 {k:5,s:"Tetanus-prone wound, unknown vaccination. Action?",o:["Vaccine ± immunoglobulin","Nothing","Antibiotics","Wait"],e:"Step 5."}
],
"uc-poison":[
 {k:1,s:"Hot, dry, flushed, dilated pupils, confused. Toxidrome?",o:["Anticholinergic","Opioid","Cholinergic","Sedative"],e:"Step 1."},
 {k:2,s:"Overdose history includes:",o:["What, how much, when, intent","Only what","Only when","Nothing"],e:"Step 2."},
 {k:3,s:"Clinician poisons resource?",o:["TOXBASE","BNF","Google","NICE CKS"],e:"Step 3."},
 {k:4,s:"CO poisoning first aid?",o:["Remove from source, 100% oxygen","Water","Charcoal","Rest at home"],e:"Step 4."},
 {k:5,s:"Paracetamol antidote?",o:["Acetylcysteine","Naloxone","Flumazenil","Atropine"],e:"Step 5."}
],
"uc-metabolic":[
 {k:1,s:"Confused patient. Check first?",o:["Glucose","Sodium","Calcium","TFT"],e:"Step 1."},
 {k:2,s:"DKA criteria?",o:["Ketones 3+, acidosis","Glucose 30+","Osmolality 320","Lactate"],e:"Step 2."},
 {k:3,s:"Addison's patient vomiting. Action?",o:["Hydrocortisone 100 mg IM","Oral steroid","Fluids","Wait"],e:"Step 3."},
 {k:4,s:"On SGLT2i, unwell, glucose 9, ketones 4. Action?",o:["Admit (euglycaemic DKA)","Home","Insulin at home","Repeat tomorrow"],e:"Step 4."},
 {k:5,s:"Frail person with sulfonylurea hypo. Consider?",o:["Admission (prolonged hypo)","Home","Glucagon and leave","Nothing"],e:"Step 5."}
],
"uc-dvt":[
 {k:1,s:"Swollen calf after a ruptured Baker's cyst. Mimic of?",o:["DVT","Cellulitis","Gout","Fracture"],e:"Step 1."},
 {k:2,s:"Wells 3. Next?",o:["Ultrasound within 4 h","D-dimer","Reassure","CT"],e:"Step 2."},
 {k:3,s:"Likely DVT, negative scan, positive D-dimer. Next?",o:["Repeat scan at 6–8 days","Discharge","Treat","CT"],e:"Step 3."},
 {k:4,s:"Provoked DVT treatment duration?",o:["3 months","6 weeks","Lifelong","1 year"],e:"Step 4."},
 {k:5,s:"Cold, pale, pulseless leg in AF. Action?",o:["999 (acute limb ischaemia)","Ultrasound routine","Aspirin","Review"],e:"Step 5."}
],
"uc-resus":[
 {k:1,s:"Adult CPR ratio?",o:["30:2","15:2","5:1","3:1"],e:"Step 1."},
 {k:2,s:"Child arrest. First?",o:["5 rescue breaths","Compressions","AED","Call"],e:"Step 2."},
 {k:3,s:"Adrenaline for anaphylaxis in an adult?",o:["500 micrograms IM","1 mg IV","300 micrograms SC","150 micrograms IM"],e:"Step 3."},
 {k:4,s:"Choking adult, ineffective cough. Action?",o:["5 back blows then 5 abdominal thrusts","Water","Finger sweep","Wait"],e:"Step 4."},
 {k:5,s:"Pale, bradycardic after injection, no rash. Likely?",o:["Vasovagal","Anaphylaxis","MI","Stroke"],e:"Step 5."}
],
"uc-palp":[
 {k:1,s:"Sudden regular fast palpitations. Likely?",o:["SVT","AF","Ectopics","VT always"],e:"Step 1."},
 {k:2,s:"Bradycardia on donepezil. Cause?",o:["Drug","Normal","Thyroid","Heart block always"],e:"Step 2."},
 {k:3,s:"Palpitations workup?",o:["ECG, TFT, U&E, FBC, glucose","Echo only","Nothing","CT"],e:"Step 3."},
 {k:4,s:"AF with chest pain and hypotension. Action?",o:["999","Rate control at home","Anticoagulate","Review"],e:"Step 4."},
 {k:5,s:"Complete heart block. Action?",o:["Urgent pacing","Beta-blocker","Digoxin","Routine"],e:"Step 5."}
],
"uc-env":[
 {k:1,s:"Temperature 41°C with confusion. Diagnosis?",o:["Heatstroke","Heat exhaustion","Sepsis only","Normal"],e:"Step 1."},
 {k:2,s:"At risk of heat illness?",o:["Elderly on diuretics","Young athlete only","Nobody","Children over 10"],e:"Step 2."},
 {k:3,s:"Heatstroke. Action?",o:["999 and rapid cooling","Paracetamol","Rest","Oral fluids only"],e:"Step 3."},
 {k:4,s:"Drowning resuscitation. First?",o:["5 rescue breaths","Compressions","AED","Abdominal thrusts"],e:"Step 4."},
 {k:5,s:"Headaches better away from home. Suspect?",o:["Carbon monoxide","Migraine","Sinusitis","Stress"],e:"Step 5."}
],
"uc-confusion":[
 {k:1,s:"Acute fluctuating confusion. Ask carers:",o:["Is this different from usual?","Any allergies?","Diet?","Sleep?"],e:"Step 1."},
 {k:2,s:"4AT score 5. Means?",o:["Possible delirium","Normal","Dementia","Depression"],e:"Step 2."},
 {k:3,s:"Delirium cause to check?",o:["Urinary retention","Height","Eye colour","Allergy"],e:"Step 3."},
 {k:4,s:"Delirium first management?",o:["Non-drug measures","Haloperidol","Benzodiazepine","Restraint"],e:"Step 4."},
 {k:5,s:"Patient with capacity refuses admission. Action?",o:["Respect and plan","Section","Admit","Sedate"],e:"Step 5."}
],
"uc-remote":[
 {k:1,s:"Remote red flag?",o:["Can't speak in full sentences","Mild cough","Sore throat","Runny nose"],e:"Step 1."},
 {k:2,s:"Confused patient: point-of-care test?",o:["Glucose","Troponin","D-dimer","CRP"],e:"Step 2."},
 {k:3,s:"D-dimer only after:",o:["Wells score","Symptoms","Patient request","Anything"],e:"Step 3."},
 {k:4,s:"Anaphylaxis after injection. Treatment?",o:["IM adrenaline","Antihistamine","Steroid","Salbutamol"],e:"Step 4."},
 {k:5,s:"Unexpected death. Action?",o:["Police and coroner","MCCD","Nothing","Funeral director"],e:"Step 5."}
],
"gi-dyspepsia":[
 {k:1,s:"Drug causing dyspepsia?",o:["NSAIDs","Paracetamol","Metformin","Levothyroxine"],e:"Step 1."},
 {k:2,s:"Dysphagia. Action?",o:["Urgent endoscopy","PPI trial","H. pylori test","Reassure"],e:"Step 2."},
 {k:3,s:"Dyspepsia first?",o:["Lifestyle advice","Endoscopy","Surgery","Nothing"],e:"Step 3."},
 {k:4,s:"Before H. pylori test, stop PPI for:",o:["2 weeks","2 days","2 months","Not needed"],e:"Step 4."},
 {k:5,s:"H. pylori eradication?",o:["PPI + amoxicillin + clarithromycin/metronidazole 7 days","PPI alone","Amoxicillin alone","14 days metronidazole"],e:"Step 5."}
],
"gi-crc":[
 {k:1,s:"Colorectal cancer symptom?",o:["Change in bowel habit","Heartburn","Dysphagia","Jaundice"],e:"Step 1."},
 {k:2,s:"FIT result 15. Action?",o:["Suspected cancer pathway","Repeat","Reassure","Colonoscopy routine"],e:"Step 2."},
 {k:3,s:"Rectal mass, FIT negative. Action?",o:["Refer regardless","Reassure","Repeat FIT","Wait"],e:"Step 3."},
 {k:4,s:"Negative FIT, ongoing concern. Action?",o:["Safety-net and reassess","Discharge","Ignore","Repeat FIT monthly"],e:"Step 4."},
 {k:5,s:"Bowel screening?",o:["FIT every 2 years 50–74","Colonoscopy at 60","Annual FOBT","None"],e:"Step 5."}
],
"gi-ibs":[
 {k:1,s:"IBS requires symptoms for:",o:["6+ months","2 weeks","1 year","3 years"],e:"Step 1."},
 {k:2,s:"Red flag?",o:["Age 60+ with change in habit","Bloating","Mucus","Urgency"],e:"Step 2."},
 {k:3,s:"Test in IBS with diarrhoea?",o:["Calprotectin and coeliac serology","Colonoscopy","CT","Nothing"],e:"Step 3."},
 {k:4,s:"Fibre advice?",o:["Oats, linseed (adjust)","Bran","Wholegrain","High fibre always"],e:"Step 4."},
 {k:5,s:"Avoid laxative in IBS?",o:["Lactulose","Macrogol","Ispaghula","Senna"],e:"Step 5."}
],
"gi-ibd":[
 {k:1,s:"Bloody diarrhoea with tenesmus. Likely?",o:["UC","Crohn's","IBS","Coeliac"],e:"Step 1."},
 {k:2,s:"Extra-intestinal IBD feature?",o:["Uveitis","Alopecia","Gout","Hearing loss"],e:"Step 2."},
 {k:3,s:"Raised calprotectin. Next?",o:["Refer gastroenterology","Reassure","Repeat in a year","Antibiotics"],e:"Step 3."},
 {k:4,s:"6 bloody stools a day with fever and tachycardia. Action?",o:["Admit (severe flare)","Mesalazine increase","Steroids at home","Loperamide"],e:"Step 4."},
 {k:5,s:"Before azathioprine, check:",o:["TPMT","G6PD","HLA","DPYD"],e:"Step 5."}
],
"gi-coeliac":[
 {k:1,s:"Coeliac association?",o:["Type 1 diabetes","Asthma","Gout","COPD"],e:"Step 2."},
 {k:2,s:"Itchy blistering rash on elbows. Suggests?",o:["Dermatitis herpetiformis","Eczema","Psoriasis","Scabies"],e:"Step 2."},
 {k:3,s:"Before coeliac serology:",o:["Eat gluten 6 weeks","Stop gluten","Fast","Nothing"],e:"Step 3."},
 {k:4,s:"Positive tTG in an adult. Next?",o:["Duodenal biopsy","Start GF diet","Repeat","Reassure"],e:"Step 4."},
 {k:5,s:"Coeliac follow-up?",o:["Annual review, dietitian","None","5-yearly","Only if symptoms"],e:"Step 5."}
],
"gi-lft":[
 {k:1,s:"Isolated raised bilirubin, normal enzymes. Likely?",o:["Gilbert's","Hepatitis","Cirrhosis","Gallstones"],e:"Step 1."},
 {k:2,s:"Drug causing cholestasis?",o:["Co-amoxiclav","Amoxicillin","Paracetamol therapeutic","Metformin"],e:"Step 2."},
 {k:3,s:"Persistently raised ALT. Next?",o:["Liver screen and ultrasound","Biopsy","Repeat in a year","Ignore"],e:"Step 3."},
 {k:4,s:"MASLD with FIB-4 1.8. Next?",o:["ELF test","Reassure","Biopsy","Hepatology"],e:"Step 4."},
 {k:5,s:"Refer if:",o:["Advanced fibrosis","Mild ALT once","Gilbert's","Fatty liver low risk"],e:"Step 5."}
],
"gi-cirrhosis":[
 {k:1,s:"Sign of chronic liver disease?",o:["Spider naevi","Clubbing only","Koilonychia","Splinter haemorrhages"],e:"Step 1."},
 {k:2,s:"Cirrhosis with new ascites. Action?",o:["Same-day hospital","Spironolactone at home","Review","Diet"],e:"Step 2."},
 {k:3,s:"Cirrhosis test?",o:["Elastography or ELF","CT","Biopsy always","Nothing"],e:"Step 3."},
 {k:4,s:"HCC surveillance?",o:["6-monthly ultrasound ± AFP","Annual CT","None","MRI 5-yearly"],e:"Step 4."},
 {k:5,s:"Upper GI bleed risk score?",o:["Glasgow-Blatchford","Wells","CRB-65","FRAX"],e:"Step 5."}
],
"gi-gastroenteritis":[
 {k:1,s:"Bloody diarrhoea after travel. Likely?",o:["Bacterial","Viral","IBS","Norovirus"],e:"Step 1."},
 {k:2,s:"Stool sample if:",o:["Blood or travel","Any diarrhoea","1 day","Vomiting only"],e:"Step 2."},
 {k:3,s:"On ramipril with diarrhoea. Advice?",o:["Sick-day rules: pause","Continue","Increase","Add loperamide"],e:"Step 3."},
 {k:4,s:"Return to work after D&V:",o:["48 h after last episode","Immediately","1 week","24 h"],e:"Step 4."},
 {k:5,s:"C. diff treatment?",o:["Oral vancomycin","Metronidazole IV","Loperamide","Ciprofloxacin"],e:"Step 5."}
],
"gi-constipation":[
 {k:1,s:"Drug causing constipation?",o:["Opioids","Metformin","Ramipril","Sertraline"],e:"Step 1."},
 {k:2,s:"Constipation red flag?",o:["Weight loss and anaemia","Hard stools","Straining","Bloating"],e:"Step 2."},
 {k:3,s:"Laxative order?",o:["Bulk-forming, then osmotic, then stimulant","Stimulant first","Enema first","Lactulose only"],e:"Step 3."},
 {k:4,s:"Anal fissure treatment?",o:["GTN or diltiazem ointment","Surgery","Steroid cream","Antibiotics"],e:"Step 4."},
 {k:5,s:"Perianal abscess. Action?",o:["Same-day drainage","Antibiotics","Sitz baths","Review"],e:"Step 5."}
],
"gi-liverspec":[
 {k:1,s:"Arthritis, diabetes, bronze skin. Test?",o:["Transferrin saturation + ferritin","ANA","AMA","IgG"],e:"Step 1."},
 {k:2,s:"Middle-aged woman, itch, raised ALP. Test?",o:["AMA (PBC)","ANA","HBsAg","Ferritin"],e:"Step 2."},
 {k:3,s:"Young person with liver disease and tremor. Suspect?",o:["Wilson's","Gilbert's","PBC","Haemochromatosis"],e:"Step 3."},
 {k:4,s:"PBC treatment?",o:["Ursodeoxycholic acid","Steroids","Venesection","Penicillamine"],e:"Step 4."},
 {k:5,s:"Gilbert's management?",o:["Reassure","Refer","Steroids","Liver biopsy"],e:"Step 5."}
],
"gi-biliary":[
 {k:1,s:"RUQ pain with fever and Murphy's sign. Diagnosis?",o:["Cholecystitis","Biliary colic","Hepatitis","Pancreatitis"],e:"Step 1."},
 {k:2,s:"Gallstone imaging?",o:["Ultrasound","CT","MRI","X-ray"],e:"Step 2."},
 {k:3,s:"Jaundice, fever and rigors. Action?",o:["Admit (cholangitis)","Antibiotics at home","Ultrasound routine","Review"],e:"Step 3."},
 {k:4,s:"Well patient with mild diverticulitis. Antibiotics?",o:["Not routinely","Co-amoxiclav always","IV","Metronidazole"],e:"Step 4."},
 {k:5,s:"Femoral hernia. Referral?",o:["Urgent","Routine","None","Truss"],e:"Step 5."}
],
"gi-dysphagia":[
 {k:1,s:"Dysphagia to solids then liquids with weight loss. Suspect?",o:["Cancer","Achalasia","Globus","Pouch"],e:"Step 1."},
 {k:2,s:"Regurgitation and halitosis in an older man. Suspect?",o:["Pharyngeal pouch","Achalasia","Cancer","GORD"],e:"Step 2."},
 {k:3,s:"Dysphagia. Endoscopy within:",o:["2 weeks","6 weeks","3 months","Routine"],e:"Step 3."},
 {k:4,s:"Malnutrition screening tool?",o:["MUST","AUDIT","FRAX","Wells"],e:"Step 4."},
 {k:5,s:"Refeeding risk. Check before:",o:["Phosphate, K, Mg","Calcium only","Sodium only","Nothing"],e:"Step 5."}
],
"gi-children":[
 {k:1,s:"Reflux in infants resolves by:",o:["1 year","3 months","5 years","Never"],e:"Step 1."},
 {k:2,s:"9-month-old with redcurrant stool and colic. Suspect?",o:["Intussusception","Pyloric stenosis","Colic","CMPA"],e:"Step 2."},
 {k:3,s:"Red flag?",o:["Bilious vomit","Posseting","Hiccups","Burping"],e:"Step 3."},
 {k:4,s:"Normal reflux. Action?",o:["Reassure","PPI","Thickener","Refer"],e:"Step 4."},
 {k:5,s:"CMPA formula?",o:["Extensively hydrolysed","Soya","Goat","Lactose-free"],e:"Step 5."}
],
"gi-chronicdiarr":[
 {k:1,s:"Chronic diarrhoea is over:",o:["4 weeks","1 week","6 months","3 days"],e:"Step 1."},
 {k:2,s:"First-line bloods?",o:["FBC, ferritin, CRP, coeliac, TFT","CA125","PSA","Nothing"],e:"Step 2."},
 {k:3,s:"Test for bile acid diarrhoea?",o:["SeHCAT","Elastase","Calprotectin","FIT"],e:"Step 3."},
 {k:4,s:"60+ with weight loss and new diabetes. Action?",o:["CT pancreas","HbA1c repeat","Metformin","Diet"],e:"Step 4."},
 {k:5,s:"Drug causing diarrhoea?",o:["Metformin","Codeine","Iron","Verapamil"],e:"Step 5."}
],
"gi-drugstoma":[
 {k:1,s:"NSAID with SSRI. Risk?",o:["GI bleed (add PPI or avoid)","None","Hypertension","Hypoglycaemia"],e:"Step 1."},
 {k:2,s:"High-output ileostomy with dizziness. Check?",o:["U&E and Mg","Glucose","TFT","Calcium"],e:"Step 2."},
 {k:3,s:"Symptoms after sugary meals post-gastrectomy. Name?",o:["Dumping","Reflux","IBS","Hypo only"],e:"Step 3."},
 {k:4,s:"Dislodged PEG tube. Action?",o:["Urgent replacement (tract closes)","Next week","Ignore","Dress the site"],e:"Step 4."},
 {k:5,s:"Faecal incontinence first?",o:["Rectal exam; treat constipation overflow","Surgery","Loperamide","Pads only"],e:"Step 5."}
],
"in-fever5":[
 {k:1,s:"2-month-old with temperature 38.1. Risk?",o:["Red (high risk)","Amber","Green","Normal"],e:"Step 1."},
 {k:2,s:"Red feature?",o:["Weak high-pitched cry","Runny nose","Cough","Feeding normally"],e:"Step 2."},
 {k:3,s:"Amber feature?",o:["Fever 5+ days","Normal activity","Pink","Moist mucosa"],e:"Step 3."},
 {k:4,s:"Fever with no source. Test?",o:["Urine","CXR","Bloods","Nothing"],e:"Step 4."},
 {k:5,s:"Red features. Action?",o:["Same-day paediatrics","Safety-net","Paracetamol","Antibiotics at home"],e:"Step 5."}
],
"in-rashes":[
 {k:1,s:"Fever, cough, conjunctivitis, then rash from behind ears. Diagnosis?",o:["Measles","Rubella","Roseola","Scarlet fever"],e:"Step 1."},
 {k:2,s:"Slapped cheek rash. Diagnosis?",o:["Parvovirus B19","Measles","Scarlet fever","Rubella"],e:"Step 2."},
 {k:3,s:"Pregnant contact of measles. Action?",o:["Check immunity, manage per UKHSA","Nothing","Vaccine","Antibiotics"],e:"Step 3."},
 {k:4,s:"Chickenpox exclusion?",o:["Until all crusted","48 h","1 week","None"],e:"Step 4."},
 {k:5,s:"Avoid in chickenpox?",o:["NSAIDs","Paracetamol","Calamine","Fluids"],e:"Step 5."}
],
"in-skin":[
 {k:1,s:"Bilateral red legs. Likely cellulitis?",o:["No (usually not)","Yes","Always","Only in diabetes"],e:"Step 1."},
 {k:2,s:"Cellulitis severity classification?",o:["Eron","CRB-65","Wells","Centor"],e:"Step 2."},
 {k:3,s:"Cellulitis first line?",o:["Flucloxacillin 5–7 days","Amoxicillin","Ciprofloxacin","Doxycycline first"],e:"Step 3."},
 {k:4,s:"Localised impetigo?",o:["Hydrogen peroxide 1%","Flucloxacillin","Fusidic acid always","Nothing"],e:"Step 4."},
 {k:5,s:"Shingles in a 55-year-old, day 2. Treatment?",o:["Aciclovir","No treatment","Steroids","Antibiotics"],e:"Step 5."}
],
"in-imms":[
 {k:1,s:"Vaccine at 16 weeks?",o:["6-in-1, PCV","MMR","Rotavirus","MenB"],e:"Step 1."},
 {k:2,s:"Vaccine at 14?",o:["Td/IPV, MenACWY","HPV","MMR","BCG"],e:"Step 2."},
 {k:3,s:"Live vaccine?",o:["Rotavirus","6-in-1","PCV","MenB"],e:"Step 3."},
 {k:4,s:"Egg allergy and MMR?",o:["Not a contraindication","Contraindication","Hospital only","Delay"],e:"Step 4."},
 {k:5,s:"Rotavirus first dose by:",o:["15 weeks","24 weeks","1 year","8 weeks only"],e:"Step 5."}
],
"in-travel":[
 {k:1,s:"Fever 3 months after visiting Nigeria. Think?",o:["Malaria","Flu","Dengue only","Typhoid only"],e:"Step 1."},
 {k:2,s:"Malaria test?",o:["Same-day films + RDT","IgG","Stool","None"],e:"Step 2."},
 {k:3,s:"Fever, retro-orbital pain, low platelets after Thailand. Suspect?",o:["Dengue","Malaria","Typhoid","Flu"],e:"Step 3."},
 {k:4,s:"Malaria prevention ABCD includes:",o:["Chemoprophylaxis","Diet","Doctor visit","Dressing"],e:"Step 4."},
 {k:5,s:"Free NHS travel vaccine?",o:["Hepatitis A","Rabies","Yellow fever","Japanese encephalitis"],e:"Step 5."}
],
"in-bbv":[
 {k:1,s:"Blood-borne hepatitis?",o:["B and C","A and E","A only","E only"],e:"Step 1."},
 {k:2,s:"Who to test for BBVs?",o:["People who inject drugs","Everyone yearly","Children only","Over 70s"],e:"Step 2."},
 {k:3,s:"HBsAg positive for 8 months. Means?",o:["Chronic hepatitis B","Immune","Vaccinated","Acute"],e:"Step 3."},
 {k:4,s:"Hep C antibody positive. Next?",o:["RNA test","Treat","Reassure","Liver biopsy"],e:"Step 4."},
 {k:5,s:"Needlestick first step?",o:["Bleed and wash","Suck wound","Wait","Bleach"],e:"Step 5."}
],
"in-immunosupp":[
 {k:1,s:"Asplenia risk from:",o:["Encapsulated bacteria","TB","PCP","Fungi"],e:"Step 1."},
 {k:2,s:"Fever after chemo. Action?",o:["Hospital now","FBC first","Oral antibiotics","Paracetamol"],e:"Step 2."},
 {k:3,s:"Sore throat on carbimazole. Action?",o:["Same-day FBC","Throat swab","Antibiotics","Continue"],e:"Step 3."},
 {k:4,s:"Asplenia management?",o:["Vaccines, lifelong penicillin V, alert card","Nothing","Annual CT","Steroids"],e:"Step 4."},
 {k:5,s:"On prednisolone 40 mg for 2 weeks. Live vaccine?",o:["Avoid","Fine","Half dose","Only MMR"],e:"Step 5."}
],
"in-notify":[
 {k:1,s:"Notifiable disease?",o:["Scarlet fever","Chickenpox","HIV","Lyme"],e:"Step 1."},
 {k:2,s:"Not notifiable?",o:["C. diff","Measles","Pertussis","Mumps"],e:"Step 2."},
 {k:3,s:"When to notify?",o:["On clinical suspicion","After lab confirmation","After treatment","Never"],e:"Step 3."},
 {k:4,s:"Care home with D&V outbreak. Likely?",o:["Norovirus","C. diff","Salmonella","Rotavirus"],e:"Step 4."},
 {k:5,s:"Antimicrobial stewardship?",o:["No or back-up antibiotics for self-limiting infections","Long courses","Broad spectrum","Antibiotics for colds"],e:"Step 5."}
],
"in-worms":[
 {k:1,s:"Night perianal itch in a child. Treatment?",o:["Mebendazole for household + hygiene","Child only","Antifungal","Steroid"],e:"Step 1."},
 {k:2,s:"Eosinophilia before steroids. Exclude?",o:["Strongyloides","TB","Malaria","Hep B"],e:"Step 2."},
 {k:3,s:"History in zoonoses should include:",o:["Animals, occupation, water, travel","Diet only","Allergies","Family history"],e:"Step 3."},
 {k:4,s:"Calf pain, red eyes, jaundice after rat-infested water. Suspect?",o:["Leptospirosis","Hepatitis A","Malaria","Lyme"],e:"Step 4."},
 {k:5,s:"Unpasteurised dairy with fever. Suspect?",o:["Brucellosis","Toxoplasmosis","Q fever","Leptospirosis"],e:"Step 5."}
],
"in-serious":[
 {k:1,s:"Fever with behaviour change. Suspect?",o:["Encephalitis","Meningitis only","Delirium","Flu"],e:"Step 1."},
 {k:2,s:"Hot swollen joint. Before antibiotics?",o:["Aspirate","CRP only","X-ray only","Nothing"],e:"Step 2."},
 {k:3,s:"IVDU with fever and new murmur. Suspect?",o:["Endocarditis","Pneumonia","Flu","Cellulitis"],e:"Step 3."},
 {k:4,s:"Pain out of proportion with spreading erythema. Suspect?",o:["Necrotising fasciitis","Cellulitis","DVT","Gout"],e:"Step 4."},
 {k:5,s:"Most serious infections need:",o:["Same-day admission","Oral antibiotics","Review","Swab"],e:"Step 5."}
],
"in-bites":[
 {k:1,s:"Highest infection risk bite?",o:["Cat","Dog","Human","Hamster"],e:"Step 1."},
 {k:2,s:"High-risk site?",o:["Hand","Thigh","Back","Shoulder"],e:"Step 2."},
 {k:3,s:"Dog bite, skin broken, bleeding. Antibiotics?",o:["Yes","No","Only if infected","Only if face"],e:"Step 3."},
 {k:4,s:"Prophylaxis?",o:["Co-amoxiclav 3 days","Flucloxacillin 7 days","Amoxicillin","None"],e:"Step 4."},
 {k:5,s:"Puncture wound closure?",o:["Don't close","Suture","Glue","Steri-strips"],e:"Step 5."}
],
"in-tb":[
 {k:1,s:"TB risk?",o:["Biologic therapy","Asthma","Diabetes only","Gout"],e:"Step 1."},
 {k:2,s:"TB symptom?",o:["Cough over 3 weeks with night sweats","Acute wheeze","Runny nose","Diarrhoea"],e:"Step 2."},
 {k:3,s:"Sputum samples?",o:["3 (one early morning)","1","5","None"],e:"Step 3."},
 {k:4,s:"Active TB treatment?",o:["2 months RIPE + 4 months RI","6 months isoniazid","3 months RI","1 month"],e:"Step 4."},
 {k:5,s:"Latent TB with normal CXR. Treatment?",o:["3 months RI","RIPE","None","Steroids"],e:"Step 5."}
],
"in-hiv":[
 {k:1,s:"Seroconversion timing?",o:["2–6 weeks","2 days","6 months","2 years"],e:"Step 1."},
 {k:2,s:"Indicator condition?",o:["Oral candida","Asthma","Gout","Eczema"],e:"Step 2."},
 {k:3,s:"CD4 under 200 prophylaxis?",o:["Co-trimoxazole","Aciclovir","Fluconazole","Amoxicillin"],e:"Step 3."},
 {k:4,s:"Who starts ART?",o:["Everyone diagnosed","Only CD4 under 350","Only symptomatic","Nobody"],e:"Step 4."},
 {k:5,s:"GP and ART?",o:["Never stop or change; check interactions","Adjust doses","Stop if side effects","Switch regimens"],e:"Step 5."}
],
"in-lyme":[
 {k:1,s:"Lyme risk?",o:["Tick exposure in woodland","Beach","Swimming pool","Cats"],e:"Step 1."},
 {k:2,s:"Erythema migrans appears after:",o:["3–30 days","1 hour","6 months","1 year"],e:"Step 2."},
 {k:3,s:"Erythema migrans. Test?",o:["None needed: treat","ELISA","Immunoblot","PCR"],e:"Step 3."},
 {k:4,s:"Treatment?",o:["Doxycycline 21 days","Amoxicillin 5 days","Penicillin V","Ceftriaxone"],e:"Step 4."},
 {k:5,s:"Later complication?",o:["Facial palsy or heart block","Hepatitis","Pneumonia","Diabetes"],e:"Step 5."}
],
"in-tests":[
 {k:1,s:"Test detecting the immune response?",o:["Serology (IgM/IgG)","Culture","PCR","Microscopy"],e:"Step 1."},
 {k:2,s:"IgM positive means:",o:["Recent infection","Past infection","Immune","Vaccinated"],e:"Step 2."},
 {k:3,s:"When to test?",o:["When it changes management","Always","Never","Patient request"],e:"Step 3."},
 {k:4,s:"Urine dipstick for UTI in a catheterised patient?",o:["No","Yes","Only nitrites","Only leucocytes"],e:"Step 4."},
 {k:5,s:"Viral swabs go in:",o:["Viral transport medium","Charcoal","Dry tube","Blood bottle"],e:"Step 5."}
],
"rs-acuteasthma":[
 {k:1,s:"PEF 45%, can't finish sentences. Severity?",o:["Acute severe","Moderate","Life-threatening","Mild"],e:"Step 1."},
 {k:2,s:"Life-threatening sign?",o:["Silent chest","RR 26","HR 115","PEF 60%"],e:"Step 2."},
 {k:3,s:"First treatment?",o:["Salbutamol via spacer up to 10 puffs","Oral steroid only","Antibiotics","Montelukast"],e:"Step 3."},
 {k:4,s:"Steroid for adult asthma attack?",o:["Prednisolone 40–50 mg 5 days","2 days","10 mg","Inhaled only"],e:"Step 4."},
 {k:5,s:"After an attack, review within:",o:["2 working days","2 weeks","Annual review","1 month"],e:"Step 5."}
],
"rs-copdex":[
 {k:1,s:"COPD exacerbation features?",o:["More breathless, more purulent sputum","Chest pain","Fever only","Wheeze only"],e:"Step 1."},
 {k:2,s:"Sign of hypercapnia?",o:["Flap and bounding pulse","Cyanosis only","Wheeze","Cough"],e:"Step 2."},
 {k:3,s:"Admit if:",o:["Confusion or sats under 90%","Mild breathlessness","Productive cough","Wheeze"],e:"Step 3."},
 {k:4,s:"Home treatment?",o:["Prednisolone 30 mg 5 days ± antibiotic","IV antibiotics","Oxygen at home","Nothing"],e:"Step 4."},
 {k:5,s:"Oxygen target with hypercapnia risk?",o:["88–92%","94–98%","100%","85%"],e:"Step 5."}
],
"rs-pneumonia":[
 {k:1,s:"Acute bronchitis, well. Antibiotics?",o:["No","Yes","Back-up always","Amoxicillin 5 days"],e:"Step 1."},
 {k:2,s:"Pneumonia sign?",o:["Focal crackles","Normal chest","Wheeze only","Runny nose"],e:"Step 2."},
 {k:3,s:"CRB-65 of 3. Action?",o:["Urgent admission","Home","Consider hospital","Review"],e:"Step 3."},
 {k:4,s:"Home pneumonia treatment?",o:["Amoxicillin 5 days","Clarithromycin 14 days","Co-amoxiclav IV","None"],e:"Step 4."},
 {k:5,s:"Notifiable atypical pneumonia?",o:["Legionella","Mycoplasma","Pneumococcus","Staph"],e:"Step 5."}
],
"rs-lungca":[
 {k:1,s:"Lung cancer symptom?",o:["Haemoptysis","Diarrhoea","Rash","Headache"],e:"Step 1."},
 {k:2,s:"Pancoast tumour sign?",o:["Horner's syndrome","Clubbing","Wheeze","Stridor"],e:"Step 2."},
 {k:3,s:"45-year-old with haemoptysis. Action?",o:["Suspected cancer referral","CXR routine","Antibiotics","Reassure"],e:"Step 3."},
 {k:4,s:"Ex-smoker aged 50 with persistent cough. Action?",o:["CXR within 2 weeks","Wait","Antibiotics","Nothing"],e:"Step 4."},
 {k:5,s:"Small cell lung cancer paraneoplastic?",o:["SIADH","Hypercalcaemia","Hypoglycaemia","Gout"],e:"Step 5."}
],
"rs-tb":[
 {k:1,s:"TB risk group?",o:["Homeless","Office workers","Athletes","Children in UK-born families"],e:"Step 1."},
 {k:2,s:"TB symptom?",o:["Night sweats","Itch","Diarrhoea","Back pain"],e:"Step 2."},
 {k:3,s:"First test?",o:["CXR","IGRA","Bloods","CT"],e:"Step 3."},
 {k:4,s:"Active TB. Action?",o:["TB service and notify","GP treatment","Antibiotics","Steroids"],e:"Step 4."},
 {k:5,s:"Screen latent TB before:",o:["Biologics","Antibiotics","Statins","Vaccines"],e:"Step 5."}
],
"rs-pe":[
 {k:1,s:"PE symptom?",o:["Pleuritic pain and breathlessness","Wheeze","Productive cough","Fever only"],e:"Step 1."},
 {k:2,s:"PE risk factor?",o:["Oestrogen","Asthma","Gout","Anaemia"],e:"Step 2."},
 {k:3,s:"Wells over 4. Action?",o:["Immediate CTPA (interim DOAC)","D-dimer","Reassure","CXR"],e:"Step 3."},
 {k:4,s:"Imaging in pregnancy?",o:["V/Q scan","CTPA always","None","MRI"],e:"Step 4."},
 {k:5,s:"PE treatment?",o:["Apixaban or rivaroxaban","Aspirin","Warfarin only","Heparin long term"],e:"Step 5."}
],
"rs-pleural":[
 {k:1,s:"Tall young man, sudden pleuritic pain, hyper-resonant. Diagnosis?",o:["Pneumothorax","PE","Pneumonia","MI"],e:"Step 1."},
 {k:2,s:"Tension pneumothorax. Action?",o:["Decompress, 999","CXR first","Oxygen only","Wait"],e:"Step 2."},
 {k:3,s:"Unilateral effusion with weight loss. Suspect?",o:["Cancer","Heart failure","Cirrhosis","Nephrotic"],e:"Step 3."},
 {k:4,s:"Transudate cause?",o:["Heart failure","Pneumonia","Cancer","TB"],e:"Step 4."},
 {k:5,s:"After pneumothorax, never:",o:["Dive (unless surgically treated)","Fly ever","Exercise","Work"],e:"Step 5."}
],
"rs-ild":[
 {k:1,s:"Fine bibasal crackles and clubbing. Suspect?",o:["Interstitial lung disease","Bronchiectasis","COPD","Asthma"],e:"Step 1."},
 {k:2,s:"Drug causing lung fibrosis?",o:["Amiodarone","Amlodipine","Atorvastatin","Aspirin"],e:"Step 2."},
 {k:3,s:"Bird keeper with breathlessness. Suspect?",o:["Hypersensitivity pneumonitis","Asthma","Psittacosis only","COPD"],e:"Step 3."},
 {k:4,s:"Spirometry in ILD?",o:["Restrictive","Obstructive","Normal","Mixed"],e:"Step 4."},
 {k:5,s:"Bilateral hilar nodes with erythema nodosum. Diagnosis?",o:["Sarcoidosis","TB","Lymphoma","Lung cancer"],e:"Step 5."}
],
"rs-bronchiectasis":[
 {k:1,s:"Daily purulent sputum and recurrent infections. Suspect?",o:["Bronchiectasis","COPD","Asthma","Lung cancer"],e:"Step 1."},
 {k:2,s:"Bronchiectasis cause?",o:["Previous severe pneumonia","Smoking only","Asthma only","Obesity"],e:"Step 2."},
 {k:3,s:"Confirm with:",o:["HRCT","CXR","Spirometry","Sputum"],e:"Step 3."},
 {k:4,s:"Exacerbation antibiotic duration?",o:["14 days","5 days","3 days","1 month"],e:"Step 4."},
 {k:5,s:"CF sweat chloride diagnostic level?",o:["60+","20","40","100"],e:"Step 5."}
],
"rs-osacough":[
 {k:1,s:"OSA feature?",o:["Witnessed apnoeas and daytime sleepiness","Weight loss","Cough","Wheeze"],e:"Step 1."},
 {k:2,s:"AHI 22. Severity?",o:["Moderate","Mild","Severe","Normal"],e:"Step 2."},
 {k:3,s:"Moderate OSA treatment?",o:["CPAP","Modafinil","Surgery","Nothing"],e:"Step 3."},
 {k:4,s:"Chronic cough in adults: over",o:["8 weeks","3 weeks","1 week","6 months"],e:"Step 4."},
 {k:5,s:"Drug causing chronic cough?",o:["ACE inhibitor","ARB","Beta-blocker","Statin"],e:"Step 5."}
],
"rs-children":[
 {k:1,s:"Infant with coryza then cough, crackles, poor feeding. Diagnosis?",o:["Bronchiolitis","Croup","Asthma","Pneumonia"],e:"Step 1."},
 {k:2,s:"Barking cough and stridor in a 2-year-old. Treatment?",o:["Dexamethasone 0.15 mg/kg","Salbutamol","Amoxicillin","Nothing"],e:"Step 2."},
 {k:3,s:"Drooling toxic child with stridor. Action?",o:["999; don't examine throat","Examine throat","Dexamethasone","Antibiotics"],e:"Step 3."},
 {k:4,s:"Pertussis treatment?",o:["Macrolide","Amoxicillin","Steroids","Salbutamol"],e:"Step 4."},
 {k:5,s:"Bronchiolitis with apnoea. Action?",o:["999","Home","Salbutamol","Antibiotics"],e:"Step 5."}
],
"rs-breathless":[
 {k:1,s:"Cause of chronic breathlessness?",o:["Anaemia","Eczema","Gout","Migraine"],e:"Step 1."},
 {k:2,s:"Breathlessness tests?",o:["FBC, NT-proBNP, CXR, ECG, spirometry","CT only","Nothing","EEG"],e:"Step 2."},
 {k:3,s:"Stable sats 91%. Action?",o:["Oxygen assessment","Home oxygen now","Nothing","Admit"],e:"Step 3."},
 {k:4,s:"Pulmonary rehab for:",o:["MRC 3+","MRC 1","All smokers","Asthma only"],e:"Step 4."},
 {k:5,s:"Sats 90% wants to fly. Action?",o:["In-flight oxygen","Fly normally","Never fly","Nebuliser"],e:"Step 5."}
],
"rs-tests":[
 {k:1,s:"FEV1/FVC 0.62. Pattern?",o:["Obstructive","Restrictive","Normal","Mixed"],e:"Step 1."},
 {k:2,s:"Adult FeNO suggesting asthma?",o:["50 ppb","10 ppb","20 ppb","5 ppb"],e:"Step 2."},
 {k:3,s:"Oximetry overestimates in:",o:["Darker skin","Pale skin","Children","Athletes"],e:"Step 3."},
 {k:4,s:"DPI technique?",o:["Quick deep forceful breath","Slow steady breath","With spacer","Hold breath first"],e:"Step 4."},
 {k:5,s:"Before stepping up asthma treatment:",o:["Check technique and adherence","Add drug","Steroids","Refer"],e:"Step 5."}
]
};
