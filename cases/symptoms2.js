/* Road to GP · symptom library, batch 2 (17 Dec 2026): presentations from the RCGP curriculum topic guides (2025)
   plus NICE NG12 suspected-cancer symptoms. Same format as symptoms.js: red flags, then three differentials
   [most likely, important alternative, must not miss], each with questions that rule it in and out.
   Every entry (old and new) also gets a curriculum area, so the library can be browsed by area.
   For revision only, written from NICE CKS / NG12 at the time of writing: check current guidance. */
let SYM_AREA_NOW="";
function A(a){SYM_AREA_NOW=a}
function S2(id,name,aka,ceg,red,dx){SYMPTOMS.push({id,name,aka,ceg,red,dx,area:SYM_AREA_NOW})}

/* areas for the original 46 */
const SYM_AREA_OLD={"chest-pain":"Cardiovascular","breathless":"Respiratory","cough":"Respiratory","palpitations":"Cardiovascular","headache":"Neurology","dizziness":"Neurology",
 "collapse":"Cardiovascular","tatt":"Metabolic and endocrine","weight-loss":"Metabolic and endocrine","abdo-pain":"Gastroenterology","dyspepsia":"Gastroenterology","diarrhoea":"Gastroenterology",
 "constipation":"Gastroenterology","rectal-bleed":"Gastroenterology","dysphagia":"Gastroenterology","back-pain":"Musculoskeletal","hot-joint":"Musculoskeletal","joints-many":"Musculoskeletal",
 "shoulder":"Musculoskeletal","leg-swelling":"Cardiovascular","rash":"Dermatology","sore-throat":"ENT, speech and hearing","earache":"ENT, speech and hearing","red-eye":"Eyes and vision",
 "dysuria":"Renal and urology","haematuria":"Renal and urology","male-luts":"Renal and urology","discharge":"Gynaecology and breast","heavy-periods":"Gynaecology and breast","pmb":"Gynaecology and breast",
 "pelvic-pain":"Gynaecology and breast","breast-lump":"Gynaecology and breast","ed":"Renal and urology","low-mood":"Mental health","anxiety":"Mental health","insomnia":"Mental health",
 "memory":"Older adults","child-fever":"Children and young people","child-dandv":"Children and young people","numbness":"Neurology","tremor":"Neurology","neck-lump":"Long-term conditions and cancer",
 "missed-period":"Maternity and reproductive health","hot-flushes":"Gynaecology and breast","skin-lesion":"Dermatology","child-cough":"Children and young people"};

A("Allergy and immunology");
S2("urticaria","Hives or swelling of the lips or face",["urticaria","angioedema","wheals","swollen lips"],[6,9],
 ["Swelling of tongue or throat, hoarse voice or stridor","Wheeze, breathlessness, faintness or collapse (anaphylaxis)","Angioedema without hives on an ACE inhibitor","Bruising or pigmented wheals lasting over 48 hours (vasculitis)"],
 [["Acute urticaria (viral, food or drug trigger)",["Itchy wheals that move around and each fade within 24 hours?","Recent cold, new food or new medicine?"],["Is each wheal staying in one place for days, leaving a bruise?"]],
  ["Chronic spontaneous urticaria or drug angioedema (ACE inhibitor, NSAID)",["Hives on most days for over 6 weeks?","Taking ramipril or lisinopril, or recently NSAIDs?"],["Clear single trigger each time?"]],
  ["Anaphylaxis",["Did it start within minutes of a food, sting or drug?","Any breathing difficulty, throat tightness, dizziness or collapse?"],["Skin only, and well throughout?"]]]);
S2("drug-reaction","Suspected drug reaction or allergy",["drug allergy","antibiotic rash","penicillin allergy","side effect"],[10,6],
 ["Breathing difficulty or collapse after a dose","Blistering, peeling skin or mouth ulcers (SJS/TEN)","Fever, rash, facial swelling and abnormal liver tests (DRESS)","Rash in a child who is also unwell"],
 [["Side effect or non-allergic rash (e.g. viral rash during amoxicillin)",["Flat, non-itchy rash appearing days into the course?","Nausea or diarrhoea only?"],["Any hives, swelling or breathing problems?"]],
  ["Immediate (IgE) allergy",["Hives, swelling or wheeze within an hour of a dose?","Has it happened before with the same drug?"],["Only a gradual rash days later?"]],
  ["Severe cutaneous reaction (SJS/TEN, DRESS) or anaphylaxis",["Skin blistering or peeling, sore eyes, mouth or genitals?","Fever, swollen glands and facial swelling weeks after starting (e.g. carbamazepine, allopurinol)?"],["Well, with a simple itchy rash?"]]]);

A("Cardiovascular");
S2("claudication","Calf or leg pain on walking",["claudication","leg pain walking","peripheral arterial disease"],[3,4],
 ["Pain at rest, especially at night, relieved by hanging the leg down","Ulcers or gangrene on the foot","Sudden cold, pale, pulseless leg","Hot, swollen tender calf (DVT)"],
 [["Intermittent claudication (peripheral arterial disease)",["Cramping calf pain after a set distance, easing within minutes of standing still?","Smoker, diabetic, high BP or cholesterol?"],["Normal foot pulses and ABPI over 0.9?"]],
  ["Spinal stenosis or sciatica",["Pain in both legs, eased by sitting or bending forward, not by standing?","Back pain or numbness down the leg?"],["Weak or absent foot pulses?"]],
  ["Critical limb ischaemia or DVT",["Pain at rest or ulcers that won't heal?","One-sided swollen, hot calf after immobility?"],["Pain only after a fixed distance, settling quickly?"]]]);
S2("acute-limb","Cold, pale or painful leg or foot",["acute limb ischaemia","cold leg","pale foot"],[6,3],
 ["Sudden onset: pain, pallor, pulselessness, paraesthesia, paralysis, perishing cold","Atrial fibrillation or recent heart attack","Numbness or weakness of the foot"],
 [["Peripheral arterial disease (chronic)",["Long history of claudication?","Cool foot that has been like this for months?"],["Did it come on suddenly today?"]],
  ["Raynaud's or cold exposure",["Colour change white then blue then red in the cold, recovering when warm?"],["Pain and pallor persisting when warm?"]],
  ["Acute limb ischaemia",["Sudden severe pain, pale cold limb, no pulse?","AF or not anticoagulated?"],["Pulses present and warm foot?"]]]);
S2("raised-bp","Raised blood pressure reading",["hypertension","high blood pressure","high bp"],[3,11],
 ["BP 180/120 or above with chest pain, confusion, headache, visual change, or retinal haemorrhage or papilloedema","Raised BP in pregnancy (pre-eclampsia)","Young person under 40 with high BP (secondary cause)"],
 [["Essential hypertension",["Clinic BP 140/90 or above, confirmed with ABPM or home readings (135/85 or above)?","Family history, age, weight, salt, alcohol?"],["Normal on home or ambulatory readings (white coat)?"]],
  ["Secondary hypertension (kidney disease, hyperaldosteronism, drugs)",["Low potassium, abnormal eGFR or blood in urine?","NSAIDs, steroids, combined pill, decongestants?","Under 40?"],["Normal U&E and urine?"]],
  ["Accelerated hypertension or pre-eclampsia",["BP 180/120 or more with new symptoms or retinal changes?","Pregnant over 20 weeks, with protein in urine?"],["Well, no symptoms, no target-organ signs?"]]]);

A("Dermatology");
S2("cellulitis","Red, hot, swollen skin",["cellulitis","skin infection","red leg","erysipelas"],[6,9],
 ["Systemically unwell, confused, low BP, high pulse (sepsis)","Pain out of proportion, rapid spread, dusky skin or crepitus (necrotising fasciitis)","Around the eye (orbital cellulitis)","Spreading despite 48 hours of antibiotics"],
 [["Cellulitis",["One-sided red, hot, tender, swollen skin, spreading?","Break in the skin, athlete's foot or leg ulcer?"],["Both legs, itchy, not tender?"]],
  ["Venous eczema, gout or DVT",["Both legs red and itchy, with varicose veins?","Hot joint rather than skin?","Swollen calf without much redness?"],["Fever and a spreading edge?"]],
  ["Necrotising fasciitis or sepsis",["Severe pain, skin dusky or blistering, crepitus?","Feeling very unwell, fast pulse, low BP?"],["Pain in keeping with what you see?"]]]);
S2("leg-ulcer","Leg ulcer",["venous ulcer","non-healing wound","ulcer on leg"],[3,4],
 ["Ulcer with abnormal ABPI (arterial)","Spreading redness or fever","Non-healing over 2 weeks with rolled or raised edge (skin cancer)","Diabetic foot ulcer"],
 [["Venous leg ulcer",["Shallow ulcer above the ankle on the inner leg, with pigmentation, eczema or varicose veins?"],["Punched-out painful ulcer on the toes, cold foot?"]],
  ["Arterial or diabetic ulcer",["Painful, punched out, on toes or heel, worse elevated?","Diabetes with numb feet?"],["Good pulses and ABPI 0.8 to 1.3?"]],
  ["Squamous cell carcinoma (Marjolin's) or infection",["Raised, rolled or growing edge, bleeding, present for years?","Hot, spreading redness, fever?"],["Steadily healing with compression?"]]]);
S2("hair-loss","Hair loss",["alopecia","thinning hair","bald patch"],[9,2],
 ["Scarring with redness or scale (scarring alopecia)","Patchy loss in a child with scale (tinea capitis)","Signs of excess androgen in a woman (virilisation)"],
 [["Androgenetic alopecia or telogen effluvium",["Gradual thinning at the crown or temples?","Diffuse shedding 2 to 3 months after illness, childbirth, surgery or stress?"],["Smooth well-defined bald patches?"]],
  ["Alopecia areata, tinea capitis, thyroid or iron deficiency",["Round smooth patches with exclamation-mark hairs?","Scaly patch in a child?","Tired, low ferritin, thyroid symptoms?"],["Normal ferritin, thyroid and scalp?"]],
  ["Scarring alopecia or lupus; androgen excess",["Shiny skin with no follicles, redness or pain?","Hirsutism, deep voice, clitoromegaly, irregular periods?"],["Follicles visible, no other symptoms?"]]]);
S2("pruritus","Itch without a rash",["generalised itch","pruritus","itching all over"],[9,3],
 ["Weight loss, night sweats or swollen glands (lymphoma)","Jaundice or dark urine","Itch in pregnancy, palms and soles (obstetric cholestasis)"],
 [["Dry skin (xerosis), especially in older people",["Worse in winter and after hot baths?","Dry, slightly scaly skin?"],["Itch with no dry skin and abnormal blood tests?"]],
  ["Iron deficiency, thyroid, kidney or liver disease, drugs (e.g. opioids)",["Abnormal FBC, ferritin, TFT, U&E or LFT?","New medicine?"],["All blood tests normal?"]],
  ["Lymphoma, polycythaemia or cholestasis",["Itch after a hot bath with red face (polycythaemia)?","Night sweats, weight loss, nodes?","Jaundice or pale stools?"],["Normal FBC, LFT and no nodes?"]]]);
