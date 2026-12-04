/* Road to GP · starter symptom library for "My cases".
   Each presentation: red flags, then three differentials in fixed roles:
   [0] most likely, [1] important alternative, [2] must not miss.
   Each differential: [name, questions that rule it in, questions that rule it out].
   For revision and SCA practice only, based on NICE CKS at the time of writing. Not clinical advice.
   Your own edits and new symptoms are kept in your synced case data and take priority over these. */
const SYM_ROLES=["Most likely","Important alternative","Must not miss"];
const SYMPTOMS=[];
function S(id,name,aka,ceg,red,dx){SYMPTOMS.push({id,name,aka,ceg,red,dx})}

S("chest-pain","Chest pain",["chest tightness","angina"],[3,6],
 ["Pain at rest or lasting over 15 minutes","Breathless, sweaty, clammy or collapsed","Pain spreading to the back, tearing","Haemoptysis or calf swelling"],
 [["Musculoskeletal chest wall pain",["Is it sharp and in one spot you can point to?","Does pressing on it, moving or twisting make it worse?","Any recent strain, lifting or cough?"],["Does it come on with exertion and ease with rest?"]],
  ["Stable angina",["Is it a tightness that comes on with walking or stairs and settles within minutes of rest?","Does GTN ease it?","Smoker, diabetes, high BP, cholesterol or family history?"],["Is it worse when you press on it or breathe in?"]],
  ["Acute coronary syndrome or pulmonary embolism",["Did it come on at rest, or has it been getting worse over days?","Any breathlessness, sweating, sickness or fainting?","Recent surgery, long journey, leg swelling or coughing blood?"],["Has it been unchanged for months, only on exertion?"]]]);
S("breathless","Breathlessness",["shortness of breath","sob","dyspnoea"],[3,6],
 ["Breathless at rest or speaking in short sentences","Chest pain, haemoptysis or calf swelling","New confusion, cyanosis or SpO2 under 92%","Stridor"],
 [["Asthma or COPD",["Any wheeze, cough or tight chest, worse at night or with exercise?","Do you smoke, or have you smoked?","Does your inhaler help?"],["Is it worse lying flat, with swollen ankles?"]],
  ["Heart failure",["Are you more breathless lying flat, or waking breathless at night?","Have your ankles been swelling?","Any past heart attack or high blood pressure?"],["Is it only with colds, with a normal NT-proBNP?"]],
  ["Pulmonary embolism",["Did it come on suddenly?","Any sharp pain on breathing in, or coughing blood?","Recent surgery, immobility, long travel, pregnancy, the pill or cancer?"],["Has it built up slowly over months?"]]]);
S("cough","Cough",["chesty cough","persistent cough"],[3,6],
 ["Haemoptysis","Weight loss, night sweats or hoarseness over 3 weeks","Cough over 3 weeks in a smoker over 40","Breathless, confused or high resp rate"],
 [["Viral upper respiratory infection",["Has it been under 3 weeks, with a cold or sore throat at the start?","Is it improving?"],["Any fever over a few days, breathlessness or chest pain?"]],
  ["Asthma, reflux or post-nasal drip",["Is it worse at night, with exercise or after meals?","Any wheeze, heartburn or a blocked nose?","Do you take an ACE inhibitor?"],["Any weight loss or blood?"]],
  ["Lung cancer or TB",["Any blood in the phlegm, weight loss or night sweats?","Do you smoke, and has it lasted over 3 weeks?","Any travel or contact with TB?"],["Normal chest X-ray and settling?"]]]);
S("palpitations","Palpitations",["racing heart","heart flutter","irregular heartbeat"],[3,6],
 ["Palpitations with blackout or near-blackout","Chest pain or breathlessness with them","Family history of sudden death under 40","Palpitations on exercise"],
 [["Ectopic beats or anxiety",["Does it feel like a missed or extra beat?","Is it worse with caffeine, alcohol, stress or lying down at night?","Short-lived and settles on its own?"],["Is the pulse irregularly irregular on the ECG?"]],
  ["Atrial fibrillation",["Is the heartbeat fast and irregular?","Any breathlessness, tiredness or reduced exercise?","High BP, alcohol, thyroid problems or heart disease?"],["Is the ECG during symptoms normal sinus rhythm?"]],
  ["Ventricular arrhythmia or structural heart disease",["Have you fainted, or nearly, with it?","Does it happen on exertion?","Anyone in the family die suddenly when young?"],["Normal ECG, no syncope, no family history?"]]]);
S("headache","Headache",["head pain","migraine"],[6,9],
 ["Sudden worst-ever headache (thunderclap)","Fever, neck stiffness or rash","New neurological signs, confusion or seizure","Worse on lying, coughing or straining, with vomiting","New headache over 50 with jaw pain or scalp tenderness"],
 [["Tension-type or migraine",["Is it a band-like tightness, or one-sided and throbbing?","Any aura, nausea or light sensitivity?","Is it episodic, with normal between?"],["Is it new, progressive or waking you from sleep?"]],
  ["Medication-overuse headache",["How many days a month do you take painkillers?","Is it there most days, worse on waking?","Did it start after a long run of headaches?"],["Do you take painkillers on fewer than 10 days a month?"]],
  ["Subarachnoid haemorrhage, meningitis, raised pressure or giant cell arteritis",["Did it reach full strength within a minute?","Any fever, stiff neck, rash or confusion?","Worse lying down or coughing, with vomiting?","Over 50 with pain chewing or a tender scalp?"],["Is it the same pattern you've had for years, with a normal exam?"]]]);
