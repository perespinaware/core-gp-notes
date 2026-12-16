/* Road to GP · symptom library, new layout, part 2 (16 Dec 2026): the remaining presentations.
   Same structure as symptoms-v2.js. For revision; written from NICE CKS, NG12 and UK guidance at the time of writing: check current guidance. */

V("dysphagia",{
 think:"True difficulty swallowing (food sticking) at any age is oesophageal cancer until proven otherwise and needs the suspected cancer pathway. Separate it from a lump-in-the-throat feeling (globus) and from difficulty starting a swallow (neurological).",
 ask:["Does food actually stick on the way down? Where do you feel it stick?","Is it getting worse, first with solids then with liquids?","Have you lost weight?","Do you cough or choke when you swallow, or does food come back up through your nose?","Any hoarse voice or lump in your neck?"],
 cues:["Eating only soft food","Weight loss noticed by family","Long-standing heartburn","Smoker or drinker","Anxiety, a feeling of a lump"],
 ice:{i:["You said it feels like something's stuck at the bottom of your gullet. What do you think it might be?"],c:["You mentioned you've lost weight. Has that been worrying you?"],e:["Were you expecting a camera test?"],none:"Some people with swallowing problems worry about cancer. Has that crossed your mind?",imp:"You said you've stopped eating out. How else is it affecting you?"},
 dx:[
  {n:"Reflux with oesophagitis or stricture",story:"Long history of heartburn, slowly worsening difficulty with solids, no weight loss.",yes:["Have you had heartburn for years?","Is it only with solids like bread or meat?"],no:"Have you lost weight?",check:"Still needs OGD (all true dysphagia). PPI meanwhile."},
  {n:"Globus",story:"Feeling of a lump in the throat between meals, eased by eating, no actual sticking, often with anxiety.",yes:["Is it a lump feeling that's there between meals and gets better when you eat?"],no:"Does food actually stick?",check:"Normal examination. Reassure; trial of PPI; refer ENT if persistent or atypical."},
  {n:"Motility disorder or neurological cause",story:"Difficulty with both solids and liquids from the start (achalasia); or choking, coughing on swallowing, nasal regurgitation after stroke, Parkinson's or MND.",yes:["Is it as hard with drinks as with food?","Do you cough or choke when you swallow?"],no:"Is it only solids, getting worse?",check:"Refer gastroenterology or speech and language therapy (swallow assessment)."}],
 mnm:[
  {n:"Oesophageal or gastric cancer",story:"Progressive dysphagia, solids then liquids, weight loss, older, smoker, alcohol, Barrett's.",atyp:"",ask:["Is it getting steadily worse? Have you lost weight?"],act:"Dysphagia at any age: suspected cancer pathway (urgent OGD within 2 weeks)."},
  {n:"Food bolus obstruction or head and neck cancer",story:"Can't swallow saliva after meat stuck; or hoarseness, neck lump.",atyp:"",ask:["Can you swallow your saliva?"],act:"Complete obstruction: same-day. Neck lump or hoarseness: suspected cancer pathway."}],
 order:null,overlap:""});

V("pmb",{
 think:"Any bleeding 12 months or more after the last period is endometrial cancer until proven otherwise. In women 55 and over it goes on the suspected cancer pathway. On HRT, follow the unscheduled bleeding guidance (timing, risk factors, Mirena date).",
 ask:["How long since your last natural period?","Are you on HRT, and when did you start or change it?","Is it from the vagina, or could it be urine or back passage?","Any weight loss, pelvic pain or lump?","Any risk factors: overweight, diabetes, tamoxifen, family bowel or womb cancer?"],
 cues:["“It's only a little spotting”","On HRT and worried about stopping","Embarrassment","Friend with womb cancer","Tamoxifen after breast cancer"],
 ice:{i:["You said it's only a few spots. What did you think it might be?"],c:["You mentioned your friend's womb cancer. Is that on your mind?","You said you don't want to stop HRT. Is that what's worrying you?"],e:["Were you expecting a scan or referral?"],none:"Bleeding after the menopause can be worrying. Has anything in particular crossed your mind?",imp:"How has it been affecting you?"},
 dx:[
  {n:"Atrophic vaginitis",story:"Postmenopausal dryness, soreness, pain with sex, light spotting after sex.",yes:["Is your vagina dry or sore, and does sex hurt?"],no:"Is the bleeding heavy or recurring without dryness?",check:"Still needs assessment for endometrial cancer. Vaginal estrogen once cancer excluded."},
  {n:"HRT-related bleeding or polyp",story:"Unscheduled bleeding within 6 months of starting or 3 months of changing HRT; or cervical polyp seen on speculum.",yes:["When did you start or change your HRT?","Is the Mirena coil in date?"],no:"Has the bleeding started long after HRT settled?",check:"BMS guidance: risk factors and timing decide between HRT adjustment, scan within 6 weeks, or suspected cancer pathway. Speculum."}],
 mnm:[
  {n:"Endometrial cancer",story:"Postmenopausal bleeding, 55 or over, obesity, diabetes, PCOS, tamoxifen, Lynch.",atyp:"Watery or bloodstained discharge only.",ask:["Has the bleeding happened more than once?"],act:"55 and over: suspected cancer pathway. Under 55: consider. On HRT: BMS pathway (major risk factor: suspected cancer pathway)."},
  {n:"Cervical, vulval or ovarian cancer",story:"Abnormal cervix, vulval lesion, pelvic mass, bloating.",atyp:"",ask:["Any lump, sore or bloating?"],act:"Examine; suspected cancer pathway as appropriate."}],
 order:null,overlap:"Atrophy is common and easy to blame, but it never removes the need to exclude endometrial cancer."});

V("ed",{
 think:"Erectile dysfunction is often a marker of cardiovascular disease and diabetes. Separate psychogenic from organic, check medicines and hormones, and assess cardiovascular risk.",
 ask:["Do you still get erections in the morning or with masturbation?","Any chest pain on exertion or breathlessness?","Any change in sex drive, breast swelling or smaller testicles?","Any numbness around your bottom or bladder problems?","How is your mood?"],
 cues:["Relationship strain","Embarrassment, mentions it at the end","New antidepressant or BP tablet","Diabetes","Asking for sildenafil"],
 ice:{i:["You mentioned it started around the time of the new job. What do you think is behind it?"],c:["You said your partner thinks you've gone off her. Is that worrying you?"],e:["You mentioned Viagra. Were you hoping to try it today?"],none:"Some men worry this means something wrong with their heart or hormones. Has that crossed your mind?",imp:"How is it affecting you and your relationship?"},
 dx:[
  {n:"Psychogenic or relationship cause",story:"Sudden onset, situational, normal morning erections, stress, anxiety, relationship problems.",yes:["Do you still wake with erections?","Did it start suddenly, at a stressful time?"],no:"Has it come on gradually in all situations?",check:"Normal exam and bloods. Psychosexual counselling; PDE5 inhibitor can help."},
  {n:"Vascular or diabetic (organic)",story:"Gradual onset over months to years, all situations, smoker, diabetes, high BP, cholesterol, obesity.",yes:["Has it come on gradually, in all situations?","Do you smoke, or have diabetes or high blood pressure?"],no:"Do you still get morning erections?",check:"BP, BMI, HbA1c, lipids, QRISK. Sildenafil 50 mg (not with nitrates); lifestyle."},
  {n:"Medicines or low testosterone",story:"Thiazides, beta-blockers, SSRIs, finasteride, antipsychotics; or low libido, tiredness, small testes.",yes:["Did it start after a new tablet?","Has your sex drive dropped?"],no:"Normal libido and no new medicines?",check:"Morning testosterone (9 to 11 am) if low libido; review medicines."}],
 mnm:[
  {n:"Cardiovascular disease",story:"ED often precedes coronary disease by years.",atyp:"",ask:["Any chest pain or breathlessness on exertion?"],act:"Assess CV risk; angina symptoms: chest pain clinic. Nitrates: no PDE5 inhibitor."},
  {n:"Cauda equina or neurological cause",story:"ED with saddle numbness, bladder or bowel change, back pain.",atyp:"",ask:["Any numbness around your bottom or bladder problems?"],act:"Same-day MRI."}],
 order:null,overlap:""});

V("child-dandv",{
 think:"Most is viral gastroenteritis. Your job is to assess dehydration and to spot the mimics: UTI, appendicitis, intussusception, DKA, meningitis, sepsis. Bilious (green) vomiting is a surgical emergency.",
 ask:["Is the vomit green?","Is there blood in the stool?","How many wet nappies or wees in the last day?","Is your child unusually sleepy, floppy or hard to wake?","Have they been very thirsty or breathing deeply (DKA)?","Is the tummy very painful or swollen?"],
 cues:["Nursery outbreak","Parent exhausted","Worried about dehydration","Wanting medicine to stop vomiting","Recent travel"],
 ice:{i:["You said half the nursery's got it. Is that what you think it is?"],c:["You said he's hardly had a wet nappy. Is that what's worrying you?"],e:["Were you hoping for something to stop the sickness?"],none:"Many parents worry about dehydration. Has that been on your mind?",imp:"How have you all been coping?"},
 dx:[
  {n:"Viral gastroenteritis",story:"Sudden vomiting then diarrhoea, contacts unwell, mild fever, child alert between episodes.",yes:["Did the vomiting come first, then diarrhoea?","Is anyone else ill?"],no:"Is the vomit green, or is there blood?",check:"Assess dehydration. Small frequent fluids or ORS (50 ml/kg over 4 hours for mild dehydration). Vomiting up to 3 days, diarrhoea up to 7. School exclusion 48 hours."},
  {n:"UTI, otitis or other infection",story:"Vomiting with fever but little diarrhoea; smelly urine; ear pain.",yes:["Is there more vomiting than diarrhoea, with a high temperature?"],no:"Is there profuse diarrhoea?",check:"Urine sample; examine ears and chest."}],
 mnm:[
  {n:"Intussusception or malrotation",story:"6 months to 2 years, episodes of screaming and drawing up legs, pale, redcurrant jelly stool, sausage-shaped mass; green vomit (malrotation).",atyp:"Lethargy without obvious pain.",ask:["Does she have spells of screaming and drawing up her legs?","Is the vomit green?"],act:"Same-day paediatric surgery."},
  {n:"Appendicitis, DKA, meningitis or sepsis",story:"Pain moving to the right lower abdomen; thirst, weight loss, deep breathing; drowsy, rash, neck stiffness.",atyp:"",ask:["Has she been very thirsty or lost weight?"],act:"Capillary glucose; same-day admission for red flags. Clinical dehydration with red flags: admit."}],
 order:null,overlap:"Vomiting without diarrhoea is not gastroenteritis until you've looked for another cause."});

V("tremor",{
 think:"Is it a rest tremor (Parkinson's), a postural or action tremor (essential, physiological, drugs, thyroid), or an intention tremor (cerebellar)? Watch for other signs: slowness, stiffness, unsteadiness.",
 ask:["Is it worse at rest, or when you hold your arms out or use your hands?","Have you become slower, stiffer, or had small handwriting or a softer voice?","Any problems with balance or walking?","How much alcohol and caffeine do you have, and does alcohol help it?","Any weight loss, palpitations or feeling hot?"],
 cues:["Embarrassed in public","Family history of tremor or Parkinson's","Struggles with cups or writing","New asthma inhaler or lithium","Fear of Parkinson's"],
 ice:{i:["You said your dad had the same shake. Do you think it runs in the family?"],c:["You mentioned Parkinson's. Is that what's worrying you?"],e:["Were you hoping for a referral or something to help it?"],none:"Some people with a tremor worry it's Parkinson's. Has that crossed your mind?",imp:"You said you avoid drinking tea in public. How else is it affecting you?"},
 dx:[
  {n:"Essential tremor",story:"Both hands, when holding things out or using them (cups, writing), may affect head and voice, family history, better with alcohol.",yes:["Is it worse when you hold a cup or write?","Does a drink of alcohol make it better, and does it run in the family?"],no:"Is it worse when your hands are resting in your lap?",check:"Normal neurology otherwise. Propranolol or primidone if troublesome."},
  {n:"Physiological, drugs or thyroid",story:"Fine tremor with anxiety, caffeine, alcohol withdrawal; salbutamol, lithium, valproate, SSRIs; weight loss and heat intolerance (thyroid).",yes:["Any new tablets or inhalers?","Have you lost weight or felt hot and sweaty?"],no:"Normal TFT and no drug cause?",check:"TFT, glucose, lithium level if on it."}],
 mnm:[
  {n:"Parkinson's disease",story:"Older, one-sided resting pill-rolling tremor, slowness, stiffness, shuffling gait, small handwriting, reduced arm swing, loss of smell.",atyp:"Slowness or stiffness without tremor.",ask:["Is it worse at rest and better when you use the hand?","Have you become slower or stiffer?"],act:"Refer neurology untreated (within 6 weeks)."},
  {n:"Cerebellar disease or MS",story:"Intention tremor with unsteadiness, slurred speech; young adult with other neurology.",atyp:"",ask:["Is it worse as your hand gets close to something?"],act:"Refer neurology; acute onset: same-day."}],
 order:null,overlap:""});

V("neck-lump",{
 think:"Most neck lumps are reactive lymph nodes after an infection. Lumps over 2 cm, hard, fixed, growing, lasting over 3 to 6 weeks, or with weight loss, night sweats, hoarseness or difficulty swallowing need urgent referral.",
 ask:["How long has it been there, and is it getting bigger?","Have you had night sweats, fevers or weight loss?","Any hoarse voice, difficulty swallowing or earache?","Do you smoke or drink heavily?","Any lumps elsewhere: armpits or groin?"],
 cues:["Found it shaving or washing","Recent sore throat","Smoker","Family member with lymphoma or thyroid cancer","Anxious, keeps checking it"],
 ice:{i:["You said it came up after your sore throat. What do you think it is?"],c:["You mentioned your friend's lymphoma. Is that on your mind?"],e:["Were you hoping for a scan?"],none:"Finding a lump often makes people worry about cancer. Has that crossed your mind?",imp:"How has it been affecting you since you found it?"},
 dx:[
  {n:"Reactive lymph node",story:"Small (under 1 to 2 cm), tender, mobile node after a sore throat or cold, shrinking over weeks.",yes:["Did it come up after a sore throat or cold?","Is it tender and getting smaller?"],no:"Has it been there over 6 weeks, or is it growing?",check:"Review in 2 to 6 weeks. FBC if persisting."},
  {n:"Thyroid nodule or goitre",story:"Lump in the front of the neck that moves on swallowing.",yes:["Does the lump move up when you swallow?","Any change in weight, heat or cold tolerance?"],no:"Is it at the side of the neck?",check:"TFT; ultrasound. Rapidly growing, hard, hoarse, child: suspected cancer pathway."}],
 mnm:[
  {n:"Lymphoma",story:"Painless rubbery nodes, night sweats, fever, weight loss, itch, alcohol-induced node pain.",atyp:"",ask:["Have you had drenching night sweats or weight loss?"],act:"Unexplained lymphadenopathy in adults: consider suspected cancer pathway; FBC, CXR."},
  {n:"Head and neck or metastatic cancer",story:"Older smoker or drinker, hard fixed node, hoarseness, dysphagia, one-sided earache.",atyp:"",ask:["Any hoarse voice, swallowing trouble or earache?"],act:"Unexplained neck lump 45+, or persistent lump in a smoker: suspected cancer pathway."}],
 order:null,overlap:""});

V("missed-period",{
 think:"Pregnancy first, always. Then: PCOS, weight change, stress, exercise, contraception, breastfeeding, thyroid, prolactin, and premature ovarian insufficiency if under 40.",
 ask:["Could you be pregnant? When did you last have unprotected sex?","Any pain low in your tummy or bleeding (ectopic)?","Any milky nipple discharge or headaches with vision change (prolactinoma)?","Have you lost a lot of weight, or are you exercising very hard or eating very little?","(Under 40) Any hot flushes or night sweats?"],
 cues:["Trying to conceive, or desperate not to be pregnant","Exams or stress","Weight loss, dieting","Recently stopped the pill","Acne or excess hair"],
 ice:{i:["You said you've been really stressed. Do you think that's why?"],c:["You mentioned you can't be pregnant right now. Is that what's worrying you?","You said you want children one day. Is that on your mind?"],e:["Were you hoping for a test today?"],none:"Some people worry about pregnancy, others about their fertility. What's on your mind?",imp:"How is this affecting you?"},
 dx:[
  {n:"Pregnancy",story:"Sexually active, missed period, breast tenderness, nausea.",yes:["When did you last have unprotected sex?","Any sickness or sore breasts?"],no:"Has a pregnancy test 3 weeks after sex been negative?",check:"Pregnancy test. Positive: discuss options, folic acid, booking or referral."},
  {n:"PCOS, weight change, stress or contraception",story:"Irregular periods since teens, acne, hirsutism, weight gain (PCOS); low weight or over-exercise; stopping the pill; progestogen-only methods; breastfeeding.",yes:["Have your periods always been irregular?","Have you lost weight or been training hard?"],no:"Have your periods been regular until now?",check:"FSH, LH, prolactin, TFT, testosterone. Pelvic ultrasound if PCOS suspected."}],
 mnm:[
  {n:"Ectopic pregnancy",story:"Positive test, pain, bleeding.",atyp:"",ask:["Any pain or bleeding?"],act:"Positive test with pain: same-day early pregnancy unit."},
  {n:"Premature ovarian insufficiency or prolactinoma",story:"Under 40 with flushes (POI); galactorrhoea, headaches, visual field loss (prolactinoma); eating disorder.",atyp:"",ask:["Any hot flushes, or milky nipple discharge?"],act:"FSH x2; prolactin; refer endocrinology/gynaecology."}],
 order:null,overlap:""});

V("skin-lesion",{
 think:"Is it a benign lesion (seborrhoeic keratosis, naevus), or a skin cancer: melanoma (ABCDE, 7-point checklist), squamous cell carcinoma (fast-growing, crusting, sun-exposed), or basal cell carcinoma (pearly, slow)?",
 ask:["Has it changed in size, shape or colour?","Does it bleed, itch or crust, or not heal?","How quickly has it grown?","Have you had a lot of sun or sunbeds, or skin cancer before?","Are you on immunosuppressants (e.g. after a transplant)?"],
 cues:["Partner noticed it","Friend's melanoma","Fair skin, outdoor work","Cosmetic worry","Lots of moles"],
 ice:{i:["You said it's been there for years but looks different. What do you think it is?"],c:["You mentioned your sister's melanoma. Is that on your mind?"],e:["Were you hoping to have it removed?"],none:"Some people worry a changing mole might be cancer. Has that crossed your mind?",imp:"How has it been affecting you?"},
 dx:[
  {n:"Seborrhoeic keratosis or benign naevus",story:"Older, warty 'stuck-on' brown lesions (seborrhoeic keratosis); stable symmetrical mole present for years.",yes:["Does it look stuck on, with a warty surface?","Has it stayed the same for years?"],no:"Has it changed recently?",check:"Dermoscopy if available. Reassure; cosmetic removal not on NHS."},
  {n:"Basal cell carcinoma",story:"Older, sun-exposed face, slow-growing pearly nodule with rolled edge and telangiectasia, may ulcerate.",yes:["Is it a pearly lump that's slowly grown and sometimes bleeds?"],no:"Has it grown quickly over weeks?",check:"Routine referral (or urgent if size or site causes concern)."}],
 mnm:[
  {n:"Melanoma",story:"Changing mole: Asymmetry, Border irregular, Colour variation, Diameter over 6 mm, Evolving; bleeding or itching. 7-point checklist score 3 or more.",atyp:"Amelanotic (pink), nail, sole or mucosal melanoma.",ask:["Has it changed in size, shape or colour?"],act:"Suspected cancer pathway."},
  {n:"Squamous cell carcinoma",story:"Rapidly growing, crusting, tender nodule on sun-exposed skin, older or immunosuppressed.",atyp:"",ask:["Has it grown over weeks, and is it tender?"],act:"Suspected cancer pathway."}],
 order:null,overlap:""});

V("urticaria",{
 think:"Hives with swelling: first make sure it isn't anaphylaxis (breathing, throat, circulation). Then acute (under 6 weeks, often viral or a trigger) or chronic spontaneous. Angioedema without hives: think ACE inhibitor.",
 ask:["Any swelling of your tongue or throat, change in your voice, or trouble breathing or swallowing?","Have you felt faint or dizzy?","Did it start within minutes of a food, sting or medicine?","Are you taking ramipril, lisinopril or similar?","Does each patch last more than a day and leave a bruise?"],
 cues:["Frightened by facial swelling","Suspects a food","Recent cold","New tablet","Itch keeping them awake"],
 ice:{i:["You said it started after the prawns. Do you think that's what caused it?"],c:["You said your lips swelled. Is that what frightened you?"],e:["Were you hoping for allergy tests?"],none:"Some people with hives worry about a serious allergy. Has that crossed your mind?",imp:"How is the itch affecting your sleep and work?"},
 dx:[
  {n:"Acute urticaria (viral, food or drug trigger)",story:"Itchy wheals coming and going, each lasting under 24 hours, often after a viral illness or a new food or medicine.",yes:["Does each bump fade within a day, with new ones appearing?","Did it follow a cold, new food or new medicine?"],no:"Has it been going on for more than 6 weeks?",check:"Non-sedating antihistamine (cetirizine 10 mg, up to 4 times the dose). Short prednisolone for severe. Avoid trigger."},
  {n:"Chronic spontaneous urticaria",story:"Hives most days for over 6 weeks, no clear trigger, worse with NSAIDs, stress, heat.",yes:["Have you had it most days for over 6 weeks?"],no:"Is there a clear trigger each time?",check:"Regular high-dose antihistamine; FBC, CRP, TFT if indicated. Refer if uncontrolled."},
  {n:"ACE inhibitor angioedema",story:"Swelling of lips, tongue or face without hives, in someone on an ACE inhibitor, even after years.",yes:["Are you on ramipril or a similar tablet?","Is there swelling without an itchy rash?"],no:"Are there widespread itchy hives?",check:"Stop the ACE inhibitor permanently; antihistamines don't work. Airway involvement: 999."}],
 mnm:[
  {n:"Anaphylaxis",story:"Rapid onset after a trigger, with airway (swelling, hoarse), breathing (wheeze) or circulation (faint, low BP) problems, usually with skin changes.",atyp:"No skin signs in about 1 in 5.",ask:["Any trouble breathing, throat tightness or feeling faint?"],act:"IM adrenaline 500 micrograms (adult), 999. Then allergy referral and adrenaline auto-injectors."},
  {n:"Urticarial vasculitis",story:"Painful or burning wheals lasting over 24 hours, leaving bruising, with fever or joint pain.",atyp:"",ask:["Do the patches last more than a day and leave a bruise?"],act:"Refer dermatology; check urine, ESR."}],
 order:null,overlap:""});

V("drug-reaction",{
 think:"Is it a side effect, a non-allergic rash, an immediate (IgE) allergy, or a severe delayed reaction (SJS/TEN, DRESS)? The timing, type of rash and whether the person is unwell decide. Document accurately: wrong penicillin labels cause harm.",
 ask:["Any trouble breathing, swelling of the face or throat, or feeling faint?","Is your skin painful, blistering or peeling, or are your mouth, eyes or genitals sore?","Do you have a fever, or swollen glands?","How long after starting the medicine did it begin?","Is it itchy raised bumps, or a flat red rash?"],
 cues:["Told years ago they're allergic to penicillin","Fear of taking any medicine","Child with rash on amoxicillin","Started something new recently","Wanting it on their record"],
 ice:{i:["You said the rash came out on day 5 of the antibiotic. What do you think happened?"],c:["You said you're scared to take antibiotics again. Tell me more about that."],e:["Were you hoping I'd put it on your record, or arrange testing?"],none:"Some people worry about being allergic to medicines for life. Has that crossed your mind?",imp:"How has this affected you?"},
 dx:[
  {n:"Side effect or non-allergic rash",story:"Nausea, diarrhoea; or a flat, non-itchy rash appearing days into a course, often with a viral illness (e.g. amoxicillin with EBV).",yes:["Was it a flat rash that came days into the course?","Were you also unwell with a virus?"],no:"Were there itchy raised hives or swelling within an hour of a dose?",check:"Document as intolerance, not allergy, if appropriate. Consider allergy testing to delabel."},
  {n:"Immediate (IgE-mediated) allergy",story:"Hives, angioedema, wheeze within an hour of a dose.",yes:["Did it start within an hour of taking it?","Were there raised itchy bumps or swelling?"],no:"Was it only a gradual rash days later?",check:"Record drug, reaction, date. Avoid the drug class. Refer allergy if severe or label matters."}],
 mnm:[
  {n:"SJS/TEN",story:"Fever, flu-like illness then painful dusky skin, blisters, skin peeling, mucosal ulcers, 4 to 28 days after a new drug (allopurinol, lamotrigine, carbamazepine, sulfonamides, NSAIDs).",atyp:"",ask:["Is your skin painful, or are your mouth or eyes sore?"],act:"Stop drug; same-day admission."},
  {n:"DRESS or anaphylaxis",story:"Rash, fever, facial swelling, lymphadenopathy, eosinophilia, abnormal LFTs 2 to 8 weeks after a drug; or immediate airway or circulation compromise.",atyp:"",ask:["Fever and swollen glands with the rash?"],act:"DRESS: same-day admission. Anaphylaxis: IM adrenaline, 999."}],
 order:null,overlap:""});