S2("facial-rash","Spots or redness on the face",["acne","rosacea","facial redness","spots"],[9,10],
 ["Malar rash with joint pain, mouth ulcers or fatigue (lupus)","Eye symptoms with rosacea (ocular rosacea)","Severe scarring acne or low mood"],
 [["Acne vulgaris",["Blackheads, whiteheads and pustules since the teens?"],["No comedones, flushing in a middle-aged adult?"]],
  ["Rosacea, perioral or seborrhoeic dermatitis",["Flushing, redness and pustules on cheeks and nose, no comedones?","Around the mouth after steroid cream?","Greasy scale in eyebrows and nasal folds?"],["Comedones present?"]],
  ["Lupus or dermatomyositis",["Butterfly rash sparing the nasal folds, worse with sun, joint pains?","Purple eyelids with muscle weakness?"],["Well, skin-only?"]]]);
S2("scaly-patches","Scaly patches",["psoriasis","plaques","scaly skin","ringworm"],[3,9],
 ["Widespread redness over 90% of skin (erythroderma)","Pustules with fever (pustular psoriasis)","Single persistent patch on sun-exposed skin in an older person (Bowen's or SCC)"],
 [["Psoriasis",["Well-defined red plaques with silvery scale on elbows, knees, scalp?","Nail pitting, family history?"],["Ring with central clearing, spreading?"]],
  ["Tinea, discoid eczema or pityriasis rosea",["Ring-shaped with a scaly edge, itchy, from a pet?","Herald patch then a Christmas-tree pattern?"],["Plaques on extensors for years?"]],
  ["Bowen's disease or skin cancer; mycosis fungoides",["Single slowly growing patch not responding to steroid or antifungal?"],["Several symmetrical plaques responding to treatment?"]]]);
S2("blisters","Blistering rash",["blisters","bullous rash","vesicles"],[9,4],
 ["Mucosal involvement, skin peeling, unwell (SJS/TEN)","Widespread tense blisters in an older person (bullous pemphigoid)","Blisters in a neonate or unwell child (staphylococcal scalded skin)"],
 [["Impetigo, contact dermatitis or insect bites",["Golden crusts around nose or mouth?","Blisters in a line or shape matching contact?"],["Large tense blisters widespread?"]],
  ["Chickenpox or herpes simplex; bullous pemphigoid",["Crops of itchy spots in different stages?","Recurrent tingling blisters at one site?","Itchy older adult with tense blisters?"],["Single localised crop?"]],
  ["SJS/TEN or pemphigus vulgaris",["Painful skin, mouth or eye ulcers after a new drug?","Fragile blisters that burst leaving raw areas?"],["Skin intact apart from a few blisters?"]]]);
S2("shingles","Painful rash on one side",["shingles","herpes zoster","dermatomal rash"],[9,4],
 ["Tip of the nose or eye involvement (ophthalmic zoster)","Ear pain with facial weakness (Ramsay Hunt)","Immunosuppressed or widespread","Pregnant or neonate"],
 [["Shingles (herpes zoster)",["Burning or tingling pain then a blistering rash in one band, not crossing the midline?"],["Rash on both sides?"]],
  ["Herpes simplex, contact dermatitis or cellulitis",["Recurrent blisters at the same spot?","Rash matches a contact shape?"],["Strict dermatomal band with prodromal pain?"]],
  ["Ophthalmic zoster or disseminated zoster",["Rash on the forehead or nose tip, red painful eye?","Lesions outside the dermatome, on immunosuppressants?"],["Trunk only, well, immunocompetent?"]]]);
S2("nails","Nail changes",["fungal nail","nail discoloration","clubbing","dark streak under nail"],[9,3],
 ["New dark streak in one nail, widening or spreading to the skin (subungual melanoma)","New clubbing (lung cancer, fibrosis)","Splinter haemorrhages with fever and murmur (endocarditis)"],
 [["Fungal nail infection or trauma",["Thickened, yellow, crumbly toenail?","Injury before the colour change?"],["Single fingernail dark band without injury?"]],
  ["Psoriasis, iron deficiency or eczema",["Pitting, onycholysis with skin plaques?","Spoon-shaped nails with anaemia?"],["Normal skin and bloods?"]],
  ["Subungual melanoma or clubbing from lung disease",["Pigmented band widening, Hutchinson's sign?","New clubbing, cough, weight loss?"],["Moving out with nail growth (old bruise)?"]]]);

A("ENT, speech and hearing");
S2("hearing-loss","Hearing loss",["deafness","hard of hearing","blocked ear"],[4,9],
 ["Sudden hearing loss in one ear over under 3 days (urgent ENT, same day)","One-sided loss with tinnitus or imbalance (acoustic neuroma)","Hearing loss with facial weakness"],
 [["Ear wax or glue ear (children)",["Blocked feeling, wax on otoscopy?","Child after colds, dull drum with fluid?"],["Normal canal and drum?"]],
  ["Age-related (presbycusis) or noise-induced loss",["Gradual, both ears, hard to follow conversation in noise?","Noisy job?"],["One ear only, sudden?"]],
  ["Sudden sensorineural loss or acoustic neuroma",["Sudden one-sided loss? Rinne positive, Weber to the good ear?","Asymmetric loss with tinnitus?"],["Gradual and symmetrical?"]]]);
S2("tinnitus","Tinnitus",["ringing in ears","buzzing in ear"],[4,9],
 ["Pulsatile tinnitus (vascular cause)","One-sided tinnitus with hearing loss (acoustic neuroma)","Distress with suicidal thoughts"],
 [["Age-related or noise-induced hearing loss",["Both ears, with gradual hearing loss?"],["One ear only?"]],
  ["Wax, ototoxic drugs, anxiety",["Wax on otoscopy?","Aspirin, loop diuretics, aminoglycosides?","Worse when stressed?"],["No triggers?"]],
  ["Acoustic neuroma or vascular cause",["One-sided, with hearing loss or imbalance?","Pulsing in time with the heartbeat?"],["Bilateral non-pulsatile with symmetrical loss?"]]]);
S2("rhinosinusitis","Blocked or runny nose, or facial pain",["sinusitis","rhinitis","hay fever","nasal congestion"],[9,10],
 ["One-sided blocked nose with bleeding or crusting (tumour)","Swollen eye, double vision or reduced vision (orbital spread)","Severe frontal headache, confusion (intracranial spread)"],
 [["Viral cold or acute sinusitis",["Under 10 days of blocked nose, facial pressure after a cold?"],["Over 12 weeks?"]],
  ["Allergic rhinitis or chronic rhinosinusitis with polyps",["Seasonal sneezing, itchy eyes?","Over 12 weeks, loss of smell, polyps?"],["One side only?"]],
  ["Nasal or sinus tumour, or orbital complication",["One-sided obstruction, bloody discharge, numb cheek?","Swollen red eyelid with pain on moving the eye?"],["Both sides, responding to steroid spray?"]]]);
S2("epistaxis","Nosebleed",["epistaxis","nose bleed"],[6,1],
 ["Bleeding not stopping after 20 minutes of pressure, or haemodynamic compromise","Posterior bleed (both nostrils, down the throat)","On anticoagulants with a high INR","Recurrent one-sided bleeds with obstruction (tumour)"],
 [["Anterior bleed from Little's area",["From one nostril, stops with pressure, after picking or a cold?"],["Blood down the back of the throat?"]],
  ["Anticoagulants, hypertension or bleeding disorder",["On warfarin or a DOAC? INR checked?","Bruising elsewhere, gum bleeding?"],["Normal clotting, no other bleeding?"]],
  ["Posterior bleed, tumour, or HHT",["Heavy, both nostrils, older patient?","One-sided with obstruction?","Telangiectasia on lips, family history?"],["Brief anterior bleeds only?"]]]);
S2("hoarseness","Hoarseness",["hoarse voice","dysphonia","voice change"],[9,3],
 ["Persistent hoarseness over 3 weeks, especially smokers over 45 (laryngeal cancer, NG12)","Stridor or breathing difficulty","Hoarseness with a neck lump or after thyroid surgery"],
 [["Viral laryngitis or voice overuse",["After a cold, or shouting or singing?","Under 3 weeks?"],["Over 3 weeks?"]],
  ["Reflux, inhaled steroids, vocal cord nodules",["Using an inhaled steroid?","Heartburn, throat clearing?","Professional voice user?"],["Smoker with persistent change?"]],
  ["Laryngeal or lung cancer (recurrent laryngeal nerve)",["Over 3 weeks, smoker, weight loss, cough, neck lump?"],["Fully recovered within 3 weeks?"]]]);
S2("mouth-ulcer","Mouth ulcers or sore mouth",["aphthous ulcer","oral ulcer","sore tongue","oral thrush"],[9,3],
 ["Ulcer over 3 weeks, or red or white patch (oral cancer, NG12)","Mouth ulcers with genital ulcers, eye or joint symptoms (Behçet's)","Ulcers with skin blistering or new drug (SJS)"],
 [["Aphthous ulcers",["Small, round, painful, recurrent, healing within 2 weeks?"],["Single ulcer over 3 weeks?"]],
  ["Oral thrush, herpes, iron, B12 or folate deficiency, coeliac or Crohn's",["White plaques that wipe off, on inhaled steroids or antibiotics?","Sore red tongue, tired?","Diarrhoea or weight loss?"],["Normal bloods, no other symptoms?"]],
  ["Oral cancer or Behçet's",["Painless persistent ulcer or lump, smoker or drinker?","Genital ulcers and eye inflammation?"],["Healed within 3 weeks?"]]]);
S2("ear-discharge","Ear discharge",["otorrhoea","discharging ear","otitis externa"],[1,9],
 ["Swelling or pain behind the ear (mastoiditis)","Diabetic or immunosuppressed adult with severe pain (necrotising otitis externa)","Facial weakness or vertigo","Persistent smelly discharge with hearing loss (cholesteatoma)"],
 [["Otitis externa",["Itchy, painful canal, pain on moving the tragus, after swimming?"],["Normal canal, discharge through a perforation?"]],
  ["Acute otitis media with perforation",["Child with earache that eased when discharge started?"],["Canal itself swollen and tender?"]],
  ["Cholesteatoma, mastoiditis or necrotising otitis externa",["Chronic smelly discharge, hearing loss?","Tender swelling behind the ear, ear pushed forward?","Diabetic, severe pain, granulation tissue?"],["Settles fully with drops?"]]]);

A("Eyes and vision");
S2("vision-loss","Sudden loss or blurring of vision",["visual loss","blurred vision","amaurosis","curtain over vision"],[6,4],
 ["Sudden painless loss (retinal artery or vein occlusion, detachment) — same-day eye unit","Jaw claudication, scalp tenderness, over 50 (giant cell arteritis)","Painful red eye with blurring (acute glaucoma, keratitis)","Transient loss like a curtain (amaurosis fugax: TIA)"],
 [["Refractive error, cataract or diabetic or macular change (gradual)",["Gradual over months, glare, better with pinhole?"],["Sudden?"]],
  ["Migraine aura, vitreous haemorrhage or wet macular degeneration",["Zigzag lines lasting 20 to 60 minutes then headache?","Distorted straight lines (wet AMD) — refer within a week?"],["Curtain or complete loss?"]],
  ["Retinal detachment, artery occlusion, giant cell arteritis, stroke",["Curtain coming across, flashes, floaters?","Sudden total painless loss?","Headache, jaw pain, high ESR?"],["Fully recovered gradual blur?"]]]);