S("dizziness","Dizziness",["vertigo","light-headed","off balance"],[4,9],
 ["Vertigo with new neurological signs, slurred speech or double vision","Sudden hearing loss","Can't walk unaided","Dizziness with chest pain or palpitations"],
 [["Benign paroxysmal positional vertigo",["Does the room spin when you turn over in bed or look up?","Does each episode last under a minute?","Is Dix-Hallpike positive?"],["Is it constant, or there without moving your head?"]],
  ["Postural hypotension or medicines",["Is it light-headed on standing up?","Any new BP tablets, diuretics or alpha-blockers?","Is the BP drop over 20 on standing?"],["Is it a spinning sensation lasting hours?"]],
  ["Posterior circulation stroke or TIA",["Any double vision, slurred speech, weakness or numbness?","Can you walk in a straight line?","Is it sudden and constant?"],["Is it brief, positional, with a normal neuro exam?"]]]);
S("collapse","Blackout or collapse",["faint","syncope","passed out","fit"],[6,9],
 ["Collapse on exertion or lying down","Palpitations or chest pain beforehand","Family history of sudden death","Abnormal ECG","Injury, or no warning at all"],
 [["Vasovagal syncope",["Were you standing, hot or upset?","Did you feel warm, sweaty or sick, with vision fading first?","Quick recovery without confusion?"],["Did it happen while exercising or lying down?"]],
  ["Seizure",["Did anyone see jerking, a bitten tongue or incontinence?","Were you confused or drowsy for a while afterwards?","Any warning smell or feeling?"],["Did you recover fully within seconds?"]],
  ["Cardiac syncope",["Did it happen on exertion, or with no warning?","Any palpitations or chest pain beforehand?","Abnormal ECG, heart disease or a family history of sudden death?"],["Clear vasovagal trigger and a normal ECG?"]]]);
S("tatt","Tired all the time",["fatigue","tiredness","exhausted","no energy"],[9,5],
 ["Weight loss, night sweats or fever","Lymph nodes or abnormal bleeding","Breathlessness or chest pain","Thoughts of self-harm"],
 [["Low mood, stress or poor sleep",["How are you sleeping, and how is your mood?","Any stress at work or at home?","Do you still enjoy things?"],["Is anything abnormal on the bloods?"]],
  ["Anaemia, hypothyroidism or diabetes",["Any heavy periods, dark stools or diet change?","Feeling cold, constipated or gaining weight?","Thirsty or passing more urine?"],["Normal FBC, ferritin, TFT, HbA1c and glucose?"]],
  ["Cancer or other serious illness",["Any weight loss, night sweats or new lumps?","Any change in bowels, bleeding or a cough over 3 weeks?","Over 60 with new symptoms?"],["Bloods normal and the timeline matches a clear stressor?"]]]);
S("weight-loss","Unintentional weight loss",["losing weight"],[9,3],
 ["Over 5% in 6 to 12 months without trying","Any bleeding, dysphagia, new lump or persistent change in bowels","Night sweats or fever","Over 60"],
 [["Low mood, poor intake or social reasons",["How is your appetite, mood and money for food?","Who does the shopping and cooking?","Any problems with teeth or swallowing?"],["Is there a physical sign or abnormal blood result?"]],
  ["Diabetes, hyperthyroidism or malabsorption",["Thirsty, passing more urine?","Hot, shaky, palpitations, diarrhoea?","Bloating, loose pale stools?"],["Normal HbA1c, TFT and coeliac serology?"]],
  ["Cancer",["Any bleeding, dysphagia, cough, change in bowels or new lump?","Night sweats or itch?","Smoker or over 60?"],["Weight stable once a clear cause is treated?"]]]);
S("abdo-pain","Abdominal pain",["tummy pain","stomach ache","belly pain"],[6,9],
 ["Peritonism, guarding or rigid abdomen","Pregnancy possible with pain or bleeding","Vomiting with no bowel movement or wind","Pulsatile mass or pain to the back in an older person","Blood in vomit or black stools"],
 [["Irritable bowel syndrome or gastroenteritis",["Is it relieved by opening your bowels, with bloating?","Has it come and gone for months, with a change in stool form?","Any recent food or unwell contacts?"],["Any red flags, weight loss or onset over 60?"]],
  ["Gallstones, urinary tract or gynaecological cause",["Is it right upper pain after fatty food?","Any burning urine, loin pain or fever?","Could you be pregnant? Any discharge or pain with sex?"],["Normal urine dip and negative pregnancy test?"]],
  ["Appendicitis, ectopic pregnancy, perforation or AAA",["Did it start central and move to the right side?","Is it worse on moving or coughing?","Any missed period or vaginal bleeding?","Older smoker with back pain and dizziness?"],["Soft, non-tender abdomen, settling over hours?"]]]);