V("claudication",{
 think:"Leg pain on walking: is it arterial (claudication), spinal (neurogenic claudication), or venous? Check pulses and ABPI, and look for critical limb ischaemia (rest pain, ulcers).",
 ask:["Do you get pain in your foot at rest, especially at night, eased by hanging your leg out of bed?","Any sores on your feet or toes that won't heal, or black skin?","Did the leg become suddenly cold, pale and painful?","Is one calf swollen and hot?"],
 cues:["Smoker","Diabetic","Can't walk to the shops","Fear of amputation","Heart disease"],
 ice:{i:["You said you have to stop walking after the bus stop. What do you think is causing it?"],c:["You mentioned your friend lost a leg. Is that on your mind?"],e:["Were you hoping for a scan or a referral?"],none:"Some people worry about circulation problems. Has that crossed your mind?",imp:"How far can you walk, and what does it stop you doing?"},
 dx:[
  {n:"Intermittent claudication (PAD)",story:"Smoker, diabetes, high BP or cholesterol. Cramping calf pain after a fixed distance, settling within minutes of standing still.",yes:["Does it come on after a set distance and ease within a few minutes of standing still?"],no:"Do you need to sit down or bend forward to get relief?",check:"Weak pulses, ABPI under 0.9. Stop smoking, supervised exercise, atorvastatin 80 mg, clopidogrel 75 mg. Refer vascular if lifestyle-limiting."},
  {n:"Spinal stenosis (neurogenic claudication)",story:"Older, both legs, pain and numbness on walking or standing, eased by sitting or bending forward (shopping trolley sign).",yes:["Does leaning forward on a trolley or sitting help?","Is it both legs, with numbness?"],no:"Does standing still relieve it?",check:"Normal pulses. MRI if surgery considered; refer spinal."}],
 mnm:[
  {n:"Critical limb ischaemia",story:"Rest pain at night, ulcers, gangrene, ABPI under 0.5.",atyp:"Diabetics with neuropathy may have little pain.",ask:["Does your foot hurt at night, eased by hanging it down?"],act:"Urgent vascular referral (same-day if gangrene or infection)."},
  {n:"Acute limb ischaemia or DVT",story:"Sudden pale, pulseless, painful, cold leg; or swollen hot calf.",atyp:"",ask:["Did it come on suddenly?"],act:"Acute ischaemia: 999. DVT: Wells, scan."}],
 order:null,overlap:"Spinal stenosis and claudication both cause leg pain on walking: relief by standing still means arterial, relief only by sitting or bending means spinal."});

V("acute-limb",{
 think:"A suddenly cold, pale, painful limb is acute limb ischaemia until proven otherwise: an emergency with hours to save the limb. Look for the 6 Ps and a source (AF).",
 ask:["Did it come on suddenly?","Is the leg cold, pale or mottled, and is the pain severe?","Any numbness or weakness of the foot or toes?","Do you have an irregular heartbeat (AF), or a recent heart attack?","Have you had leg circulation problems before?"],
 cues:["AF not anticoagulated","Smoker","Frightened","Recent angiography","Raynaud's history"],
 ice:{i:["What do you think has happened to your leg?"],c:["You look really worried. What's going through your mind?"],e:["I need to get you to hospital quickly. Is there anything you need to sort out first?"],none:"",imp:""},
 dx:[
  {n:"Raynaud's or cold exposure",story:"Fingers or toes turn white, then blue, then red in the cold, recovering when warm.",yes:["Does it change colour in the cold and recover when warm?"],no:"Is it still pale and painful when warm?",check:"Keep warm; nifedipine if severe. New Raynaud's over 30: check for connective tissue disease."},
  {n:"Chronic peripheral arterial disease",story:"Long-standing claudication, cool foot for months.",yes:["Has it been like this for months?"],no:"Did it come on suddenly today?",check:"ABPI; vascular referral."}],
 mnm:[
  {n:"Acute limb ischaemia",story:"Sudden Pain, Pallor, Pulselessness, Paraesthesia, Paralysis, Perishing cold; often AF (embolus) or known PAD (thrombosis).",atyp:"",ask:["Did it come on suddenly, and is the foot numb or weak?"],act:"999 for emergency vascular surgery. Don't wait for tests."}],
 order:null,overlap:""});

V("raised-bp",{
 think:"Confirm before diagnosing (ambulatory or home readings). Check for target-organ damage and secondary causes in young people. A very high reading with symptoms or retinal changes is an emergency.",
 ask:["Any severe headache, chest pain, breathlessness, confusion or vision change?","(Pregnant) Are you more than 20 weeks pregnant?","Are you taking NSAIDs, decongestants, steroids, the combined pill or liquorice?","How much alcohol do you drink?"],
 cues:["Worried about a stroke like a parent","Reluctant to take tablets for life","White-coat anxiety","Busy, stressed job","Pregnant"],
 ice:{i:["You said it's always high here but fine at home. What do you make of that?"],c:["You mentioned your dad's stroke. Is that on your mind?","You said you don't want tablets for life. What worries you about them?"],e:["Were you hoping to try lifestyle changes first?"],none:"Some people worry about being on tablets for life. Is that something on your mind?",imp:"You mentioned your job is stressful. How do you think that fits in with your blood pressure?"},
 dx:[
  {n:"Essential hypertension",story:"Clinic BP 140/90 or above, confirmed by ABPM or home average 135/85 or above. Often older, overweight, salt, alcohol, family history.",yes:["Have your home readings also been high?","Does high blood pressure run in your family?"],no:"Are your home readings normal?",check:"ABPM/HBPM. Bloods (U&E, HbA1c, lipids), urine ACR, ECG, fundi, QRISK. Treat: under 55 or diabetic, ACE inhibitor (ramipril) or ARB; 55+ or Black African/Caribbean, amlodipine."},
  {n:"White coat hypertension",story:"High in clinic, normal at home or on ABPM.",yes:["Are your readings at home normal?"],no:"Are home readings high too?",check:"ABPM; recheck annually."},
  {n:"Secondary hypertension",story:"Under 40, resistant to 3 drugs, low potassium (hyperaldosteronism), abnormal kidney function, drugs, sleep apnoea.",yes:["Are you under 40, or on any of these medicines?"],no:"Normal potassium and kidney function?",check:"Refer under 40 for specialist assessment; aldosterone:renin ratio if low K."}],
 mnm:[
  {n:"Accelerated hypertension",story:"BP 180/120 or above with papilloedema, retinal haemorrhage, chest pain, confusion, AKI.",atyp:"",ask:["Any headache, vision change or chest pain?"],act:"Same-day specialist assessment."},
  {n:"Pre-eclampsia",story:"Pregnant over 20 weeks with new hypertension and proteinuria.",atyp:"",ask:["Are you pregnant?"],act:"Same-day maternity assessment."}],
 order:null,overlap:""});

V("cellulitis",{
 think:"Red, hot, swollen skin: is it cellulitis, or a mimic (venous eczema, DVT, gout, contact dermatitis)? Then assess severity (Eron class) and watch for necrotising fasciitis, sepsis and orbital cellulitis.",
 ask:["Do you feel unwell, feverish or shivery?","Is the pain much worse than the skin looks, or is the skin going dark or blistering?","Is it spreading quickly?","Is it around your eye, with pain moving it or double vision?","Are you diabetic or immunosuppressed?"],
 cues:["Previous cellulitis","Leg ulcer or athlete's foot","Wanting IV antibiotics","Lives alone","Worried about sepsis"],
 ice:{i:["You said it started from that cut. What do you think's happening?"],c:["You mentioned last time you were admitted. Is that what's worrying you?"],e:["Were you hoping for tablets or worried you'd need hospital?"],none:"Some people worry an infection like this could spread to the blood. Has that crossed your mind?",imp:"Can you manage at home with it?"},
 dx:[
  {n:"Cellulitis",story:"One-sided, red, hot, tender, swollen, spreading skin, often from a break in the skin, athlete's foot or ulcer; may have fever.",yes:["Is it one leg, hot and tender, and spreading?","Is there a cut, ulcer or cracked skin between the toes?"],no:"Is it both legs and itchy rather than painful?",check:"Mark the edge. Flucloxacillin 500 mg to 1 g four times a day for 5 to 7 days (clarithromycin or doxycycline if allergic). Treat tinea pedis."},
  {n:"Venous eczema or lipodermatosclerosis",story:"Both legs, itchy, scaly, pigmentation, varicose veins, no fever.",yes:["Is it both legs, and itchy?"],no:"Is it one leg, hot and spreading, with fever?",check:"Emollient, topical steroid; compression after ABPI."},
  {n:"DVT or gout",story:"Swollen calf with less redness; hot joint rather than skin.",yes:["Is the calf swollen and tender?","Is it a joint that's hot?"],no:"Is the redness spreading over skin with a clear edge?",check:"Wells score; urate."}],
 mnm:[
  {n:"Necrotising fasciitis",story:"Pain out of proportion, rapidly spreading, dusky skin, blisters, crepitus, systemically unwell.",atyp:"Early stage looks like simple cellulitis but with severe pain.",ask:["Is the pain much worse than it looks?"],act:"999."},
  {n:"Sepsis or orbital cellulitis",story:"NEWS2 high; or eyelid swelling with pain on eye movement, reduced vision.",atyp:"",ask:["Does it hurt to move your eye?"],act:"Same-day admission."}],
 order:null,overlap:"Bilateral 'cellulitis' is rarely cellulitis: think venous eczema or oedema."});

V("leg-ulcer",{
 think:"Venous (most common), arterial, diabetic/neuropathic, or malignant? Check ABPI before compression, and look for infection and non-healing features of cancer.",
 ask:["Is the ulcer very painful, especially at night or with your legs raised?","Is your foot cold, or are your toes affected?","Are you diabetic, with numb feet?","Has it been there a long time with a raised or rolled edge, or bleeding?","Is the skin around it hot, red and spreading, or do you feel feverish?"],
 cues:["Embarrassed by smell","Lives alone, poor mobility","Diabetes","Smoker","Long-term district nurse dressings"],
 ice:{i:["You said it started after you knocked your leg. What do you think's stopping it healing?"],c:["You mentioned the smell. Is that worrying you?"],e:["Were you hoping for different dressings, or a specialist?"],none:"Is there anything in particular worrying you about it?",imp:"How is it affecting you getting about?"},
 dx:[
  {n:"Venous leg ulcer",story:"Shallow ulcer in the gaiter area above the ankle (often inner side), varicose veins, eczema, pigmentation, swelling.",yes:["Is it above your ankle, with swollen, discoloured skin around it?"],no:"Is it on your toes or heel, and very painful?",check:"ABPI 0.8 to 1.3 then compression (leg ulcer service). Refer vascular for venous intervention."},
  {n:"Arterial or diabetic ulcer",story:"Punched-out painful ulcer on toes, heel or pressure points, cold foot, absent pulses; or painless neuropathic ulcer in a diabetic.",yes:["Is your foot cold, with pain at night?","Are your feet numb?"],no:"Good pulses and ABPI normal?",check:"ABPI under 0.8: no compression, refer vascular. Diabetic foot ulcer: refer to foot protection/MDT within 1 working day."}],
 mnm:[
  {n:"Squamous cell carcinoma (Marjolin's ulcer)",story:"Long-standing ulcer that changes, with raised rolled edge, bleeding, overgranulation.",atyp:"",ask:["Has the edge become raised, or does it bleed easily?"],act:"Biopsy or suspected cancer pathway."},
  {n:"Infection or osteomyelitis",story:"Spreading redness, fever, probe to bone in a diabetic foot.",atyp:"",ask:["Is the redness spreading?"],act:"Antibiotics; diabetic foot infection with systemic signs: same-day."}],
 order:null,overlap:""});

V("hair-loss",{
 think:"Diffuse or patchy? Scarring or non-scarring? Most diffuse loss is telogen effluvium or androgenetic alopecia; patchy is usually alopecia areata or tinea capitis. Check iron and thyroid.",
 ask:["Is the scalp red, scaly, sore, or shiny with no hair follicles?","(Child) Is there a scaly patch or broken hairs?","(Woman) Any irregular periods, acne, excess body hair or deepening voice?","Any recent illness, surgery, childbirth, crash diet or major stress?"],
 cues:["Distress about appearance","Wearing hats or wigs","Recently had a baby","Family history of baldness","New medicine"],
 ice:{i:["You said it started a few months after the baby. Do you think that's connected?"],c:["You said you're worried you'll go bald. Tell me more."],e:["Were you hoping for a treatment or a referral?"],none:"Hair loss can be very upsetting. Is there anything particularly worrying you?",imp:"How is it affecting how you feel day to day?"},
 dx:[
  {n:"Telogen effluvium or androgenetic alopecia",story:"Diffuse shedding 2 to 3 months after illness, childbirth, surgery or stress (telogen); gradual thinning at crown and temples (male pattern) or widening parting (female pattern).",yes:["Did it start a few months after an illness, birth or stress?","Is it thinning gradually at the crown?"],no:"Are there smooth bald patches?",check:"FBC, ferritin, TFT. Telogen settles in 6 months. Minoxidil 5% for androgenetic (not NHS for men)."},
  {n:"Alopecia areata or tinea capitis",story:"Round smooth bald patches with exclamation-mark hairs (areata); scaly patch with broken hairs in a child (tinea).",yes:["Are there smooth, round bald patches?","(Child) Is there a scaly patch?"],no:"Is it thinning all over?",check:"Areata: often regrows; potent topical steroid. Tinea: scalp scraping, oral griseofulvin or terbinafine."}],
 mnm:[
  {n:"Scarring alopecia (lupus, lichen planopilaris)",story:"Redness, scale, pain, shiny skin with no follicles.",atyp:"",ask:["Is the scalp sore or red where hair is lost?"],act:"Urgent dermatology: hair loss is permanent if untreated."},
  {n:"Androgen-secreting tumour",story:"Rapid virilisation: hair loss, hirsutism, deep voice, clitoromegaly.",atyp:"",ask:["Any deepening of your voice or new body hair?"],act:"Testosterone; urgent endocrinology if very high."}],
 order:null,overlap:""});

V("pruritus",{
 think:"Itch with no rash: start with dry skin, then think systemic (iron deficiency, thyroid, kidney or liver disease, drugs), and don't miss lymphoma, polycythaemia or cholestasis (including in pregnancy).",
 ask:["Have you lost weight, had night sweats or found any lumps?","Is your skin or eyes yellow, or your urine dark?","Is the itch worse after a hot bath, with a red face?","(Pregnant) Is it mainly your palms and soles, worse at night?","Any new medicines (opioids, ACE inhibitors)?"],
 cues:["Scratching through the consultation","Can't sleep","Older, lives alone, hot baths","Pregnant","Worried about scabies"],
 ice:{i:["You said it's worse after a bath. What do you think is causing it?"],c:["You mentioned the night sweats. Is that worrying you?"],e:["Were you hoping for blood tests?"],none:"Some people with itching worry about something serious inside. Has that crossed your mind?",imp:"You said it keeps you awake. How is it affecting you?"},
 dx:[
  {n:"Dry skin (xerosis)",story:"Older, winter, frequent hot baths and soap, dry flaky skin, especially legs.",yes:["Is your skin dry, especially on the shins?","Is it worse in winter or after hot showers?"],no:"Is your skin normal and moisturised but still itchy?",check:"Emollients, soap substitute, lukewarm water."},
  {n:"Systemic or drug cause",story:"Iron deficiency, thyroid, CKD, liver disease; opioids, ACE inhibitors.",yes:["Any new tablets?","Are you tired, or have kidney or liver problems?"],no:"Normal bloods?",check:"FBC, ferritin, U&E, LFT, TFT, HbA1c, CRP."}],
 mnm:[
  {n:"Lymphoma or polycythaemia",story:"Night sweats, weight loss, nodes; itch after bathing, plethora, raised Hb.",atyp:"Itch as the only symptom for months.",ask:["Night sweats or weight loss? Itch after a hot bath?"],act:"FBC, CXR; refer haematology."},
  {n:"Cholestasis (including obstetric)",story:"Jaundice, dark urine, pale stools; or palms and soles in pregnancy.",atyp:"",ask:["Is your skin yellow, or (pregnant) palms and soles itchy?"],act:"LFT, bile acids in pregnancy (same-day maternity if raised)."}],
 order:null,overlap:""});

V("facial-rash",{
 think:"Acne (comedones), rosacea (flushing, no comedones, over 30), perioral dermatitis (round the mouth, often after steroid cream), or seborrhoeic dermatitis. A butterfly rash with systemic symptoms: think lupus.",
 ask:["Any joint pains, mouth ulcers, tiredness or hair loss (lupus)?","Are your eyes gritty or sore (ocular rosacea)?","Any muscle weakness with purple eyelids (dermatomyositis)?","(Acne) How is it affecting your mood? Any thoughts of self-harm?"],
 cues:["Teenager embarrassed","Using steroid creams","Flushes with alcohol or hot drinks","Wanting isotretinoin","Low mood"],
 ice:{i:["You said it flares with wine and spicy food. What do you think it is?"],c:["You said you don't want to go out. What worries you most?"],e:["Were you hoping for tablets or a referral?"],none:"Skin problems on the face can really knock confidence. Is anything particular worrying you?",imp:"How is it affecting how you feel?"},
 dx:[
  {n:"Acne vulgaris",story:"Teen or young adult, blackheads and whiteheads, papules, pustules, oily skin, face, chest and back.",yes:["Do you get blackheads and whiteheads?"],no:"Is it flushing without blackheads, starting over 30?",check:"Topical: adapalene with benzoyl peroxide, or clindamycin combination. Moderate to severe: add lymecycline or doxycycline. Scarring or severe: refer for isotretinoin. Combined pill (co-cyprindiol) option."},
  {n:"Rosacea",story:"Over 30, flushing triggered by heat, alcohol, spicy food, redness and pustules on cheeks and nose, no comedones, gritty eyes.",yes:["Do you flush easily with heat, alcohol or spicy food?","No blackheads?"],no:"Do you have blackheads?",check:"Avoid triggers. Ivermectin cream or metronidazole gel; oral doxycycline for moderate. Brimonidine for redness."},
  {n:"Perioral or seborrhoeic dermatitis",story:"Small papules around the mouth sparing the lip border, often after steroid cream; or greasy scaly redness in nasolabial folds and eyebrows.",yes:["Is it round your mouth? Have you used a steroid cream?","Is it scaly in your eyebrows and beside your nose?"],no:"Comedones present?",check:"Stop steroid; topical metronidazole or oral tetracycline. Seborrhoeic: ketoconazole cream/shampoo."}],
 mnm:[
  {n:"Lupus or dermatomyositis",story:"Butterfly rash sparing nasolabial folds, photosensitive, with joint pain, ulcers; or heliotrope eyelids with proximal weakness.",atyp:"",ask:["Joint pains, mouth ulcers or muscle weakness?"],act:"ANA, ENA, CK, urine; refer rheumatology."}],
 order:null,overlap:""});

V("scaly-patches",{
 think:"Psoriasis (well-defined plaques on extensors and scalp), tinea (ring with scaly edge, spreading), discoid eczema, pityriasis rosea (herald patch). A single persistent patch in an older person may be Bowen's or SCC.",
 ask:["Is it red over most of your body, or are there pus spots with fever?","Is it a single patch that keeps growing and won't heal?","Any joint pain or swelling (psoriatic arthritis)?","Do you have pets, or does anyone else have it?"],
 cues:["Embarrassed by appearance","Family history of psoriasis","Joint pains","Using steroid creams without effect","Low mood"],
 ice:{i:["You said your dad has psoriasis. Do you think it's the same?"],c:["You mentioned you cover your arms. What's worrying you most?"],e:["Were you hoping for a stronger cream?"],none:"Skin conditions can affect confidence. Is anything particularly worrying you?",imp:"How is it affecting you?"},
 dx:[
  {n:"Psoriasis",story:"Well-defined red plaques with silvery scale on elbows, knees, scalp, lower back; nail pitting; family history.",yes:["Are there thick scaly patches on your elbows, knees or scalp?","Any pitting of your nails?"],no:"Is it a ring with a clearer centre?",check:"Potent steroid plus vitamin D analogue (Dovobet) once daily for 4 weeks; scalp: potent steroid. Screen for psoriatic arthritis (PEST)."},
  {n:"Tinea corporis",story:"Itchy ring with scaly advancing edge, clearer centre, from a pet or contact.",yes:["Is it a ring that's slowly spreading outward?","Any pets or contacts with it?"],no:"Symmetrical plaques on elbows and knees?",check:"Skin scrapings if unsure. Terbinafine 1% cream for 1 to 2 weeks."},
  {n:"Discoid eczema or pityriasis rosea",story:"Coin-shaped itchy weeping patches (discoid); herald patch then Christmas-tree rash on trunk, young adult (rosea).",yes:["Did a single larger patch come first, then lots of smaller ones?"],no:"Present for years?",check:"Discoid: potent steroid, emollient. Rosea: settles in 6 to 12 weeks."}],
 mnm:[
  {n:"Bowen's disease or skin cancer",story:"Single slowly enlarging scaly red patch on sun-exposed skin of an older person, not responding to treatment.",atyp:"",ask:["Is it a single patch that keeps growing?"],act:"Refer dermatology; SCC features: suspected cancer pathway."},
  {n:"Erythrodermic or pustular psoriasis",story:"Red over 90% of skin, or sheets of pustules, with fever.",atyp:"",ask:["Are you red all over, or feverish with pus spots?"],act:"Same-day dermatology or admission."}],
 order:null,overlap:"Steroid creams on tinea suppress it and make the edge less obvious (tinea incognito)."});

V("blisters",{
 think:"Small blisters: impetigo, herpes, chickenpox, contact dermatitis. Large tense blisters in older people: bullous pemphigoid. Painful skin with mucosal involvement after a drug: SJS/TEN, an emergency.",
 ask:["Is your skin painful, peeling, or are your mouth, eyes or genitals sore?","Have you started a new medicine in the last 2 months?","Do you feel feverish or unwell?","(Neonate or child) Is the baby unwell, or is skin peeling in sheets?"],
 cues:["Child at nursery","Older person in a care home","New medicine","Pregnant","Contact with chickenpox"],
 ice:{i:["You said the kids at nursery have something similar. What do you think it is?"],c:["You said it's spreading. What worries you most?"],e:["Were you hoping for a cream or tablets?"],none:"Is anything in particular worrying you about these blisters?",imp:"Is it stopping work or nursery?"},
 dx:[
  {n:"Impetigo",story:"Child, golden crusts around nose and mouth, spreading, contagious.",yes:["Are there honey-coloured crusts?"],no:"Large tense blisters on an older person?",check:"Hydrogen peroxide 1% cream; widespread: flucloxacillin. School exclusion until crusted or 48 hours on antibiotics."},
  {n:"Chickenpox or herpes simplex",story:"Crops of itchy spots in different stages (chickenpox); recurrent tingling then blisters at same site (HSV).",yes:["Are there spots at different stages, some crusted?","Does it come back in the same place?"],no:"Painful skin with mucosal ulcers after a drug?",check:"Chickenpox: supportive; aciclovir for adults within 24 hours, pregnant or immunosuppressed (seek advice). HSV: aciclovir if early."},
  {n:"Bullous pemphigoid",story:"Older person, itchy then large tense blisters on limbs and trunk, mucosa spared.",yes:["Large tense fluid-filled blisters, itchy?"],no:"Mouth ulcers and fragile blisters?",check:"Refer dermatology; potent topical steroid."}],
 mnm:[
  {n:"SJS/TEN",story:"Painful dusky skin, blisters, peeling, mucosal ulcers, fever, after a drug.",atyp:"",ask:["Is your skin painful, and are your mouth or eyes sore?"],act:"Stop drug; same-day admission."},
  {n:"Staphylococcal scalded skin (child) or pemphigus vulgaris",story:"Unwell child with tender red skin peeling in sheets; fragile blisters with oral erosions in an adult.",atyp:"",ask:["Is the skin peeling in sheets?"],act:"Same-day admission or dermatology."}],
 order:null,overlap:""});

V("shingles",{
 think:"Pain then a blistering rash in one dermatome. Start antivirals within 72 hours where indicated. Urgent: forehead or nose tip (ophthalmic), ear with facial palsy (Ramsay Hunt), immunosuppressed, or spreading beyond the dermatome.",
 ask:["Is the rash on your forehead, around your eye, or on the tip of your nose?","Is your eye red, painful or your vision blurred?","Any ear pain with facial weakness?","Are you on chemotherapy, steroids or other immune treatment?","Is the rash spreading beyond one band?"],
 cues:["Older, frightened of pain","Pregnant contact","Immunosuppressed","Stress","Grandchildren at home"],
 ice:{i:["You said the pain came before the rash. What did you think it was?"],c:["You mentioned your friend's long-lasting nerve pain. Is that worrying you?"],e:["Were you hoping for antiviral tablets?"],none:"Some people worry about passing shingles on, or about lasting pain. Has either crossed your mind?",imp:"How is the pain affecting sleep?"},
 dx:[
  {n:"Shingles (herpes zoster)",story:"Older or immunosuppressed, burning or tingling pain for days then grouped blisters in one band, not crossing the midline.",yes:["Did pain come first, then the rash in a band on one side?"],no:"Is the rash on both sides?",check:"Aciclovir 800 mg five times a day for 7 days within 72 hours if over 50, moderate pain or rash, non-truncal, or immunosuppressed. Analgesia. Infectious to non-immune (chickenpox) until crusted."},
  {n:"Herpes simplex or contact dermatitis",story:"Recurrent blisters at the same site; rash matching contact shape.",yes:["Has it happened in exactly the same spot before?"],no:"Strict band with preceding pain?",check:"Clinical diagnosis."}],
 mnm:[
  {n:"Herpes zoster ophthalmicus",story:"Forehead rash, Hutchinson's sign (nose tip), red painful eye.",atyp:"",ask:["Is the tip of your nose affected, or your eye sore?"],act:"Oral antivirals now; same-day eye assessment if eye symptoms."},
  {n:"Ramsay Hunt or disseminated zoster",story:"Ear vesicles with facial palsy; widespread lesions in the immunosuppressed.",atyp:"",ask:["Any facial weakness or ear pain?"],act:"Antivirals plus steroid (Ramsay Hunt); same-day specialist advice."}],
 order:null,overlap:""});