S2("floaters","Flashes and floaters",["floaters","flashing lights","posterior vitreous detachment"],[9,4],
 ["Shadow or curtain in the vision (retinal detachment) — same day","Sudden shower of floaters","Reduced visual acuity"],
 [["Posterior vitreous detachment",["Sudden new floaters and flashes in one eye, over 50 or short-sighted, vision normal?"],["Curtain or field loss?"]],
  ["Migraine aura or long-standing floaters",["Zigzag lights in both eyes, then headache?","Same floaters for years?"],["New in one eye?"]],
  ["Retinal tear or detachment",["Curtain or shadow, many new floaters, reduced vision?"],["Normal fields and acuity — still needs same-day eye assessment if new?"]]]);
S2("diplopia","Double vision",["diplopia","seeing double"],[6,9],
 ["Painful third nerve palsy with a dilated pupil (aneurysm)","Double vision with ptosis worse at the end of the day (myasthenia)","With headache, papilloedema or other neurology"],
 [["Monocular diplopia (refractive, cataract, dry eye)",["Persists when the other eye is covered?"],["Goes when either eye is covered?"]],
  ["Microvascular cranial nerve palsy or thyroid eye disease",["Diabetic or hypertensive, pupil spared?","Bulging eyes, thyroid disease?"],["Ptosis fatigable?"]],
  ["Aneurysm, stroke, raised pressure or myasthenia",["Dilated pupil with ptosis and pain?","Other neurological symptoms?","Fatigable ptosis and weakness?"],["Isolated, improving, pupil normal?"]]]);
S2("eyelid","Swollen, itchy or lumpy eyelid",["stye","chalazion","blepharitis","eyelid swelling"],[9,1],
 ["Swelling with pain on eye movement, reduced vision, fever (orbital cellulitis) — same day","Hard non-healing lid lump with lash loss (basal cell carcinoma)","Swelling of both eyelids with oedema elsewhere (nephrotic syndrome in a child)"],
 [["Stye, chalazion or blepharitis",["Tender red lump at the lid margin?","Painless firm lump in the lid?","Crusty itchy lid margins?"],["Whole lid swollen with fever?"]],
  ["Allergic or contact reaction; preseptal cellulitis",["Itchy both eyes, hay fever, new cosmetic?","Red swollen lid, eye movements normal?"],["Pain on eye movement?"]],
  ["Orbital cellulitis or lid tumour",["Pain on moving the eye, proptosis, reduced vision?","Pearly lump with lash loss, slowly growing?"],["Resolving lump at the lid margin?"]]]);

A("Gastroenterology");
S2("nausea","Nausea and vomiting",["vomiting","sickness","nausea"],[6,9],
 ["Vomiting with severe abdominal pain or distension (obstruction)","Vomiting blood or coffee grounds","Headache, neck stiffness, confusion, or after head injury","Dehydration, or diabetic with ketones (DKA)"],
 [["Gastroenteritis or medicine side effect",["Diarrhoea, contacts unwell, under 48 hours?","New metformin, opioid, antibiotic, GLP-1?"],["Abdominal distension and no bowel opening?"]],
  ["Pregnancy, migraine, vertigo, gastroparesis, hypercalcaemia",["Missed period?","Headache or room spinning?","Constipation, thirst, confusion?"],["Negative pregnancy test, normal calcium?"]],
  ["Bowel obstruction, raised intracranial pressure, DKA or MI",["Colicky pain, distension, no flatus?","Headache worse lying, morning vomiting?","Diabetic, high glucose, ketones?"],["Settling with fluids?"]]]);
S2("haematemesis","Vomiting blood or black stools",["haematemesis","melaena","black stool","coffee ground vomit"],[6,3],
 ["Signs of shock: pulse over 100, low BP, faint — 999","Known liver disease (varices)","On anticoagulant, NSAID or steroid"],
 [["Mallory–Weiss tear",["Small streaks of fresh blood after forceful vomiting or retching?"],["Black tarry stools?"]],
  ["Peptic ulcer or oesophagitis",["NSAIDs, aspirin, H. pylori, epigastric pain?"],["No upper GI symptoms?"]],
  ["Variceal bleed or upper GI cancer",["Liver disease, alcohol, jaundice?","Weight loss, dysphagia, over 55?"],["Black stools explained by iron tablets?"]]]);
S2("jaundice","Jaundice",["yellow skin","yellow eyes","icterus"],[3,9],
 ["Painless jaundice with weight loss (pancreatic cancer — NG12, suspected cancer pathway)","Fever, rigors and right upper quadrant pain (cholangitis)","Confusion, bleeding or bruising (liver failure)","Paracetamol overdose"],
 [["Gilbert's syndrome",["Mild yellowing when fasting or unwell, otherwise normal LFTs?"],["Dark urine and pale stools?"]],
  ["Gallstones, hepatitis, alcohol or drug-induced liver injury",["Colicky right upper pain?","Alcohol, travel, new drug (co-amoxiclav, flucloxacillin)?"],["Painless with weight loss in older person?"]],
  ["Pancreatic or biliary cancer, cholangitis, acute liver failure",["Painless jaundice, weight loss, over 40?","Fever and rigors with pain?"],["Isolated raised unconjugated bilirubin?"]]]);
S2("bloating","Bloating or abdominal swelling",["bloating","distension","abdominal swelling"],[2,9],
 ["Woman over 50 with persistent bloating (ovarian cancer: CA125, NG12)","Ascites, weight loss or a mass","Distension with vomiting and no bowel opening (obstruction)"],
 [["IBS, constipation or diet",["Varies through the day, better after opening bowels?","Under 50, with pain relieved by defecation?"],["Constant, progressive, over 50?"]],
  ["Coeliac disease or SIBO",["Diarrhoea, weight loss, iron deficiency, positive tTG?"],["Negative coeliac serology?"]],
  ["Ovarian cancer, ascites or bowel obstruction",["Woman over 50, feeling full quickly, urinary frequency?","Shifting dullness, liver disease?"],["Normal CA125 and examination?"]]]);
S2("anal","Anal pain or itch",["pruritus ani","fissure","haemorrhoids","perianal pain"],[9,2],
 ["Persistent anal mass or ulcer (anal cancer)","Perianal swelling with fever (abscess)","Fistula or recurrent abscesses (Crohn's)"],
 [["Haemorrhoids or pruritus ani",["Itch, worse at night, after hot weather?","Bright red blood on paper, lump on straining?"],["Severe pain on opening bowels?"]],
  ["Anal fissure, threadworms, perianal abscess",["Tearing pain on defecation lasting hours?","Children in the house, night itch?","Throbbing swelling, fever?"],["No pain and normal examination?"]],
  ["Anal cancer, Crohn's or STI",["Hard mass or non-healing ulcer?","Fistulae, diarrhoea, weight loss?","Receptive anal sex, warts or ulcers?"],["Responds fully to treatment?"]]]);

A("Genomic medicine");
S2("family-history","Family history of cancer or a genetic condition",["family history","genetic testing","BRCA","Lynch"],[3,12],
 ["Several relatives with breast or ovarian cancer, especially young or male breast cancer","Bowel cancer under 50 or several relatives (Lynch)","Known familial mutation in the family"],
 [["Population risk — reassure",["One relative with a common cancer at an older age?"],["Several relatives or young onset?"]],
  ["Moderate risk — refer to breast or bowel family history clinic",["Two first-degree relatives, or one under 40 with breast cancer?"],["Single late-onset case?"]],
  ["High risk — refer to clinical genetics",["Known BRCA or Lynch mutation in a relative?","Ashkenazi Jewish with family cancers?"],["Population risk only?"]]]);

A("Gynaecology and breast");
S2("imb-pcb","Bleeding between periods or after sex",["intermenstrual bleeding","postcoital bleeding","spotting"],[2,9],
 ["Abnormal-looking cervix on speculum (cervical cancer — suspected cancer pathway)","Persistent bleeding over 40, or with risk factors for endometrial cancer","Pregnant (ectopic or miscarriage)"],
 [["Hormonal contraception or ectropion",["New pill, implant, injection or coil in the last 3 months? Missed pills?","Red ring around the os on speculum?"],["Bleeding persists after 3 months on the same method?"]],
  ["Chlamydia, polyp or cervicitis",["New partner, discharge, pelvic pain? NAAT positive?","Polyp on speculum?"],["Negative swabs, normal cervix?"]],
  ["Cervical or endometrial cancer, or pregnancy",["Screening overdue or abnormal? Cervix looks abnormal?","Over 45, obese, persistent IMB?","Positive pregnancy test?"],["Up-to-date normal screening, normal cervix, resolves?"]]]);
S2("hrt-bleed","Bleeding on HRT",["unscheduled bleeding on HRT","breakthrough bleeding on HRT","bleeding after starting HRT"],[2,4],
 ["Still bleeding over 6 months after starting, or over 3 months after a change in dose or type","New bleeding on continuous combined HRT after bleeds had stopped","Heavy, prolonged (over 7 days) or most-days bleeding on sequential HRT","One major (BMI 40 or more, Lynch or Cowden, tamoxifen) or three minor (BMI 30 to 39, diabetes, PCOS) risk factors: urgent suspected cancer referral"],
 [["Expected settling-in bleeding",["Within 6 months of starting, or 3 months of a change?","Light and getting less?"],["Still bleeding after 6 months, or new after it had stopped?"]],
  ["Adherence, dose or regimen problem",["Missed tablets, patches coming off?","Oestrogen dose increased recently?"],["Taking it exactly as prescribed, with a matching progestogen dose?"]],
  ["Endometrial hyperplasia or cancer",["Outside the expected window?","BMI 40 or more, Lynch, tamoxifen; or BMI 30 to 39, diabetes, PCOS?"],["(Investigate if outside the window or with risk factors)"]]]);
S2("breast-pain","Breast pain",["mastalgia","breast tenderness"],[2,9],
 ["Breast lump, skin tethering, nipple inversion or change","Red, hot, swollen breast in a non-lactating woman not responding to antibiotics (inflammatory cancer)","Unilateral persistent pain over 30 with no other cause"],
 [["Cyclical mastalgia",["Both breasts, worse in the week before a period?"],["One spot, constant, non-cyclical?"]],
  ["Non-cyclical mastalgia, chest wall pain, mastitis, medicines (HRT, SSRIs)",["Tender on pressing the rib?","Breastfeeding with a red wedge?","New HRT?"],["Lump or skin change?"]],
  ["Breast cancer or abscess",["Lump, skin change, nipple change?","Hot fluctuant swelling, fever?"],["Bilateral cyclical, normal exam?"]]]);
S2("nipple","Nipple discharge or change",["nipple discharge","nipple inversion","galactorrhoea"],[2,3],
 ["Bloody or one-duct discharge","New nipple inversion or retraction","Eczema-like nipple rash not settling (Paget's)","Over 50 with any one-sided nipple change (NG12)"],
 [["Duct ectasia or physiological discharge",["Both breasts, several ducts, green or creamy, on squeezing only?"],["Spontaneous, bloody, one duct?"]],
  ["Intraductal papilloma, galactorrhoea (prolactin, drugs)",["Bloody discharge from one duct, younger woman?","Milky discharge, missed periods, antipsychotic or metoclopramide?"],["Normal prolactin, no drug cause?"]],
  ["Breast cancer or Paget's disease",["New inversion, lump, eczema of the nipple itself rather than areola?"],["Long-standing inversion, normal exam?"]]]);