S("dyspepsia","Indigestion or heartburn",["dyspepsia","reflux","acid"],[3,10],
 ["Dysphagia","Weight loss over 55","Upper abdominal mass","Vomiting blood or black stools","Iron-deficiency anaemia"],
 [["Functional dyspepsia or reflux",["Is it a burning that rises after meals or lying down?","Worse with spicy food, alcohol, coffee or weight gain?","Does an antacid help?"],["Any weight loss, difficulty swallowing or bleeding?"]],
  ["Peptic ulcer or H. pylori",["Do you take NSAIDs or aspirin?","Is the pain gnawing, eased or worsened by food?","Positive H. pylori test?"],["Negative H. pylori, no NSAIDs, settled with a PPI?"]],
  ["Oesophageal or gastric cancer",["Any food sticking, weight loss or vomiting?","Over 55 with weight loss?","Anaemia or a mass?"],["Short history in a young person, settled on treatment?"]]]);
S("diarrhoea","Diarrhoea or change in bowel habit",["loose stools","change in bowels","runs"],[6,3],
 ["Blood in the stool","Over 60 with persistent change","Weight loss or anaemia","Dehydration or nocturnal diarrhoea","Recent antibiotics or hospital stay"],
 [["Infective gastroenteritis",["Did it start suddenly, with vomiting or contacts unwell?","Any recent travel or takeaway food?","Is it settling within a week?"],["Has it lasted over 4 weeks?"]],
  ["IBS, coeliac or medicine side effect",["Is it long-standing, with bloating and relief on opening bowels?","Any new metformin, PPI, antibiotic or laxative?","Positive coeliac serology?"],["Is there blood, weight loss or anaemia?"]],
  ["Colorectal cancer or inflammatory bowel disease",["Any blood, mucus or urgency, or waking at night to go?","Weight loss, anaemia or a raised FIT?","Family history of bowel cancer or IBD?"],["Normal FIT, FBC and calprotectin?"]]]);
S("constipation","Constipation",["can't open bowels","hard stools"],[4,10],
 ["New constipation over 50 or with weight loss","Rectal bleeding or anaemia","Vomiting, distension, no wind","Back pain with leg weakness or saddle numbness"],
 [["Diet, fluids or inactivity",["How much fibre and fluid do you have?","Any change in routine, mobility or toileting?","Long-standing with no red flags?"],["Is this new, with weight loss or blood?"]],
  ["Medicines or metabolic cause",["Any opioids, iron, anticholinergics or calcium channel blockers?","Thirsty, confused or tired (calcium, thyroid)?","Abnormal calcium or TFT?"],["No new medicines and normal bloods?"]],
  ["Colorectal cancer or obstruction",["New change over 50, with blood or weight loss?","Not passing wind, with a swollen tummy or vomiting?","Raised FIT or anaemia?"],["Normal FIT, normal exam, long history?"]]]);
S("rectal-bleed","Rectal bleeding",["blood in stool","bleeding from bottom","pr bleed"],[3,6],
 ["Over 50 with bleeding","Change in bowel habit, weight loss or anaemia","Abdominal or rectal mass","Heavy bleeding or haemodynamic compromise"],
 [["Haemorrhoids or anal fissure",["Is it bright red on the paper or on the stool surface?","Pain on opening your bowels (fissure) or a lump (piles)?","Any straining or constipation?"],["Is the blood mixed in, dark, or with a bowel change?"]],
  ["Inflammatory bowel disease",["Any diarrhoea with mucus or urgency?","Abdominal pain, weight loss or mouth ulcers?","Raised calprotectin?"],["Normal calprotectin, formed stools?"]],
  ["Colorectal cancer",["Over 50, or blood mixed with stool?","Change in bowel habit, weight loss or anaemia?","Raised FIT or a mass?"],["Young, clear fissure on exam, normal FIT?"]]]);
S("dysphagia","Difficulty swallowing",["food sticking","dysphagia"],[3,9],
 ["Any true dysphagia (food sticking)","Weight loss","Progressive over weeks, solids then liquids","Hoarseness or neck lump"],
 [["Reflux with oesophagitis",["Long history of heartburn?","Is it intermittent and mild?","Does a PPI help?"],["Is it progressive, with weight loss?"]],
  ["Globus or a motility problem",["Is it a lump feeling between swallows, not during eating?","Both solids and liquids from the start?","Worse with stress?"],["Does food actually stick when swallowing?"]],
  ["Oesophageal cancer",["Is it getting worse, solids first?","Any weight loss or vomiting?","Over 55, smoker, alcohol or Barrett's?"],["(Always refer true dysphagia: 2-week wait)"]]]);
S("back-pain","Low back pain",["lumbar pain","sciatica","back ache"],[3,6],
 ["Saddle numbness, new bladder or bowel problems","Bilateral or progressive leg weakness","History of cancer, weight loss or night pain","Fever, IV drug use or immunosuppression","Under 20 or over 50 with new pain, or trauma"],
 [["Non-specific mechanical back pain",["Did it start with lifting or twisting?","Worse with movement, better with rest?","Able to walk, no leg symptoms?"],["Any red flags, or pain at night that doesn't settle?"]],
  ["Sciatica or inflammatory back pain",["Shooting pain below the knee, with numbness?","Positive straight-leg raise?","Under 40, morning stiffness over 30 minutes, better with exercise?"],["Pain only in the back, worse with activity?"]],
  ["Cauda equina, metastases, infection or fracture",["Any numbness between the legs or trouble passing urine?","History of cancer, weight loss or constant night pain?","Fever, IV drug use or steroids?"],["None of the red flags, normal neuro exam?"]]]);