V("nails",{
 think:"Usually fungal infection, trauma or psoriasis. Don't miss a new pigmented streak in one nail (subungual melanoma) or new clubbing (lung cancer, fibrosis).",
 ask:["Is there a dark streak in one nail that's widening, or pigment on the skin around it?","Have your fingertips changed shape (clubbing)?","Any cough, breathlessness or weight loss?","Did you injure the nail?"],
 cues:["Cosmetic concern","Diabetic feet","Psoriasis","Wanting tablets for fungal nails","Athlete"],
 ice:{i:["You said it's been thick and yellow for years. What do you think it is?"],c:["You mentioned the dark line. Is that worrying you?"],e:["Were you hoping for tablets?"],none:"Is anything in particular worrying you about your nails?",imp:"Does it cause pain or problems with shoes?"},
 dx:[
  {n:"Fungal nail infection (onychomycosis)",story:"Thickened, yellow, crumbly toenail, often with athlete's foot.",yes:["Is the nail thick and crumbly, with athlete's foot?"],no:"Is it a single fingernail with a dark band?",check:"Nail clippings before treatment. Terbinafine 250 mg daily for 3 months (toenails); amorolfine lacquer for limited disease. Check LFTs."},
  {n:"Trauma or psoriasis",story:"Subungual haematoma after injury, growing out; pitting, onycholysis with skin plaques.",yes:["Did you injure it?","Do you have psoriasis?"],no:"No injury, and a widening dark band?",check:"Mark the proximal edge; it should grow out."}],
 mnm:[
  {n:"Subungual melanoma",story:"New or widening pigmented band, Hutchinson's sign, single digit, older.",atyp:"Non-pigmented nail destruction.",ask:["Is it widening, or is the skin around it pigmented?"],act:"Suspected cancer pathway."},
  {n:"Clubbing from lung disease",story:"New clubbing with cough, breathlessness, weight loss.",atyp:"",ask:["Any cough or weight loss?"],act:"Urgent chest X-ray."}],
 order:null,overlap:""});

V("hearing-loss",{
 think:"Sudden or gradual? One ear or both? Sudden sensorineural loss in one ear is an emergency (same-day ENT). Gradual bilateral loss is usually age-related; one-sided gradual loss needs an MRI for acoustic neuroma.",
 ask:["Did it come on suddenly, over less than 3 days?","Is it one ear or both?","Any ringing, dizziness or facial weakness?","Any discharge or ear pain?","(Child) Any concerns about speech or behaviour?"],
 cues:["Family say TV is too loud","Social withdrawal","Noisy job","Child with speech delay","Embarrassed about hearing aids"],
 ice:{i:["You said it feels blocked since your cold. What do you think it is?"],c:["You mentioned your dad went deaf. Is that on your mind?"],e:["Were you hoping to have your ears syringed, or a hearing test?"],none:"Is anything in particular worrying you about your hearing?",imp:"How is it affecting conversations and work?"},
 dx:[
  {n:"Ear wax",story:"Blocked feeling, gradual, wax seen.",yes:["Does the ear feel blocked?"],no:"Is the canal clear?",check:"Olive oil drops 2 to 3 times a day for 2 to 5 days; ear irrigation or microsuction if persists."},
  {n:"Glue ear (child) or presbycusis (older)",story:"Child after colds, dull drum, speech delay; older adult, gradual bilateral loss, trouble in noise.",yes:["(Child) Does he not respond when called?","(Adult) Do you struggle to hear in noisy places?"],no:"Is it sudden and one-sided?",check:"Child: watchful waiting 3 months, audiology. Adult: refer audiology for hearing aids."}],
 mnm:[
  {n:"Sudden sensorineural hearing loss",story:"Sudden one-sided loss over under 3 days, with normal canal and drum; Weber lateralises to the good ear.",atyp:"",ask:["Did it come on suddenly?"],act:"Same-day ENT (steroids)."},
  {n:"Acoustic neuroma or cholesteatoma",story:"Asymmetric gradual loss with tinnitus or imbalance; or chronic smelly discharge.",atyp:"",ask:["Is it only one ear, with ringing?"],act:"Refer ENT (MRI)."}],
 order:null,overlap:""});

V("tinnitus",{
 think:"Usually with age-related or noise-induced hearing loss. Pulsatile tinnitus, one-sided tinnitus or tinnitus with neurological symptoms needs investigation. Ask about distress and suicidal thoughts.",
 ask:["Is it a pulsing sound in time with your heartbeat?","Is it in one ear only, with hearing loss or imbalance?","Any facial weakness or numbness?","How much is it distressing you? Have you had thoughts of harming yourself?"],
 cues:["Can't sleep","Noisy job or music","Anxious, focusing on it","Recently started a new medicine","Hearing loss"],
 ice:{i:["You said it started after the concert. What do you think happened?"],c:["You said it's driving you mad. What worries you most about it?"],e:["Were you hoping for a cure, or ways to cope?"],none:"Some people worry tinnitus means something serious. Has that crossed your mind?",imp:"How is it affecting sleep and your mood?"},
 dx:[
  {n:"Age-related or noise-induced hearing loss",story:"Both ears, high-pitched, with gradual hearing loss, noisy work or music.",yes:["Is it in both ears, with some hearing loss?"],no:"Is it pulsing or one-sided?",check:"Audiology; hearing aids, sound therapy, CBT for distress."},
  {n:"Wax, ototoxic drugs or anxiety",story:"Wax; aspirin, loop diuretics, aminoglycosides; stress.",yes:["Any new medicines?"],no:"Normal ears and no drugs?",check:"Remove wax; review medicines."}],
 mnm:[
  {n:"Acoustic neuroma",story:"One-sided tinnitus with asymmetric hearing loss.",atyp:"",ask:["Is it one ear only?"],act:"Refer ENT for MRI."},
  {n:"Vascular cause (pulsatile) or severe distress",story:"Pulsatile tinnitus (vascular malformation, IIH); suicidal thoughts.",atyp:"",ask:["Is it in time with your heartbeat?"],act:"Pulsatile: refer for imaging. Suicidal: crisis assessment."}],
 order:null,overlap:""});

V("rhinosinusitis",{
 think:"Most is a viral cold or acute sinusitis that settles in 2 to 3 weeks without antibiotics. Chronic symptoms: allergic rhinitis or chronic rhinosinusitis with polyps. One-sided symptoms with bleeding: think tumour. Eye or brain spread is an emergency.",
 ask:["Is your eye swollen, or is moving it painful, or your vision double or blurred?","Any severe headache, confusion or stiff neck?","Is it only one side, with bleeding or crusting, or a numb cheek?","How long has it been going on?"],
 cues:["Wants antibiotics","Hay fever season","Lost sense of smell","Snoring, poor sleep","Asthma"],
 ice:{i:["You said it's like the sinus infection you had last year. What do you think it is?"],c:["You mentioned the pain in your face. Is anything worrying you about it?"],e:["Were you hoping for antibiotics today?"],none:"Some people with blocked noses come hoping for antibiotics. Where are you with it?",imp:"How is it affecting sleep and work?"},
 dx:[
  {n:"Viral cold or acute sinusitis",story:"Blocked nose, discoloured discharge, facial pressure, after a cold, under 10 days.",yes:["Did it start with a cold?","Has it been less than 10 days?"],no:"Has it been over 12 weeks?",check:"No antibiotic first 10 days. After 10 days: consider high-dose nasal steroid (mometasone) 14 days; back-up phenoxymethylpenicillin if systemically unwell."},
  {n:"Allergic rhinitis",story:"Sneezing, itchy watery eyes, clear runny nose, seasonal or with dust or pets.",yes:["Do you sneeze a lot with itchy eyes?","Is it worse at certain times of year?"],no:"Is it only one side?",check:"Antihistamine (cetirizine), nasal steroid (fluticasone or mometasone) used regularly."},
  {n:"Chronic rhinosinusitis with polyps",story:"Over 12 weeks of blockage, discharge, reduced smell, polyps on examination; asthma, aspirin sensitivity.",yes:["Have you lost your sense of smell?","Has it gone on for over 3 months?"],no:"Short history after a cold?",check:"Nasal steroid drops; refer ENT if not responding."}],
 mnm:[
  {n:"Orbital or intracranial complication",story:"Periorbital swelling, pain on eye movement, proptosis, reduced vision; severe headache, confusion.",atyp:"",ask:["Is your eye swollen or vision changed?"],act:"Same-day admission."},
  {n:"Sinonasal tumour",story:"One-sided obstruction, bloody discharge, numb cheek, loose teeth, older, woodworker.",atyp:"",ask:["Is it always the same side, with bleeding?"],act:"Refer ENT urgently."}],
 order:null,overlap:""});

V("epistaxis",{
 think:"Most nosebleeds are anterior (Little's area) and stop with pressure. Assess haemodynamic state, anticoagulants, and whether it's posterior. Recurrent one-sided bleeds with obstruction: think tumour.",
 ask:["How long has it been bleeding, and does it stop with pressure?","Is blood going down the back of your throat, or coming from both nostrils?","Do you feel faint or dizzy?","Are you on warfarin, a DOAC, aspirin or clopidogrel?","Is it always the same side, with a blocked nose?"],
 cues:["Child picking","Anticoagulated older person","Dry winter air","High BP worry","Recurrent and frightening"],
 ice:{i:["You said it happens after he picks his nose. Is that what you think it is?"],c:["You mentioned you're on blood thinners. Is that worrying you?"],e:["Were you hoping to have it cauterised?"],none:"Is anything particularly worrying you about the nosebleeds?",imp:"How often is it happening?"},
 dx:[
  {n:"Anterior bleed from Little's area",story:"Child or adult, one nostril, picking, colds, dry air, stops with pressure.",yes:["Does it stop if you pinch the soft part of your nose for 10 to 15 minutes?"],no:"Does it run down the back of your throat?",check:"First aid: sit forward, pinch soft part 10 to 15 minutes. Recurrent: Naseptin cream (contains peanut oil) twice daily for 10 days, or cautery."},
  {n:"Anticoagulants, hypertension or bleeding disorder",story:"On warfarin or DOAC; easy bruising; family history.",yes:["Are you on blood thinners? When was your INR checked?"],no:"Normal clotting?",check:"INR; FBC, clotting screen."}],
 mnm:[
  {n:"Posterior or uncontrolled bleed",story:"Heavy, both nostrils, down the throat, older, not stopping after 20 minutes of pressure, faint.",atyp:"",ask:["Has it bled for more than 20 minutes despite pressure?"],act:"A&E (packing); 999 if shocked."},
  {n:"Nasal tumour or HHT",story:"One-sided recurrent bleeds with obstruction; or telangiectasia on lips and fingers with family history.",atyp:"",ask:["Is it always one side with blockage?"],act:"Refer ENT."}],
 order:null,overlap:""});

V("hoarseness",{
 think:"Most hoarseness is viral laryngitis or voice strain and settles in 3 weeks. Persistent hoarseness over 3 weeks, especially in smokers over 45, needs urgent ENT. Stridor is an emergency.",
 ask:["Any noisy breathing or trouble breathing?","Has it lasted more than 3 weeks?","Do you smoke or drink heavily?","Any lump in your neck, difficulty swallowing, ear pain or weight loss?","Any cough or coughing up blood?"],
 cues:["Teacher, singer, call-centre worker","Smoker","Using an inhaled steroid","Reflux","Recent thyroid surgery"],
 ice:{i:["You said you were shouting at the match. Do you think that's why?"],c:["You mentioned you've smoked for years. Is something worrying you about it?"],e:["Were you hoping I'd look at your throat or refer you?"],none:"Some people with a lasting hoarse voice worry about something serious. Has that crossed your mind?",imp:"How is it affecting work?"},
 dx:[
  {n:"Viral laryngitis or voice strain",story:"After a cold or overuse, under 3 weeks.",yes:["Did it start after a cold or using your voice a lot?","Is it getting better?"],no:"Has it lasted over 3 weeks?",check:"Voice rest, steam, fluids. Review if over 3 weeks."},
  {n:"Inhaled steroid, reflux or vocal cord nodules",story:"On inhaled steroid; heartburn and throat clearing; professional voice user.",yes:["Do you use a steroid inhaler?","Do you get heartburn?"],no:"Smoker with persistent change?",check:"Rinse mouth after inhaler, spacer; PPI trial. Persistent: refer ENT."}],
 mnm:[
  {n:"Laryngeal or lung cancer",story:"Persistent hoarseness, smoker, 45 or over, with neck lump, dysphagia, haemoptysis or weight loss.",atyp:"",ask:["Has it lasted over 3 weeks, and do you smoke?"],act:"45 and over with persistent hoarseness: suspected cancer pathway (ENT). Also chest X-ray."},
  {n:"Airway obstruction",story:"Stridor, breathing difficulty.",atyp:"",ask:["Any noisy breathing?"],act:"999."}],
 order:null,overlap:""});

V("mouth-ulcer",{
 think:"Most are aphthous ulcers that heal within 2 weeks. Any ulcer or red or white patch lasting over 3 weeks needs urgent referral for oral cancer. Recurrent ulcers can point to deficiency, coeliac, Crohn's or Behçet's.",
 ask:["Has any ulcer lasted more than 3 weeks without healing?","Is there a lump, or a red or white patch that won't rub off?","Do you smoke or drink alcohol?","Any genital ulcers, eye inflammation or joint pain?","Any diarrhoea, weight loss or tiredness?"],
 cues:["Stress","Smoker or drinker","On inhaled steroid","Recent antibiotics","Recurrent and frustrating"],
 ice:{i:["You said they come when you're stressed. What do you think causes them?"],c:["You mentioned this one won't heal. Is that worrying you?"],e:["Were you hoping for something to help them heal?"],none:"Is anything particularly worrying you about these ulcers?",imp:"Are they affecting eating or speaking?"},
 dx:[
  {n:"Aphthous ulcers",story:"Small round painful ulcers with a red rim, recurrent, healing within 1 to 2 weeks.",yes:["Do they heal within a couple of weeks?","Have you had them on and off for years?"],no:"Has one lasted over 3 weeks?",check:"Benzydamine mouthwash, chlorhexidine; hydrocortisone mucoadhesive buccal tablets. Recurrent: FBC, ferritin, B12, folate, coeliac serology."},
  {n:"Oral thrush, herpes or deficiency",story:"White plaques that wipe off (thrush, inhaled steroids, antibiotics); painful vesicles (HSV); sore red tongue (iron, B12, folate).",yes:["Are there white patches you can wipe off?","Is your tongue sore and red?"],no:"Is it a single persistent ulcer?",check:"Thrush: miconazole oral gel (warfarin interaction) or nystatin. Bloods for deficiency."}],
 mnm:[
  {n:"Oral cancer",story:"Painless persistent ulcer, lump, red or white patch over 3 weeks, smoker, alcohol, older.",atyp:"",ask:["Has it lasted over 3 weeks?"],act:"Suspected cancer pathway (or urgent dental referral)."},
  {n:"Behçet's, Crohn's or SJS",story:"Oral plus genital ulcers and uveitis; diarrhoea and weight loss; mucositis with skin blistering after a drug.",atyp:"",ask:["Any genital ulcers, eye problems or bowel symptoms?"],act:"Refer appropriately; SJS: same-day."}],
 order:null,overlap:""});

V("ear-discharge",{
 think:"Is it from the canal (otitis externa) or through a perforated drum (otitis media)? Chronic smelly discharge with hearing loss suggests cholesteatoma. Swelling behind the ear or a diabetic with severe pain needs same-day ENT.",
 ask:["Is there swelling or tenderness behind the ear?","Are you diabetic or immunosuppressed, with severe pain?","Any facial weakness or dizziness?","Has it been going on for weeks, with a smell and hearing loss?"],
 cues:["Swimmer","Child after earache","Cotton bud use","Hearing aid","Eczema"],
 ice:{i:["You said it started after swimming. What do you think it is?"],c:["You mentioned it's been on and off for months. Is that worrying you?"],e:["Were you hoping for drops?"],none:"Is anything particularly worrying you about the discharge?",imp:"Is it affecting your hearing?"},
 dx:[
  {n:"Otitis externa",story:"Itchy painful canal, pain on moving the tragus, swimming, eczema, cotton buds.",yes:["Does it hurt when you press in front of your ear?","Have you been swimming or using cotton buds?"],no:"Did the pain ease when discharge started (perforation)?",check:"Topical acetic acid or antibiotic-steroid drops for 7 days; keep dry."},
  {n:"Acute otitis media with perforation",story:"Child with earache and fever, pain eased when discharge started.",yes:["Did the earache get better when it started leaking?"],no:"Is the canal itself swollen?",check:"Amoxicillin (otorrhoea is an indication); keep dry; review perforation in 6 weeks."}],
 mnm:[
  {n:"Mastoiditis or necrotising otitis externa",story:"Swelling behind the ear; diabetic with severe pain and granulation tissue.",atyp:"",ask:["Is there swelling behind your ear?"],act:"Same-day ENT."},
  {n:"Cholesteatoma",story:"Chronic smelly discharge, hearing loss, attic retraction.",atyp:"",ask:["Has it been smelly for weeks with hearing loss?"],act:"Refer ENT."}],
 order:null,overlap:""});

V("vision-loss",{
 think:"Sudden or gradual? Painful or painless? One eye or both? Sudden loss of vision is an emergency until proven otherwise: retinal detachment, artery or vein occlusion, giant cell arteritis, stroke, acute glaucoma.",
 ask:["Did it come on suddenly?","Is it like a curtain or shadow coming across?","(Over 50) Any headache, scalp tenderness or jaw pain on chewing?","Is the eye red and painful, with haloes or vomiting?","Any weakness, numbness or speech problems?"],
 cues:["Can't drive","Diabetic","Fear of going blind","Older, lives alone","Recent cataract surgery"],
 ice:{i:["You said it's like looking through a fog. What do you think is happening?"],c:["You mentioned your mum went blind. Is that what's worrying you?"],e:["Were you hoping to be seen by the eye clinic today?"],none:"Losing vision is frightening. What's worrying you most?",imp:"How is it affecting driving and daily life?"},
 dx:[
  {n:"Refractive error, cataract, diabetic or macular change (gradual)",story:"Gradual blurring over months, glare, better with pinhole; diabetes; older.",yes:["Has it come on slowly over months?","Does it improve looking through a pinhole?"],no:"Was it sudden?",check:"Optometrist; refer ophthalmology routinely. Distorted straight lines (wet AMD): refer within 1 week."},
  {n:"Migraine aura",story:"Zigzag lines or blind spot lasting 5 to 60 minutes in both eyes, then headache, recurrent.",yes:["Do you see zigzag lines that go within an hour, followed by headache?"],no:"Is it one eye only and persisting?",check:"Clinical diagnosis; new aura over 50: consider TIA."}],
 mnm:[
  {n:"Retinal detachment, artery or vein occlusion",story:"Curtain or shadow, flashes and floaters; sudden painless total loss.",atyp:"",ask:["Is it like a curtain coming across?"],act:"Same-day eye unit."},
  {n:"Giant cell arteritis",story:"Over 50, headache, jaw claudication, scalp tenderness, transient or permanent visual loss.",atyp:"",ask:["Any jaw pain on chewing?"],act:"Prednisolone 60 mg now (visual symptoms) and same-day ophthalmology."},
  {n:"Stroke, TIA or acute glaucoma",story:"Visual field loss with other neurology; painful red eye with haloes and vomiting.",atyp:"",ask:["Any weakness or speech problems?"],act:"999 for stroke; same-day eye unit for glaucoma."}],
 order:null,overlap:""});

V("floaters",{
 think:"New floaters and flashes in one eye are usually posterior vitreous detachment, but retinal tear or detachment must be excluded the same day if there's a curtain, shower of floaters or reduced vision.",
 ask:["Is there a shadow or curtain across your vision?","Did you see a sudden shower of floaters?","Is your vision blurred?","Are you very short-sighted, or had eye surgery or injury?"],
 cues:["Frightened of going blind","Short-sighted","Recent cataract surgery","Older","Driver"],
 ice:{i:["You said they appeared suddenly. What do you think they are?"],c:["You said you're worried about your sight. Tell me more."],e:["Were you hoping to be seen at the eye clinic?"],none:"New floaters can be worrying. Is anything in particular on your mind?",imp:""},
 dx:[
  {n:"Posterior vitreous detachment",story:"Over 50 or short-sighted, sudden new floaters and flashes in one eye, normal vision and fields.",yes:["Did new floaters and flashes appear suddenly in one eye?","Is your vision otherwise normal?"],no:"Is there a curtain or shadow?",check:"Same-day or next-day dilated eye exam to exclude a tear (local pathway)."},
  {n:"Long-standing floaters or migraine aura",story:"Same floaters for years; zigzag lights in both eyes then headache.",yes:["Have they been there unchanged for years?"],no:"New in one eye?",check:"Reassure; review if they change."}],
 mnm:[
  {n:"Retinal tear or detachment",story:"Curtain or shadow, shower of floaters, reduced vision.",atyp:"",ask:["Any shadow or curtain coming across?"],act:"Same-day eye unit."}],
 order:null,overlap:""});

V("diplopia",{
 think:"Does it go when either eye is covered (binocular: a nerve, muscle or neuromuscular problem) or persist in one eye (monocular: refractive, cataract)? A painful third nerve palsy with a dilated pupil is an aneurysm until proven otherwise.",
 ask:["Does the double vision go when you cover either eye?","Is one eyelid drooping, and is the pupil bigger on that side?","Any headache, especially sudden and severe?","Is it worse at the end of the day, with tiredness of muscles?","Any weakness, numbness or speech problems?"],
 cues:["Can't drive","Diabetic or hypertensive","Thyroid disease","Fear of stroke","Recent head injury"],
 ice:{i:["You said it's worse in the evening. What do you think is causing it?"],c:["You mentioned a stroke. Is that worrying you?"],e:["Were you hoping for a scan?"],none:"Double vision can be frightening. Is anything particular worrying you?",imp:""},
 dx:[
  {n:"Monocular diplopia",story:"Double image persists with the other eye covered: refractive error, cataract, dry eye.",yes:["Does it stay double when you cover the other eye?"],no:"Does it go when you cover either eye?",check:"Optometrist."},
  {n:"Microvascular cranial nerve palsy or thyroid eye disease",story:"Diabetic or hypertensive, sudden sixth or pupil-sparing third nerve palsy; or bulging eyes with thyroid disease.",yes:["Are you diabetic or have high blood pressure?","Are your eyes bulging?"],no:"Is the pupil dilated?",check:"Same-week eye or neurology assessment; usually recovers in 3 months."}],
 mnm:[
  {n:"Aneurysm, stroke or raised pressure",story:"Painful third nerve palsy with dilated pupil; other neurology; papilloedema.",atyp:"",ask:["Is one pupil bigger, with headache?"],act:"Same-day emergency imaging."},
  {n:"Myasthenia gravis",story:"Fatigable ptosis and diplopia, worse at end of day, difficulty swallowing or breathing.",atyp:"",ask:["Is it worse when you're tired, with droopy eyelids?"],act:"Urgent neurology; breathing or swallowing difficulty: same day."}],
 order:null,overlap:""});

V("eyelid",{
 think:"Most are styes, chalazia, blepharitis or allergy. Orbital cellulitis (pain on eye movement, reduced vision, proptosis) is an emergency. A non-healing lid lump with lash loss may be a basal cell carcinoma.",
 ask:["Is it painful to move your eye, or is your vision blurred or double?","Is the eye bulging, or are you feverish?","(Child) Is the child unwell, or are both eyelids and ankles swollen?","Is it a lump that's slowly grown, with loss of lashes?"],
 cues:["Child with cold then swollen eyelid","Contact lens wearer","Hay fever","Cosmetic worry","Recurrent styes"],
 ice:{i:["You said it started as a spot on the lid. What do you think it is?"],c:["You said it's getting bigger. Is that worrying you?"],e:["Were you hoping to have it drained or removed?"],none:"Is anything in particular worrying you about your eyelid?",imp:""},
 dx:[
  {n:"Stye, chalazion or blepharitis",story:"Tender red lump at lid margin (stye); painless firm lump in the lid (chalazion); crusty itchy lid margins (blepharitis).",yes:["Is it a tender lump at the edge of the lid?","Are your lid margins crusty?"],no:"Is the whole lid swollen with fever?",check:"Warm compresses, lid hygiene. Chalazion: usually resolves; refer if persistent and troublesome."},
  {n:"Allergic reaction or preseptal cellulitis",story:"Itchy swollen lids, hay fever or new cosmetic; or red swollen lid with normal eye movements and vision.",yes:["Is it itchy, both eyes?","Are eye movements normal and painless?"],no:"Pain on eye movement?",check:"Antihistamine; preseptal cellulitis: co-amoxiclav and review in 24 hours."}],
 mnm:[
  {n:"Orbital cellulitis",story:"Pain on eye movement, proptosis, reduced vision, fever, often after sinusitis.",atyp:"",ask:["Does it hurt to move your eye?"],act:"Same-day admission."},
  {n:"Basal cell carcinoma or nephrotic syndrome",story:"Pearly lid lump with lash loss; or child with puffy eyelids and ankles, frothy urine.",atyp:"",ask:["Has it slowly grown with lash loss?","(Child) Any swollen ankles or frothy urine?"],act:"Refer dermatology/oculoplastics; urine dip for protein, same-day paediatrics."}],
 order:null,overlap:""});