S2("vulval","Vulval itch or soreness",["vulval itch","vulvodynia","lichen sclerosus","vulval soreness"],[2,4],
 ["Persistent vulval lump, ulcer or bleeding (vulval cancer, NG12)","White plaques with scarring (lichen sclerosus — cancer risk)","Child with vulval symptoms (consider safeguarding)"],
 [["Thrush or irritant dermatitis",["Itch with thick white discharge?","Soaps, wipes, pads, tight clothing?"],["Persistent white scarring?"]],
  ["Lichen sclerosus, eczema, atrophic vaginitis, herpes",["White shiny skin, fissures, loss of architecture?","Postmenopausal dryness?","Painful ulcers?"],["Fully settles with antifungal?"]],
  ["Vulval cancer or VIN",["Lump, ulcer or bleeding, especially over 60 or with lichen sclerosus?"],["Normal skin?"]]]);
S2("prolapse","Something coming down (prolapse)",["prolapse","pelvic organ prolapse","dragging feeling"],[2,4],
 ["Ulcerated or bleeding prolapse","Urinary retention or recurrent UTIs","Prolapse that won't reduce"],
 [["Pelvic organ prolapse",["Dragging feeling or bulge, worse at the end of the day? Vaginal births, menopause?"],["No bulge on examination?"]],
  ["Stress incontinence, constipation or atrophy",["Leaking on coughing?","Straining, needing to press to open bowels?"],["Visible bulge?"]],
  ["Pelvic mass or retention",["Abdominal swelling, persistent bloating, weight loss?","Incomplete emptying, recurrent UTI?"],["Normal bladder scan?"]]]);

A("Haematology");
S2("bruising","Bruising or bleeding easily",["easy bruising","bleeding","purpura","petechiae"],[3,9],
 ["Petechiae or bruising with fever, pallor or bone pain (leukaemia — FBC within 48 hours, NG12)","Non-blanching rash in an unwell person (meningococcal)","Bruising in a non-mobile baby (safeguarding)","Heavy bleeding on anticoagulants"],
 [["Simple easy bruising, age-related purpura or steroid use",["Bruises on forearms of an older person, on steroids?"],["Bruising elsewhere with other bleeding?"]],
  ["Anticoagulant or antiplatelet effect, liver disease, von Willebrand",["On warfarin, DOAC, aspirin or clopidogrel?","Lifelong heavy periods or nosebleeds?"],["Normal clotting and LFTs?"]],
  ["Leukaemia, ITP, non-accidental injury",["Fatigue, infections, pallor, bone pain?","Low platelets?","Child: unexplained pattern, story doesn't fit?"],["Normal FBC and film?"]]]);

A("Infection and travel");
S2("fever-adult","Fever in an adult",["high temperature","pyrexia","fever"],[6,9],
 ["Signs of sepsis: confusion, RR 22+, systolic BP 100 or less, mottled skin","Non-blanching rash or neck stiffness","Neutropenic risk (chemotherapy)","Returned from a malaria area"],
 [["Viral infection",["Under 5 days, cough, sore throat, aches, contacts unwell?"],["Focal signs or very unwell?"]],
  ["UTI, pneumonia, cellulitis",["Urinary symptoms, chest signs, red hot skin?"],["No focus?"]],
  ["Sepsis, meningitis, endocarditis, neutropenic sepsis",["NEWS2 5 or more?","Chemotherapy in last 6 weeks?","New murmur, IV drug use?"],["Well with a clear benign source?"]]]);
S2("fever-travel","Fever after travel",["returning traveller","malaria","travel fever"],[6,9],
 ["Fever after a malaria area (malaria until proven otherwise — same-day films)","Bleeding, jaundice, confusion (viral haemorrhagic fever: isolate and seek advice)","Sepsis signs"],
 [["Viral illness or travellers' diarrhoea",["Diarrhoea, mild, short incubation?"],["Malaria area within the last year?"]],
  ["Dengue, typhoid, hepatitis A",["Rash, joint pains, low platelets?","Constipation, relative bradycardia, rose spots?"],["Negative tests?"]],
  ["Malaria or viral haemorrhagic fever",["Sub-Saharan Africa or Asia within 3 months? No prophylaxis?","Bleeding, contact with illness in an outbreak area?"],["Three negative films?"]]]);
S2("night-sweats","Night sweats",["sweating at night","drenching sweats"],[9,3],
 ["Weight loss, lymph nodes, itch (lymphoma)","Cough, haemoptysis, TB contact or high-risk country (TB)","Fever with new murmur (endocarditis)"],
 [["Menopause, anxiety or medicines (SSRIs)",["Hot flushes, perimenopausal?","On an SSRI?"],["Drenching, with weight loss?"]],
  ["Infection, hyperthyroidism, alcohol, hypoglycaemia",["Fever, recent illness?","Tremor, weight loss, palpitations?"],["Normal TFT, CRP?"]],
  ["Lymphoma, TB, HIV or endocarditis",["Drenching, weight loss, nodes, cough?","Risk factors for HIV or TB?"],["Normal FBC, CXR and examination?"]]]);
S2("bites","Bites (animal, human or tick)",["dog bite","cat bite","human bite","tick bite","Lyme"],[6,9],
 ["Bite from an animal abroad, a bat, or unknown dog (rabies — post-exposure treatment)","Deep wound to the hand, joint or face, or crush injury","Spreading infection or sepsis","Erythema migrans after a tick bite"],
 [["Simple bite wound",["Superficial, cleaned, no signs of infection?"],["Broken skin from a human or cat?"]],
  ["Infected bite or tetanus risk",["Human or cat bite (prophylactic co-amoxiclav)?","Redness, swelling, discharge? Tetanus up to date?"],["Superficial dog bite, clean?"]],
  ["Rabies exposure, Lyme disease, deep structure injury",["Bite abroad or by a bat?","Spreading circular rash 3 to 30 days after a tick bite?","Can't move a finger, joint penetration?"],["UK domestic dog, minor wound?"]]]);

A("Learning disability");
S2("ld-behaviour","Change in behaviour in a person with a learning disability",["challenging behaviour","learning disability","behaviour change"],[7,5],
 ["Signs of pain or acute illness not expressed in words (e.g. constipation, dental pain, fracture)","Safeguarding concerns","Swallowing problems or weight loss (aspiration)"],
 [["Physical cause: pain, constipation, infection, reflux",["Grimacing, not eating, holding a body part? Bowels? Teeth?"],["Full examination normal?"]],
  ["Environmental change, mental illness, medicine side effect",["New carers, placement, routine change?","Low mood, sleep change?","New antipsychotic or anticholinergic?"],["No changes in life or medicines?"]],
  ["Abuse, serious illness or epilepsy",["Unexplained injuries, fear of a person?","Episodes of unresponsiveness?"],["Consistent reliable history?"]]]);

A("Maternity and reproductive health");
S2("early-preg-bleed","Bleeding or pain in early pregnancy",["miscarriage","threatened miscarriage","ectopic"],[2,6],
 ["One-sided pain, shoulder tip pain, collapse (ectopic) — emergency","Heavy bleeding with dizziness or shock","Pain with bleeding in someone with a coil, previous ectopic or tubal surgery"],
 [["Threatened miscarriage",["Light bleeding, no pain, under 6 weeks?"],["One-sided pain?"]],
  ["Miscarriage (incomplete or complete)",["Heavy bleeding with clots and cramps, passed tissue?"],["Closed os, minimal bleeding?"]],
  ["Ectopic pregnancy",["One-sided pain, shoulder tip pain, dizziness, diarrhoea?","Previous ectopic, PID, IVF, coil?"],["Intrauterine pregnancy seen on scan?"]]]);
S2("nvp","Nausea and vomiting in pregnancy",["morning sickness","hyperemesis","pregnancy sickness"],[2,10],
 ["Unable to keep fluids down for 24 hours, ketones, weight loss over 5% (hyperemesis gravidarum)","Abdominal pain, fever or symptoms starting after 10 weeks","Urine infection or confusion"],
 [["Nausea and vomiting of pregnancy",["Starts at 4 to 7 weeks, peaks at 9, eating and drinking?"],["Losing weight, ketones?"]],
  ["Hyperemesis gravidarum or multiple or molar pregnancy",["PUQE score 13 or more, ketonuria, dehydration?","Twins, very high hCG?"],["Keeping fluids down?"]],
  ["UTI, appendicitis, gastroenteritis, thyrotoxicosis",["Dysuria, fever, focal pain, diarrhoea?","Started after 10 weeks?"],["Typical timing, no other features?"]]]);
S2("preg-itch","Itching in pregnancy",["obstetric cholestasis","pruritus pregnancy"],[2,11],
 ["Itch of palms and soles without a rash (intrahepatic cholestasis of pregnancy: LFTs and bile acids)","Jaundice, dark urine"],
 [["Physiological itch or eczema",["Itch over the stretching abdomen, or known eczema?"],["Palms and soles, worse at night?"]],
  ["Polymorphic eruption or pemphigoid gestationis",["Itchy rash in stretch marks sparing the umbilicus, third trimester?","Blisters around the umbilicus?"],["No rash?"]],
  ["Intrahepatic cholestasis of pregnancy",["Itch palms and soles, no rash, raised bile acids?"],["Normal bile acids and LFTs?"]]]);
S2("preeclampsia","Headache, visual change or swelling in later pregnancy",["pre-eclampsia","swelling pregnancy","pregnancy headache"],[2,6],
 ["BP 140/90 or above with proteinuria after 20 weeks — same-day assessment","Severe headache, visual disturbance, right upper pain, vomiting","Seizure (eclampsia)"],
 [["Physiological oedema or tension headache",["Ankle swelling at the end of the day, normal BP and urine?"],["Raised BP or proteinuria?"]],
  ["Gestational hypertension or migraine",["BP 140/90 or more without proteinuria?","Typical migraine history?"],["Proteinuria, abnormal bloods?"]],
  ["Pre-eclampsia, HELLP, eclampsia",["Raised BP with proteinuria, headache, visual change, epigastric pain?"],["Normal BP and urine?"]]]);
S2("fetal-movements","Reduced baby movements",["reduced fetal movements","baby not moving"],[2,6],
 ["Any reduction after 24 weeks: same-day assessment at maternity unit (CTG)","No movements at all"],
 [["Normal variation (sleep cycle, anterior placenta)",["Movements return when lying on the left side?"],["Still reduced?"]],
  ["Fetal growth restriction",["Small for dates, smoker, previous small baby?"],["Normal growth scan?"]],
  ["Fetal compromise or stillbirth risk",["No movements, abdominal pain, bleeding?"],["Normal CTG?"]]]);
S2("postnatal-mood","Low mood or worries after birth",["postnatal depression","baby blues","perinatal mental health"],[5,2],
 ["Thoughts of self-harm or harming the baby","Confusion, hallucinations, mania within weeks of birth (puerperal psychosis — same-day crisis team)","Previous bipolar or puerperal psychosis"],
 [["Baby blues",["Tearful days 3 to 10, settling by 2 weeks?"],["Over 2 weeks?"]],
  ["Postnatal depression or anxiety",["Low mood, anhedonia, poor sleep even when baby sleeps, over 2 weeks? EPDS?"],["Mood fine, practical worries only?"]],
  ["Puerperal psychosis, thyroiditis, safeguarding",["Rapid change, odd beliefs?","Tired, palpitations, thyroid?","Domestic abuse?"],["Insight intact, no psychotic features?"]]]);