S("hot-joint","Painful swollen joint",["swollen knee","hot joint","joint swelling"],[6,3],
 ["Hot, swollen joint with fever or unwell","Prosthetic joint","Immunosuppressed","Unable to bear weight after injury"],
 [["Gout",["Did it come on overnight, very painful, often big toe?","Any diuretics, alcohol, red meat or kidney disease?","Previous attacks?"],["Is the patient unwell with fever?"]],
  ["Osteoarthritis flare or injury",["Over 45, with pain on activity and stiffness under 30 minutes?","Any twist or knock?","Crepitus, bony swelling?"],["Is the joint hot and red?"]],
  ["Septic arthritis",["Fever or feeling unwell?","Can't move the joint at all?","Prosthetic joint, diabetes, steroids or recent joint injection?"],["Afebrile, with a clear gout or injury story?"]]]);
S("joints-many","Pain and stiffness in several joints",["polyarthralgia","stiff hands","aching joints"],[3,9],
 ["Synovitis (swollen joints)","Stiffness over an hour in the morning","Rash, fever, red eyes or weight loss","Over 50 with shoulder and hip girdle pain and stiffness"],
 [["Osteoarthritis",["Pain worse with use, short stiffness?","Knees, hips, base of thumb or end finger joints?","Bony swellings, over 45?"],["Are the joints soft and swollen, with long morning stiffness?"]],
  ["Polymyalgia rheumatica or viral arthralgia",["Over 50, shoulder and hip stiffness, raised ESR/CRP?","Recent viral illness or rash?","Better quickly with steroids?"],["Small joints of the hands swollen?"]],
  ["Rheumatoid or other inflammatory arthritis",["Swelling of small hand or foot joints, squeeze test positive?","Stiffness over an hour in the morning?","Psoriasis, IBD, eye inflammation or family history?"],["No swelling, short stiffness, normal CRP?"]]]);
S("shoulder","Shoulder pain",["frozen shoulder","painful shoulder"],[3,9],
 ["Red, hot, swollen shoulder or fever","Trauma with loss of movement","History of cancer, or a mass","Chest pain or breathlessness (referred pain)"],
 [["Rotator cuff tendinopathy",["Is it painful lifting your arm out to the side, painful arc?","Worse lying on it or reaching overhead?","Passive movement full?"],["Is passive external rotation lost?"]],
  ["Frozen shoulder or osteoarthritis",["Loss of external rotation, both active and passive?","Diabetes?","Gradual stiffness over months?"],["Full passive range of movement?"]],
  ["Referred pain: cardiac, lung apex or diaphragm",["Brought on by exertion, or with breathlessness?","Smoker with weight loss or arm weakness?","Normal shoulder exam?"],["Pain reproduced by shoulder movements?"]]]);
S("leg-swelling","Leg swelling",["swollen ankles","calf swelling","oedema"],[3,6],
 ["One swollen, painful calf","Breathless or chest pain","Hot, red, spreading skin with fever"],
 [["Venous insufficiency or medicines",["Both legs, worse at the end of the day?","Varicose veins or skin changes?","Taking amlodipine or other calcium channel blockers?"],["Is it one leg, sudden and painful?"]],
  ["Heart failure, kidney or liver disease",["Breathless lying flat?","Swelling elsewhere, frothy urine, low albumin?","Alcohol or liver disease?"],["Normal NT-proBNP, urine and LFTs?"]],
  ["Deep vein thrombosis or cellulitis",["Is one calf swollen by over 3 cm, tender along the veins?","Recent surgery, travel, cancer, pill or pregnancy?","Hot red spreading skin with fever?"],["Wells score low and D-dimer negative?"]]]);
S("rash","Itchy rash",["skin rash","itch","spots"],[9,3],
 ["Rash with fever, non-blanching or unwell","Mucosal involvement or blistering","Rapidly spreading","Rash after a new medicine"],
 [["Eczema or contact dermatitis",["Dry, itchy, in flexures or where something touched?","History of atopy?","Better with emollients and steroid?"],["Burrows, or itch worse at night in the household?"]],
  ["Scabies, urticaria or fungal infection",["Itch worse at night, others in the house itchy, burrows in finger webs?","Wheals that come and go within 24 hours?","Annular with scaling edge?"],["Fixed plaques with no itch in others?"]],
  ["Meningococcal sepsis, SJS/TEN or drug reaction",["Non-blanching rash with fever?","Blistering, peeling, sore mouth or eyes?","Started a new drug in the last few weeks?"],["Well, blanching, long-standing rash?"]]]);
S("sore-throat","Sore throat",["tonsillitis","pharyngitis"],[6,10],
 ["Drooling, stridor or can't swallow fluids","Unilateral swelling, trismus (quinsy)","Immunosuppressed or on carbimazole or clozapine","Over 3 weeks in a smoker, hoarseness or neck lump"],
 [["Viral pharyngitis",["Any cough or cold symptoms?","FeverPAIN 0 to 1 or Centor 0 to 2?","Mild and settling?"],["Pus on tonsils, fever, no cough?"]],
  ["Bacterial tonsillitis or glandular fever",["Fever, pus on tonsils, tender neck nodes, no cough?","FeverPAIN 4 to 5?","Teenager, very tired, swollen glands, big spleen?"],["Cough and runny nose?"]],
  ["Quinsy, epiglottitis or agranulocytosis",["Muffled voice, can't open mouth, one side swollen?","Drooling or noisy breathing?","On carbimazole, clozapine or chemotherapy?"],["Swallowing fluids normally, symmetrical tonsils?"]]]);