V("nausea",{
 think:"Acute nausea and vomiting is usually gastroenteritis or a medicine. Look for surgical, neurological and metabolic causes (obstruction, raised pressure, DKA, hypercalcaemia), pregnancy, and dehydration.",
 ask:["Any severe tummy pain or swelling, or no wind or bowel movement?","Any blood or coffee grounds in the vomit?","Any headache, stiff neck, confusion, or a recent head injury?","Could you be pregnant?","(Diabetic) What are your blood sugars and ketones?","Are you keeping fluids down and passing urine?"],
 cues:["New medicine (metformin, GLP-1, opioid, antibiotic)","Contacts unwell","Chemotherapy","Alcohol","Pregnancy hopes or fears"],
 ice:{i:["You said it started after the new injection. Do you think that's the cause?"],c:["You said you can't keep anything down. Is that worrying you?"],e:["Were you hoping for anti-sickness tablets?"],none:"Is anything particular worrying you about the sickness?",imp:"Are you managing to work or eat?"},
 dx:[
  {n:"Gastroenteritis or medicine",story:"Acute vomiting with diarrhoea, contacts unwell; or started after metformin, GLP-1 agonist, opioid, antibiotic.",yes:["Any diarrhoea, and is anyone else ill?","Have you started any new tablets or injections?"],no:"Is the tummy swollen with no bowel movement?",check:"Fluids, oral rehydration. Short antiemetic (cyclizine or prochlorperazine). Review the medicine."},
  {n:"Pregnancy, migraine, vertigo or hypercalcaemia",story:"Missed period; headache with light sensitivity; room spinning; thirst, constipation, confusion.",yes:["Could you be pregnant?","Is the room spinning, or do you have a headache?"],no:"Negative pregnancy test, normal calcium?",check:"Pregnancy test; calcium, U&E."}],
 mnm:[
  {n:"Bowel obstruction or surgical abdomen",story:"Colicky pain, distension, no flatus, faeculent vomit; or peritonism.",atyp:"",ask:["Are you passing wind?"],act:"Same-day surgical."},
  {n:"DKA, raised intracranial pressure or MI",story:"Diabetic with high glucose and ketones; morning vomiting with headache; older or diabetic with nausea and sweating.",atyp:"Inferior MI presenting as nausea only.",ask:["Are your sugars high, or do you have a headache worse in the mornings?"],act:"Ketones over 3 mmol/L or unwell: admit. ECG if cardiac risk."}],
 order:null,overlap:""});

V("haematemesis",{
 think:"Upper GI bleeding: assess for shock first. Then think peptic ulcer (NSAIDs), varices (liver disease), Mallory–Weiss tear, and cancer.",
 ask:["Do you feel faint or dizzy, especially on standing?","How much blood, and is it fresh red or like coffee grounds?","Are your stools black and tarry?","Do you drink alcohol heavily or have liver disease?","Are you on NSAIDs, aspirin, anticoagulants or steroids?"],
 cues:["Heavy drinker","On ibuprofen for back pain","Frightened","Lives alone","Weight loss"],
 ice:{i:["You said it was after a lot of retching. What do you think happened?"],c:["You look worried. What's going through your mind?"],e:["I think you need to be seen in hospital today. How do you feel about that?"],none:"",imp:""},
 dx:[
  {n:"Mallory–Weiss tear",story:"Small amount of fresh blood after repeated retching or vomiting, often after alcohol, otherwise well.",yes:["Was it a streak of blood after a lot of retching?"],no:"Were your stools black?",check:"Usually still needs same-day assessment (Glasgow-Blatchford score)."},
  {n:"Peptic ulcer",story:"Epigastric pain, NSAIDs or aspirin, H. pylori, coffee-ground vomit, melaena.",yes:["Do you take ibuprofen or aspirin?","Have you had tummy pain?"],no:"No upper GI symptoms?",check:"Same-day assessment; stop NSAIDs."}],
 mnm:[
  {n:"Variceal or major upper GI bleed",story:"Large haematemesis, liver disease, shock.",atyp:"Melaena or collapse without vomiting.",ask:["Do you feel faint? Any liver problems?"],act:"999."},
  {n:"Upper GI cancer",story:"Weight loss, dysphagia, anaemia, over 55.",atyp:"",ask:["Have you lost weight or had trouble swallowing?"],act:"After acute care: suspected cancer pathway if indicated."}],
 order:null,overlap:""});

V("jaundice",{
 think:"Pre-hepatic (haemolysis, Gilbert's), hepatic (hepatitis, alcohol, drugs) or post-hepatic (gallstones, pancreatic cancer)? Painless jaundice with weight loss is pancreatic cancer until proven otherwise. Fever with pain is cholangitis.",
 ask:["Any fever, shivering and pain under your right ribs?","Have you lost weight, or is it painless?","Is your urine dark and your stools pale?","Any confusion, drowsiness or easy bruising?","Alcohol, travel, new medicines (co-amoxiclav, flucloxacillin), or paracetamol overdose?"],
 cues:["Partner noticed yellow eyes","Heavy drinker","Recent travel","Started antibiotic","Fear of cancer"],
 ice:{i:["You said you noticed it after the antibiotic. Do you think that's connected?"],c:["You mentioned your weight loss. Is that worrying you?"],e:["Were you expecting a scan?"],none:"Turning yellow can be frightening. What's worrying you most?",imp:""},
 dx:[
  {n:"Gilbert's syndrome",story:"Young, mild yellowing when fasting or ill, unconjugated bilirubin, normal LFTs otherwise.",yes:["Does it come and go when you're ill or skip meals?"],no:"Dark urine and pale stools?",check:"Isolated unconjugated hyperbilirubinaemia, normal FBC. Reassure."},
  {n:"Gallstones, hepatitis, alcohol or drug-induced",story:"Colicky RUQ pain; viral prodrome, travel; heavy drinking; new antibiotic.",yes:["Have you had pain under your right ribs?","Any new tablets, travel, or heavy drinking?"],no:"Painless with weight loss in older person?",check:"LFTs, hepatitis serology, ultrasound urgently."}],
 mnm:[
  {n:"Pancreatic or biliary cancer",story:"Painless jaundice, weight loss, over 40, new diabetes, itch.",atyp:"",ask:["Is it painless, with weight loss?"],act:"40 and over with jaundice: suspected cancer pathway."},
  {n:"Cholangitis or acute liver failure",story:"Fever, RUQ pain, jaundice; confusion, bleeding, paracetamol overdose.",atyp:"",ask:["Any fever, confusion or bleeding?"],act:"Same-day admission."}],
 order:null,overlap:""});

V("bloating",{
 think:"Usually IBS, constipation or diet. In women over 50, persistent bloating is ovarian cancer until proven otherwise (CA125). Check coeliac serology. Distension with vomiting and no bowel movement is obstruction.",
 ask:["(Woman over 50) Has it been there most days, with feeling full quickly or passing urine more often?","Have you lost weight?","Any vomiting, or not passing wind or opening bowels?","Any blood in your stools?"],
 cues:["New 'IBS' over 50","Clothes tight","Diet changes","Family history of ovarian or bowel cancer","Anxiety"],
 ice:{i:["You said it's worse after bread. What do you think is going on?"],c:["You mentioned your sister's ovarian cancer. Is that worrying you?"],e:["Were you hoping for tests?"],none:"Some women with bloating worry about ovarian problems. Has that crossed your mind?",imp:""},
 dx:[
  {n:"IBS, constipation or diet",story:"Under 50, fluctuating through the day, eased by opening bowels, with altered habit.",yes:["Does it go down overnight and build up through the day?","Does opening your bowels help?"],no:"Is it constant and getting worse, over 50?",check:"Coeliac serology, FBC, CRP; CA125 if woman over 50. Diet (low FODMAP), laxatives."},
  {n:"Coeliac disease",story:"Bloating, diarrhoea, iron deficiency, weight loss, family history.",yes:["Any diarrhoea or anaemia, or coeliac in the family?"],no:"Negative tTG on a gluten diet?",check:"tTG IgA with total IgA."}],
 mnm:[
  {n:"Ovarian cancer",story:"Woman 50+, persistent bloating, early satiety, pelvic pain, urinary frequency, weight loss.",atyp:"",ask:["Do you feel full quickly, most days?"],act:"CA125 35 or more: ultrasound. Ascites or pelvic mass: suspected cancer pathway."},
  {n:"Bowel obstruction or ascites",story:"Distension with vomiting and no flatus; shifting dullness in liver disease or cancer.",atyp:"",ask:["Are you passing wind?"],act:"Obstruction: same-day. Ascites: urgent investigation."}],
 order:null,overlap:""});

V("anal",{
 think:"Itch: pruritus ani, threadworms, haemorrhoids. Pain: fissure (on defecation), abscess (constant throbbing), thrombosed haemorrhoid. A persistent lump or ulcer needs referral for anal cancer.",
 ask:["Is there a lump or sore that won't heal, or bleeding?","Is there a throbbing swelling, with fever?","Is the pain worse on opening your bowels, lasting afterwards?","(Recurrent abscesses) Any diarrhoea, weight loss or abdominal pain?"],
 cues:["Embarrassment","Children with night itch","Constipation","Receptive anal sex","Recently had a baby"],
 ice:{i:["You said it itches worse at night. What do you think it is?"],c:["You said you found a lump. Is that worrying you?"],e:["Were you hoping I'd examine you?"],none:"Is anything particular worrying you?",imp:""},
 dx:[
  {n:"Haemorrhoids or pruritus ani",story:"Itch, mucus, bright red blood on paper, lump on straining.",yes:["Do you feel a lump when you strain?","Is it itchy?"],no:"Severe pain on opening bowels?",check:"Examine. Fibre, fluids, avoid scratching and wipes; topical preparations short term."},
  {n:"Anal fissure or threadworms",story:"Tearing pain lasting hours after defecation; night itch in children (worms).",yes:["Does it really hurt when you open your bowels?","(Child) Is the itch worse at night?"],no:"Painless?",check:"Fissure: softeners, GTN 0.4% ointment. Threadworms: mebendazole for whole household (over 2), hygiene."},
  {n:"Perianal abscess",story:"Throbbing constant pain, swelling, fever.",yes:["Is there a hot, tender swelling?"],no:"No swelling?",check:"Same-day surgical drainage."}],
 mnm:[
  {n:"Anal cancer or Crohn's disease",story:"Persistent mass or ulcer; fistulae, recurrent abscesses with bowel symptoms.",atyp:"",ask:["Is there a sore that won't heal?"],act:"Unexplained anal mass or ulcer: suspected cancer pathway. Crohn's: refer gastroenterology."}],
 order:null,overlap:""});

V("family-history",{
 think:"Estimate risk from the family tree: number of relatives, closeness, age at diagnosis, cancer type, and known mutations. Most people are at population risk; some need family history clinic or genetics.",
 ask:["Who in your family has had cancer, which type, and at what age?","Is anyone known to carry a gene like BRCA or Lynch?","Any male breast cancer, or ovarian cancer?","Any bowel cancer under 50, or several relatives with bowel or womb cancer?","Is your family Ashkenazi Jewish?"],
 cues:["Recent diagnosis in a relative","Anxiety about own risk","Wants genetic testing","Children's risk","Saw something in the media"],
 ice:{i:["You said your sister was 38. What do you think that means for you?"],c:["You mentioned your daughters. Are you worried about them too?"],e:["Were you hoping for a gene test?"],none:"When a relative gets cancer young, people often worry about their own risk. Is that on your mind?",imp:"How has this been affecting you?"},
 dx:[
  {n:"Population risk",story:"One relative with a common cancer at an older age.",yes:["Is it one relative, diagnosed when older?"],no:"Several relatives, or young onset?",check:"Reassure; national screening; symptom awareness."},
  {n:"Moderate risk",story:"E.g. one first-degree relative with breast cancer under 40, or two first-degree relatives with breast cancer.",yes:["Was a close relative diagnosed under 40?"],no:"Single late-onset case?",check:"Refer to breast or bowel family history service (earlier screening)."}],
 mnm:[
  {n:"High risk / inherited cancer syndrome",story:"Known BRCA/Lynch mutation; multiple relatives; male breast or ovarian cancer; bowel cancer under 50.",atyp:"",ask:["Has anyone had a positive gene test?"],act:"Refer clinical genetics."}],
 order:null,overlap:""});

V("imb-pcb",{
 think:"Check for pregnancy, infection (chlamydia), contraception-related bleeding and cervical causes. Always look at the cervix: an abnormal cervix goes on the suspected cancer pathway, whatever the screening history.",
 ask:["Could you be pregnant?","Any pelvic pain, discharge or new partner?","When was your last smear, and was it normal?","Have you started or changed contraception in the last 3 months, or missed pills?","(Over 45) Has it been happening repeatedly?"],
 cues:["New partner","New pill or implant","Overdue smear","Embarrassed after sex","Fear of cancer"],
 ice:{i:["You said it started with the new implant. Do you think that's the cause?"],c:["You mentioned your smear is overdue. Is that worrying you?"],e:["Were you hoping I'd examine you?"],none:"Some women with bleeding after sex worry about cervical cancer. Has that crossed your mind?",imp:""},
 dx:[
  {n:"Hormonal contraception or ectropion",story:"Spotting in first 3 months of a method, missed pills; red ring at os.",yes:["Did it start with a new method?"],no:"Persisting beyond 3 months?",check:"Speculum; exclude STI and pregnancy. Ectropion: reassure."},
  {n:"Chlamydia, cervicitis or polyp",story:"New partner, discharge, contact bleeding; polyp seen.",yes:["Have you had a new partner?"],no:"Negative swabs?",check:"NAAT; polyp removal."}],
 mnm:[
  {n:"Cervical cancer",story:"Postcoital bleeding, abnormal cervix, overdue screening.",atyp:"",ask:["Is your smear up to date?"],act:"Abnormal cervix: suspected cancer pathway (don't wait for smear)."},
  {n:"Endometrial cancer or ectopic",story:"Persistent IMB over 45 with risk factors; positive pregnancy test with pain.",atyp:"",ask:["Could you be pregnant?"],act:"Ultrasound/biopsy; ectopic: same-day."}],
 order:null,overlap:""});

V("breast-pain",{
 think:"Most breast pain is cyclical or musculoskeletal and is rarely the only sign of cancer. Look for a lump, skin or nipple change, and in breastfeeding women, mastitis or abscess.",
 ask:["Have you felt a lump, or noticed skin dimpling or nipple change?","Is the breast red, hot and swollen, with fever?","Is it related to your periods?","Is it in one spot, constant, and getting worse?"],
 cues:["Fear of cancer","Started HRT","Breastfeeding","Large breasts, poor bra fit","Anxiety"],
 ice:{i:["You said it's worse before your period. What do you think causes it?"],c:["You mentioned your friend's breast cancer. Is that worrying you?"],e:["Were you hoping for a scan?"],none:"Many women with breast pain worry about cancer. Has that crossed your mind?",imp:""},
 dx:[
  {n:"Cyclical mastalgia",story:"Both breasts, worse the week before a period, eases after.",yes:["Is it worse before your period?"],no:"Is it constant in one spot?",check:"Well-fitted bra, paracetamol, topical NSAID; pain chart."},
  {n:"Non-cyclical or chest wall pain, medicines",story:"Pain at the costochondral junction; HRT, SSRIs.",yes:["Does pressing on the rib hurt?","Any new medicine?"],no:"Lump or skin change?",check:"Examine; review medicines."}],
 mnm:[
  {n:"Breast cancer or abscess",story:"Lump, skin tethering, nipple change; inflammatory cancer looks like mastitis not responding; fluctuant hot lump.",atyp:"",ask:["Any lump or skin change?"],act:"Suspected cancer pathway if criteria met; abscess: same-day."}],
 order:null,overlap:""});

V("nipple",{
 think:"Bilateral multiduct discharge is usually benign. Single-duct, bloody or spontaneous discharge, new inversion or eczema of the nipple (Paget's) needs referral. Milky discharge: check prolactin and medicines.",
 ask:["Is it from one duct, and is it bloody?","Does it come out on its own, or only when squeezed?","Is the nipple newly pulled in, or is there a rash on the nipple itself?","Any lump?","(Milky) Missed periods, headaches, or new medicines?"],
 cues:["Fear of cancer","On antipsychotic or metoclopramide","Recently stopped breastfeeding","Squeezing to check","Man with nipple change"],
 ice:{i:["You said you noticed it on your bra. What do you think it is?"],c:["You said it's bloody. Is that worrying you?"],e:["Were you hoping to be referred?"],none:"Is anything particular worrying you?",imp:""},
 dx:[
  {n:"Duct ectasia or physiological discharge",story:"Older woman, several ducts, both breasts, green or creamy, on squeezing.",yes:["Is it from both sides, several ducts?"],no:"Spontaneous, bloody, one duct?",check:"Examine; advise not to squeeze."},
  {n:"Intraductal papilloma or galactorrhoea",story:"Single duct, bloody, younger; milky with high prolactin or drugs.",yes:["Is it milky, with missed periods?"],no:"Normal prolactin?",check:"Prolactin, TFT, pregnancy test; refer breast clinic for single-duct."}],
 mnm:[
  {n:"Breast cancer or Paget's disease",story:"New inversion, bloody discharge, eczema of the nipple (not areola) not settling.",atyp:"",ask:["Is the nipple itself scaly or newly pulled in?"],act:"50+ with discharge, retraction or change of concern: suspected cancer pathway."}],
 order:null,overlap:""});

V("vulval",{
 think:"Usually thrush, irritant dermatitis or atrophy. Look for lichen sclerosus (white, scarring, cancer risk), herpes and, with a persistent lump, ulcer or bleeding, vulval cancer.",
 ask:["Is there a lump, ulcer or bleeding that won't heal?","Is the skin white, shiny or scarred?","Any painful blisters or ulcers?","(Child) Any concerns about safeguarding?"],
 cues:["Recurrent 'thrush' not responding","Postmenopausal","Embarrassed","Painful sex","Using wipes and soaps"],
 ice:{i:["You said it's like thrush but creams don't help. What do you think it is?"],c:["You said it's been going on for months. Is something worrying you?"],e:["Were you hoping I'd examine you?"],none:"Is anything in particular worrying you?",imp:""},
 dx:[
  {n:"Thrush or irritant dermatitis",story:"Itch with white discharge; soaps, wipes, pads, tight clothing.",yes:["Any thick white discharge?","Do you use soaps or wipes?"],no:"Persistent despite antifungal?",check:"Antifungal; stop irritants; emollient soap substitute."},
  {n:"Lichen sclerosus, atrophy or herpes",story:"White shiny skin, fissures, loss of architecture; postmenopausal dryness; painful vesicles.",yes:["Is the skin white or shiny?","Painful blisters?"],no:"Normal skin?",check:"Lichen sclerosus: clobetasol 0.05% once daily for 4 weeks then tapering; annual review. Atrophy: vaginal estrogen. HSV: swab, aciclovir."}],
 mnm:[
  {n:"Vulval cancer",story:"Persistent lump, ulcer, bleeding, often older or with lichen sclerosus.",atyp:"",ask:["Is there a lump or sore?"],act:"Suspected cancer pathway."}],
 order:null,overlap:""});

V("prolapse",{
 think:"Pelvic organ prolapse is common after vaginal births and menopause. Assess severity and impact, and check for urinary retention, recurrent UTI and ulceration.",
 ask:["Can you feel or see a lump coming out?","Any difficulty emptying your bladder, or recurrent water infections?","Any bleeding or sores on the lump?","Any bowel problems, needing to press to open your bowels?"],
 cues:["Embarrassment","Stopped exercising","Sexual concerns","Heavy lifting job","Wants surgery or avoids it"],
 ice:{i:["You said it feels like something's falling out. What do you think it is?"],c:["You said it's affecting your sex life. Is that worrying you?"],e:["Were you hoping for a pessary or surgery?"],none:"Is anything in particular worrying you?",imp:"What does it stop you doing?"},
 dx:[
  {n:"Pelvic organ prolapse",story:"Dragging, bulge, worse end of day, after childbirth, menopause, obesity, chronic cough.",yes:["Is it worse at the end of the day or after standing?"],no:"No bulge on examination?",check:"Pelvic floor muscle training 16 weeks, weight loss, vaginal estrogen, pessary, or refer urogynaecology."},
  {n:"Stress incontinence or constipation",story:"Leak with cough; straining.",yes:["Do you leak when you cough?"],no:"Visible bulge?",check:"Pelvic floor training."}],
 mnm:[
  {n:"Retention, ulcerated prolapse or pelvic mass",story:"Incomplete emptying, recurrent UTI; bleeding ulcer; mass causing symptoms.",atyp:"",ask:["Do you struggle to empty your bladder?"],act:"Bladder scan; refer urgently."}],
 order:null,overlap:""});

V("bruising",{
 think:"Easy bruising: medicines (anticoagulants, antiplatelets, steroids), age-related purpura, or a bleeding disorder. Unexplained bruising with petechiae, pallor, infections or bone pain: urgent FBC for leukaemia. In children, think safeguarding.",
 ask:["Any tiny red spots (petechiae), nosebleeds or bleeding gums?","Have you been tired, pale, getting infections, or had bone pain?","Are you on blood thinners, aspirin or steroids?","(Child) How did each bruise happen, and is the child mobile?","Any fever with a rash that doesn't fade?"],
 cues:["Partner worried about bruises","Older on warfarin","Child with unexplained bruises","Heavy periods","Alcohol"],
 ice:{i:["You said you bruise if you knock anything. What do you think is causing it?"],c:["You mentioned your friend's leukaemia. Is that on your mind?"],e:["Were you hoping for a blood test?"],none:"Some people with easy bruising worry about blood problems. Has that crossed your mind?",imp:""},
 dx:[
  {n:"Senile purpura or medicine effect",story:"Older, forearms, thin skin; on warfarin, DOAC, aspirin, clopidogrel, steroids.",yes:["Are you on blood thinners or steroids?","Are the bruises mostly on your forearms?"],no:"Petechiae or bleeding elsewhere?",check:"INR if on warfarin; review need for antiplatelets."},
  {n:"Bleeding disorder or liver disease",story:"Lifelong heavy bleeding, family history (von Willebrand); alcohol, liver disease.",yes:["Have you always bled a lot after cuts or the dentist?"],no:"Normal clotting and LFTs?",check:"FBC, clotting screen, LFT, vWF."}],
 mnm:[
  {n:"Leukaemia or ITP",story:"Petechiae, bruising, pallor, infections, bone pain, lymphadenopathy, hepatosplenomegaly.",atyp:"",ask:["Tired, pale or getting infections?"],act:"FBC within 48 hours (NG12); child with unexplained petechiae or hepatosplenomegaly: same-day paediatrics."},
  {n:"Non-accidental injury or meningococcal sepsis",story:"Bruising in non-mobile baby or unusual pattern; non-blanching rash with fever.",atyp:"",ask:["(Child) How did this happen?"],act:"Safeguarding referral same day; meningococcal: 999."}],
 order:null,overlap:""});

V("fever-adult",{
 think:"Look for the source and for sepsis. Use NEWS2. Ask about chemotherapy (neutropenic sepsis), travel (malaria), and a non-blanching rash.",
 ask:["Have you felt confused, very drowsy, or passed little or no urine today?","Any rash that doesn't fade when pressed?","Are you on chemotherapy or immune-suppressing treatment?","Have you been abroad in the last year, especially to a malaria area?","Any severe headache or stiff neck?"],
 cues:["Lives alone","Older or frail","Recent surgery or catheter","IV drug use","Pregnant"],
 ice:{i:["You said you think it's flu. Is that what you think it is?"],c:["You mentioned sepsis. Is that what's worrying you?"],e:["Were you hoping for antibiotics?"],none:"Is anything particular worrying you about the fever?",imp:"Can you manage at home?"},
 dx:[
  {n:"Viral infection",story:"Under 5 days, aches, cough, sore throat, contacts unwell, observations normal.",yes:["Do you have aches, a sore throat or cough?","Is anyone else ill?"],no:"Any focal symptoms or abnormal observations?",check:"NEWS2 0 to 4: home, fluids, paracetamol, safety-net."},
  {n:"UTI, pneumonia, cellulitis or other focus",story:"Urinary symptoms, chest signs, red hot skin, abdominal pain.",yes:["Any burning urine, cough with phlegm, or red skin?"],no:"No focus found?",check:"Treat the source; urine dip, chest exam."}],
 mnm:[
  {n:"Sepsis",story:"RR 25+, SBP 90 or less, HR 130+, new confusion, mottled, no urine for 18 hours, SpO2 under 91%.",atyp:"Older, immunosuppressed: no fever.",ask:["Confused, breathless, or not passing urine?"],act:"999."},
  {n:"Neutropenic sepsis, meningitis, malaria, endocarditis",story:"Chemotherapy in the last 6 weeks; stiff neck and rash; travel; IV drug use or murmur.",atyp:"",ask:["Chemotherapy recently? Travel?"],act:"Same-day admission."}],
 order:null,overlap:""});