S2("breastfeeding","Breastfeeding problems",["mastitis","sore nipples","breast pain feeding"],[2,1],
 ["Fever with a red, hot, hard area not settling in 24 hours (mastitis — antibiotics)","Fluctuant lump (abscess)","Baby not gaining weight or dehydrated"],
 [["Poor latch or engorgement",["Sore cracked nipples, pain at the start of feeds?"],["Red hot wedge with fever?"]],
  ["Mastitis or nipple thrush",["Red tender wedge, flu-like?","Burning nipple pain after feeds, shiny skin, baby with oral thrush?"],["Settles with better latch?"]],
  ["Breast abscess or tongue-tie with faltering growth",["Fluctuant mass?","Baby clicking, poor weight gain?"],["Baby gaining weight well?"]]]);
S2("subfertility","Difficulty conceiving",["infertility","subfertility","trying to conceive"],[2,11],
 ["Woman 36 or over (refer sooner)","Known cause: amenorrhoea, previous PID, endometriosis, undescended testes","Pelvic mass"],
 [["Time — most conceive within a year",["Under 1 year of regular unprotected sex, under 36?"],["Over 1 year?"]],
  ["Ovulatory problem (PCOS) or male factor",["Irregular periods, acne, hirsutism? Day 21 progesterone?","Semen analysis abnormal?"],["Regular cycles, normal semen?"]],
  ["Tubal disease, endometriosis or premature ovarian insufficiency",["Previous chlamydia, pelvic surgery, painful periods?","Under 40 with high FSH?"],["Normal tests?"]]]);
S2("ec","Unprotected sex or emergency contraception",["emergency contraception","morning after pill","copper coil"],[2,10],
 ["Under 16 or coercion (safeguarding, Fraser and child sexual exploitation)","Sexual assault (refer to SARC, forensic window)","Possible pregnancy from earlier in the cycle"],
 [["Copper IUD (most effective)",["Within 5 days of sex or of earliest ovulation?"],["Declines a procedure?"]],
  ["Ulipristal or levonorgestrel",["Ulipristal up to 120 hours; levonorgestrel up to 72 hours (double dose if BMI over 26 or weight over 70 kg)?","Enzyme-inducing drugs (copper IUD preferred)?"],["Already pregnant?"]],
  ["STI risk, pregnancy, safeguarding",["New partner, STI test offered?","Pregnancy test in 3 weeks?","Under 16, older partner?"],["Safe, consensual, low risk?"]]]);

A("Mental health");
S2("self-harm","Self-harm or suicidal thoughts",["suicidal","self harm","overdose thoughts"],[5,6],
 ["Plans, means, recent attempt, or final acts — same-day crisis assessment","Psychosis or command hallucinations","Under 18, or a dependent child or vulnerable adult at risk","Intoxication"],
 [["Distress in crisis with fleeting thoughts",["Thoughts without plans, protective factors, recent stressor?"],["Specific plan or intent?"]],
  ["Depression, personality disorder, substance misuse",["Low mood for weeks, anhedonia?","Long-standing pattern of self-harm?","Alcohol or drugs?"],["No underlying disorder?"]],
  ["High-risk suicidal intent or psychosis",["Plan, means, timing, hopelessness, recent loss, male, older, alone?","Hearing voices telling them to harm?"],["Robust safety plan and support?"]]]);
S2("psychosis","Hearing voices or unusual beliefs",["psychosis","paranoia","hallucinations","delusions","mania"],[5,6],
 ["Risk to self or others, command hallucinations","Acute confusion or new neurology (organic cause)","First episode (refer early intervention in psychosis)"],
 [["Stress-related or substance-induced experiences",["Cannabis, amphetamines or alcohol withdrawal?"],["Persisting when abstinent?"]],
  ["Schizophrenia, bipolar mania, psychotic depression",["Voices commenting, thought insertion, functional decline?","Elevated mood, no sleep, pressured speech?"],["Fleeting, insight intact?"]],
  ["Delirium, dementia, brain lesion, medicine",["Fluctuating confusion, new illness?","Steroids, levodopa?","Older, new neurological signs?"],["Clear consciousness, normal exam?"]]]);
S2("eating","Eating or weight concerns",["anorexia","bulimia","eating disorder","binge eating"],[5,1],
 ["BMI under 13, rapid weight loss, bradycardia under 40, low BP, syncope (medical risk — urgent)","Low potassium from purging","Under 18 (refer to children's eating disorder service)"],
 [["Body image worry or dieting",["Healthy weight, no compensatory behaviours?"],["Vomiting, laxatives, restriction?"]],
  ["Bulimia, binge eating disorder, ARFID",["Binge-purge cycles, normal weight?","Avoidance of food types?"],["No binges?"]],
  ["Anorexia nervosa with medical instability or another cause",["Low BMI, amenorrhoea, fear of weight gain?","Diabetes (insulin omission), thyroid, coeliac, cancer?"],["Normal weight and bloods?"]]]);
S2("stress-work","Stress and fitness for work",["fit note","work stress","burnout","sick note"],[5,12],
 ["Suicidal thoughts","Bullying or harassment affecting safety","Alcohol or drug use to cope"],
 [["Work-related stress",["Workload, conflict, poor sleep, no core depressive symptoms?"],["Low mood most days for 2 weeks?"]],
  ["Depression or anxiety disorder",["PHQ-9 or GAD-7 raised, anhedonia?"],["Symptoms only about work?"]],
  ["Physical illness presenting as stress; occupational issue needing action",["Weight loss, fatigue, palpitations?","Safety-critical job, impaired performance?"],["Normal exam and bloods?"]]]);
S2("mus","Several unexplained physical symptoms",["medically unexplained","somatisation","functional symptoms","frequent attender"],[5,9],
 ["New red-flag symptom on a background of chronic symptoms","Weight loss, night sweats, blood loss","Depression or suicidal thoughts"],
 [["Persistent physical symptoms (functional)",["Several systems, normal tests, distress, long history?"],["Objective abnormal findings?"]],
  ["Depression, anxiety or health anxiety",["Low mood, worry, checking?"],["Mood normal?"]],
  ["Underlying physical disease",["New, different or progressive symptom? Abnormal bloods?"],["Stable for years, normal investigations?"]]]);

A("Metabolic and endocrine");
S2("thirst","Thirst and passing a lot of urine",["polyuria","polydipsia","thirsty"],[3,11],
 ["Vomiting, abdominal pain, drowsiness, ketones (DKA) — same day","Child with new thirst and weight loss (same-day paediatric referral for type 1 diabetes)","Confusion with very high glucose (HHS)"],
 [["Type 2 diabetes",["HbA1c 48 or more, overweight, gradual?"],["Normal glucose?"]],
  ["Hypercalcaemia, diuretics, lithium, habit drinking",["Calcium raised, constipation, confusion?","Lithium (nephrogenic diabetes insipidus)?"],["Normal calcium and drug history?"]],
  ["Type 1 diabetes or DKA",["Young, rapid weight loss, ketones?"],["Slow onset, no ketones?"]]]);
S2("weight-gain","Weight gain",["obesity","putting on weight"],[3,10],
 ["Rapid gain with oedema or breathlessness (heart failure, nephrotic)","Purple striae, proximal weakness, bruising (Cushing's)","Abdominal distension (ascites or mass)"],
 [["Diet and activity, life change",["Change in job, mood, quitting smoking?"],["Fluid not fat?"]],
  ["Medicines, hypothyroidism, PCOS",["Steroids, antipsychotics, insulin, sulfonylureas, pizotifen?","Tired, cold, constipated?","Irregular periods, hirsutism?"],["Normal TFT, no drug causes?"]],
  ["Fluid retention, Cushing's",["Swollen ankles, breathless?","Striae, bruising, high BP, glucose?"],["Normal exam?"]]]);
S2("hot-sweaty","Feeling hot, sweaty or shaky",["heat intolerance","sweating","hyperthyroid symptoms"],[3,9],
 ["Pulse over 120 or AF with high fever (thyroid storm)","Episodes of sweating, headache and palpitations with high BP (phaeochromocytoma)","Hypoglycaemia in a diabetic on insulin or a sulfonylurea"],
 [["Anxiety or menopause",["Worry, panic attacks?","Hot flushes, perimenopausal?"],["Weight loss, tremor, low TSH?"]],
  ["Hyperthyroidism or hypoglycaemia",["Weight loss, tremor, palpitations, low TSH?","Diabetic, shaky before meals?"],["Normal TSH and glucose?"]],
  ["Phaeochromocytoma, infection, lymphoma",["Paroxysms with high BP?","Fever, night sweats?"],["Normal bloods?"]]]);
S2("hirsutism","Excess hair or breast enlargement in a man",["hirsutism","gynaecomastia","excess hair"],[3,2],
 ["Rapid onset, deepening voice, clitoromegaly (androgen-secreting tumour)","Gynaecomastia: one-sided hard lump (breast cancer) or testicular lump"],
 [["PCOS (women) or pubertal gynaecomastia (boys)",["Irregular periods, acne, gradual since teens?","Teenage boy, tender breast bud?"],["Rapid recent onset?"]],
  ["Medicines or obesity",["Spironolactone, finasteride, cannabis, anabolic steroids, digoxin?","Fatty tissue without glandular disc?"],["No drug cause?"]],
  ["Tumour (adrenal, ovarian, testicular), liver disease or hypogonadism",["Rapid virilisation, very high testosterone?","Testicular lump, liver disease?"],["Normal testosterone, LFT and testes?"]]]);

A("Musculoskeletal");
S2("neck-pain","Neck pain",["cervical pain","stiff neck","whiplash"],[3,9],
 ["Fever with neck stiffness (meningitis)","Arm weakness, gait disturbance, clumsy hands (myelopathy)","Weight loss, cancer history, night pain (metastases)","Trauma in an older person or with neurology"],
 [["Non-specific neck pain or torticollis",["Stiffness after sleeping awkwardly or posture, no arm symptoms?"],["Pain down the arm with numbness?"]],
  ["Cervical radiculopathy or spondylosis",["Arm pain in a dermatome, tingling, reflex change?"],["Neck only?"]],
  ["Myelopathy, infection, malignancy, fracture",["Hand clumsiness, unsteady walking, upgoing plantars?","Fever, IV drug use?","Cancer history?"],["No red flags, improving?"]]]);
S2("elbow","Elbow pain",["tennis elbow","golfer's elbow","olecranon bursitis"],[3,9],
 ["Hot swollen elbow with fever (septic arthritis or bursitis)","Trauma with reduced extension (fracture)"],
 [["Lateral or medial epicondylitis",["Pain on the outer side, worse gripping or lifting?","Inner side, worse with wrist flexion?"],["Swollen joint?"]],
  ["Olecranon bursitis or ulnar nerve entrapment",["Soft swelling over the point of the elbow?","Tingling in the ring and little fingers?"],["Normal on examination?"]],
  ["Septic arthritis or bursitis, fracture",["Hot, red, very painful, fever?","Fall, unable to straighten?"],["Full movement, no fever?"]]]);