S("earache","Earache",["ear pain","otitis"],[1,6],
 ["Swelling or tenderness behind the ear","Facial weakness","Unwell child, high fever","Persistent one-sided ear pain in a smoker (referred)"],
 [["Acute otitis media",["Recent cold, child, red bulging drum?","Fever, pulling at ear?","Discharge after pain eased (perforation)?"],["Pain on moving the outer ear?"]],
  ["Otitis externa or referred pain",["Pain moving the pinna, itchy canal, swimming?","Jaw or dental pain, TMJ clicking?","Normal ear exam?"],["Red bulging drum?"]],
  ["Mastoiditis or malignant otitis externa",["Swelling behind the ear, ear pushed forward?","Diabetic older person with severe pain and discharge?","Facial weakness?"],["Well, mild pain, settling in 3 days?"]]]);
S("red-eye","Red eye",["sore eye","conjunctivitis"],[6,9],
 ["Reduced vision","Severe pain or photophobia","Contact lens wearer","Fixed or irregular pupil, haloes","Trauma or chemical injury"],
 [["Conjunctivitis",["Gritty, sticky or itchy, both eyes?","Vision normal, no pain?","Hay fever or a cold?"],["Is vision reduced or is there real pain?"]],
  ["Subconjunctival haemorrhage or episcleritis",["Painless, bright red patch, normal vision?","Any coughing, straining or anticoagulant?","Mild discomfort, sectoral redness?"],["Pain, photophobia or reduced vision?"]],
  ["Acute glaucoma, keratitis, uveitis or scleritis",["Severe pain, headache, vomiting, haloes?","Photophobia with a small or irregular pupil?","Contact lenses with a painful red eye?"],["Normal vision, no pain, no photophobia?"]]]);
S("dysuria","Urinary symptoms (burning, frequency)",["uti","cystitis","dysuria"],[2,6],
 ["Fever, loin pain or rigors","Pregnant","Male","Visible haematuria","Unwell older person or new confusion"],
 [["Lower UTI",["Burning, frequency and urgency, new?","Cloudy urine, no vaginal discharge?","Dipstick nitrite positive?"],["Any vaginal discharge or itch?"]],
  ["STI or vaginal cause",["New partner, discharge or itch?","Pain with sex or bleeding after sex?","Urethral discharge in men?"],["Negative swabs and nitrite positive?"]],
  ["Pyelonephritis or urosepsis",["Fever, loin pain, vomiting?","Rigors, confusion, low BP?","Pregnant?"],["Afebrile, no loin pain?"]]]);
S("haematuria","Blood in the urine",["haematuria","red urine"],[3,11],
 ["Visible haematuria over 45 without UTI","Non-visible haematuria over 60 with dysuria or raised WCC","Weight loss or loin mass","Painless haematuria in a smoker"],
 [["UTI",["Burning and frequency at the same time?","Nitrites positive?","Clears after treatment?"],["Persists after UTI treated?"]],
  ["Stones or prostate cause",["Severe colicky loin-to-groin pain?","Older man with poor flow and frequency?","Recent exercise, periods or beetroot?"],["Painless with no other cause?"]],
  ["Bladder or kidney cancer",["Painless visible blood, over 45?","Smoker or dye/rubber industry?","Weight loss or a loin mass?"],["Clears completely after treated UTI in a young woman?"]]]);
S("male-luts","Men's urinary symptoms (flow, frequency, nocturia)",["prostate","nocturia","poor flow","luts"],[2,3],
 ["Hard, nodular prostate","Raised PSA for age","Haematuria","Retention, bone pain or weight loss"],
 [["Benign prostatic enlargement",["Weak stream, hesitancy, dribbling?","Smooth enlarged prostate?","IPSS score?"],["Hard or irregular prostate?"]],
  ["Overactive bladder, diabetes or too much fluid at night",["Urgency more than flow problems?","Thirsty, high HbA1c?","Late drinks, caffeine, alcohol, diuretics?"],["Weak stream and smooth enlarged prostate?"]],
  ["Prostate cancer",["Hard or nodular prostate on DRE?","Raised PSA, family history, Black ethnicity?","Bone pain or weight loss?"],["Normal DRE and PSA for age?"]]]);
S("discharge","Vaginal discharge",["discharge","thrush","itch down below"],[2],
 ["Pelvic pain, fever or pain with sex (PID)","Bleeding after sex or between periods","Pregnant","Under 16 or safeguarding concern"],
 [["Bacterial vaginosis or thrush",["Thin grey fishy-smelling discharge (BV)?","Thick white, itchy, sore (thrush)?","Recent antibiotics, diabetes, soap use?"],["New partner, pelvic pain?"]],
  ["Sexually transmitted infection",["New or more than one partner, no condom?","Bleeding after sex or between periods?","Partner with symptoms?"],["Negative NAAT?"]],
  ["Pelvic inflammatory disease or cervical cancer",["Lower abdominal pain, deep pain with sex, fever?","Cervical motion tenderness?","Post-coital bleeding, overdue smear?"],["No pain, normal cervix, normal smear?"]]]);