V("fever-travel",{
 think:"Malaria until proven otherwise if they've been to a malaria area in the last year. Also typhoid, dengue, hepatitis and, rarely, viral haemorrhagic fevers.",
 ask:["Where exactly have you been, and when did you return?","Did you take malaria tablets, and finish them?","Any bleeding, bruising, jaundice or confusion?","Any contact with sick people in an outbreak area?","Any diarrhoea, rash or joint pains?"],
 cues:["Visiting friends and relatives abroad","No prophylaxis","Pregnant","Child","Travelled for work"],
 ice:{i:["You said you got bitten a lot. What do you think this is?"],c:["You mentioned malaria. Is that what's worrying you?"],e:["I'd like you to have a malaria test today. How do you feel about that?"],none:"",imp:""},
 dx:[
  {n:"Viral illness or travellers' diarrhoea",story:"Mild symptoms, diarrhoea, short incubation, no malaria exposure.",yes:["Any diarrhoea?"],no:"Malaria area within the last year?",check:"Hydration; stool culture if blood or persistent."},
  {n:"Dengue, typhoid or hepatitis A",story:"Rash, joint pains, low platelets; constipation, abdominal pain; jaundice.",yes:["Any rash or severe joint pains?","Yellow skin?"],no:"Negative tests?",check:"FBC, LFT, blood cultures, serology."}],
 mnm:[
  {n:"Malaria",story:"Fever, rigors, headache, within a year of a malaria area (especially sub-Saharan Africa, falciparum within 3 months).",atyp:"Diarrhoea or cough as main symptom.",ask:["Have you been to Africa or Asia in the last year?"],act:"Same-day thick and thin films (3 if negative); refer same day."},
  {n:"Viral haemorrhagic fever",story:"Travel to an outbreak area within 21 days, bleeding, contact with cases.",atyp:"",ask:["Any contact with sick people in an outbreak area?"],act:"Isolate; call infectious diseases and UKHSA before transfer."}],
 order:null,overlap:""});

V("night-sweats",{
 think:"Common causes: menopause, anxiety, infection, alcohol, SSRIs. Drenching sweats with weight loss, lumps, cough or itch: think lymphoma, TB or HIV.",
 ask:["Are they drenching, needing to change sheets?","Have you lost weight, or found any lumps?","Any cough, coughing blood, or TB contact?","Any itch, especially after a bath?","Any HIV risk?"],
 cues:["Perimenopausal","New antidepressant","Alcohol","Travel or high-TB country","Anxiety"],
 ice:{i:["You said it's started since your periods changed. Do you think that's it?"],c:["You mentioned your weight loss. Is that worrying you?"],e:["Were you hoping for tests?"],none:"Some people with night sweats worry about something serious. Has that crossed your mind?",imp:""},
 dx:[
  {n:"Menopause, anxiety or medicines",story:"Hot flushes, irregular periods; worry; SSRIs, opioids.",yes:["Any hot flushes in the day too?","Any new tablets?"],no:"Drenching with weight loss?",check:"Clinical; review medicines."},
  {n:"Infection, hyperthyroidism or alcohol",story:"Recent infection; weight loss, tremor; heavy drinking.",yes:["Any fever, tremor or palpitations?"],no:"Normal TFT, CRP?",check:"FBC, CRP, TFT, HIV test."}],
 mnm:[
  {n:"Lymphoma, TB or HIV",story:"Drenching sweats, weight loss, lymphadenopathy, cough, risk factors.",atyp:"",ask:["Weight loss, lumps or cough?"],act:"FBC, CXR, HIV; lymphadenopathy: suspected cancer pathway; TB: refer."}],
 order:null,overlap:""});

V("bites",{
 think:"Clean and assess the wound; consider prophylactic antibiotics (human and cat bites, deep or high-risk wounds), tetanus and rabies. Tick bites: watch for erythema migrans (Lyme).",
 ask:["Was it abroad, or a bat, or an unknown or unwell animal?","Is it on the hand, face, genitals or over a joint, or very deep?","Can you move your fingers normally, and is sensation normal?","Is your tetanus up to date?","(Tick) Have you noticed a spreading red ring?"],
 cues:["Child bitten by family dog (safeguarding?)","Fight bite on knuckle","Immunosuppressed or no spleen","Walker in tick areas","Frightened of rabies"],
 ice:{i:["You said the dog's always been friendly. What do you think happened?"],c:["You mentioned rabies. Is that worrying you?"],e:["Were you hoping for antibiotics or a tetanus jab?"],none:"Is anything particular worrying you about the bite?",imp:""},
 dx:[
  {n:"Simple bite wound",story:"Superficial, cleaned, no infection, low-risk site.",yes:["Is it a shallow wound?"],no:"Human or cat bite breaking the skin?",check:"Irrigate, don't close. Tetanus status."},
  {n:"High-risk or infected bite",story:"Cat or human bite, deep, hand or face, immunosuppressed, no spleen; or red, swollen, discharging.",yes:["Was it a cat or human bite that broke the skin?"],no:"Superficial dog bite, healthy person?",check:"Co-amoxiclav for 3 days prophylaxis (5 days if infected); doxycycline plus metronidazole if allergic."}],
 mnm:[
  {n:"Rabies exposure",story:"Bite or scratch from a mammal abroad, or a bat in the UK.",atyp:"",ask:["Was it abroad or a bat?"],act:"Contact UKHSA same day for post-exposure treatment."},
  {n:"Lyme disease or deep structure injury",story:"Erythema migrans 3 to 30 days after a tick bite; tendon or joint involvement in hand.",atyp:"",ask:["Spreading red ring?","Can you move your fingers?"],act:"Lyme: doxycycline 21 days. Hand: same-day hand surgery."}],
 order:null,overlap:""});

V("ld-behaviour",{
 think:"A change in behaviour in someone with a learning disability is often a sign of pain or physical illness they can't describe: constipation, dental pain, reflux, infection, fracture. Then consider environment, mental illness, medicines, epilepsy and abuse.",
 ask:["(To carer) Has anything changed: carers, placement, routine?","Any signs of pain: holding a body part, not eating, not sleeping?","When did they last open their bowels?","Any episodes of staring, jerking or unresponsiveness?","Any unexplained injuries, or fear of a particular person?"],
 cues:["Carer frustrated","New antipsychotic","Weight loss","Self-injury","Not attending day centre"],
 ice:{i:["(To carer) You said he's been hitting his head more. What do you think is behind it?"],c:["You mentioned he's stopped eating. Is that what's worrying you most?"],e:["Were you hoping for a medicine review, or something else?"],none:"(To the patient, adapting to communication) Is something hurting you?",imp:"How is this affecting him and the people caring for him?"},
 dx:[
  {n:"Physical cause (pain, constipation, infection, reflux, dental)",story:"New behaviour, not eating, holding abdomen or jaw, sleep disturbed.",yes:["Has he been holding a part of his body or refusing food?","When did he last open his bowels?"],no:"Full examination and bloods normal?",check:"Full examination including teeth, ears, abdomen; urine; bloods. Treat cause. Use hospital passport and easy-read information."},
  {n:"Environmental change, mental illness or medicines",story:"New carers or placement; low mood, anxiety; antipsychotic side effects.",yes:["Has anything changed at home or in his routine?"],no:"No changes?",check:"Medication review (STOMP); refer LD team."}],
 mnm:[
  {n:"Abuse or neglect",story:"Unexplained injuries, fear, change with a particular person.",atyp:"",ask:["Is there anyone he seems frightened of?"],act:"Adult safeguarding referral."},
  {n:"Seizures or serious illness",story:"Episodes of unresponsiveness; aspiration, weight loss, sepsis.",atyp:"",ask:["Any staring or jerking episodes?"],act:"Refer neurology; acute illness: same-day."}],
 order:null,overlap:""});

V("early-preg-bleed",{
 think:"Bleeding or pain in early pregnancy: ectopic pregnancy until proven otherwise if there's pain, especially one-sided. Then threatened, incomplete or complete miscarriage.",
 ask:["Is the pain on one side, or in your shoulder tip?","Do you feel faint or dizzy?","How heavy is the bleeding, and have you passed any tissue?","Have you had an ectopic before, tubal surgery, or a coil in place?","How many weeks pregnant are you, and has a scan shown the pregnancy in the womb?"],
 cues:["Long-awaited pregnancy, IVF","Previous miscarriages","Frightened","Partner present","Unplanned pregnancy"],
 ice:{i:["You said the bleeding is like a light period. What do you think is happening?"],c:["You mentioned your last miscarriage. Is that what's worrying you?"],e:["Were you hoping for a scan today?"],none:"Bleeding in pregnancy is frightening. What's worrying you most?",imp:""},
 dx:[
  {n:"Threatened miscarriage",story:"Light bleeding, little or no pain, under 6 weeks, closed os.",yes:["Is it light bleeding with no pain?"],no:"Any one-sided pain?",check:"Under 6 weeks, no pain: repeat pregnancy test in 7 to 10 days. Otherwise early pregnancy assessment unit (EPAU)."},
  {n:"Miscarriage (incomplete or complete)",story:"Heavy bleeding with clots and cramps, passed tissue.",yes:["Have you passed clots or tissue?"],no:"Minimal bleeding?",check:"EPAU; anti-D if over 12 weeks or surgical management and Rh negative."}],
 mnm:[
  {n:"Ectopic pregnancy",story:"One-sided pain, shoulder tip pain, dizziness, diarrhoea, collapse; risk factors.",atyp:"Diarrhoea and vomiting; no bleeding.",ask:["Is the pain on one side, or in your shoulder?"],act:"Pain with positive test: EPAU same day; shock: 999."}],
 order:null,overlap:""});

V("nvp",{
 think:"Common in early pregnancy. Assess severity (PUQE score, ketones, weight loss) to spot hyperemesis gravidarum, and exclude other causes if it starts after 10 weeks or with pain or fever.",
 ask:["Can you keep any fluids down? When did you last pass urine?","Have you lost weight?","Any tummy pain, fever, or burning urine?","Did it start after 10 weeks?"],
 cues:["Off work","Previous hyperemesis","Worried medicines harm the baby","Twins","Low mood"],
 ice:{i:["You said it's worse than last time. What do you think is going on?"],c:["You mentioned you're scared tablets will harm the baby. Tell me more."],e:["Were you hoping for anti-sickness tablets?"],none:"Some women worry about the effect of sickness on the baby. Has that crossed your mind?",imp:"How is it affecting work and home?"},
 dx:[
  {n:"Nausea and vomiting of pregnancy",story:"Starts 4 to 7 weeks, peaks around 9, settles by 16 to 20; still eating and drinking.",yes:["Are you keeping some food and fluids down?"],no:"Losing weight, ketones in urine?",check:"Small frequent meals, ginger. Antiemetic: cyclizine or prochlorperazine first line; then ondansetron or metoclopramide."},
  {n:"Hyperemesis gravidarum, twins or molar pregnancy",story:"Severe vomiting, over 5% weight loss, dehydration, ketonuria.",yes:["Have you lost weight and can't keep fluids down?"],no:"Keeping fluids down?",check:"PUQE score 13+, ketones: same-day ambulatory or admission for fluids."}],
 mnm:[
  {n:"UTI, appendicitis, gastroenteritis or thyrotoxicosis",story:"Fever, dysuria, focal pain, diarrhoea, starting after 10 weeks.",atyp:"",ask:["Any pain, fever or burning urine?"],act:"Investigate and treat cause."}],
 order:null,overlap:""});

V("preg-itch",{
 think:"Itching on the palms and soles in late pregnancy without a rash is intrahepatic cholestasis of pregnancy until proven otherwise (LFTs and bile acids). Rashes: polymorphic eruption or pemphigoid gestationis.",
 ask:["Is the itch mainly on your palms and soles, worse at night?","Is there a rash, or just itching?","Any dark urine, pale stools or yellow skin?","Are the baby's movements normal?"],
 cues:["Can't sleep","Previous cholestasis","Eczema history","Third trimester","Worried for baby"],
 ice:{i:["You said it's worse on your hands and feet. What do you think is causing it?"],c:["You mentioned your friend had cholestasis. Is that worrying you?"],e:["Were you hoping for blood tests?"],none:"Is anything particular worrying you about the itching?",imp:""},
 dx:[
  {n:"Physiological itch or eczema",story:"Itch over stretching abdomen, known eczema, normal LFTs and bile acids.",yes:["Is it mostly on your tummy, or do you have eczema?"],no:"Palms and soles without rash?",check:"Emollients."},
  {n:"Polymorphic eruption or pemphigoid gestationis",story:"Itchy rash in stretch marks sparing umbilicus (PEP); blisters around umbilicus (pemphigoid).",yes:["Is the rash in your stretch marks?"],no:"No rash?",check:"Topical steroid; pemphigoid: refer."}],
 mnm:[
  {n:"Intrahepatic cholestasis of pregnancy",story:"Itch palms and soles, no rash, raised bile acids.",atyp:"",ask:["Is it your palms and soles?"],act:"LFT and bile acids; abnormal: refer to maternity (obstetric review)."}],
 order:null,overlap:""});

V("preeclampsia",{
 think:"Any pregnant woman over 20 weeks with headache, visual change, epigastric pain or swelling needs BP and urine checked the same day. Pre-eclampsia can deteriorate fast.",
 ask:["Any severe headache, blurred vision or flashing lights?","Any pain under your ribs on the right or in the upper tummy, or vomiting?","Sudden swelling of your face, hands or feet?","Are the baby's movements normal?"],
 cues:["First pregnancy","Previous pre-eclampsia","Twins","Over 40","Diabetes or kidney disease"],
 ice:{i:["You said the headache won't go. What do you think is causing it?"],c:["You mentioned your sister's pre-eclampsia. Is that worrying you?"],e:["I'd like your blood pressure and urine checked today. Is that okay?"],none:"",imp:""},
 dx:[
  {n:"Physiological oedema or tension headache",story:"Ankle swelling end of day, normal BP and urine; usual headache.",yes:["Is it just your ankles at the end of the day?"],no:"Raised BP or protein?",check:"BP, urine protein."},
  {n:"Gestational hypertension",story:"New BP 140/90 after 20 weeks without proteinuria.",yes:["Has your blood pressure been raised?"],no:"Protein in urine?",check:"Refer maternity same day for assessment."}],
 mnm:[
  {n:"Pre-eclampsia, HELLP or eclampsia",story:"Hypertension with proteinuria, headache, visual disturbance, epigastric pain, low platelets, abnormal LFTs, seizure.",atyp:"Can present postnatally up to 6 weeks.",ask:["Any headache or vision change?"],act:"Same-day obstetric assessment; severe or seizure: 999."}],
 order:null,overlap:""});

V("fetal-movements",{
 think:"Reduced fetal movements after 24 weeks need same-day assessment (CTG) at the maternity unit. Don't use a home Doppler for reassurance.",
 ask:["How many weeks are you?","When did you last feel the baby move?","Any pain, bleeding or leaking fluid?","Have you had this before?"],
 cues:["Anxious","Using a home Doppler","Previous stillbirth","Smoker","Small baby on scan"],
 ice:{i:["You said she's quieter today. What do you think is going on?"],c:["You look worried. What's going through your mind?"],e:["I'd like you to be checked at the maternity unit today. Is that okay?"],none:"",imp:""},
 dx:[
  {n:"Normal variation",story:"Movements return when lying on left side, with normal CTG.",yes:["Do movements return when you lie on your left?"],no:"Still reduced?",check:"Still refer for CTG same day."},
  {n:"Fetal growth restriction",story:"Small for dates, smoker, previous small baby.",yes:["Has the baby been measuring small?"],no:"Normal growth?",check:"Growth scan via maternity."}],
 mnm:[
  {n:"Fetal compromise or stillbirth",story:"No movements, pain, bleeding.",atyp:"",ask:["Any pain or bleeding?"],act:"Same-day maternity unit."}],
 order:null,overlap:""});

V("postnatal-mood",{
 think:"Baby blues are common and short. Low mood over 2 weeks is postnatal depression. Rapid onset of confusion, mania or strange beliefs within weeks of birth is puerperal psychosis: an emergency.",
 ask:["Have you had thoughts of harming yourself or the baby?","Have you felt confused, heard voices, or had thoughts others find strange?","Have you had bipolar disorder or postpartum psychosis before?","Is anyone hurting you or frightening you at home?","Are you sleeping when the baby sleeps?"],
 cues:["Tearful","“I'm a bad mother”","Partner worried","Isolated","Difficult birth"],
 ice:{i:["You said you don't feel like yourself since the birth. What do you think is going on?"],c:["You said you're scared people will think you can't cope. Tell me more."],e:["Were you hoping for support, talking therapy, or tablets?"],none:"Many new mums worry that feeling low means they're a bad mother, or that the baby will be taken away. Has that crossed your mind?",imp:"How are you managing with the baby and at home?"},
 dx:[
  {n:"Baby blues",story:"Tearful, anxious days 3 to 10, settles by 2 weeks.",yes:["Did it start a few days after the birth and is it getting better?"],no:"Over 2 weeks?",check:"Reassure, support, review."},
  {n:"Postnatal depression or anxiety",story:"Low mood, anhedonia, guilt, poor sleep even when baby sleeps, over 2 weeks.",yes:["Have you felt down or lost interest most days for 2 weeks?"],no:"Mood fine?",check:"EPDS/PHQ-9. Guided self-help or CBT; SSRI (sertraline compatible with breastfeeding). Health visitor."}],
 mnm:[
  {n:"Puerperal psychosis",story:"Rapid onset of confusion, mania, delusions, hallucinations in first weeks.",atyp:"",ask:["Have you heard or seen things others don't?"],act:"Same-day crisis or perinatal mental health team."},
  {n:"Suicide or infanticide risk, domestic abuse",story:"Thoughts of harm, abuse at home.",atyp:"",ask:["Any thoughts of harming yourself or the baby?"],act:"Same-day crisis; safeguarding."}],
 order:null,overlap:""});

V("breastfeeding",{
 think:"Most problems are latch, engorgement, mastitis or thrush. Watch for abscess, and for a baby who isn't feeding well or gaining weight.",
 ask:["Do you have a fever, and is there a hot, red, hard area?","Is there a lump that's fluctuant or not settling?","Is the baby gaining weight and having enough wet nappies?","Any burning nipple pain after feeds?"],
 cues:["Wants to keep breastfeeding","Pressure to switch to formula","Exhausted","Baby with oral thrush","Pain dreading feeds"],
 ice:{i:["You said it's painful as she latches. What do you think is going on?"],c:["You said you're worried she's not getting enough. Tell me more."],e:["Were you hoping to carry on breastfeeding?"],none:"Is anything particular worrying you about feeding?",imp:"How are you coping?"},
 dx:[
  {n:"Poor latch or engorgement",story:"Sore cracked nipples, pain at start of feeds, full hard breasts.",yes:["Does it hurt mostly as the baby latches?"],no:"Fever with a red wedge?",check:"Breastfeeding support (midwife, health visitor), positioning."},
  {n:"Mastitis or nipple thrush",story:"Red tender wedge with flu-like symptoms; burning nipple pain after feeds, baby with oral thrush.",yes:["Is there a red tender area and do you feel fluey?","Burning pain after feeds?"],no:"Settles with better latch?",check:"Mastitis: keep feeding; flucloxacillin 500 mg four times a day for 10 to 14 days if not improving in 12 to 24 hours or unwell. Thrush: treat mother and baby (miconazole)."}],
 mnm:[
  {n:"Breast abscess or faltering growth",story:"Fluctuant mass; baby not gaining weight.",atyp:"",ask:["Is there a lump?","Is the baby gaining weight?"],act:"Abscess: same-day breast surgical. Baby: weigh and refer."}],
 order:null,overlap:""});

V("subfertility",{
 think:"Most couples conceive within a year. Refer earlier if the woman is 36 or over or there's a known cause. Investigate both partners together.",
 ask:["How long have you been trying, and how often do you have sex?","Are your periods regular?","Any previous pelvic infection, surgery, endometriosis or chemotherapy?","(Male partner) Any testicular problems, mumps, steroids or anabolic use?","How old are you both?"],
 cues:["Distress, relationship strain","Friends having babies","Wanting IVF","Previous termination or STI","Lifestyle (smoking, weight)"],
 ice:{i:["You said it's been 18 months. What do you think might be getting in the way?"],c:["You mentioned your previous infection. Is that on your mind?"],e:["Were you hoping to be referred?"],none:"Trying to conceive can be very stressful. What's worrying you most?",imp:"How is this affecting you both?"},
 dx:[
  {n:"Time and lifestyle",story:"Under 1 year, under 36, regular cycles.",yes:["Has it been less than a year?"],no:"Over a year?",check:"Folic acid 400 micrograms (5 mg if indicated), sex every 2 to 3 days, stop smoking, healthy weight, alcohol."},
  {n:"Ovulatory problem or male factor",story:"Irregular periods, PCOS; abnormal semen analysis.",yes:["Are your periods irregular?"],no:"Regular, normal semen?",check:"Mid-luteal progesterone, FSH, LH, prolactin, TFT, chlamydia, rubella; semen analysis."}],
 mnm:[
  {n:"Tubal disease, endometriosis or premature ovarian insufficiency",story:"Previous PID, pelvic pain, raised FSH under 40.",atyp:"",ask:["Previous infections or painful periods?"],act:"Refer fertility clinic after 1 year (or 6 months if 36+ or known cause)."}],
 order:null,overlap:""});

V("ec",{
 think:"Copper IUD is the most effective emergency contraception. Oral options: ulipristal up to 120 hours, levonorgestrel up to 72 hours. Think about pregnancy, STIs, ongoing contraception, and safeguarding (under 16, coercion, assault).",
 ask:["When did you have unprotected sex, and was there any other unprotected sex this cycle?","When was your last period?","How old are you, and how old is your partner? Was it something you wanted?","Are you on any medicines (enzyme inducers, St John's wort)?","What's your weight?"],
 cues:["Under 16","Older partner","Embarrassed","Condom split","Assault"],
 ice:{i:["You said the condom split. What were you thinking of doing?"],c:["You said you can't be pregnant right now. Is that what's worrying you?"],e:["Were you hoping for the pill, or would you consider a coil?"],none:"Is anything else worrying you, like infections?",imp:""},
 dx:[
  {n:"Copper IUD",story:"Up to 5 days after sex or earliest ovulation; also ongoing contraception.",yes:["Would you consider a coil, which is the most effective option?"],no:"Declines procedure?",check:"Refer to sexual health same day; offer oral EC as well in case of delay."},
  {n:"Ulipristal or levonorgestrel",story:"Ulipristal 30 mg up to 120 hours; levonorgestrel 1.5 mg up to 72 hours (3 mg if BMI over 26 or weight over 70 kg, or on enzyme inducers).",yes:["How many hours ago?"],no:"Already pregnant?",check:"Ulipristal: delay hormonal contraception 5 days. Pregnancy test in 3 weeks. STI screen."}],
 mnm:[
  {n:"Safeguarding or sexual assault",story:"Under 16 with older partner, coercion, CSE indicators; assault.",atyp:"",ask:["Did you want this to happen?"],act:"Fraser guidelines, safeguarding; assault: SARC (forensic window), PEPSE."}],
 order:null,overlap:""});

V("self-harm",{
 think:"Assess risk now: intent, plans, means, previous attempts, protective factors. Ask directly; asking does not increase risk. Treat injuries, and agree a safety plan.",
 ask:["Have you had thoughts of ending your life? Have you made plans or done anything to prepare?","Have you harmed yourself recently? Show me where, and has it been seen to?","Have you taken any tablets or substances?","Are you hearing voices telling you to harm yourself?","What has stopped you so far? Who can you talk to?"],
 cues:["Long sleeves in summer","Recent loss or crisis","Alcohol","Young person brought by parent","Giving away belongings"],
 ice:{i:["You said things have built up. How do you make sense of what's been happening?"],c:["You mentioned you're scared of what you might do. Tell me more about that."],e:["What would help most right now?"],none:"Some people worry that telling me will mean being sectioned or losing their children. Is that something on your mind?",imp:"How are you managing day to day?"},
 dx:[
  {n:"Crisis with self-harm as coping, low intent",story:"Self-harm to manage distress, no wish to die, protective factors.",yes:["When you hurt yourself, is it to cope with feelings rather than to die?"],no:"Do you want to die?",check:"Treat wounds; safety plan; refer mental health; follow-up within a week."},
  {n:"Depression, personality disorder or substance misuse",story:"Low mood for weeks; long-standing pattern; alcohol or drugs.",yes:["Have you felt low most days?","How much are you drinking?"],no:"No underlying problem?",check:"PHQ-9, AUDIT; treat and refer."}],
 mnm:[
  {n:"High suicide risk",story:"Clear plan, intent, means, hopelessness, recent attempt, male, older, alone, recent loss.",atyp:"Calm after making a decision.",ask:["Have you decided how and when?"],act:"Same-day crisis team; don't leave alone if imminent."},
  {n:"Overdose",story:"Tablets taken.",atyp:"",ask:["Have you taken anything?"],act:"A&E (paracetamol: treatment by time and amount)."}],
 order:null,overlap:""});

V("psychosis",{
 think:"First episode: refer to early intervention in psychosis. Check for organic causes (delirium, drugs, steroids, neurological) and assess risk to self and others.",
 ask:["Have you heard voices others can't, and what do they say? Do they tell you to do things?","Do you feel people are against you or watching you?","Have you used cannabis, amphetamines or other drugs, or stopped alcohol?","Have you had times of very high mood, little sleep, racing thoughts?","Have you had thoughts of harming yourself or anyone else?"],
 cues:["Brought by worried family","Withdrawn, odd behaviour","Cannabis","Stopped medication","Lack of insight"],
 ice:{i:["You said people at work are talking about you. How do you make sense of that?"],c:["You mentioned your family thinks you're unwell. What do you think?"],e:["What would you like to happen?"],none:"Some people worry about being sectioned. Is that something on your mind?",imp:"How is this affecting work, sleep and your family?"},
 dx:[
  {n:"Substance-induced psychosis",story:"Cannabis, stimulants, alcohol withdrawal.",yes:["Have you used cannabis or other drugs recently?"],no:"Persists when abstinent?",check:"Drug screen; refer."},
  {n:"Schizophrenia or bipolar mania",story:"Hallucinations, delusions, thought disorder, decline; or elevated mood, no sleep, grandiosity.",yes:["Do you hear voices commenting on you?","Have you needed very little sleep and felt on top of the world?"],no:"Insight intact, fleeting?",check:"Refer early intervention or crisis team; avoid starting antipsychotic without specialist unless urgent."}],
 mnm:[
  {n:"Delirium or organic cause",story:"Fluctuating confusion, new illness, older, steroids, head injury.",atyp:"",ask:["Has it come on over days, with confusion?"],act:"Find and treat cause; same-day assessment."},
  {n:"Risk to self or others",story:"Command hallucinations, threats, weapons.",atyp:"",ask:["Do the voices tell you to hurt anyone?"],act:"Same-day crisis team; police if immediate danger."}],
 order:null,overlap:""});