S2("hand-wrist","Hand or wrist pain",["carpal tunnel","trigger finger","de Quervain's","hand pain"],[3,9],
 ["Snuffbox tenderness after a fall (scaphoid fracture)","Hot swollen joint (septic arthritis, gout)","Hand infection after a bite or puncture (flexor sheath)"],
 [["Osteoarthritis or carpal tunnel",["Base of thumb and finger end-joint pain, older?","Tingling thumb to ring finger at night?"],["Several swollen joints with morning stiffness?"]],
  ["De Quervain's, trigger finger, ganglion",["Pain over the thumb side, positive Finkelstein's?","Finger locking?","Smooth lump on the wrist?"],["Systemic symptoms?"]],
  ["Rheumatoid arthritis, scaphoid fracture, infection",["Symmetrical small joint swelling, morning stiffness over 30 minutes?","Fall on outstretched hand?","Swelling along a finger after a puncture?"],["Single tendon, no swelling?"]]]);
S2("hip-pain","Hip pain",["hip arthritis","trochanteric bursitis","groin pain"],[3,4],
 ["Fall and unable to bear weight (fracture)","Child with a limp (see Limp)","Fever (septic arthritis)","Steroid or alcohol history with groin pain (avascular necrosis)"],
 [["Osteoarthritis or greater trochanteric pain syndrome",["Groin pain, stiffness, reduced internal rotation, over 45?","Pain over the outer hip, worse lying on it?"],["Pain in the buttock with back pain?"]],
  ["Referred pain from the back, hernia, PMR",["Buttock pain going down the leg?","Groin lump?","Both hips and shoulders stiff, over 50, high ESR?"],["Pain reproduced by hip movement?"]],
  ["Fracture, avascular necrosis, septic arthritis, bone metastases",["Can't weight-bear?","Night pain, cancer history?","Fever?"],["Normal X-ray, improving?"]]]);
S2("knee-pain","Knee pain",["knee injury","meniscal tear","knee arthritis"],[3,9],
 ["Hot swollen knee with fever (septic arthritis)","Unable to bear weight after injury (Ottawa knee rules: X-ray)","Locked knee that won't straighten","Child or teenager with knee pain (consider hip: SUFE)"],
 [["Osteoarthritis or patellofemoral pain",["Older, gradual, stiffness under 30 minutes?","Young, pain going downstairs or sitting?"],["Swelling after a twisting injury?"]],
  ["Meniscal or ligament injury, gout, pseudogout",["Twisting injury, locking or giving way?","Hot swollen knee, known gout?"],["Gradual?"]],
  ["Septic arthritis, fracture, referred hip pain",["Fever, unable to move?","Injury with bony tenderness?","Child with normal knee examination?"],["Full movement and no effusion?"]]]);
S2("foot-heel","Ankle, foot or heel pain",["plantar fasciitis","ankle sprain","bunion","foot pain"],[3,9],
 ["Ankle injury meeting Ottawa rules (X-ray)","Diabetic foot: ulcer, hot swollen foot (Charcot)","Sudden calf pain with a snap (Achilles rupture: Simmonds' test)"],
 [["Plantar fasciitis, sprain, osteoarthritis",["Heel pain on the first steps in the morning?","Inversion injury?"],["Hot red big toe?"]],
  ["Gout, Morton's neuroma, stress fracture, Achilles tendinopathy",["Sudden hot big toe joint?","Burning between toes?","Runner with point tenderness on a metatarsal?"],["Normal examination?"]],
  ["Achilles rupture, Charcot foot, septic arthritis, fracture",["Can't stand on tiptoe, positive Simmonds'?","Diabetic with a hot swollen foot?"],["Intact tendon, no warmth?"]]]);
S2("widespread-pain","Widespread pain",["fibromyalgia","aching all over","chronic pain"],[3,5],
 ["Weight loss, fever, night sweats","Proximal stiffness over 50 with high ESR (PMR)","Muscle weakness with raised CK (myositis)","Bone pain in an older person (myeloma)"],
 [["Fibromyalgia or chronic widespread pain",["Pain over 3 months, poor sleep, fatigue, normal bloods?"],["Raised inflammatory markers?"]],
  ["Hypothyroidism, vitamin D deficiency, statin myalgia, depression",["Low mood?","On a statin?","Low vitamin D, raised TSH?"],["Normal bloods and no drug cause?"]],
  ["PMR, inflammatory arthritis, myeloma, myositis",["Stiff shoulders and hips over 50?","Raised ESR, paraprotein, CK?"],["All tests normal?"]]]);
S2("muscle-weak","Muscle pain or weakness",["myalgia","weakness","statin muscle pain"],[3,10],
 ["Rapidly progressive weakness or breathing difficulty (Guillain–Barré)","Dark urine after exertion or statin (rhabdomyolysis)","Fatigable weakness, ptosis, swallowing difficulty (myasthenia)"],
 [["Statin myalgia, viral myalgia, deconditioning",["On a statin, symmetrical aches, CK normal or mildly raised?","Recent viral illness?"],["Objective weakness?"]],
  ["PMR, hypothyroidism, low vitamin D or potassium, steroid myopathy",["Stiff shoulders and hips?","Tired, cold?","On steroids?"],["Normal bloods?"]],
  ["Myositis, Guillain–Barré, myasthenia, motor neurone disease",["CK very high, rash?","Ascending weakness after infection?","Fasciculations, wasting?"],["Normal power on testing?"]]]);
S2("injury","Injury: possible fracture or sprain",["sprain","fracture","fall injury"],[6,4],
 ["Deformity, open wound or neurovascular compromise","Can't bear weight (Ottawa rules)","Injury not matching the story (safeguarding, all ages)","Fragility fracture in an older person (bone health)"],
 [["Soft tissue injury or sprain",["Can bear weight, no bony tenderness?"],["Bony tenderness at key points?"]],
  ["Fracture",["Bony tenderness, swelling, unable to use?"],["Normal X-ray?"]],
  ["Non-accidental injury, osteoporotic or pathological fracture",["Story inconsistent, delay in presenting?","Minor trauma, older, steroids?","Cancer history?"],["Clear mechanism, consistent story?"]]]);

A("Neurodevelopmental conditions");
S2("child-development-behaviour","Child's attention, behaviour or social development",["ADHD","autism","behaviour problems"],[1,7],
 ["Loss of skills already learnt (regression)","Safeguarding concerns","Hearing or vision loss not checked"],
 [["Normal variation or parenting stress",["Behaviour only in one setting, recent family change?"],["Problems at home and school for over 6 months?"]],
  ["ADHD or autism spectrum condition",["Inattention, hyperactivity in more than one setting?","Social communication difficulties, restricted interests?"],["Typical development?"]],
  ["Hearing loss, learning disability, abuse, epilepsy (absences)",["Not responding to name?","Staring spells?","Fearful, sexualised behaviour?"],["Normal hearing, no concerns?"]]]);

A("Neurology");
S2("stroke","Sudden weakness, facial droop or speech problem",["stroke","TIA","FAST","weakness"],[6,4],
 ["Symptoms now (999 — stroke)","Resolved symptoms (TIA): specialist within 24 hours; aspirin 300 mg unless bleeding risk","On anticoagulants or with a headache (haemorrhage)"],
 [["Stroke or TIA",["Sudden face, arm or leg weakness, speech or vision loss?"],["Gradual over weeks?"]],
  ["Hypoglycaemia, migraine with aura, Todd's paresis",["Low glucose?","Spreading symptoms then headache, previous similar?","After a seizure?"],["Normal glucose, no history?"]],
  ["Intracerebral haemorrhage, tumour, subdural",["Severe headache, anticoagulated?","Gradual over weeks, fall in an older person?"],["Complete recovery in minutes?"]]]);
S2("seizure","Seizure or fit",["fit","epilepsy","convulsion"],[6,3],
 ["Seizure over 5 minutes or repeated without recovery (status — 999)","First seizure (refer to first fit clinic; advise not to drive)","Fever, headache, confusion (meningitis, encephalitis)","Pregnant"],
 [["Vasovagal syncope (with jerks)",["Trigger, prodrome, brief jerks, quick recovery?"],["Tongue biting on the side, prolonged confusion?"]],
  ["Epileptic seizure or alcohol withdrawal",["Tongue bitten, confusion after, incontinence?","Heavy drinker stopping?"],["Clear vasovagal trigger?"]],
  ["Cardiac syncope, brain lesion, infection, hypoglycaemia",["During exertion, palpitations, family sudden death?","Focal neurology, headache?","Diabetic on insulin?"],["Normal ECG, examination?"]]]);
S2("bells","Facial weakness (no other signs)",["Bell's palsy","facial palsy"],[6,9],
 ["Forehead spared (upper motor neurone — stroke)","Other neurology or limb weakness","Ear vesicles (Ramsay Hunt)","Parotid lump, gradual onset (tumour)"],
 [["Bell's palsy",["Whole half of the face including the forehead, over 72 hours, no other signs? Prednisolone within 72 hours, eye protection"],["Forehead moves?"]],
  ["Ramsay Hunt syndrome or Lyme disease",["Ear pain with vesicles?","Tick bite, rash?"],["No ear signs?"]],
  ["Stroke, tumour, cholesteatoma",["Forehead spared, arm weakness?","Gradual, parotid mass, ear discharge?"],["Sudden, isolated, lower motor neurone?"]]]);

A("Renal and urology");
S2("scrotal","Scrotal pain or swelling",["testicular pain","torsion","epididymitis","testicular lump"],[2,6],
 ["Sudden severe testicular pain in a boy or young man (torsion — emergency surgical referral)","Hard painless testicular lump (cancer — suspected cancer pathway)","Fever and swelling of the perineum (Fournier's)"],
 [["Epididymo-orchitis or hydrocele",["Gradual pain, urinary symptoms, STI risk?","Painless soft swelling that transilluminates?"],["Sudden onset, high-riding testis?"]],
  ["Varicocele, inguinal hernia, epididymal cyst",["Bag of worms, dragging?","Swelling you can't get above?","Separate cyst above the testis?"],["Arises from the testis?"]],
  ["Testicular torsion or testicular cancer",["Sudden pain, vomiting, absent cremasteric reflex?","Hard lump in the body of the testis?"],["Tender epididymis only, gradual?"]]]);
S2("penile","Penile soreness, rash or tight foreskin",["balanitis","phimosis","paraphimosis","penile rash"],[2,3],
 ["Foreskin stuck behind the glans (paraphimosis — urgent)","Persistent lesion, ulcer or mass (penile cancer)","On an SGLT2 inhibitor with perineal pain and swelling (Fournier's gangrene)","Urinary retention"],
 [["Candidal or irritant balanitis",["Itchy red glans, diabetes or SGLT2 inhibitor, soaps?"],["Ulcer or wart?"]],
  ["STI, lichen sclerosus, psoriasis",["New partner, ulcer or discharge?","White scarring with tight foreskin?"],["Settles with antifungal?"]],
  ["Paraphimosis, penile cancer, Fournier's",["Swollen glans with retracted foreskin?","Persistent lesion over 3 weeks?","Severe pain, unwell?"],["Responds to treatment?"]]]);