S("heavy-periods","Heavy periods",["menorrhagia","heavy bleeding"],[2],
 ["Bleeding between periods or after sex","Over 45 with change in pattern","Pelvic mass","Anaemia not responding to treatment"],
 [["Dysfunctional uterine bleeding",["Regular, heavy, no pain?","Normal exam?","Affecting work or life, flooding?"],["Irregular or intermenstrual bleeding?"]],
  ["Fibroids, adenomyosis or hypothyroidism",["Pelvic pressure, enlarged uterus?","Painful heavy periods?","Tired, cold, weight gain?"],["Normal pelvic exam and TFT?"]],
  ["Endometrial or cervical cancer",["Over 45, irregular or intermenstrual bleeding?","Bleeding after sex?","Obesity, PCOS, tamoxifen?"],["Young, regular cycle, normal exam?"]]]);
S("pmb","Postmenopausal bleeding",["pmb","bleeding after menopause"],[2,4],
 ["Any bleeding 12 months after the last period","On tamoxifen","Pelvic mass","Visible haematuria or rectal bleeding (check the source)"],
 [["Atrophic vaginitis",["Dry, sore vagina, pain with sex?","Small spot after sex?","Thin pale vaginal walls?"],["Is endometrial thickness over 4 mm?"]],
  ["Polyp or HRT-related",["On sequential HRT, bleeding at expected time?","Polyp seen?","Started HRT recently?"],["Unscheduled bleeding on HRT?"]],
  ["Endometrial cancer",["Any bleeding over 55 off HRT?","Obesity, diabetes, tamoxifen, nulliparity?","Thick endometrium on scan?"],["(Always 2-week wait referral)"]]]);
S("pelvic-pain","Pelvic pain",["lower abdominal pain","period pain"],[2,6],
 ["Positive pregnancy test with pain","Fever with pelvic tenderness","Sudden severe pain (torsion)","Ascites or mass over 50"],
 [["Primary dysmenorrhoea or endometriosis",["Pain with periods, starting before bleeding?","Deep pain with sex, painful bowel opening at periods?","Subfertility?"],["Pain unrelated to cycle, with fever?"]],
  ["PID or ovarian cyst",["Discharge, new partner, fever?","Cervical motion tenderness?","Pain mid-cycle or one-sided?"],["Negative swabs, normal scan?"]],
  ["Ectopic pregnancy, torsion or ovarian cancer",["Missed period, positive test, shoulder tip pain?","Sudden one-sided pain with vomiting?","Over 50, bloating, early satiety, raised CA125?"],["Negative pregnancy test, normal CA125?"]]]);
S("breast-lump","Breast lump",["lump in breast"],[2,3],
 ["Over 30 with an unexplained lump","Skin tethering, peau d'orange or nipple retraction","Axillary lump","Unilateral bloody nipple discharge"],
 [["Fibroadenoma or cyst",["Young, smooth, mobile lump?","Changes with the cycle?","Tender, appeared quickly (cyst)?"],["Over 30, hard and fixed?"]],
  ["Fibrocystic change or infection",["Lumpy, tender before periods, both sides?","Breastfeeding, red, hot, fever (mastitis)?","Settles after the period?"],["Discrete lump persisting after the period?"]],
  ["Breast cancer",["Hard, irregular, fixed lump?","Skin or nipple change, axillary lump?","Over 30, family history?"],["(Refer: 2-week wait if 30 or over with an unexplained lump)"]]]);
S("ed","Erectile dysfunction",["ed","impotence"],[2,3],
 ["Chest pain on exertion","Sudden onset with neurological symptoms","Low libido, small testes (hypogonadism)"],
 [["Psychogenic or relationship cause",["Sudden onset, situational?","Morning erections still present?","Stress, anxiety, low mood?"],["Gradual onset with no morning erections?"]],
  ["Medicine side effect",["Beta-blockers, thiazides, SSRIs, finasteride?","Started after a new medicine?","Alcohol or recreational drugs?"],["No medicines, and no link in time?"]],
  ["Cardiovascular disease, diabetes or low testosterone",["Gradual onset, smoker, high BP or cholesterol?","High HbA1c or glucose?","Low libido, low morning testosterone?"],["Normal QRISK factors, glucose and testosterone?"]]]);
S("low-mood","Low mood",["depression","feeling down","sad"],[5],
 ["Suicidal thoughts, plans or recent self-harm","Psychotic symptoms","Not eating or drinking","Safeguarding concerns (children or vulnerable adults)"],
 [["Depression",["Low mood or loss of interest most days for over 2 weeks?","Sleep, appetite, energy, concentration changed?","PHQ-9 score?"],["Is it short-lived and clearly linked to a stressor?"]],
  ["Adjustment, grief, alcohol or physical cause",["Recent loss, job, relationship?","How much do you drink?","Tired, cold, weight change (thyroid)?"],["Symptoms persist beyond the stressor?"]],
  ["Bipolar disorder or risk to self",["Any times of feeling high, needing little sleep, spending?","Any thoughts of ending your life, or plans?","Any voices or unusual beliefs?"],["No highs, no suicidal thoughts?"]]]);