V("eating",{
 think:"Screen sensitively (SCOFF). Assess medical risk (BMI, observations, ECG, bloods) as well as psychological. Under 18s go to specialist services quickly. Never use weight alone to judge severity.",
 ask:["Do you make yourself sick, or use laxatives or exercise to control your weight?","Do you feel faint, or have palpitations?","How much have you lost and how fast?","Have your periods stopped?","(Diabetic) Have you missed insulin to lose weight?"],
 cues:["Parent worried","Baggy clothes","Excessive exercise","Dental erosion, calloused knuckles","Low mood"],
 ice:{i:["You said you've been trying to eat healthily. How do you feel about your weight now?"],c:["You mentioned your mum is worried. What do you think?"],e:["What would you like to get from today?"],none:"Some people worry about being forced to gain weight. Is that something on your mind?",imp:"How is it affecting school, work or friends?"},
 dx:[
  {n:"Bulimia or binge eating disorder",story:"Binges with purging or compensation, normal or high weight.",yes:["Do you eat large amounts and then feel out of control?"],no:"Restricting with low weight?",check:"Refer eating disorder service; guided self-help CBT-ED; U&E (low potassium)."},
  {n:"Anorexia nervosa",story:"Restriction, fear of weight gain, low BMI, amenorrhoea, over-exercise.",yes:["Are you very frightened of putting on weight?"],no:"Normal weight, no restriction?",check:"Refer specialist service; physical risk assessment (MEED guidance)."}],
 mnm:[
  {n:"Medical instability",story:"BMI under 13, HR under 40, SBP under 90, syncope, low potassium, QTc prolonged, rapid weight loss.",atyp:"",ask:["Do you feel faint?"],act:"Same-day admission."},
  {n:"Organic cause or diabetes insulin omission",story:"Coeliac, thyroid, IBD, cancer; DKA risk.",atyp:"",ask:["Any diarrhoea or other symptoms?"],act:"Bloods; diabetic: urgent diabetes team."}],
 order:null,overlap:""});

V("stress-work",{
 think:"Separate work stress from a depressive or anxiety disorder. Consider fitness for work honestly, and look for bullying, safety-critical roles and substance use. A fit note can say 'may be fit for work' with adjustments.",
 ask:["Have you had thoughts of harming yourself or ending your life?","Have you felt low or lost interest most days?","Are you using alcohol or anything else to cope?","Is anyone bullying or harassing you?","Does your job involve driving or safety-critical tasks?"],
 cues:["Asking for a fit note","Grievance or disciplinary","Sleepless","Tearful","Fear of losing job"],
 ice:{i:["You said the new manager has changed everything. How do you see what's happening?"],c:["You mentioned you're worried about losing your job. Tell me more."],e:["Were you hoping for time off, or help to stay at work?"],none:"Some people worry about how time off will look at work. Is that on your mind?",imp:"How is it affecting your sleep and home life?"},
 dx:[
  {n:"Work-related stress",story:"Workload or conflict, poor sleep, no core depressive symptoms.",yes:["Is it mostly about work?"],no:"Low mood most days for 2 weeks?",check:"Fit note with adjustments or short absence; occupational health; Access to Work; talking therapies."},
  {n:"Depression or anxiety disorder",story:"PHQ-9 or GAD-7 raised, anhedonia, impact beyond work.",yes:["Have you lost interest in things outside work?"],no:"Fine outside work?",check:"Treat as depression/anxiety."}],
 mnm:[
  {n:"Suicide risk or physical illness",story:"Hopelessness; weight loss, fatigue, palpitations.",atyp:"",ask:["Thoughts of ending your life?"],act:"Crisis assessment; investigate physical symptoms."}],
 order:null,overlap:""});

V("mus",{
 think:"Persistent physical symptoms without a clear disease explanation are real and common. Acknowledge them, look for anxiety, depression and trauma, avoid repeated investigation, and stay alert for new red flags.",
 ask:["Has anything new or different started recently?","Any weight loss, night sweats or bleeding?","How has your mood been, and do you worry a lot about your health?","Have you had any difficult experiences in your life that still affect you?"],
 cues:["Thick notes, many referrals","Frustration with doctors","Wanting more tests","Anxiety","Recent life stress"],
 ice:{i:["You said nobody's found anything. What do you think is going on?"],c:["You mentioned you're worried something has been missed. What worries you most?"],e:["Were you hoping for more tests, or a different approach?"],none:"Some people feel doctors don't believe them. Has that been your experience?",imp:"How are these symptoms affecting your life?"},
 dx:[
  {n:"Persistent physical symptoms (functional)",story:"Several symptoms across systems over months, normal tests, distress.",yes:["Have the symptoms been there for months with normal tests?"],no:"New objective findings?",check:"Explain, single named clinician, scheduled reviews, graded activity, CBT."},
  {n:"Depression or health anxiety",story:"Low mood, checking, reassurance seeking.",yes:["Do you worry a lot about your health?"],no:"Mood normal?",check:"PHQ-9, GAD-7; treat."}],
 mnm:[
  {n:"Underlying physical disease",story:"New, different or progressive symptom; abnormal bloods.",atyp:"",ask:["Is this symptom new or different?"],act:"Assess each new symptom on its merits."}],
 order:null,overlap:""});

V("thirst",{
 think:"Diabetes until proven otherwise (glucose, ketones). In a child, same-day referral. Also think hypercalcaemia, diuretics, lithium (diabetes insipidus), and habit drinking.",
 ask:["(Child or young adult) Have you lost weight quickly, or been vomiting or breathing fast?","Any vomiting, tummy pain or drowsiness?","Are you on lithium or water tablets?","Any constipation, confusion or bone pain?"],
 cues:["Family history of diabetes","Recurrent thrush or infections","Child wetting the bed again","Tired","Weight loss"],
 ice:{i:["You said you're always thirsty. What do you think it is?"],c:["You mentioned your dad's diabetes. Is that what's worrying you?"],e:["Were you expecting a blood test?"],none:"Some people worry about diabetes. Has that crossed your mind?",imp:""},
 dx:[
  {n:"Type 2 diabetes",story:"Overweight adult, gradual, recurrent infections, family history.",yes:["Have you been getting infections like thrush?"],no:"Rapid weight loss and ketones?",check:"HbA1c 48 or more (repeat if no symptoms). Lifestyle, metformin."},
  {n:"Hypercalcaemia, diuretics or lithium",story:"Constipation, confusion; on lithium or diuretics.",yes:["Are you on lithium or water tablets?"],no:"Normal calcium?",check:"Calcium, U&E."}],
 mnm:[
  {n:"Type 1 diabetes or DKA",story:"Young, rapid weight loss, ketones, vomiting, deep breathing.",atyp:"Adults with type 1 (LADA).",ask:["Have you lost weight quickly?"],act:"Child: same-day paediatrics. Ketones or unwell: same-day admission."}],
 order:null,overlap:""});

V("weight-gain",{
 think:"Usually lifestyle or life change, but check medicines, hypothyroidism, PCOS, and fluid retention (heart, kidney, liver). Cushing's is rare but important.",
 ask:["Have you become breathless, or are your ankles or tummy swollen?","Any new tablets (steroids, antipsychotics, insulin)?","Feeling cold, tired, constipated?","(Woman) Irregular periods, acne or excess hair?","Any easy bruising, purple stretch marks or muscle weakness?"],
 cues:["Quit smoking","Menopause","Low mood","Wanting weight-loss injections","Shift work"],
 ice:{i:["You said it's since you started the new tablets. Do you think that's it?"],c:["You mentioned diabetes runs in your family. Is that worrying you?"],e:["Were you hoping for help to lose weight, or tests?"],none:"Is anything particular worrying you about the weight gain?",imp:"How is it affecting you?"},
 dx:[
  {n:"Lifestyle or life change",story:"Change in job, mood, stopped smoking, menopause.",yes:["Has anything changed in your routine?"],no:"Fluid rather than fat?",check:"BMI, waist; diet, activity; tier 2/3 weight services; consider GLP-1 per NICE criteria."},
  {n:"Medicines, hypothyroidism or PCOS",story:"Steroids, antipsychotics, insulin, sulfonylureas, pizotifen; cold, constipated; irregular periods.",yes:["Any new tablets?","Feeling cold and tired?"],no:"Normal TFT?",check:"TFT; review medicines; PCOS bloods if indicated."}],
 mnm:[
  {n:"Fluid retention or Cushing's",story:"Breathless, oedema (heart failure, nephrotic); striae, bruising, proximal weakness.",atyp:"",ask:["Are you breathless or swollen?"],act:"NT-proBNP, urine protein; Cushing's: refer endocrinology."}],
 order:null,overlap:""});

V("hot-sweaty",{
 think:"Common: anxiety, menopause, hyperthyroidism. In diabetics on insulin or sulfonylureas: hypoglycaemia. Rare but important: phaeochromocytoma, infection, lymphoma.",
 ask:["Have you lost weight, felt shaky, or had a racing heart?","(Diabetic) Have you checked your sugar during these episodes?","Any fever or night sweats?","Do episodes come with headaches and very high blood pressure?"],
 cues:["Perimenopause","Anxiety","Diabetic","New medicine","Heat intolerance"],
 ice:{i:["You said you feel hot all the time. What do you think is causing it?"],c:["You mentioned your thyroid. Is that worrying you?"],e:["Were you hoping for blood tests?"],none:"Is anything particular worrying you?",imp:""},
 dx:[
  {n:"Anxiety or menopause",story:"Worry, panic; hot flushes, irregular periods.",yes:["Do you feel anxious at the same time?","Are your periods changing?"],no:"Weight loss and tremor?",check:"Clinical."},
  {n:"Hyperthyroidism or hypoglycaemia",story:"Weight loss, tremor, palpitations, goitre; diabetic with shakiness before meals.",yes:["Have you lost weight?","Diabetic, with low sugars?"],no:"Normal TFT and glucose?",check:"TFT; glucose; adjust diabetes medicines."}],
 mnm:[
  {n:"Phaeochromocytoma, infection or lymphoma",story:"Paroxysms with hypertension; fever; night sweats and weight loss.",atyp:"",ask:["Do episodes come with headache and pounding heart?"],act:"Plasma metanephrines; investigate."}],
 order:null,overlap:""});

V("hirsutism",{
 think:"Gradual hirsutism since puberty is usually PCOS or familial. Rapid onset or virilisation means an androgen-secreting tumour. In men, gynaecomastia: drugs, obesity, liver disease, hypogonadism, and exclude breast or testicular cancer.",
 ask:["Did it come on quickly over months?","Any deepening voice, balding, or clitoral enlargement?","(Man) Is the breast lump one-sided and hard, or is there a testicular lump?","Any medicines or supplements (anabolic steroids, spironolactone)?"],
 cues:["Embarrassed","Irregular periods","Bodybuilder","Teenage boy","Cannabis"],
 ice:{i:["You said it's been there since your teens. What do you think causes it?"],c:["You mentioned the lump in your chest. Is that worrying you?"],e:["Were you hoping for treatment?"],none:"Is anything in particular worrying you?",imp:"How is it affecting your confidence?"},
 dx:[
  {n:"PCOS or pubertal gynaecomastia",story:"Gradual since teens, irregular periods, acne; teenage boy with tender breast bud.",yes:["Has it been gradual since your teens?"],no:"Rapid recent onset?",check:"Testosterone, LH/FSH, prolactin; PCOS: weight loss, combined pill, eflornithine cream. Pubertal gynaecomastia: reassure."},
  {n:"Medicines or obesity",story:"Spironolactone, finasteride, anabolic steroids, cannabis, digoxin; fatty tissue.",yes:["Any of these medicines?"],no:"No drug cause?",check:"Stop drug if possible."}],
 mnm:[
  {n:"Androgen-secreting tumour, testicular or breast cancer",story:"Rapid virilisation; testicular lump; hard unilateral breast lump in a man.",atyp:"",ask:["Any testicular lump?"],act:"Testosterone very high: urgent endocrinology; breast or testicular lump: suspected cancer pathway."}],
 order:null,overlap:""});

V("elbow",{
 think:"Lateral or medial epicondylitis in most; olecranon bursitis if a soft swelling; ulnar nerve if tingling in the little finger. Hot swollen elbow with fever: septic arthritis or bursitis.",
 ask:["Is the elbow hot and swollen, with fever?","Did you fall, and can you straighten it fully?","Any tingling in your ring and little fingers?"],
 cues:["Manual job, racquet sports","Desk work","Wants injection","Off work"],
 ice:{i:["You said it started after decorating. What do you think you've done?"],c:["Is anything worrying you about it?"],e:["Were you hoping for an injection or physio?"],none:"",imp:"How is it affecting work?"},
 dx:[
  {n:"Lateral or medial epicondylitis",story:"Pain on outer (tennis) or inner (golfer's) elbow, worse gripping or lifting.",yes:["Does gripping or lifting a kettle hurt?"],no:"Is the joint swollen?",check:"Rest, NSAID, physio, epicondylitis clasp; usually settles within a year. Steroid injection short-term only."},
  {n:"Olecranon bursitis or ulnar neuropathy",story:"Soft swelling at point of elbow; tingling ring and little fingers, leaning on elbows.",yes:["Is there a soft swelling at the back?","Tingling in your little finger?"],no:"Normal examination?",check:"Bursitis: rest, compression; aspirate if hot. Ulnar: avoid pressure; refer if weakness."}],
 mnm:[
  {n:"Septic arthritis or bursitis, fracture",story:"Hot, red, fever; fall with loss of extension.",atyp:"",ask:["Fever? Can you straighten it?"],act:"Same-day assessment or X-ray."}],
 order:null,overlap:""});

V("hand-wrist",{
 think:"Osteoarthritis, carpal tunnel, de Quervain's, trigger finger, ganglion. Don't miss scaphoid fracture after a fall, early rheumatoid arthritis, or hand infection.",
 ask:["Did you fall on an outstretched hand? Is it tender in the anatomical snuffbox?","Are several small joints swollen, stiff in the morning for over 30 minutes?","Any puncture wound or bite, with a swollen finger?","Tingling in thumb to ring finger at night?"],
 cues:["Typing or manual job","Pregnant","Family history of rheumatoid","Musician","Gardener"],
 ice:{i:["You said it's worse first thing. What do you think is causing it?"],c:["You mentioned your mum's rheumatoid. Is that worrying you?"],e:["Were you hoping for a splint or injection?"],none:"",imp:"How is it affecting work?"},
 dx:[
  {n:"Osteoarthritis or carpal tunnel",story:"Base of thumb and finger end joints, older; tingling thumb-index-middle at night.",yes:["Is the base of your thumb sore?","Does tingling wake you at night?"],no:"Several swollen knuckles?",check:"OA: exercise, topical NSAID, splint. Carpal tunnel: night splint, injection; refer if wasting."},
  {n:"De Quervain's, trigger finger or ganglion",story:"Thumb-side wrist pain (positive Finkelstein's); finger locking; smooth lump.",yes:["Does moving your thumb hurt at the wrist?","Does your finger lock?"],no:"Systemic symptoms?",check:"Splint, steroid injection; ganglion: reassure."}],
 mnm:[
  {n:"Scaphoid fracture",story:"Fall on outstretched hand, snuffbox tenderness.",atyp:"Initial X-ray normal.",ask:["Did you fall?"],act:"Immobilise and fracture clinic (repeat imaging or MRI)."},
  {n:"Rheumatoid arthritis or hand infection",story:"Symmetrical small joint synovitis; flexor sheath infection after puncture.",atyp:"",ask:["Swelling in several knuckles?"],act:"RA: urgent rheumatology. Infection: same-day hand surgery."}],
 order:null,overlap:""});

V("hip-pain",{
 think:"Groin pain with reduced internal rotation: hip osteoarthritis. Lateral hip pain lying on it: greater trochanteric pain syndrome. Buttock pain: often the back. Don't miss fracture, avascular necrosis or septic arthritis.",
 ask:["Did you fall, and can you weight-bear?","Any fever?","Are you on steroids, or drink heavily (avascular necrosis)?","Any night pain or cancer history?","(Over 50) Are both hips and shoulders stiff?"],
 cues:["Older, falls","Wants a replacement","Runner","Steroid user","Child with limp"],
 ice:{i:["You said it's in your groin when you walk. What do you think it is?"],c:["You mentioned your mum's hip replacement. Is that on your mind?"],e:["Were you hoping for an X-ray or referral?"],none:"",imp:"How far can you walk?"},
 dx:[
  {n:"Hip osteoarthritis",story:"Over 45, groin pain on walking, stiffness, reduced internal rotation.",yes:["Is the pain in your groin, worse walking?"],no:"Outer hip pain lying on it?",check:"Clinical; exercise, weight loss, analgesia; refer if severe despite treatment."},
  {n:"Greater trochanteric pain syndrome or referred back pain",story:"Lateral hip pain lying on it, tender over trochanter; buttock pain into leg.",yes:["Is it on the outside of your hip, worse lying on it?"],no:"Groin pain with stiffness?",check:"Physio, analgesia, injection."}],
 mnm:[
  {n:"Fracture, avascular necrosis or septic arthritis",story:"Fall and unable to weight-bear; steroids or alcohol with groin pain; fever.",atyp:"Impacted fracture: can still walk.",ask:["Did you fall?"],act:"Same-day X-ray; septic: admit."}],
 order:null,overlap:""});

V("foot-heel",{
 think:"Plantar fasciitis, sprains and osteoarthritis are common. Use Ottawa ankle rules after injury. Don't miss Achilles rupture, gout, stress fracture, or a hot swollen diabetic foot (Charcot or infection).",
 ask:["After injury: could you take 4 steps, and is there bony tenderness at the back of the malleolus or the base of the fifth metatarsal?","Did you feel a snap at the back of the ankle?","Are you diabetic, with a hot, swollen foot?","Is the big toe joint suddenly hot and red?"],
 cues:["Runner","Overweight, standing job","Diabetic","New shoes","Gout history"],
 ice:{i:["You said it's worst first thing in the morning. What do you think it is?"],c:["Is anything particularly worrying you?"],e:["Were you hoping for insoles or an injection?"],none:"",imp:"How is it affecting walking and work?"},
 dx:[
  {n:"Plantar fasciitis",story:"Heel pain on first steps in the morning, easing then worse at end of day.",yes:["Is it worst on your first steps in the morning?"],no:"Hot red big toe?",check:"Stretching, footwear, insoles, weight loss; usually settles within a year."},
  {n:"Ankle sprain, Morton's neuroma, stress fracture or Achilles tendinopathy",story:"Inversion injury; burning between toes; runner with point tenderness; Achilles pain.",yes:["Did you twist it?","Burning between your toes?"],no:"Normal examination?",check:"Ottawa rules for X-ray; RICE; physio."}],
 mnm:[
  {n:"Achilles rupture",story:"Sudden snap, can't tiptoe, positive Simmonds' test.",atyp:"",ask:["Did you feel a snap?"],act:"Same-day orthopaedics."},
  {n:"Charcot foot, diabetic foot infection or septic arthritis",story:"Diabetic with hot swollen foot; spreading infection.",atyp:"",ask:["Are you diabetic?"],act:"Same-day foot team or admission."}],
 order:null,overlap:""});

V("widespread-pain",{
 think:"Fibromyalgia is common, but first exclude PMR, inflammatory arthritis, hypothyroidism, vitamin D deficiency, statin myopathy, and in older people myeloma.",
 ask:["(Over 50) Are your shoulders and hips stiff in the morning?","Any weight loss, fever or night sweats?","Any joint swelling or rash?","Any muscle weakness?","How is your mood and sleep?"],
 cues:["Exhausted","Low mood","Frustrated with doctors","Statin","Trauma history"],
 ice:{i:["You said you ache everywhere. What do you think is going on?"],c:["You mentioned you're worried something's been missed. Tell me more."],e:["Were you hoping for tests or treatment?"],none:"",imp:"How is it affecting your life?"},
 dx:[
  {n:"Fibromyalgia or chronic widespread pain",story:"Over 3 months, poor sleep, fatigue, normal bloods.",yes:["Has it been everywhere for months, with poor sleep?"],no:"Raised inflammatory markers?",check:"FBC, ESR/CRP, TFT, CK, vitamin D, calcium. Exercise, CBT, amitriptyline or duloxetine; avoid opioids."},
  {n:"Hypothyroidism, vitamin D deficiency, statin myalgia or depression",story:"Cold, tired; housebound; on statin; low mood.",yes:["On a statin?"],no:"Normal bloods?",check:"Bloods; stop statin trial."}],
 mnm:[
  {n:"PMR, inflammatory arthritis, myeloma or myositis",story:"Girdle stiffness over 50; synovitis; bone pain, anaemia, high calcium; weakness, high CK.",atyp:"",ask:["Morning stiffness in shoulders and hips?"],act:"ESR, paraprotein, CK; refer."}],
 order:null,overlap:""});

V("muscle-weak",{
 think:"Is it true weakness or fatigue? Proximal, distal, fatigable? Statins, PMR, thyroid and electrolytes are common. Rapidly progressive weakness (Guillain–Barré) or breathing difficulty is an emergency.",
 ask:["Is the weakness getting rapidly worse, or are you breathless or struggling to swallow?","Is your urine dark (rhabdomyolysis)?","Is it worse with repeated use, with drooping eyelids or double vision?","Any muscle twitching or wasting?","Are you on a statin or steroids?"],
 cues:["Statin","Recent infection","Older","Falls","Wants to stop tablets"],
 ice:{i:["You said it started after the new tablet. Do you think that's it?"],c:["Is anything particular worrying you?"],e:["Were you hoping for blood tests?"],none:"",imp:"What can't you do now that you could before?"},
 dx:[
  {n:"Statin myalgia, viral myalgia or deconditioning",story:"Symmetrical aches, CK normal or mildly raised.",yes:["On a statin?"],no:"Objective weakness?",check:"CK; statin: stop and rechallenge or switch."},
  {n:"PMR, hypothyroidism, electrolytes or steroid myopathy",story:"Girdle stiffness; cold; low potassium; long-term steroids.",yes:["Stiff shoulders and hips?"],no:"Normal bloods?",check:"ESR, TFT, U&E, calcium, vitamin D."}],
 mnm:[
  {n:"Guillain–Barré, myasthenia, myositis or MND",story:"Ascending weakness after infection; fatigable ptosis; high CK with rash; fasciculations.",atyp:"",ask:["Getting rapidly worse, or trouble breathing?"],act:"Rapidly progressive or respiratory: 999. Others: urgent neurology."},
  {n:"Rhabdomyolysis",story:"Dark urine, very high CK, after exertion, fall or drugs.",atyp:"",ask:["Is your urine dark?"],act:"Same-day admission."}],
 order:null,overlap:""});

V("injury",{
 think:"Assess for fracture (Ottawa rules where they apply), neurovascular compromise and open wounds. Ask whether the story fits the injury: safeguarding applies to adults and children. In older people, think fragility fracture and why they fell.",
 ask:["Can you bear weight or use the limb?","Is there deformity, numbness or a cold pale limb?","How exactly did it happen?","(Older) Why did you fall, and did you black out?","Any previous fractures from minor falls?"],
 cues:["Story keeps changing","Delay in presenting","Domestic tension","Older, on steroids","Sports"],
 ice:{i:["You said you tripped on the step. What do you think you've done?"],c:["Is anything worrying you about it?"],e:["Were you hoping for an X-ray?"],none:"",imp:"Can you manage at home?"},
 dx:[
  {n:"Soft tissue injury or sprain",story:"Can bear weight, no bony tenderness at key points.",yes:["Can you walk on it?"],no:"Bony tenderness?",check:"RICE, analgesia."},
  {n:"Fracture",story:"Bony tenderness, swelling, can't use it.",yes:["Can't bear weight or use it?"],no:"Normal X-ray?",check:"X-ray; fracture clinic."}],
 mnm:[
  {n:"Non-accidental injury or pathological/fragility fracture",story:"Inconsistent story; minor trauma in older or steroid user; cancer history.",atyp:"",ask:["How did it happen?"],act:"Safeguarding; FRAX and bone protection; investigate pathological."}],
 order:null,overlap:""});