S2("incontinence","Urinary incontinence",["leaking urine","stress incontinence","urge incontinence","overactive bladder"],[4,2],
 ["Saddle numbness, new back pain, leg weakness (cauda equina)","Haematuria or recurrent UTI","Palpable bladder (retention with overflow)","Vesicovaginal fistula after surgery or childbirth"],
 [["Stress incontinence",["Leaks with coughing, sneezing, exercise? Pelvic floor training 3 months"],["Sudden urge?"]],
  ["Urge incontinence or mixed; UTI, constipation, medicines",["Sudden urge, frequency, nocturia?","Diuretics, caffeine?"],["Only with coughing?"]],
  ["Overflow (retention), neurological cause, cancer",["Dribbling, palpable bladder, post-void residual?","MS, Parkinson's, spinal symptoms?","Blood in urine?"],["Normal post-void residual and neurology?"]]]);
S2("loin-pain","Loin pain",["renal colic","kidney stone","flank pain","pyelonephritis"],[6,9],
 ["Fever with loin pain (pyelonephritis or obstructed infected kidney — admit if obstructed)","Over 60 with new 'renal colic' (AAA)","Single kidney or anuria"],
 [["Renal colic (stones)",["Severe colicky loin to groin pain, can't keep still, blood in urine?"],["Fever, constant pain?"]],
  ["Pyelonephritis or musculoskeletal pain",["Fever, rigors, dysuria, renal angle tenderness?","Pain on movement, no urinary symptoms?"],["No fever?"]],
  ["Ruptured AAA, obstructed infected kidney, renal cancer",["Over 60, collapse, pulsatile mass?","Fever plus stone?","Haematuria with weight loss?"],["Young, typical colic, passes stone?"]]]);

A("Respiratory");
S2("haemoptysis","Coughing up blood",["haemoptysis","blood in sputum"],[3,9],
 ["Over 40 with haemoptysis (lung cancer — suspected cancer pathway, NG12)","Massive haemoptysis or breathlessness","Chest pain with calf swelling (PE)"],
 [["Chest infection or bronchitis",["Streaks with purulent sputum, short history?"],["Persists after the infection?"]],
  ["Bronchiectasis, TB, anticoagulation",["Long-term daily sputum?","Night sweats, weight loss, TB risk?","On a DOAC or warfarin?"],["Single episode with infection?"]],
  ["Lung cancer or pulmonary embolism",["Smoker over 40, weight loss, clubbing?","Sudden breathlessness, pleuritic pain?"],["Normal CXR and settles?"]]]);

A("Sexual health");
S2("genital-ulcer","Genital sores or ulcers",["genital herpes","genital ulcer","syphilis"],[2,9],
 ["Painless ulcer (syphilis — test, refer to GUM)","Ulcer in an older person, persistent (cancer)","Under 16 or abuse concerns"],
 [["Genital herpes",["Painful blisters then ulcers, tingling before?"],["Painless single ulcer?"]],
  ["Syphilis, trauma, Behçet's, fixed drug eruption",["Painless indurated ulcer, new partner?","Mouth ulcers too?","Same spot after a drug?"],["Typical painful recurrent blisters?"]],
  ["Penile or vulval cancer, LGV",["Persistent over 3 weeks, older, lichen sclerosus?","MSM with proctitis and nodes?"],["Heals within 2 weeks?"]]]);
S2("genital-lumps","Genital lumps",["genital warts","molluscum","lump"],[2,9],
 ["Persistent pigmented or ulcerated lump (cancer)","Child with genital warts (consider abuse)"],
 [["Genital warts or molluscum contagiosum",["Cauliflower-like lumps?","Small pearly dimpled papules?"],["Ulcerated or hard?"]],
  ["Normal anatomy (pearly penile papules, Fordyce spots), sebaceous cysts",["Small regular papules around the corona?"],["Recent change?"]],
  ["Cancer (VIN, penile intraepithelial neoplasia)",["Persistent, pigmented, itchy plaque, older?"],["Regressing?"]]]);
S2("sti-worry","STI contact or worry",["STI","sexually transmitted","partner notification","sexual health check"],[2,12],
 ["Sexual assault (SARC, emergency contraception, PEP)","Under 16, power imbalance (safeguarding)","HIV exposure within 72 hours (PEPSE)"],
 [["Low-risk worry",["Condom use, no symptoms, partner tested?"],["Contact of a confirmed STI?"]],
  ["Chlamydia, gonorrhoea, trichomonas",["Discharge, dysuria, partner treated?"],["Negative tests at the right window?"]],
  ["HIV, syphilis, hepatitis, PID or epididymitis",["MSM, sex abroad, injecting partner?","Pelvic pain, fever?"],["Negative window-period tests?"]]]);
S2("dyspareunia","Pain during sex",["dyspareunia","painful intercourse","vaginismus"],[2,5],
 ["Postcoital bleeding or abnormal cervix","Pelvic mass","Coercion or abuse"],
 [["Vaginal dryness or atrophy, thrush",["Postmenopausal, breastfeeding, dryness?","Itch and discharge?"],["Deep pain?"]],
  ["Vaginismus or vulvodynia; PID, endometriosis (deep)",["Pain at entry, involuntary tightening?","Deep pain, painful periods, pelvic tenderness?"],["Normal exam?"]],
  ["Pelvic mass, cancer, abuse",["Bleeding, mass?","Fear, relationship concerns?"],["Normal examination?"]]]);
S2("male-discharge","Discharge or burning in a man",["urethritis","dysuria man","penile discharge"],[2,9],
 ["Testicular pain or swelling (epididymitis)","Fever, joint pains, eye inflammation (reactive arthritis, disseminated gonorrhoea)"],
 [["Chlamydia or non-specific urethritis",["Mild clear discharge, new partner?"],["Older man with frequency, no STI risk?"]],
  ["Gonorrhoea, UTI, prostatitis",["Purulent discharge?","Older, frequency, perineal pain?"],["Negative NAAT?"]],
  ["Epididymo-orchitis, reactive arthritis, disseminated infection",["Testis pain?","Joint, eye or skin symptoms?"],["Discharge only?"]]]);

A("Smoking, alcohol and drugs");
S2("alcohol","Alcohol concerns",["drinking too much","alcohol dependence","AUDIT"],[5,3],
 ["Withdrawal fits or delirium tremens","Confusion, ataxia, eye signs (Wernicke's — thiamine)","Jaundice, haematemesis","Drink driving or children at risk"],
 [["Hazardous or harmful drinking",["AUDIT-C positive, over 14 units a week, no dependence?"],["Morning drinking, withdrawal?"]],
  ["Alcohol dependence",["Shakes, sweats in the morning, drinking to relieve them? SADQ?"],["Can stop without symptoms?"]],
  ["Alcohol-related liver disease, Wernicke's, depression or suicide risk",["Abnormal LFTs, low platelets?","Confused, unsteady?","Low mood?"],["Normal bloods and mood?"]]]);
S2("drugs","Drug use or dependence",["opioid dependence","cannabis","substance misuse"],[5,7],
 ["Overdose risk (reduced tolerance after prison or detox)","Injecting: abscesses, endocarditis, blood-borne viruses","Children at home (safeguarding)"],
 [["Recreational use",["Occasional use without harm?"],["Daily use, cravings?"]],
  ["Dependence on opioids, cannabis or stimulants; prescription misuse",["Withdrawal, tolerance, using despite harm?","Early requests, lost prescriptions?"],["Stable without escalation?"]],
  ["Overdose, BBV, psychosis",["Mixing opioids and benzodiazepines or alcohol?","Hepatitis C, HIV testing?","Paranoia with stimulants or cannabis?"],["Low-risk use?"]]]);
S2("smoking","Wants to stop smoking",["stop smoking","vaping","nicotine"],[3,10],
 ["Pregnant (refer to specialist service; NRT safe)","Mental illness (clozapine or olanzapine levels rise when stopping)","Symptoms of lung cancer or COPD"],
 [["Ready to quit: behavioural support plus medication",["Smokes within 30 minutes of waking? Previous attempts?"],["Not ready?"]],
  ["Medication choice: NRT combination, varenicline, e-cigarettes",["Combination NRT (patch plus short-acting)?","Varenicline: start 1 to 2 weeks before quit date?"],["Contraindications?"]],
  ["Underlying lung disease or interacting medicines",["Breathless, cough, haemoptysis?","Clozapine, olanzapine, warfarin, theophylline doses change?"],["Well, no interacting drugs?"]]]);

A("Urgent and unscheduled care");
S2("sepsis","Acutely unwell adult (possible sepsis)",["sepsis","unwell","NEWS2"],[6,4],
 ["NEWS2 5 or more, or any single parameter scoring 3 (urgent review; 7+ emergency)","Confusion, mottled skin, no urine for 18 hours","Non-blanching rash"],
 [["Viral illness, managed at home",["NEWS2 0 to 4, eating and drinking, clear source?"],["Any red-flag sepsis criteria?"]],
  ["Focal infection needing antibiotics (UTI, pneumonia, cellulitis)",["Clear source, stable observations?"],["Deteriorating?"]],
  ["Sepsis or septic shock",["RR 25+, systolic 90 or less, HR 130+, new confusion, SpO2 under 91%?"],["Normal observations?"]]]);
S2("head-injury","Head injury",["concussion","bang on the head"],[6,1],
 ["GCS under 15, loss of consciousness, vomiting, seizure, amnesia, focal neurology (refer for CT)","On anticoagulants (CT within 8 hours)","Child with injury not matching the story (safeguarding)","Over 65 with any of these"],
 [["Minor head injury",["No loss of consciousness, GCS 15, no vomiting, normal neurology?"],["Any NICE CT criteria?"]],
  ["Concussion",["Headache, dizziness, poor concentration after a minor injury?"],["Worsening?"]],
  ["Intracranial bleed (subdural in older or anticoagulated)",["Anticoagulated, older, alcohol, worsening confusion?"],["Normal CT?"]]]);
S2("overdose","Overdose or poisoning",["overdose","poisoning","paracetamol overdose"],[6,5],
 ["Any intentional overdose: A&E and risk assessment","Paracetamol: staggered or over 150 mg/kg needs treatment","Children who swallowed medicines or button batteries"],
 [["Accidental double dose",["One extra dose of a low-risk medicine? Check TOXBASE"],["Intentional?"]],
  ["Intentional overdose without high-risk substances",["Self-harm intent, paracetamol, SSRIs?"],["No intent?"]],
  ["High-risk overdose",["Tricyclics, opioids, iron, lithium, button battery, mixed?"],["Low-risk substance per TOXBASE?"]]]);

A("Children and young people");
S2("child-rash","Rash in a child (including non-blanching)",["non-blanching rash","purpura child","viral rash"],[1,6],
 ["Non-blanching rash with fever or unwell (meningococcal — IM benzylpenicillin, 999)","Kawasaki: fever 5 days, red eyes, lips, rash, swollen hands","Bruising pattern suggesting abuse"],
 [["Viral exanthem",["Blanching rash with a mild viral illness?"],["Non-blanching?"]],
  ["Chickenpox, scarlet fever, eczema, urticaria, HSP",["Sandpaper rash with sore throat?","Purpura on legs and buttocks with joint and tummy pain (HSP)?"],["Child very unwell?"]],
  ["Meningococcal sepsis, leukaemia, Kawasaki, NAI",["Non-blanching with fever?","Pallor, bruising, bone pain?","Fever 5 days with mucosal changes?"],["Well child with blanching rash?"]]]);