S("anxiety","Anxiety or panic",["worry","panic attacks","stress"],[5],
 ["Suicidal thoughts","Chest pain or syncope with episodes","Alcohol or drug use","Safeguarding concern"],
 [["Generalised anxiety or panic disorder",["Worrying most days for over 6 months, hard to control?","Sudden episodes with palpitations, breathless, fear of dying?","GAD-7 score?"],["Physical signs, abnormal bloods?"]],
  ["Depression, PTSD or substance use",["Low mood or loss of interest as well?","Flashbacks or nightmares after a trauma?","Caffeine, alcohol, cannabis or withdrawal?"],["None present?"]],
  ["Physical cause: hyperthyroidism or arrhythmia",["Weight loss, tremor, heat intolerance?","Palpitations with an irregular pulse?","Abnormal TFT or ECG?"],["Normal TFT and ECG?"]]]);
S("insomnia","Poor sleep",["insomnia","can't sleep"],[5,10],
 ["Low mood with suicidal thoughts","Witnessed apnoeas while driving for work","Sleep attacks in the day"],
 [["Primary insomnia or poor sleep habits",["Trouble getting or staying asleep, 3 nights a week?","Screens, caffeine, naps, irregular times?","Anxious about sleep itself?"],["Snoring with witnessed pauses?"]],
  ["Depression, anxiety, pain or medicines",["Low mood or worry?","Pain waking you?","Steroids, beta-blockers, SSRIs, alcohol?"],["Mood and pain fine, no medicines?"]],
  ["Obstructive sleep apnoea",["Loud snoring, partner sees you stop breathing?","Sleepy in the day, high Epworth score?","Overweight, high BP, collar size?"],["No snoring, low Epworth?"]]]);
S("memory","Memory problems",["forgetful","confusion","dementia"],[4,7],
 ["Sudden onset or fluctuating confusion","Focal neurological signs","Under 65 with rapid decline","Risk: driving, cooking, wandering, safeguarding"],
 [["Mild cognitive impairment or age-related change",["Forgetful but managing daily tasks?","Insight, worried themselves?","Stable over a year?"],["Losing skills, others noticing, getting lost?"]],
  ["Depression, medicines or reversible causes",["Low mood, poor sleep?","Anticholinergics, sedatives, alcohol?","B12, folate, TFT, calcium abnormal?"],["Normal bloods, no mood change?"]],
  ["Dementia or delirium",["Gradual decline affecting daily life, others concerned?","Low 6CIT or MoCA?","Sudden confusion with infection or new medicine (delirium)?"],["Normal cognitive test, function intact?"]]]);
S("child-fever","Fever in a child",["febrile child","high temperature"],[1,6],
 ["Under 3 months with temperature 38 or over","Non-blanching rash","Drowsy, floppy, weak high-pitched cry","Grunting, resp rate high, cyanosis","Not drinking, reduced wet nappies, bulging fontanelle"],
 [["Viral illness",["Cold, cough, runny nose, contacts unwell?","Playing and drinking when the fever comes down?","All green on the traffic-light table?"],["Any amber or red features?"]],
  ["UTI, otitis or pneumonia",["Smelly urine or no obvious source (dip urine)?","Ear pain, red drum?","Fast breathing, crackles?"],["Clear source found and child well?"]],
  ["Meningitis or sepsis",["Non-blanching rash, stiff neck, bulging fontanelle?","Drowsy, floppy, hard to wake?","Cold hands and feet, mottled, CRT over 3 seconds?"],["Alert, smiling, normal CRT, green features only?"]]]);
S("child-dandv","Vomiting and diarrhoea in a child",["gastroenteritis","d&v","tummy bug"],[1,6],
 ["Signs of dehydration or shock","Bilious (green) vomit","Blood in stool","Severe abdominal pain or distension","Under 6 months"],
 [["Viral gastroenteritis",["Sudden onset, contacts unwell?","Still passing urine, drinking?","Diarrhoea under 7 days, vomiting under 3 days?"],["Green vomit or blood?"]],
  ["UTI, otitis or other infection",["Fever with no diarrhoea?","Smelly urine?","Ear pain?"],["Clear D&V with contacts?"]],
  ["Intussusception, appendicitis, DKA or sepsis",["Episodes of screaming and drawing up legs, redcurrant stool?","Abdominal pain moving to the right side?","Thirsty, weeing more, weight loss, deep breathing (DKA)?"],["Abdomen soft, child well hydrated and alert?"]]]);
S("numbness","Numbness or tingling",["pins and needles","paraesthesia"],[3,9],
 ["Sudden onset with weakness, facial droop or speech problems","Saddle numbness or bladder change","Rapidly ascending weakness","Visual loss with it"],
 [["Carpal tunnel syndrome",["Thumb, index and middle fingers, worse at night?","Shaking the hand helps?","Phalen's or Tinel's positive?"],["Little finger involved, or neck pain?"]],
  ["Peripheral neuropathy or B12 deficiency",["Glove and stocking, both sides?","Diabetes, alcohol, metformin or vegan diet?","Low B12 or high HbA1c?"],["One-sided, sudden?"]],
  ["Stroke, MS or cord compression",["Sudden, one side of the body with weakness?","Previous episode of visual loss or numbness that came and went?","Band-like numbness, leg weakness, bladder change?"],["Clear nerve distribution, slow onset?"]]]);