V("child-development-behaviour",{
 think:"Separate normal variation and parenting stress from ADHD, autism and learning difficulties. Always check hearing and vision, look for safeguarding concerns and regression.",
 ask:["Has your child lost any skills they used to have?","Do they respond to their name and sounds?","Are there concerns at school or nursery as well as home?","Any staring spells (absences)?","Is anything happening at home that might affect them?"],
 cues:["School referral","Family history","Exhausted parent","Sleep problems","Family breakdown"],
 ice:{i:["You said the school thinks it might be ADHD. What do you think?"],c:["You mentioned his cousin is autistic. Is that on your mind?"],e:["Were you hoping for a referral?"],none:"",imp:"How is it affecting family life and school?"},
 dx:[
  {n:"Normal variation or parenting stress",story:"Behaviour only in one setting, recent change.",yes:["Is it mainly at home, since things changed?"],no:"At home and school for over 6 months?",check:"Parenting programme, health visitor or school nurse."},
  {n:"ADHD or autism",story:"Inattention, hyperactivity in more than one setting; social communication difficulty, restricted interests.",yes:["Does it happen at school and home?"],no:"Typical development?",check:"Refer community paediatrics or CAMHS per local pathway."}],
 mnm:[
  {n:"Hearing loss, epilepsy, abuse or regression",story:"Not responding; absences; fearful or sexualised behaviour; lost skills.",atyp:"",ask:["Has he lost any skills?"],act:"Audiology; neurology; safeguarding; regression: urgent paediatrics."}],
 order:null,overlap:""});

V("stroke",{
 think:"Sudden focal neurology is a stroke until proven otherwise: 999 now if symptoms are present. If resolved (TIA), give aspirin 300 mg (unless contraindicated) and refer for specialist assessment within 24 hours. Check glucose.",
 ask:["When exactly did it start, and is it still there now?","Is it face, arm, leg, speech or vision?","Any severe headache?","Are you on blood thinners?","Have you had a fit?"],
 cues:["Family noticed","Minimising","AF","Previous TIA","Driving"],
 ice:{i:["You said your arm went heavy for 10 minutes. What do you think happened?"],c:["You mentioned your mum's stroke. Is that what's worrying you?"],e:["I'd like you to be seen by the stroke team today. Is that okay?"],none:"",imp:""},
 dx:[
  {n:"TIA",story:"Sudden focal deficit fully resolved within 24 hours (usually minutes).",yes:["Has it completely gone?"],no:"Still present?",check:"Aspirin 300 mg; specialist within 24 hours; no driving for 1 month."},
  {n:"Hypoglycaemia, migraine aura or Todd's paresis",story:"Low glucose; spreading symptoms then headache; after a seizure.",yes:["Have you had this with migraines before?"],no:"Normal glucose?",check:"Capillary glucose."}],
 mnm:[
  {n:"Acute stroke or intracerebral haemorrhage",story:"Ongoing deficit; severe headache, anticoagulated.",atyp:"Posterior: vertigo, ataxia, visual loss.",ask:["Is it still there?"],act:"999."}],
 order:null,overlap:""});

V("seizure",{
 think:"Was it a seizure, a faint, or cardiac syncope? A witness account is essential. First seizure: refer to first fit clinic and advise no driving. Prolonged or repeated seizures are an emergency.",
 ask:["What did a witness see: stiffening, jerking, how long?","Did you bite the side of your tongue, wet yourself, or feel confused for a long time after?","Any warning beforehand?","Any fever, headache or confusion now?","Alcohol, drugs, sleep deprivation, or missed medicines?"],
 cues:["Driving","Pregnant or planning","Alcohol","Job","Frightened family"],
 ice:{i:["You said your partner thought you'd fainted. What do you think happened?"],c:["You mentioned epilepsy. Is that what's worrying you?"],e:["Were you hoping to find out if you can drive?"],none:"",imp:"How has it affected you?"},
 dx:[
  {n:"Vasovagal syncope with jerks",story:"Trigger, prodrome, brief jerks, quick recovery.",yes:["Did you feel hot and faint first?"],no:"Prolonged confusion after?",check:"Clinical; ECG."},
  {n:"Epileptic seizure or alcohol withdrawal",story:"Lateral tongue bite, post-ictal confusion; heavy drinker stopping.",yes:["Were you confused for a while after?"],no:"Quick recovery?",check:"First fit clinic within 2 weeks; tell DVLA, no driving."}],
 mnm:[
  {n:"Status epilepticus, meningitis or brain lesion",story:"Over 5 minutes or repeated; fever; focal neurology.",atyp:"",ask:["Has it lasted over 5 minutes?"],act:"999 (buccal midazolam if prescribed)."},
  {n:"Cardiac syncope",story:"No warning, exertional, family history of sudden death.",atyp:"",ask:["During exercise?"],act:"ECG; cardiology."}],
 order:null,overlap:""});

V("bells",{
 think:"Check the forehead: if it moves, it's an upper motor neurone lesion (stroke). Bell's palsy affects the whole half of the face; start prednisolone within 72 hours and protect the eye.",
 ask:["Can you raise both eyebrows?","Any weakness or numbness elsewhere, or speech problems?","Any ear pain or blisters in the ear?","Has it come on gradually over weeks, or is there a lump near the ear?"],
 cues:["Frightened of stroke","Pregnant","Diabetic","Embarrassed","Eye watering"],
 ice:{i:["You said you woke up with it. What do you think has happened?"],c:["You mentioned a stroke. Is that worrying you?"],e:["Were you hoping for treatment?"],none:"",imp:"How is it affecting eating and your eye?"},
 dx:[
  {n:"Bell's palsy",story:"Sudden one-sided facial weakness including forehead, over hours, no other signs.",yes:["Is your whole half face weak, including your forehead?"],no:"Can you raise your eyebrow?",check:"Prednisolone 50 mg for 10 days (or 60 mg 5 days then taper) within 72 hours; eye protection (lubricant, tape at night). Refer if not improving in 3 weeks."},
  {n:"Ramsay Hunt or Lyme",story:"Ear vesicles and pain; tick bite.",yes:["Any blisters in your ear?"],no:"No ear signs?",check:"Antiviral plus steroid; Lyme serology."}],
 mnm:[
  {n:"Stroke or tumour",story:"Forehead spared with other signs; gradual, parotid mass.",atyp:"",ask:["Can you raise your eyebrows?"],act:"Stroke: 999. Tumour: refer."}],
 order:null,overlap:""});

V("scrotal",{
 think:"Sudden testicular pain in a boy or young man is torsion until proven otherwise: emergency surgery within hours. A painless hard lump is testicular cancer.",
 ask:["Did it come on suddenly and severely?","Have you vomited?","Is there a hard lump in the testis itself?","Any urinary symptoms, discharge or new partner?","Any fever or swelling spreading to the perineum?"],
 cues:["Teenager embarrassed","Delay","Fear of cancer","Sporting injury","New partner"],
 ice:{i:["You said you found a lump in the shower. What do you think it is?"],c:["You mentioned cancer. Is that what's worrying you?"],e:["Were you hoping for a scan?"],none:"",imp:""},
 dx:[
  {n:"Epididymo-orchitis or hydrocele",story:"Gradual pain, urinary symptoms, STI risk; painless soft transilluminating swelling.",yes:["Did it come on gradually, with burning urine?"],no:"Sudden severe pain?",check:"STI NAAT, urine culture; ceftriaxone plus doxycycline (STI) or ofloxacin (enteric). Hydrocele: ultrasound."},
  {n:"Varicocele, hernia or epididymal cyst",story:"Bag of worms; can't get above it; separate cyst.",yes:["Does it feel like a bag of worms?"],no:"In the testis itself?",check:"Ultrasound."}],
 mnm:[
  {n:"Testicular torsion",story:"Sudden severe pain, vomiting, high-riding testis, absent cremasteric reflex.",atyp:"Abdominal pain only in boys.",ask:["Did it come on suddenly?"],act:"Emergency urology now (999/same-day)."},
  {n:"Testicular cancer or Fournier's",story:"Hard painless lump; perineal swelling and systemic illness.",atyp:"",ask:["Is the lump in the testis itself?"],act:"Lump: suspected cancer pathway. Fournier's: 999."}],
 order:null,overlap:""});

V("penile",{
 think:"Balanitis (candidal, irritant), STI, lichen sclerosus. Paraphimosis is urgent. On an SGLT2 inhibitor with perineal pain, think Fournier's gangrene. A persistent lesion: penile cancer.",
 ask:["Is the foreskin stuck behind the head of the penis?","Are you on dapagliflozin or another SGLT2 inhibitor, with severe pain or swelling spreading behind the scrotum?","Any ulcer, wart or lump that's been there over 3 weeks?","Can you pass urine?","Any new partner or discharge?"],
 cues:["Diabetic","Embarrassed","New partner","Elderly in care","Recent new diabetes tablet"],
 ice:{i:["You said it started after the new tablet. Do you think that's it?"],c:["Is anything particularly worrying you?"],e:["Were you hoping for a cream?"],none:"",imp:""},
 dx:[
  {n:"Candidal or irritant balanitis",story:"Itchy red glans, diabetic or SGLT2 inhibitor, soaps.",yes:["Are you diabetic, or on a new diabetes tablet?"],no:"Ulcer or wart?",check:"Hygiene, emollient; clotrimazole 1% twice daily; fluconazole 150 mg if severe. HbA1c."},
  {n:"STI, lichen sclerosus or psoriasis",story:"New partner, ulcer, discharge; white scarring with tight foreskin.",yes:["New partner?","White scarring?"],no:"Settles with antifungal?",check:"STI screen; lichen sclerosus: clobetasol, refer urology if phimosis."}],
 mnm:[
  {n:"Paraphimosis, Fournier's or penile cancer",story:"Retracted swollen foreskin; perineal pain and systemic illness; persistent lesion.",atyp:"",ask:["Is the foreskin stuck back?"],act:"Paraphimosis: urgent. Fournier's: stop SGLT2i, 999. Lesion: suspected cancer pathway."}],
 order:null,overlap:""});

V("incontinence",{
 think:"Stress, urge, mixed or overflow? Look for reversible causes (UTI, constipation, diuretics, caffeine) and red flags (haematuria, retention, neurology).",
 ask:["Any numbness around your bottom, back pain or leg weakness?","Any blood in your urine?","Do you feel you can't empty your bladder, or dribble constantly?","Any recurrent water infections?"],
 cues:["Embarrassed","Pads","Stopped exercising","Older","After childbirth"],
 ice:{i:["You said it happens when you cough. What do you think causes it?"],c:["Is anything particular worrying you?"],e:["Were you hoping for exercises, tablets or surgery?"],none:"",imp:"What does it stop you doing?"},
 dx:[
  {n:"Stress incontinence",story:"Leaks with cough, sneeze, exercise; childbirth, menopause.",yes:["Do you leak when you cough or laugh?"],no:"Sudden urge?",check:"Pelvic floor training 3 months; weight loss; refer if fails."},
  {n:"Urge or mixed incontinence",story:"Sudden urge, frequency, nocturia; caffeine.",yes:["Do you get a sudden urge you can't hold?"],no:"Only with coughing?",check:"Bladder diary, urine dip; bladder training 6 weeks; then oxybutynin (avoid in frail older) or mirabegron."}],
 mnm:[
  {n:"Overflow, cauda equina or bladder cancer",story:"Palpable bladder, dribbling; saddle numbness; haematuria.",atyp:"",ask:["Any numbness or blood?"],act:"Bladder scan; cauda equina: same-day MRI; haematuria: suspected cancer pathway."}],
 order:null,overlap:""});

V("loin-pain",{
 think:"Renal colic (stones), pyelonephritis, or musculoskeletal. In an older person with new 'renal colic', think ruptured AAA. Fever with a stone is an obstructed infected kidney: emergency.",
 ask:["Any fever or shivering?","(Over 60) Have you felt faint, or is the pain in your back and tummy?","Can you keep still, or are you writhing?","Any blood in the urine?","Do you have one kidney, or are you pregnant?"],
 cues:["Previous stones","Hot weather, dehydrated","Pregnant","Older smoker","Wants strong painkillers"],
 ice:{i:["You said it's like your last kidney stone. Is that what you think?"],c:["Is anything particularly worrying you?"],e:["Were you hoping for painkillers?"],none:"",imp:""},
 dx:[
  {n:"Renal colic",story:"Severe colicky loin to groin pain, restless, haematuria.",yes:["Does it come in waves, from your back to your groin?"],no:"Constant with fever?",check:"NSAID (diclofenac IM or PR); urine dip; refer same-day if fever, uncontrolled pain, single kidney, pregnancy."},
  {n:"Pyelonephritis or musculoskeletal",story:"Fever, dysuria, renal angle tenderness; pain on movement.",yes:["Fever and burning urine?"],no:"Pain only on movement?",check:"Cefalexin 7 to 10 days; admit if unwell."}],
 mnm:[
  {n:"Ruptured AAA",story:"Over 60, smoker, collapse, back and abdominal pain, pulsatile mass.",atyp:"Presents as 'renal colic'.",ask:["Have you felt faint?"],act:"999."},
  {n:"Obstructed infected kidney",story:"Stone with fever.",atyp:"",ask:["Fever?"],act:"Same-day admission."}],
 order:null,overlap:""});

V("haemoptysis",{
 think:"In anyone over 40, unexplained haemoptysis is lung cancer until proven otherwise (suspected cancer pathway). Also think infection, PE, TB, bronchiectasis and anticoagulation.",
 ask:["How much blood: streaks or more?","Do you smoke or have you smoked?","Any weight loss, night sweats or TB contact?","Any sudden breathlessness or sharp chest pain?","Are you on blood thinners?"],
 cues:["Smoker","Frightened","Recent chest infection","From a TB-prevalent country","Asbestos exposure"],
 ice:{i:["You said it's only been streaks with the cough. What do you think it is?"],c:["You mentioned lung cancer. Is that what's worrying you?"],e:["Were you expecting an X-ray?"],none:"",imp:""},
 dx:[
  {n:"Chest infection or bronchitis",story:"Streaks with purulent sputum, short history.",yes:["Just streaks with a chesty cough?"],no:"Persisting after infection?",check:"Treat; CXR if over 40 or persisting."},
  {n:"Bronchiectasis, TB or anticoagulation",story:"Chronic sputum; night sweats; on DOAC.",yes:["Daily sputum for years?"],no:"Single episode?",check:"CXR, sputum AFB."}],
 mnm:[
  {n:"Lung cancer",story:"Over 40, smoker, weight loss, persistent cough.",atyp:"",ask:["Do you smoke?"],act:"40 and over with unexplained haemoptysis: suspected cancer pathway."},
  {n:"PE or massive haemoptysis",story:"Sudden breathlessness, pleuritic pain; large volume.",atyp:"",ask:["Sudden breathlessness?"],act:"Same-day; massive: 999."}],
 order:null,overlap:""});

V("genital-ulcer",{
 think:"Painful ulcers: herpes until proven otherwise. Painless ulcer: syphilis. Persistent ulcer in an older person: cancer. Refer to sexual health for testing and partner notification.",
 ask:["Is it painful, or painless?","Did tingling or blisters come first?","Any new partner, sex abroad, or MSM?","Any rash on palms and soles, or mouth ulcers?","How long has it been there?"],
 cues:["Embarrassed","New relationship","Worried partner will find out","Pregnant","Recurrent"],
 ice:{i:["You said it started as blisters. What do you think it is?"],c:["You mentioned your partner. Is that worrying you?"],e:["Were you hoping for treatment today?"],none:"",imp:""},
 dx:[
  {n:"Genital herpes",story:"Painful blisters then ulcers, tingling prodrome, dysuria.",yes:["Did it start as painful blisters?"],no:"Painless single ulcer?",check:"Swab for HSV PCR; aciclovir 400 mg three times a day for 5 days; refer GUM."},
  {n:"Syphilis, trauma or fixed drug eruption",story:"Painless indurated ulcer; trauma; same spot after a drug.",yes:["Is it painless?"],no:"Painful blisters?",check:"Syphilis serology; refer GUM."}],
 mnm:[
  {n:"Cancer or LGV",story:"Persistent over 3 weeks, older; MSM with proctitis.",atyp:"",ask:["Has it lasted over 3 weeks?"],act:"Suspected cancer pathway; GUM."}],
 order:null,overlap:""});

V("genital-lumps",{
 think:"Warts and molluscum are common. Pearly penile papules and Fordyce spots are normal. A persistent pigmented or ulcerated lump needs referral. Warts in a young child: consider safeguarding.",
 ask:["Is it bleeding, ulcerated or growing?","Is it cauliflower-like or smooth and dimpled?","(Child) How might they have got it?"],
 cues:["Embarrassed","New partner","Worried about cancer","Pregnant"],
 ice:{i:["What do you think the lumps are?"],c:["Is anything particular worrying you?"],e:["Were you hoping for treatment?"],none:"",imp:""},
 dx:[
  {n:"Genital warts or molluscum",story:"Cauliflower-like lumps; small pearly dimpled papules.",yes:["Are they like small cauliflowers?"],no:"Ulcerated?",check:"Podophyllotoxin or imiquimod, cryotherapy via GUM; STI screen."},
  {n:"Normal anatomy or sebaceous cysts",story:"Pearly penile papules, Fordyce spots.",yes:["Have they been there unchanged for years?"],no:"Recent change?",check:"Reassure."}],
 mnm:[
  {n:"Intraepithelial neoplasia or cancer",story:"Persistent pigmented or itchy plaque, older.",atyp:"",ask:["Has it changed or bled?"],act:"Refer."}],
 order:null,overlap:""});

V("sti-worry",{
 think:"Take a sexual history, test at the right window periods, and think about PEP, emergency contraception, hepatitis B vaccination, PrEP, and safeguarding.",
 ask:["When was the contact, and was it within 72 hours (PEP)?","Was it consensual? Are you under 16?","Any symptoms: discharge, sores, pain?","Has a partner been diagnosed with something?"],
 cues:["Embarrassed","Guilt","Partner notification","Under 16","MSM"],
 ice:{i:["You said your partner tested positive. What do you think you need?"],c:["What's worrying you most?"],e:["Were you hoping for testing or treatment today?"],none:"",imp:""},
 dx:[
  {n:"Low-risk worry",story:"Condom use, partner tested.",yes:["Did you use a condom?"],no:"Contact of confirmed STI?",check:"Testing at window periods; reassure."},
  {n:"Chlamydia, gonorrhoea or trichomonas contact",story:"Partner diagnosed; symptoms.",yes:["Has your partner been diagnosed?"],no:"Negative tests?",check:"NAAT; epidemiological treatment via GUM."}],
 mnm:[
  {n:"HIV exposure, assault or safeguarding",story:"High-risk exposure under 72 hours; assault; under 16.",atyp:"",ask:["Within the last 72 hours?"],act:"PEPSE same day; SARC; safeguarding."}],
 order:null,overlap:""});

V("dyspareunia",{
 think:"Superficial pain (at entry): dryness, atrophy, thrush, vaginismus, vulvodynia. Deep pain: endometriosis, PID, pelvic mass. Always consider relationship issues and coercion.",
 ask:["Is the pain at entry or deep inside?","Any bleeding after sex?","Any pelvic pain with periods or discharge?","Do you feel safe in your relationship?"],
 cues:["Relationship strain","Postnatal","Menopause","Embarrassed","Previous trauma"],
 ice:{i:["You said it's been painful since the baby. What do you think is going on?"],c:["You mentioned your relationship. Is that worrying you?"],e:["Were you hoping for treatment or referral?"],none:"",imp:"How is it affecting your relationship?"},
 dx:[
  {n:"Dryness, atrophy or thrush",story:"Postmenopausal, breastfeeding, itch and discharge.",yes:["Is it dry or itchy?"],no:"Deep pain?",check:"Lubricant, vaginal estrogen, antifungal."},
  {n:"Vaginismus, vulvodynia, PID or endometriosis",story:"Entry pain with tightening; burning; deep pain with painful periods.",yes:["Is it deep, with painful periods?"],no:"Normal exam?",check:"Swabs; psychosexual therapy; refer gynae."}],
 mnm:[
  {n:"Pelvic mass, cancer or abuse",story:"Bleeding, mass; fear, coercion.",atyp:"",ask:["Do you feel safe?"],act:"Investigate; safeguarding."}],
 order:null,overlap:""});

V("male-discharge",{
 think:"Urethral discharge or dysuria in a young man is an STI until proven otherwise. Test (NAAT) and refer to sexual health for treatment and partner notification. Check for epididymitis and complications.",
 ask:["Any testicular pain or swelling?","Any joint pains, eye redness or rash?","New partner, or partner with symptoms?","Any fever?"],
 cues:["Embarrassed","Relationship worries","MSM","Recent travel"],
 ice:{i:["You said it started a week after the holiday. What do you think it is?"],c:["Is anything worrying you?"],e:["Were you hoping for treatment today?"],none:"",imp:""},
 dx:[
  {n:"Chlamydia or non-specific urethritis",story:"Mild clear discharge, dysuria.",yes:["Is the discharge clear and mild?"],no:"Thick yellow?",check:"NAAT; doxycycline 100 mg twice daily for 7 days; refer GUM."},
  {n:"Gonorrhoea or UTI",story:"Purulent discharge; older with frequency.",yes:["Thick yellow discharge?"],no:"Negative NAAT?",check:"Refer GUM (ceftriaxone, culture)."}],
 mnm:[
  {n:"Epididymo-orchitis, reactive arthritis or disseminated gonorrhoea",story:"Testis pain; joint, eye or skin involvement.",atyp:"",ask:["Any joint or eye problems?"],act:"Treat; same-day if unwell."}],
 order:null,overlap:""});

V("alcohol",{
 think:"Use AUDIT-C, then full AUDIT. Assess dependence (withdrawal), harm (liver, mental health, social), and risk (driving, children). Never advise a dependent drinker to stop suddenly without support.",
 ask:["Do you get shakes, sweats or need a drink in the morning?","Have you ever had a fit or seen things when stopping?","Any confusion, unsteadiness or eye problems (Wernicke's)?","Do you drive after drinking, or care for children?","Any thoughts of harming yourself?"],
 cues:["Partner concerned","Abnormal LFTs","Work problems","Falls, injuries","Low mood"],
 ice:{i:["You said it helps you unwind after work. How do you feel about your drinking?"],c:["You mentioned your liver test. Is that worrying you?"],e:["What would you like to do about it?"],none:"Some people worry about being judged about drinking. I'm not here to judge. What's on your mind?",imp:"How is drinking affecting your health, work and family?"},
 dx:[
  {n:"Hazardous or harmful drinking",story:"Over 14 units a week, no dependence, AUDIT 8 to 19.",yes:["Can you go days without drinking easily?"],no:"Morning drinking, withdrawal?",check:"Brief intervention; LFT, GGT, MCV; follow up."},
  {n:"Alcohol dependence",story:"Withdrawal symptoms, tolerance, drinking to relieve, AUDIT 20+.",yes:["Do you need a drink to stop the shakes?"],no:"Can stop without symptoms?",check:"Refer alcohol services; community detox with chlordiazepoxide; thiamine; acamprosate or naltrexone."}],
 mnm:[
  {n:"Withdrawal seizures or DTs, Wernicke's, or liver disease",story:"Fits, confusion, hallucinations; ataxia, nystagmus; jaundice, ascites.",atyp:"",ask:["Ever had a fit when stopping?"],act:"Same-day admission for complicated withdrawal or Wernicke's (IV thiamine)."},
  {n:"Suicide risk or safeguarding",story:"Depression; children at risk; drink driving.",atyp:"",ask:["Any thoughts of harming yourself?"],act:"Assess; safeguarding."}],
 order:null,overlap:""});

V("drugs",{
 think:"Assess use, dependence, injecting, overdose risk, mental health and safeguarding. Offer harm reduction (naloxone, BBV testing, needle exchange) and refer to drug services.",
 ask:["What do you use, how and how often?","Do you inject? Any abscesses or fevers?","Have you overdosed, or mix with alcohol or benzodiazepines?","Have you recently left prison or detox (lower tolerance)?","Are there children at home?"],
 cues:["Requests for opioids or benzodiazepines","Lost prescriptions","Abscess","Prison release","Paranoia"],
 ice:{i:["You said you've been using more since you lost your job. How do you see it?"],c:["What worries you most?"],e:["What would you like help with?"],none:"",imp:"How is it affecting you and your family?"},
 dx:[
  {n:"Recreational use",story:"Occasional, no harm.",yes:["Is it occasional?"],no:"Daily, cravings?",check:"Harm reduction advice."},
  {n:"Dependence",story:"Withdrawal, tolerance, harm.",yes:["Do you get withdrawal?"],no:"Stable?",check:"Refer drug services (OST); naloxone; hepatitis B vaccine, HIV, hep C testing."}],
 mnm:[
  {n:"Overdose risk, BBV, endocarditis or psychosis",story:"Mixing depressants; injecting; fever with murmur; paranoia.",atyp:"",ask:["Do you inject or mix?"],act:"Naloxone; same-day if endocarditis or psychosis."}],
 order:null,overlap:""});

V("smoking",{
 think:"Very brief advice (ask, advise, act), then combine behavioural support with medication: combination NRT, varenicline, or e-cigarettes. Watch drug interactions (clozapine, olanzapine, theophylline, warfarin) when stopping.",
 ask:["Any cough, breathlessness or coughing blood?","Are you pregnant?","Are you on clozapine, olanzapine or theophylline?","How soon after waking do you smoke?"],
 cues:["Pregnant","New diagnosis","Family pressure","Previous attempts","Vaping"],
 ice:{i:["You said you've tried before. What do you think stopped it working?"],c:["You mentioned your dad's lung cancer. Is that on your mind?"],e:["Were you hoping for patches, tablets or vaping advice?"],none:"",imp:""},
 dx:[
  {n:"Ready to quit",story:"Motivated, previous attempts.",yes:["Would you like to set a quit date?"],no:"Not ready?",check:"Refer stop smoking service; combination NRT or varenicline (start 1 to 2 weeks before quit date); e-cigarettes."},
  {n:"Not ready",story:"Ambivalent.",yes:["Would you like some information to think about?"],no:"Would you like to set a quit date now?",check:"Brief advice; revisit at next contact."}],
 mnm:[
  {n:"Lung disease or interactions",story:"Haemoptysis, weight loss; clozapine levels rise on stopping.",atyp:"",ask:["Any cough or blood?"],act:"CXR if symptoms; check clozapine levels."}],
 order:null,overlap:""});