S2("child-limp","Limp or not weight-bearing",["limp","child hip pain","transient synovitis"],[1,6],
 ["Fever with a limp (septic arthritis — same day)","Under 3 or not explained by trauma (NAI)","Obese teen with knee or hip pain (SUFE)","Night pain, pallor, bruising (leukaemia, tumour)"],
 [["Transient synovitis or minor injury",["Age 3 to 10, after a viral illness, well, afebrile, weight-bearing?"],["Fever?"]],
  ["Perthes, SUFE, toddler's fracture",["Age 4 to 8 with gradual limp (Perthes)?","Teen, obese, knee pain (SUFE)?","Toddler after a twisting fall?"],["Normal X-ray?"]],
  ["Septic arthritis, osteomyelitis, leukaemia, NAI",["Fever, won't weight-bear, raised CRP?","Story doesn't fit?"],["Well, improving?"]]]);
S2("child-abdo","Abdominal pain in a child",["tummy ache","child abdominal pain"],[1,6],
 ["Bilious vomiting (malrotation — emergency)","Testicular pain in a boy (torsion)","Signs of appendicitis or peritonitis","Weight loss, diarrhoea with blood (IBD)","DKA: thirst, vomiting, deep breathing"],
 [["Constipation, viral illness, functional pain",["Hard stools, soiling?","Cold, mesenteric adenitis?","Recurrent, thriving?"],["Persistent focal pain?"]],
  ["UTI, gastroenteritis, abdominal migraine, coeliac",["Dysuria, fever?","Diarrhoea?","Faltering growth?"],["Normal urine?"]],
  ["Appendicitis, intussusception, torsion, DKA",["Pain moving to the right iliac fossa?","Infant with drawing up legs, redcurrant stool?","Testicular pain?"],["Settles, soft abdomen?"]]]);
S2("crying-baby","Crying or unsettled baby",["colic","crying infant","irritable baby"],[1,7],
 ["Fever under 3 months (38°C or more — same-day paediatric assessment)","Bilious vomiting, blood in stool, drawing up legs","Bruising or injuries in a non-mobile baby","Parent at the end of their tether (risk of shaken baby)"],
 [["Infantile colic",["Crying over 3 hours a day, 3 days a week, well, thriving, under 4 months?"],["Fever or not thriving?"]],
  ["Reflux, cow's milk protein allergy, hunger",["Vomits after feeds, arching?","Eczema, blood in stool, diarrhoea?"],["Thriving, no symptoms?"]],
  ["Serious infection, intussusception, NAI, hernia",["Fever, lethargy, poor feeding?","Lump in the groin?","Unexplained injury?"],["Normal examination?"]]]);
S2("baby-feeding","Baby feeding problems or poor weight gain",["faltering growth","reflux","baby not feeding"],[1,2],
 ["Fall across 2 centile spaces, or weight loss over 10% at birth not regained by 3 weeks","Projectile vomiting at 2 to 8 weeks (pyloric stenosis)","Bilious vomiting","Dehydration, fewer wet nappies"],
 [["Feeding technique, normal posseting",["Effortless small vomits, thriving?"],["Crossing centiles?"]],
  ["GORD, cow's milk protein allergy, tongue-tie",["Distress during feeds?","Eczema, blood in stools?","Clicking, poor latch?"],["Normal growth?"]],
  ["Pyloric stenosis, infection (UTI), heart or metabolic disease, neglect",["Projectile, hungry after?","Breathless while feeding, murmur?","Social concerns?"],["Thriving?"]]]);
S2("newborn-jaundice","Jaundice in a newborn",["neonatal jaundice","yellow baby"],[1,6],
 ["Jaundice in the first 24 hours (haemolysis — same day)","Pale chalky stools or dark urine (biliary atresia — urgent)","Jaundice beyond 14 days term (21 days preterm): prolonged jaundice screen","Unwell, poor feeding, lethargy"],
 [["Physiological or breast milk jaundice",["Appears day 2 to 3, well, feeding?"],["Within 24 hours or prolonged?"]],
  ["Infection, dehydration, haemolysis",["Poor feeding, fever?","Blood group incompatibility?"],["Well, normal bilirubin?"]],
  ["Biliary atresia or hypothyroidism",["Pale stools, dark urine, conjugated bilirubin raised?"],["Normal stool colour?"]]]);
S2("child-constipation","Constipation in a child",["constipation child","soiling"],[1,10],
 ["Present from birth or first weeks (Hirschsprung's)","Leg weakness, abnormal lower limb neurology or spine","Faltering growth, abdominal distension","Concerns about abuse"],
 [["Idiopathic constipation",["Hard painful stools, withholding, after weaning or potty training? Macrogol disimpaction then maintenance"],["Delayed meconium?"]],
  ["Diet, fluids, anal fissure, hypothyroidism, coeliac",["Low fibre, painful bleeding?","Poor growth?"],["Normal growth?"]],
  ["Hirschsprung's, spinal problem, abuse",["Delayed meconium over 48 hours?","Neurological signs, sacral dimple?"],["Normal history and exam?"]]]);
S2("enuresis","Bedwetting or daytime wetting",["nocturnal enuresis","bedwetting","wetting"],[1,7],
 ["Daytime symptoms in an older child (bladder dysfunction)","Weight loss, thirst (diabetes)","Secondary enuresis after being dry (stress, abuse, UTI)"],
 [["Primary nocturnal enuresis",["Wet only at night, never dry, over 5? Alarm or desmopressin"],["Previously dry?"]],
  ["Constipation, UTI, overactive bladder",["Hard stools?","Dysuria?","Urgency in the day?"],["Normal urine?"]],
  ["Diabetes, safeguarding concerns",["Thirsty, losing weight, glucose in urine?","New onset with emotional change?"],["Normal urinalysis?"]]]);
S2("dev-delay","Delayed development",["developmental delay","late walking","speech delay"],[1,7],
 ["Loss of skills (regression)","Not walking by 18 months (check CK in boys — Duchenne)","No words by 18 months or no smile by 8 weeks","Abnormal head growth"],
 [["Normal variation or prematurity",["Correct for prematurity? Slight delay in one domain?"],["Several domains?"]],
  ["Hearing loss, ASD, cerebral palsy",["Not responding to sounds?","Social communication?","Abnormal tone?"],["Normal hearing and tone?"]],
  ["Muscular dystrophy, metabolic or genetic disorder, neglect",["Gowers' sign, raised CK?","Regression, dysmorphism?","Neglect concerns?"],["Catching up?"]]]);
S2("child-injury","Injury in a baby or young child (safeguarding)",["non-accidental injury","bruise baby","NAI"],[1,7],
 ["Any bruise in a non-mobile baby — refer to safeguarding same day","Injury not matching the story or development","Delay in presenting, repeated injuries","Torn frenulum, burns, bites"],
 [["Accidental injury consistent with development",["Mobile child, bony prominences (shins, forehead), clear story?"],["Non-mobile?"]],
  ["Medical cause (bleeding disorder, Mongolian blue spot)",["Blue-grey patches from birth?","Easy bleeding, family history?"],["Normal FBC and clotting?"]],
  ["Non-accidental injury",["Bruises on ears, neck, trunk, buttocks, patterned?","Story changes?"],["Fully consistent?"]]]);

A("Older adults");
S2("falls","Falls",["fall","unsteady","frailty fall"],[4,6],
 ["Head injury on anticoagulants","Unable to get up, long lie (rhabdomyolysis)","Fall with blackout (cardiac)","Fragility fracture"],
 [["Mechanical fall with frailty",["Tripped, poor balance, environmental hazards?"],["Blackout?"]],
  ["Medicines, postural hypotension, poor vision, UTI, delirium",["Sedatives, antihypertensives?","Postural drop over 20 systolic?"],["Normal lying and standing BP?"]],
  ["Cardiac syncope, stroke, subdural",["No warning, palpitations?","New neurology, confusion?"],["Clearly mechanical?"]]]);
S2("delirium","Acute confusion",["delirium","confused","acute confusion"],[4,6],
 ["Reduced consciousness, sepsis","Head injury or anticoagulants (subdural)","Hypoglycaemia","Alcohol withdrawal"],
 [["Infection (UTI, chest), constipation, urinary retention",["Fever, cough, dysuria? Bowels? Bladder?"],["No source?"]],
  ["Medicines, dehydration, electrolytes, pain",["New anticholinergic, opioid, sedative?","Low sodium, high calcium?"],["Normal bloods?"]],
  ["Stroke, subdural, sepsis, hypoglycaemia",["Focal neurology, fall?","NEWS2 raised?"],["Clear reversible cause?"]]]);
S2("decline","General decline or not coping at home",["not coping","frailty","failure to thrive older"],[4,7],
 ["Weight loss, anaemia, raised calcium (cancer)","Self-neglect or abuse (safeguarding)","Acute illness (delirium)"],
 [["Frailty",["Slowing, low activity, falls, Rockwood frailty score?"],["Sudden change?"]],
  ["Depression, dementia, medicines, carer breakdown",["Low mood?","Memory decline?","Polypharmacy?","Carer unwell?"],["Normal mood and memory?"]],
  ["Cancer, heart failure, infection, abuse",["Weight loss, blood tests abnormal?","Unexplained injuries?"],["Normal bloods?"]]]);

A("End of life");
S2("eol-symptoms","Symptoms in the last days of life",["palliative","end of life","anticipatory medicines"],[4,3],
 ["Uncontrolled pain, breathlessness, agitation (contact palliative care)","Reversible cause (hypercalcaemia, cord compression, SVCO)","Carer crisis"],
 [["Expected dying",["Bed-bound, not eating, reduced consciousness? Anticipatory medicines: morphine, midazolam, levomepromazine or haloperidol, glycopyrronium"],["Sudden change?"]],
  ["Reversible problem: constipation, retention, infection, opioid toxicity",["Agitated, palpable bladder, myoclonus?"],["No reversible cause?"]],
  ["Oncological emergency",["Back pain with leg weakness (cord compression)?","Facial swelling (SVCO)?","Confusion, thirst (calcium)?"],["Comfortable?"]]]);

A("Long-term conditions and cancer");
S2("groin-axilla-lump","Lump in the groin or armpit",["lymph node","inguinal hernia","axillary lump"],[3,9],
 ["Node over 2 cm, hard, fixed or growing; with night sweats or weight loss (lymphoma)","Irreducible, painful groin lump (strangulated hernia)","Axillary lump over 30 (breast cancer — NG12)"],
 [["Reactive lymph node, sebaceous cyst, lipoma",["Tender, small, recent infection?","Smooth, mobile, punctum?"],["Hard, fixed, growing?"]],
  ["Inguinal or femoral hernia",["Cough impulse, reduces?","Femoral: below and lateral to pubic tubercle (refer urgently)?"],["Doesn't reduce?"]],
  ["Lymphoma, metastatic cancer, strangulation",["Painless rubbery nodes, B symptoms?","Breast lump?","Painful irreducible?"],["Resolves within 6 weeks?"]]]);

/* area for the original entries */
SYMPTOMS.forEach(s=>{if(!s.area)s.area=SYM_AREA_OLD[s.id]||"Other"});
const SYM_AREAS=[...new Set(SYMPTOMS.map(s=>s.area))];