S("tremor","Tremor",["shaking","shaky hands"],[3,4],
 ["Rapid progression","Other neurological signs","Falls or cognitive decline with it"],
 [["Essential tremor",["Worse holding a cup or posture, better with alcohol?","Both hands, family history?","No rigidity or slowness?"],["Worse at rest, one-sided?"]],
  ["Medicines, thyroid or anxiety",["Salbutamol, lithium, valproate, caffeine?","Weight loss, heat intolerance?","Anxious, fine tremor?"],["Normal TFT and no culprit medicine?"]],
  ["Parkinson's disease",["Tremor at rest, one side, pill-rolling?","Slowness, small handwriting, shuffling?","Rigidity on exam?"],["Action tremor only, symmetrical, no bradykinesia?"]]]);
S("neck-lump","Lump in the neck",["neck swelling","swollen gland"],[3,9],
 ["Hard, fixed or over 2 cm, persisting over 3 weeks","Hoarseness, dysphagia or weight loss","Night sweats, itch, fever","Smoker over 45"],
 [["Reactive lymph node",["Recent sore throat or cold?","Tender, mobile, under 2 cm?","Getting smaller over 2 to 3 weeks?"],["Growing, hard or painless?"]],
  ["Thyroid nodule or goitre",["Moves on swallowing?","Hot or cold symptoms?","Abnormal TFT?"],["Doesn't move with swallowing?"]],
  ["Lymphoma or head and neck cancer",["Painless, rubbery or hard, over 3 weeks?","Night sweats, weight loss, itch?","Hoarseness, mouth ulcer, smoker, alcohol?"],["Shrinking after an infection?"]]]);
S("missed-period","Missed period",["amenorrhoea","late period"],[2],
 ["Pain or bleeding with a positive test","Galactorrhoea or visual change","Weight loss or eating concerns","Under 16 or safeguarding concern"],
 [["Pregnancy",["Sexually active, contraception missed?","Positive pregnancy test?","Breast tenderness, nausea?"],["Negative test?"]],
  ["PCOS, stress, weight change or exercise",["Irregular periods, acne, excess hair?","Recent stress, weight loss or heavy training?","Stopping the pill or Depo?"],["Normal LH/FSH, prolactin, TFT?"]],
  ["Premature ovarian insufficiency or prolactinoma",["Under 40 with hot flushes and raised FSH twice?","Milky nipple discharge, headache, visual loss?","High prolactin?"],["Normal FSH and prolactin?"]]]);
S("hot-flushes","Menopausal symptoms",["hot flushes","menopause","night sweats"],[2,4],
 ["Postmenopausal bleeding","Under 40 (premature ovarian insufficiency)","Night sweats with weight loss or lymph nodes"],
 [["Perimenopause or menopause",["Over 45, irregular or stopped periods?","Hot flushes, night sweats, low mood, vaginal dryness?","Symptoms fluctuate?"],["Under 40, or symptoms not cycle-related?"]],
  ["Thyroid, anxiety or medicines",["Weight loss, palpitations, tremor?","Panic or anxiety?","Tamoxifen, SSRIs, GnRH analogues?"],["Normal TFT, no culprit medicine?"]],
  ["Lymphoma, TB or other systemic cause",["Drenching night sweats with weight loss?","Lumps, itch, cough?","Fever?"],["No weight loss, classic perimenopausal story?"]]]);
S("skin-lesion","Changing mole or skin lesion",["mole","skin lump","lesion"],[3,9],
 ["Change in size, shape or colour","Bleeding, itching or ulceration","New lesion over 50 on sun-exposed skin","Immunosuppressed"],
 [["Seborrhoeic keratosis or benign naevus",["Stuck-on, warty, greasy?","Unchanged for years, symmetrical?","Many similar lesions?"],["Recent change or irregular?"]],
  ["Basal or squamous cell carcinoma",["Pearly with rolled edge and telangiectasia (BCC)?","Rapidly growing, crusting, tender (SCC)?","Sun-exposed, older, outdoor worker?"],["Stuck-on warty appearance?"]],
  ["Melanoma",["Weighted 7-point checklist score 3 or more?","Change in size, shape or colour, irregular border?","Bleeding, itch, or ugly duckling?"],["Symmetrical, uniform, unchanged?"]]]);
S("child-cough","Child with cough or wheeze",["wheezy child","bronchiolitis","croup"],[1,6],
 ["Grunting, recession, resp rate high or SpO2 under 92%","Not feeding (under 50% of normal)","Apnoea in an infant","Stridor at rest"],
 [["Viral URTI or bronchiolitis",["Runny nose first, cough, under 1 year with crackles?","Feeding OK, no distress?","Contacts unwell?"],["Recurrent wheeze over 2 years with atopy?"]],
  ["Asthma, viral-induced wheeze or croup",["Recurrent wheeze with colds or exercise, atopy?","Barking cough, worse at night?","Responds to inhaler or steroid?"],["First episode under 1 with crackles?"]],
  ["Pneumonia, sepsis or inhaled foreign body",["High fever, fast breathing, focal crackles?","Sudden choking episode, one-sided wheeze?","Drowsy, mottled, poor feeding?"],["Well, feeding, normal sats?"]]]);