V("sepsis",{
 think:"Use NEWS2 and the NICE sepsis risk criteria. High risk: 999 or immediate admission. Remember older, immunosuppressed and pregnant patients may not have fever.",
 ask:["Is the person confused or drowsy?","When did they last pass urine?","Is the skin mottled, ashen or blue?","Any non-blanching rash?","Chemotherapy, surgery, catheter or pregnancy?"],
 cues:["Carer worried 'not themselves'","Older, frail","Recent hospital","Lives alone","IV drug use"],
 ice:{i:["You said he's not himself. What do you think is going on?"],c:["What's worrying you most?"],e:["I think he needs hospital now. How do you feel about that?"],none:"",imp:""},
 dx:[
  {n:"Viral illness managed at home",story:"NEWS2 0 to 4, eating, drinking.",yes:["Eating and drinking?"],no:"Red-flag criteria?",check:"Safety-net."},
  {n:"Focal infection needing antibiotics",story:"UTI, pneumonia, cellulitis with stable observations.",yes:["Is there a clear source?"],no:"Deteriorating?",check:"Treat; review in 24 hours."}],
 mnm:[
  {n:"Sepsis or septic shock",story:"RR 25+, new O2 need, SBP 90 or less, HR 130+, new confusion, no urine 18 hours, mottled, non-blanching rash.",atyp:"",ask:["Confused, or not passing urine?"],act:"999 / immediate admission."}],
 order:null,overlap:""});

V("head-injury",{
 think:"Apply NICE CT criteria. Anticoagulated patients need CT within 8 hours even if well. In children, check whether the story fits. Give clear written head injury advice.",
 ask:["Did you lose consciousness, or can't remember what happened?","Any vomiting, seizure, worsening headache or drowsiness?","Are you on blood thinners?","Any clear fluid from nose or ears, or blood behind the ear?","How did it happen?"],
 cues:["Older on warfarin","Alcohol","Child","Sports","Domestic violence"],
 ice:{i:["What do you think happened?"],c:["Is anything particular worrying you?"],e:["Were you hoping for a scan?"],none:"",imp:""},
 dx:[
  {n:"Minor head injury",story:"No LOC, GCS 15, no vomiting, normal neurology.",yes:["Feel normal now?"],no:"Any CT criteria?",check:"Head injury advice; responsible adult."},
  {n:"Concussion",story:"Headache, dizziness, poor concentration.",yes:["Headache and feeling foggy?"],no:"Worsening?",check:"Graded return to activity (sport)."}],
 mnm:[
  {n:"Intracranial bleed or skull fracture",story:"Anticoagulated, older, vomiting, seizure, GCS drop, basal skull signs.",atyp:"Subdural: confusion days to weeks later.",ask:["On blood thinners?"],act:"A&E for CT."},
  {n:"Non-accidental injury",story:"Child or vulnerable adult with inconsistent story.",atyp:"",ask:["How did it happen?"],act:"Safeguarding."}],
 order:null,overlap:""});

V("overdose",{
 think:"Any intentional overdose goes to A&E for treatment and psychosocial assessment. Use TOXBASE for accidental ingestions. Paracetamol treatment depends on dose and timing.",
 ask:["What did you take, how much, and when?","Did you take it all at once or over time (staggered)?","Did you mean to harm yourself?","Any alcohol or other drugs with it?"],
 cues:["Child got into medicines","Button battery","Distressed adult","Recurrent overdoses"],
 ice:{i:["Can you tell me what happened?"],c:["What's worrying you most?"],e:["You need to go to hospital now. Is that okay?"],none:"",imp:""},
 dx:[
  {n:"Accidental double dose",story:"One extra dose of a low-risk medicine.",yes:["Was it an accident?"],no:"Intentional?",check:"Check TOXBASE."},
  {n:"Intentional overdose",story:"Self-harm intent.",yes:["Did you want to harm yourself?"],no:"Accident?",check:"A&E; risk assessment."}],
 mnm:[
  {n:"High-risk ingestion",story:"Paracetamol over 150 mg/kg or staggered, tricyclics, iron, lithium, opioids, button battery.",atyp:"",ask:["Which tablets?"],act:"A&E / 999."}],
 order:null,overlap:""});

V("child-rash",{
 think:"Is it blanching or non-blanching? Is the child unwell? Non-blanching rash with fever is meningococcal disease until proven otherwise. Also think Kawasaki (fever 5 days), HSP, leukaemia and non-accidental injury.",
 ask:["Does the rash fade when you press a glass on it?","Is your child drowsy, floppy, or hard to wake?","How long has the fever lasted? Any red eyes, red lips, swollen hands?","Any joint pain, tummy pain, or blood in the urine (HSP)?","Any bruising, pallor or bone pain?"],
 cues:["Parent instinct","Nursery contacts","New medicine","Recent sore throat","Unexplained bruises"],
 ice:{i:["You said there's chickenpox at nursery. Is that what you think it is?"],c:["You mentioned meningitis. Is that what's worrying you?"],e:["Were you hoping I'd check the rash?"],none:"Many parents worry about meningitis with a rash. Has that crossed your mind?",imp:""},
 dx:[
  {n:"Viral exanthem",story:"Blanching rash with mild viral illness, child well.",yes:["Is she playing and drinking?"],no:"Non-blanching?",check:"Safety-net including glass test."},
  {n:"Chickenpox, scarlet fever, eczema, urticaria or HSP",story:"Vesicles; sandpaper rash with sore throat; purpura on legs and buttocks with joint and tummy pain.",yes:["Sandpaper rash and sore throat?","Purple spots on the legs and bottom with joint pain?"],no:"Very unwell?",check:"Scarlet fever: phenoxymethylpenicillin 10 days, notify. HSP: urine and BP checks."}],
 mnm:[
  {n:"Meningococcal sepsis",story:"Non-blanching rash with fever, unwell.",atyp:"Early rash may blanch.",ask:["Does it fade under a glass?"],act:"999; IM benzylpenicillin (under 1: 300 mg; 1 to 9: 600 mg; 10+: 1.2 g)."},
  {n:"Kawasaki, leukaemia or NAI",story:"Fever 5 days with mucosal changes; pallor, bruising; injury pattern.",atyp:"",ask:["Fever for 5 days?"],act:"Same-day paediatrics; safeguarding."}],
 order:null,overlap:""});

V("child-limp",{
 think:"A limping child with fever has septic arthritis until proven otherwise. Then age: toddler's fracture (1 to 3), transient synovitis (3 to 10), Perthes (4 to 8), SUFE (overweight teens). Under 3 or unexplained: think NAI.",
 ask:["Has the child had a fever?","Can they bear weight at all?","Was there an injury, and does the story fit?","(Teen) Any knee or groin pain?","Any night pain, pallor or bruising?"],
 cues:["Recent viral illness","Overweight teenager","Non-mobile toddler","Inconsistent story","Sporty child"],
 ice:{i:["You said she started limping after the cold. What do you think is going on?"],c:["Is anything particularly worrying you?"],e:["Were you hoping for an X-ray?"],none:"",imp:""},
 dx:[
  {n:"Transient synovitis or minor injury",story:"Age 3 to 10, after viral illness, afebrile, well, weight-bearing.",yes:["Did it follow a cold, and is he otherwise well?"],no:"Fever?",check:"Rest, analgesia; review in 48 hours."},
  {n:"Perthes, SUFE or toddler's fracture",story:"4 to 8 with gradual limp; obese teen with knee pain; toddler after twist.",yes:["(Teen) Pain in knee or groin?"],no:"Normal X-ray?",check:"X-ray (frog-leg for SUFE: same-day if acute)."}],
 mnm:[
  {n:"Septic arthritis, osteomyelitis, leukaemia or NAI",story:"Fever, refusing to weight-bear; pallor, bruising; inconsistent story.",atyp:"",ask:["Has he had a fever?"],act:"Same-day paediatrics; safeguarding."}],
 order:null,overlap:""});

V("child-abdo",{
 think:"Most is constipation, viral illness or functional pain. Look for appendicitis, intussusception (infants), testicular torsion (boys), UTI and DKA. Bilious vomiting is a surgical emergency.",
 ask:["Is the vomit green?","(Boy) Any pain in the testicles?","Any blood in the stool?","Has the pain moved to the lower right side?","Any thirst, weight loss, or deep breathing?"],
 cues:["School avoidance","Anxiety","Recurrent","Constipation","Family stress"],
 ice:{i:["You said it's always on school days. What do you think is behind it?"],c:["You mentioned appendicitis. Is that worrying you?"],e:["Were you hoping I'd examine her?"],none:"",imp:"Is it affecting school?"},
 dx:[
  {n:"Constipation, viral illness or functional pain",story:"Hard stools; cold; recurrent, thriving.",yes:["When did she last open her bowels?"],no:"Persistent focal pain?",check:"Examine; macrogol for constipation."},
  {n:"UTI, gastroenteritis or coeliac",story:"Dysuria, fever; diarrhoea; faltering growth.",yes:["Any burning urine?"],no:"Normal urine?",check:"Urine sample; coeliac serology if growth concerns."}],
 mnm:[
  {n:"Appendicitis, intussusception, torsion or DKA",story:"Right iliac fossa pain; infant drawing up legs; testis pain; thirst and vomiting.",atyp:"Young children: vague, rapid perforation.",ask:["Has the pain moved to the right?"],act:"Same-day assessment."}],
 order:null,overlap:""});

V("crying-baby",{
 think:"Colic is common in well, thriving babies under 4 months. Look for fever (under 3 months: same-day), feeding problems, reflux, cow's milk allergy, hernia, intussusception, and signs of non-accidental injury. Support exhausted parents.",
 ask:["(Under 3 months) Has the temperature been 38 or more?","Is the baby feeding and gaining weight?","Any green vomiting, or blood in the stool?","Any bruises or injuries?","How are you coping? Have you ever felt you might hurt the baby?"],
 cues:["Exhausted parent","First baby","Postnatal low mood","Isolated","Partner absent"],
 ice:{i:["You said she cries every evening. What do you think it is?"],c:["You said you're at the end of your tether. Tell me more."],e:["Were you hoping for something to settle her?"],none:"Many parents worry they're doing something wrong. Has that crossed your mind?",imp:"How are you coping?"},
 dx:[
  {n:"Infantile colic",story:"Over 3 hours a day, 3 days a week, well, thriving, under 4 months.",yes:["Is she feeding and putting on weight?"],no:"Fever or not thriving?",check:"Reassure, support (Cry-sis), safe coping strategies."},
  {n:"Reflux or cow's milk protein allergy",story:"Vomiting, arching; eczema, blood in stools.",yes:["Does she vomit and arch during feeds?"],no:"Thriving?",check:"Feeding review; trial hydrolysed formula if CMPA."}],
 mnm:[
  {n:"Serious infection, intussusception, hernia or NAI",story:"Fever, lethargy; drawing up legs, redcurrant stool; groin lump; injuries.",atyp:"",ask:["Any fever or injuries?"],act:"Same-day; safeguarding."}],
 order:null,overlap:""});

V("baby-feeding",{
 think:"Most posseting is normal. Faltering growth (crossing 2 centile spaces) or projectile vomiting needs action. Look for pyloric stenosis, infection, cardiac or metabolic disease, and neglect.",
 ask:["Is the vomiting projectile, or green?","How many wet nappies a day?","Is the baby gaining weight?","Breathless or sweaty when feeding?"],
 cues:["Worried parent","Breastfeeding difficulties","Formula changes","Prematurity"],
 ice:{i:["You said he brings up after every feed. What do you think is going on?"],c:["Is anything particularly worrying you?"],e:["Were you hoping for a formula change?"],none:"",imp:""},
 dx:[
  {n:"Normal posseting or feeding technique",story:"Effortless small vomits, thriving.",yes:["Is he gaining weight well?"],no:"Crossing centiles?",check:"Reassure; feeding advice."},
  {n:"GORD, CMPA or tongue-tie",story:"Distress feeding; eczema, blood in stools; clicking.",yes:["Does he cry during feeds?"],no:"Normal growth?",check:"Feeding review; alginate trial; hydrolysed formula."}],
 mnm:[
  {n:"Pyloric stenosis, infection, cardiac disease or neglect",story:"Projectile vomiting at 2 to 8 weeks, hungry; breathless feeding; social concerns.",atyp:"",ask:["Is it projectile?"],act:"Same-day paediatrics."}],
 order:null,overlap:""});

V("newborn-jaundice",{
 think:"Jaundice in the first 24 hours is pathological. Prolonged jaundice (over 14 days term, 21 preterm) needs a screen including conjugated bilirubin. Pale stools mean biliary atresia: urgent.",
 ask:["When did the yellowing start?","Are the stools pale or chalky, and urine dark?","Is the baby feeding well and alert?","How old is the baby now?"],
 cues:["Breastfeeding worries","First baby","Early discharge"],
 ice:{i:["What do you think is causing it?"],c:["Is anything particular worrying you?"],e:["Were you hoping for a blood test?"],none:"",imp:""},
 dx:[
  {n:"Physiological or breast milk jaundice",story:"Day 2 to 3, well, feeding.",yes:["Did it start after day 1?"],no:"Within 24 hours?",check:"Bilirubin per NICE threshold chart."},
  {n:"Infection, dehydration or haemolysis",story:"Poor feeding, fever; blood group incompatibility.",yes:["Feeding poorly?"],no:"Well?",check:"Same-day bilirubin."}],
 mnm:[
  {n:"Biliary atresia or hypothyroidism",story:"Pale stools, dark urine, conjugated hyperbilirubinaemia.",atyp:"",ask:["Are the stools pale?"],act:"Urgent paediatric referral."}],
 order:null,overlap:""});

V("child-constipation",{
 think:"Usually idiopathic (withholding). Red flags: from birth, delayed meconium, neurological signs, abdominal distension, faltering growth, safeguarding concerns.",
 ask:["Did the baby pass meconium within 48 hours of birth?","Any leg weakness, abnormal walking, or a dimple or tuft on the lower back?","Is the tummy swollen, or growth poor?"],
 cues:["Potty training","Soiling","School toilets","Diet","Family stress"],
 ice:{i:["You said it started with potty training. What do you think is going on?"],c:["Is anything worrying you?"],e:["Were you hoping for medicine?"],none:"",imp:""},
 dx:[
  {n:"Idiopathic constipation",story:"Hard painful stools, withholding, soiling.",yes:["Does he hold on?"],no:"From birth?",check:"Macrogol disimpaction then maintenance for months; toileting routine."},
  {n:"Diet, fissure or hypothyroidism",story:"Low fibre; painful bleeding.",yes:["Does it bleed?"],no:"Normal growth?",check:"Diet; TFT if growth poor."}],
 mnm:[
  {n:"Hirschsprung's, spinal problem or abuse",story:"Delayed meconium; neuro signs; concerns.",atyp:"",ask:["Delayed meconium?"],act:"Refer."}],
 order:null,overlap:""});

V("enuresis",{
 think:"Primary nocturnal enuresis over 5 is common. New wetting after being dry, daytime symptoms, thirst or weight loss need investigation (UTI, diabetes, constipation, emotional causes, safeguarding).",
 ask:["Was your child ever dry at night?","Any daytime wetting or urgency?","Thirsty or losing weight?","Any constipation?","Anything changed at home or school?"],
 cues:["Sleepovers","Family history","Parental frustration","Recent stress"],
 ice:{i:["What do you think is causing it?"],c:["Is anything worrying you?"],e:["Were you hoping for an alarm or medicine?"],none:"",imp:""},
 dx:[
  {n:"Primary nocturnal enuresis",story:"Never dry at night, over 5, otherwise well.",yes:["Has she always wet at night?"],no:"Previously dry?",check:"Reassure, fluids, toileting; alarm first line; desmopressin for short-term."},
  {n:"Constipation, UTI or overactive bladder",story:"Hard stools; dysuria; daytime urgency.",yes:["Daytime wetting?"],no:"Normal urine?",check:"Urine dip; treat constipation."}],
 mnm:[
  {n:"Diabetes or safeguarding",story:"Thirst, weight loss, glucose; new onset with emotional change.",atyp:"",ask:["Thirsty?"],act:"Same-day glucose; safeguarding."}],
 order:null,overlap:""});

V("dev-delay",{
 think:"Correct for prematurity. Global or one domain? Regression is a red flag. Check hearing and vision. Late walking in a boy: check CK for Duchenne.",
 ask:["Has your child lost any skills?","Does she respond to sounds and her name?","Any concerns about vision?","(Boy, not walking at 18 months) Any difficulty getting up from the floor?"],
 cues:["Health visitor concern","Family history","Premature","Siblings ahead"],
 ice:{i:["What do you think is going on?"],c:["Is anything particular worrying you?"],e:["Were you hoping for a referral?"],none:"",imp:""},
 dx:[
  {n:"Normal variation or prematurity",story:"Slight delay in one domain, catching up.",yes:["Was she early?"],no:"Several domains?",check:"Review; health visitor."},
  {n:"Hearing loss, ASD or cerebral palsy",story:"Not responding; social difficulty; abnormal tone.",yes:["Does she respond to her name?"],no:"Normal?",check:"Audiology; community paediatrics."}],
 mnm:[
  {n:"Muscular dystrophy, metabolic or neglect",story:"Gowers' sign, raised CK; regression; neglect.",atyp:"",ask:["Lost skills?"],act:"Urgent paediatrics."}],
 order:null,overlap:""});

V("child-injury",{
 think:"Any bruise in a non-mobile baby needs same-day safeguarding referral. Look at the pattern, the story and development. Document carefully.",
 ask:["How did each injury happen, and who was there?","Is the child crawling or walking yet?","When did it happen, and why was there a delay?","Any previous injuries?"],
 cues:["Story changes","Delay","Parent stress","Domestic abuse","Previous concerns"],
 ice:{i:["Can you tell me how it happened?"],c:["Is anything worrying you at home?"],e:["I need to make sure she gets checked properly today. Is that okay?"],none:"",imp:""},
 dx:[
  {n:"Accidental injury consistent with development",story:"Mobile child, bony prominences, clear story.",yes:["Is she walking?"],no:"Non-mobile?",check:"Document; safety advice."},
  {n:"Medical cause",story:"Mongolian blue spots; bleeding disorder.",yes:["Present since birth?"],no:"Normal FBC and clotting?",check:"FBC, clotting via paediatrics."}],
 mnm:[
  {n:"Non-accidental injury",story:"Bruising in non-mobile baby; ears, neck, buttocks; patterned; inconsistent story.",atyp:"",ask:["Who was there?"],act:"Same-day safeguarding referral and paediatric assessment."}],
 order:null,overlap:""});

V("falls",{
 think:"Why did they fall? Mechanical (frailty, hazards), medicines, postural hypotension, vision, cognition, or a blackout (cardiac). Assess injury, bone health and future falls risk.",
 ask:["Did you black out, or have palpitations before?","Did you hit your head, and are you on blood thinners?","How long were you on the floor?","Any new tablets?","Any new weakness or confusion?"],
 cues:["Lives alone","Fear of falling","Family worried","Refuses help","Pets, stairs"],
 ice:{i:["What do you think made you fall?"],c:["You mentioned going into a home. Is that worrying you?"],e:["Were you hoping for help at home?"],none:"",imp:"How is it affecting your confidence?"},
 dx:[
  {n:"Mechanical fall with frailty",story:"Tripped, poor balance, hazards.",yes:["Did you trip?"],no:"Blackout?",check:"Falls clinic, strength and balance, home hazard assessment."},
  {n:"Medicines, postural hypotension, vision, UTI or delirium",story:"Sedatives, antihypertensives; postural drop.",yes:["Dizzy on standing?"],no:"Normal BP?",check:"Lying/standing BP; medication review; eyes."}],
 mnm:[
  {n:"Cardiac syncope, stroke, subdural or fracture",story:"No warning; new neurology; head injury on anticoagulant.",atyp:"",ask:["Did you black out?"],act:"ECG; CT if anticoagulated; same-day as needed."}],
 order:null,overlap:""});

V("delirium",{
 think:"Acute or fluctuating confusion is delirium until proven otherwise. Find the cause (infection, medicines, constipation, retention, dehydration, electrolytes, pain, hypoxia). Hypoactive delirium is easily missed.",
 ask:["(To carer) When did it start, and does it come and go?","Any fall or head injury?","New medicines?","When did they last pass urine and open bowels?","Any fever, cough, or burning urine?"],
 cues:["Family say 'not themselves'","Care home","Dementia","Recent hospital","Alcohol"],
 ice:{i:["(To family) You said she's been muddled since Tuesday. What do you think is going on?"],c:["Is anything particular worrying you?"],e:["Were you hoping she could stay at home?"],none:"",imp:""},
 dx:[
  {n:"Infection, constipation or retention",story:"UTI, chest; bowels; palpable bladder.",yes:["Any fever or urine symptoms?"],no:"No source?",check:"Observations, urine, bladder scan, bowels."},
  {n:"Medicines, dehydration or electrolytes",story:"Anticholinergics, opioids; low sodium, high calcium.",yes:["New tablets?"],no:"Normal bloods?",check:"Bloods; medication review."}],
 mnm:[
  {n:"Stroke, subdural, sepsis or hypoglycaemia",story:"Focal signs; fall on anticoagulant; NEWS2 high.",atyp:"",ask:["Any fall?"],act:"Same-day admission if unwell or no safe home plan."}],
 order:null,overlap:""});

V("decline",{
 think:"Gradual decline in an older person: frailty, depression, dementia, medicines, carer breakdown. Look for cancer (weight loss, anaemia, raised calcium), heart failure, infection and abuse.",
 ask:["Have you lost weight?","How has your mood been?","Any new memory problems?","Who helps you, and are they coping?","Any falls or injuries?"],
 cues:["Lives alone","Carer stress","Family worried","Refusing help","Bereavement"],
 ice:{i:["What do you think has changed?"],c:["Is anything worrying you about managing at home?"],e:["What help would you like?"],none:"",imp:"What can't you do now?"},
 dx:[
  {n:"Frailty",story:"Slowing, falls, low activity.",yes:["Slower over months?"],no:"Sudden?",check:"Comprehensive geriatric assessment; social care."},
  {n:"Depression, dementia, medicines or carer breakdown",story:"Low mood, memory, polypharmacy, carer unwell.",yes:["Low mood?"],no:"Normal?",check:"PHQ-9, cognition, medication review, carer assessment."}],
 mnm:[
  {n:"Cancer, heart failure, infection or abuse",story:"Weight loss, abnormal bloods; unexplained injuries.",atyp:"",ask:["Weight loss?"],act:"Investigate; safeguarding."}],
 order:null,overlap:""});

V("eol-symptoms",{
 think:"Anticipate symptoms: pain, breathlessness, nausea, agitation, secretions. Prescribe anticipatory medicines. Look for reversible causes and oncological emergencies. Support carers.",
 ask:["Is the pain controlled?","Any agitation, confusion or twitching (opioid toxicity)?","Is the bladder full or bowels blocked?","(Cancer) Any back pain with leg weakness, facial swelling, or thirst and confusion?","How are the family coping?"],
 cues:["Family distress","Wishes about place of death","DNACPR","Spiritual concerns"],
 ice:{i:["(To family) What do you think is happening?"],c:["What's worrying you most?"],e:["What's most important to him now?"],none:"",imp:""},
 dx:[
  {n:"Expected dying",story:"Bed-bound, not eating, reduced consciousness.",yes:["Sleeping most of the day?"],no:"Sudden change?",check:"Anticipatory: morphine (pain, breathlessness), midazolam (agitation), levomepromazine or haloperidol (nausea), glycopyrronium or hyoscine butylbromide (secretions)."},
  {n:"Reversible problem",story:"Constipation, retention, infection, opioid toxicity.",yes:["Agitated with a full bladder?"],no:"No cause?",check:"Treat cause."}],
 mnm:[
  {n:"Oncological emergency",story:"Cord compression, SVCO, hypercalcaemia.",atyp:"",ask:["Back pain with weakness?"],act:"Discuss with oncology/palliative; admit if appropriate to goals."}],
 order:null,overlap:""});

V("groin-axilla-lump",{
 think:"Groin: hernia (inguinal or femoral) or lymph node. Axilla: lymph node, cyst, or breast cancer. Hard, fixed, enlarging nodes or B symptoms: refer urgently.",
 ask:["Is the lump painful and can it be pushed back in?","Have you lost weight or had night sweats?","(Axilla) Any breast lump?","How long has it been there, and is it growing?"],
 cues:["Heavy lifting","Found it shaving","Fear of cancer","Recent infection"],
 ice:{i:["What do you think the lump is?"],c:["Is anything worrying you about it?"],e:["Were you hoping for a scan?"],none:"",imp:""},
 dx:[
  {n:"Reactive lymph node, cyst or lipoma",story:"Tender, small, recent infection; smooth mobile.",yes:["Was there a cut or infection nearby?"],no:"Hard, fixed?",check:"Review in 2 to 6 weeks."},
  {n:"Inguinal or femoral hernia",story:"Cough impulse, reducible; femoral below and lateral to pubic tubercle.",yes:["Does it go back when you lie down?"],no:"Irreducible?",check:"Inguinal: routine surgery referral. Femoral: urgent."}],
 mnm:[
  {n:"Lymphoma, metastatic cancer or strangulated hernia",story:"Painless rubbery nodes, B symptoms; breast lump; painful irreducible hernia.",atyp:"",ask:["Is it painful and stuck out?"],act:"Strangulation: same-day. Axillary lump 30+: suspected cancer pathway; lymphadenopathy: consider."}],
 order:null,overlap:""});
