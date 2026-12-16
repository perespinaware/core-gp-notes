/* Road to GP · symptom library, new layout (agreed 16 Dec 2026).
   For each presentation:
   think  – when you hear it, what to think
   ask    – red flags, as plain-English questions to ask first
   cues   – cues to listen for; ice – reflect-then-ask phrases (i ideas, c concerns, e expectations), none (no cue), imp (impact)
   dx     – likely differentials, most likely first: n name, story (typical positive history), yes (2 questions), no (1 question), check
   mnm    – must not miss: n, story, atyp (can present atypically in…), ask, act (what to do)
   order  – question order, only where it matters; overlap – where questions don't separate cleanly
   Written from NICE CKS / NICE guidelines at the time of writing, for revision: check current guidance. */
const SYMV2={};
function V(id,o){SYMV2[id]=o}

V("chest-pain",{
 think:"Is it the heart, a clot in the lung, or the chest wall? First decide whether it's happening now or came on at rest: that alone decides whether this is a 999 call.",
 ask:["Is the pain there right now? Did it start while you were resting?","Does it spread to your arm, jaw, neck or back?","Have you felt sweaty, sick, faint or very short of breath with it?","Have you coughed up blood, or had a swollen, painful leg?","Did it feel like tearing, going straight through to your back?"],
 cues:["A parent or sibling with heart trouble","“It's probably nothing, but…”","Pain that came on with stress or exercise","A partner who made them come","Someone they know who recently had a heart attack"],
 ice:{i:["You said it came on after the gym. Have you had any thoughts yourself about what's causing it?","You mentioned it's “probably nothing”. What made you decide to come in today?"],
  c:["You mentioned your dad had a heart attack. I wonder if that's been on your mind with this pain?","You said your wife made you come. Is she worried about something in particular? Are you?"],
  e:["You said you just want to be sure. What would help you feel sure today?","Was there anything you were hoping I'd check or arrange?"],
  none:"Some people with chest pain worry about their heart. Has that crossed your mind?",
  imp:"You mentioned you've stopped going to the gym. How is this affecting things at work and at home?"},
 dx:[
  {n:"Chest wall (musculoskeletal) pain",story:"Any age, often after lifting, a fall or a coughing bout. Sharp pain in one spot they can point to with a finger, worse on twisting, pressing or deep breathing. Otherwise well.",
   yes:["Does pressing on the spot make it hurt more?","Does twisting or moving your arm set it off?"],no:"Does it come on when you walk and go when you stop?",check:"Pressing reproduces the exact pain. Normal observations. Simple analgesia, e.g. ibuprofen or paracetamol."},
  {n:"Reflux (GORD)",story:"Burning behind the breastbone rising towards the throat, worse after big or late meals, lying flat or bending. Sour taste, belching. Often overweight, smoker, alcohol or NSAIDs.",
   yes:["Is it a burning feeling that rises up behind your breastbone?","Is it worse after meals or lying flat? Any sour taste in your mouth?"],no:"Does it come on with exertion and ease with rest?",check:"Settles on a PPI, e.g. omeprazole 20 mg daily for 4 weeks. Over 55 with weight loss or difficulty swallowing: suspected cancer pathway."},
  {n:"Anxiety or panic",story:"Younger adult, at a time of stress. Sudden fear, racing heart, tingling fingers or around the mouth, feeling they can't get a breath in, lasting minutes. Normal examination.",
   yes:["When it happens, does your heart race and do your fingers or lips tingle?","Did it come on when you were stressed or worried?"],no:"Has it ever woken you up, or come on with exercise?",check:"Normal observations and ECG. GAD-7. Only after physical causes are reasonably excluded."},
  {n:"Stable angina",story:"Over 50, smoker, diabetes, high blood pressure or cholesterol, family history. A tight, heavy band across the chest on walking uphill, in the cold or after a meal, sometimes into the arm or jaw. Settles within 5 minutes of rest or GTN.",
   yes:["Does it come on with exertion and ease within a few minutes of resting?","Has anyone in your family had heart trouble young?"],no:"Is it sharp, and only there when you press on it?",check:"ECG. Refer to the rapid access chest pain clinic. Start aspirin 75 mg if no contraindication, and GTN spray."}],
 mnm:[
  {n:"Heart attack (acute coronary syndrome)",story:"Crushing or heavy central pain at rest or lasting over 15 minutes, sweaty, sick, breathless, sometimes spreading to arm or jaw. Or angina that is getting worse over days.",
   atyp:"Older people, women and people with diabetes: breathlessness, nausea, tiredness or indigestion, sometimes with little or no pain.",ask:["Did it start at rest, or has it lasted more than 15 minutes?","Has it been getting worse or more frequent over the last few days?"],
   act:"Pain now or within the last 12 hours with an abnormal ECG: 999. Aspirin 300 mg unless allergic. Pain 12 to 72 hours ago and now settled: same-day assessment."},
  {n:"Blood clot in the lung (PE)",story:"Sudden breathlessness and sharp pain on breathing in, sometimes coughing blood or a fast pulse. Recent surgery, long journey, immobility, pregnancy, the pill or HRT, cancer, previous clot.",
   atyp:"Breathlessness or a fast pulse alone, or a faint, with no chest pain.",ask:["Did you become short of breath suddenly?","Any recent operation, long journey, the pill or HRT, pregnancy, or cancer?"],
   act:"Wells score: PE likely or unwell: same-day emergency assessment. Consider PERC rule if low clinical probability."},
  {n:"Aortic dissection or pneumothorax",story:"Dissection: sudden tearing pain going through to the back, often with high blood pressure. Pneumothorax: sudden one-sided sharp pain and breathlessness in a tall thin young man or someone with lung disease.",
   atyp:"Dissection can cause a faint, stroke symptoms or a cold leg.",ask:["Did the pain tear through to your back?","Did one side of your chest hurt suddenly with breathlessness?"],act:"999."}],
 order:["Open question","Is it happening now, and did it start at rest?","Where is it, and what's it like?","What brings it on or eases it: exertion, pressing, meals, breathing?","Anything with it: breathlessness, sweating, palpitations, cough?","Risk factors and family history","ICE"],
 overlap:"Pain on breathing in fits both chest wall pain and a clot. The difference is sudden breathlessness and clot risk factors. Burning after meals can be angina in someone at risk: ask whether it also comes with exertion."});

V("headache",{
 think:"Most headaches in GP are tension-type, migraine or medication overuse. Your job is to find the few that are secondary: sudden onset, fever and neck stiffness, raised pressure, or giant cell arteritis in the over-50s.",
 ask:["Did it come on suddenly, reaching its worst within a minute or so?","Have you had a fever, a stiff neck or a rash?","Is it worse lying down, first thing in the morning, or when you cough or strain? Have you been sick with it?","Any weakness, numbness, change in your speech or vision, or confusion?","(Over 50) Is your scalp tender when you brush your hair? Does your jaw ache when you chew?","Does anyone else at home get headaches, and is it better when you're away from home? (carbon monoxide)"],
 cues:["“It's the worst I've ever had”","Someone they know with a brain tumour or stroke","Stress at work or home, poor sleep","Taking painkillers most days","On the combined pill, or pregnant"],
 ice:{i:["You said they've been going on for weeks. Have you had any thoughts about what might be behind them?","You mentioned work's been stressful. Do you think that's connected?"],
  c:["You mentioned your friend's brain tumour. I wonder if that's been on your mind with these headaches?","You said this is the worst you've had. What's worrying you most about it?"],
  e:["You said you've tried everything from the chemist. What were you hoping we could do today?","Had you been thinking about a scan at all?"],
  none:"A lot of people with headaches worry about something serious, like a tumour. Has that crossed your mind?",
  imp:"You mentioned missing work. How are the headaches affecting your day-to-day life?"},
 dx:[
  {n:"Tension-type headache",story:"Adult, often stressed or sleeping badly. A tight band or pressure on both sides, building through the day, no sickness, can carry on with normal activities.",
   yes:["Does it feel like a tight band or pressure around your head?","Can you carry on with what you're doing when you have it?"],no:"Do you feel sick, or need to lie down in a dark room?",check:"Normal neurological examination and fundi. Headache diary. Paracetamol or ibuprofen on fewer than 10 days a month; acupuncture for frequent episodes."},
  {n:"Migraine",story:"Often a young woman with a family history. Attacks of one-sided throbbing pain lasting 4 to 72 hours with nausea and light and noise sensitivity. Sometimes zigzag lines or tingling for up to an hour before. Triggers: periods, missed meals, poor sleep.",
   yes:["When it comes, do you need to lie down in a dark, quiet room?","Do you see zigzag lines or flashing lights before it starts?"],no:"Is it there all day, every day, rather than in attacks?",check:"Normal examination between attacks. Acute: ibuprofen or aspirin plus a triptan (e.g. sumatriptan 50 mg) and antiemetic. Prevention: propranolol or amitriptyline. Aura: stop the combined pill."},
  {n:"Medication-overuse headache",story:"Someone with migraine or tension headaches taking simple painkillers on 15 or more days a month, or triptans or codeine on 10 or more, for over 3 months. Daily headache, worse on waking, eased briefly by tablets.",
   yes:["On how many days a month do you take painkillers?","Does it come back when the tablets wear off?"],no:"Do you only take painkillers a few days a month?",check:"Diary. Stop the overused drug abruptly (opioids: withdraw gradually); expect worse headaches for 1 to 2 weeks. Review at 4 to 8 weeks."},
  {n:"Cluster headache",story:"Usually a man, often a smoker. Excruciating pain around one eye lasting 15 minutes to 3 hours, with a red watering eye and blocked nostril on that side, restless, often at the same time each night for weeks.",
   yes:["Is the pain around one eye, so bad you can't keep still?","Does that eye water or your nose block on the same side?"],no:"Do you want to lie still in a dark room?",check:"Acute: subcutaneous or nasal sumatriptan and 100% oxygen (home oxygen order). Refer to neurology for prevention (verapamil)."}],
 mnm:[
  {n:"Subarachnoid haemorrhage",story:"Sudden, severe “thunderclap” headache peaking within a minute, often on exertion or during sex. May vomit, collapse or have a stiff neck.",
   atyp:"A milder warning headache days before (sentinel bleed); neck pain only.",ask:["Did it come on like being hit on the back of the head?","Did it reach its worst within a minute?"],act:"999 for same-day emergency CT."},
  {n:"Meningitis or encephalitis",story:"Fever, headache, neck stiffness, light sensitivity, vomiting, confusion, sometimes a non-blanching rash.",
   atyp:"Older people: confusion with little fever or neck stiffness.",ask:["Have you had a fever, a stiff neck or a rash?","Has anyone noticed you being confused?"],
   act:"999. Suspected meningococcal disease (non-blanching rash) and transfer delayed: IM or IV benzylpenicillin, adult 1.2 g, without delaying transfer."},
  {n:"Giant cell arteritis",story:"Over 50. New headache, usually temporal, scalp tenderness, jaw pain on chewing, sometimes visual disturbance, tiredness, aching shoulders.",
   atyp:"Fatigue, weight loss, fever or PMR symptoms with little headache.",ask:["Is your scalp sore when you brush your hair?","Does your jaw ache when you chew, and ease when you stop?"],
   act:"Same-day ESR or CRP and urgent specialist referral. Start prednisolone 40 to 60 mg today. Any visual symptoms: same-day ophthalmology."},
  {n:"Raised intracranial pressure (tumour, IIH, subdural)",story:"Progressive headache worse lying down, in the morning or on coughing, with vomiting, new neurological signs, seizures, confusion or personality change. IIH: overweight young woman with visual blurring on standing.",
   atyp:"Older person on anticoagulants after a minor fall: drowsiness or confusion (subdural).",ask:["Is it worse when you lie down, or first thing in the morning?","Does coughing or bending make it worse?"],act:"Examine fundi and neurology. Papilloedema or neurological signs: same-day assessment."}],
 order:["Open question","How did it start: suddenly, or building up? Is this new for you?","Red flags","Pattern: attacks or daily? Where is it, what's it like?","Anything with it: sickness, light, zigzag lines?","Painkillers: which and on how many days a month?","Triggers, contraception, pregnancy","ICE and impact"],
 overlap:"Tension-type headache and medication overuse often occur together: ask about painkiller days in every frequent headache."});

V("sore-throat",{
 think:"Almost all are viral and settle within a week. Use FeverPAIN to decide about antibiotics, and look for the few that are dangerous: airway trouble, quinsy, or agranulocytosis from a medicine.",
 ask:["Can you swallow your own saliva? Are you drooling?","Any trouble breathing, noisy breathing, or a muffled voice, like talking with a hot potato in your mouth?","Can you open your mouth fully?","Are you on carbimazole, methotrexate, sulfasalazine or clozapine, or having chemotherapy?","Has it lasted more than 3 weeks? Any hoarse voice or lump in your neck?"],
 cues:["Exams or a big event coming up","“I always need antibiotics for this”","Childcare or work pressure","Recurrent tonsillitis, wanting them out","A new partner, or very tired for a week (glandular fever)"],
 ice:{i:["You said this happens every winter. What do you think usually helps it clear?","You mentioned your throat looks really bad. What did you think it might be?"],
  c:["You mentioned your exams next week. Is that part of what's worrying you?","You said it's never been this painful. Is something in particular worrying you?"],
  e:["You mentioned antibiotics usually sort it. Were you hoping for some today?","What would make the biggest difference for you this week?"],
  none:"Some people come in hoping for antibiotics, others worried it's something more serious. Where are you with it?",
  imp:"You said you've had to take time off. How is it affecting you?"},
 dx:[
  {n:"Viral pharyngitis",story:"Cold symptoms: runny nose, cough, hoarse voice, mild fever. Sore throat building over a day or two.",
   yes:["Have you also got a runny nose or a cough?","Is your voice a bit hoarse?"],no:"Are there white spots on your tonsils, with no cough or cold?",check:"FeverPAIN 0 to 1: no antibiotic. Paracetamol or ibuprofen, fluids. Usually settles within a week."},
  {n:"Bacterial tonsillitis (strep)",story:"Sudden sore throat with a high temperature, no cough or cold, pus on the tonsils, tender glands at the front of the neck, seen within 3 days of onset.",
   yes:["Did it come on quickly with a high temperature?","Have you got no cough or cold with it?"],no:"Have you got a cough and a runny nose?",check:"FeverPAIN 4 to 5: immediate or back-up antibiotic. 2 to 3: consider back-up. Phenoxymethylpenicillin 500 mg four times a day for 5 to 10 days; clarithromycin if penicillin allergic."},
  {n:"Glandular fever (EBV)",story:"Teenager or young adult. Sore throat for a week or more, exhausted, swollen glands including the back of the neck, sometimes a tender spleen. Rash if given amoxicillin.",
   yes:["Have you been unusually tired for a week or more?","Are the glands at the back of your neck swollen?"],no:"Has it only been a day or two?",check:"Monospot or EBV serology after the first week. Avoid contact sport for about 4 weeks (spleen). Avoid amoxicillin."}],
 mnm:[
  {n:"Quinsy (peritonsillar abscess)",story:"Worsening one-sided throat pain a few days into tonsillitis, can't open the mouth fully, muffled “hot potato” voice, drooling, uvula pushed to the other side.",
   atyp:"",ask:["Is it much worse on one side?","Can you open your mouth fully?"],act:"Same-day ENT."},
  {n:"Epiglottitis or airway obstruction",story:"Rapidly worsening severe sore throat, drooling, stridor, sitting forward, can't swallow.",
   atyp:"In adults the throat may look nearly normal despite severe pain.",ask:["Are you finding it hard to breathe or swallow your saliva?"],act:"999. Don't examine the throat of a child with suspected epiglottitis."},
  {n:"Agranulocytosis (drug-induced)",story:"Sore throat, fever or mouth ulcers in someone on carbimazole, clozapine, methotrexate, sulfasalazine or chemotherapy.",
   atyp:"Mild symptoms only, looking like a cold.",ask:["Are you on any of these medicines?"],act:"Same-day FBC; stop the drug pending result. Fever on chemotherapy: treat as neutropenic sepsis, same-day admission."},
  {n:"Head and neck cancer",story:"Sore throat or hoarseness over 3 weeks, one-sided, ear pain, neck lump, in a smoker or heavy drinker.",
   atyp:"Persistent one-sided earache with a normal ear.",ask:["Has it lasted over 3 weeks? Any lump in your neck?"],act:"Suspected cancer pathway (NG12)."}],
 order:null,
 overlap:"White spots on the tonsils don't always mean bacteria: glandular fever looks the same. Ask about tiredness for over a week and glands at the back of the neck."});

V("low-mood",{
 think:"Is this depression, and how severe? Or is it something that looks like it: grief, adjustment, alcohol, thyroid, or bipolar disorder? Always ask about suicide, directly. Asking does not put the idea in someone's head.",
 ask:["Sometimes when people feel this low they have thoughts of ending their life. Have you had thoughts like that?","Have you made any plans, or done anything to act on them?","Have you felt like harming yourself, or anyone else?","Have you ever had times when you felt the opposite: really high, full of energy, hardly needing sleep?","Have you seen or heard things that other people couldn't?","How much have you been drinking, or using anything else to cope?","Is there anyone at home who depends on you, or anyone who is hurting you?"],
 cues:["“I'm just tired”","Tearfulness, flat voice, poor eye contact","Recent loss: bereavement, job, relationship, money worries","“I should be able to cope”","“I don't want to be on tablets”","Family or friends worried about them"],
 ice:{i:["You said you've been tired for months. Have you wondered yourself whether your mood might be part of it?","You mentioned things have been hard since the job went. How do you make sense of how you're feeling?"],
  c:["You said you don't want to end up like your mum. Can you tell me more about what worries you?","You mentioned you don't want tablets. What's worrying you about them?"],
  e:["You said you need to get back to work. What would help most with that?","Were you hoping for something in particular today: talking therapy, tablets, or someone to talk things through with?"],
  none:"Some people worry that feeling like this means they're weak, or that they'll end up on tablets for life. Have you had any worries like that?",
  imp:"You said you've stopped going out. How is this affecting work, home and the people around you?"},
 dx:[
  {n:"Depression",story:"Two weeks or more of low mood or loss of interest most days, with poor sleep (often early waking), appetite change, tiredness, poor concentration, guilt or worthlessness.",
   yes:["Over the last couple of weeks, have you felt down or hopeless most days?","Have you lost interest or pleasure in things you used to enjoy?"],no:"Are there still things you look forward to and enjoy?",check:"PHQ-9 for severity. Less severe: guided self-help, group CBT or exercise. More severe: CBT plus an SSRI, e.g. sertraline 50 mg. Review in 2 weeks, or 1 week if under 25 or at risk."},
  {n:"Grief, adjustment or stress reaction",story:"Low mood clearly linked to a recent event (bereavement, break-up, job loss), still able to enjoy some things, gradually improving over weeks.",
   yes:["Did this start after something happened?","Are there times when you still feel like yourself?"],no:"Has it gone on for months with no good days at all?",check:"Support and watchful waiting; review in 2 to 4 weeks. Bereavement or debt advice services."},
  {n:"Physical, drug or alcohol cause",story:"Tiredness, weight gain and feeling cold (thyroid). Drinking more. New medicine (isotretinoin, steroids, finasteride). Recent baby. Hot flushes and irregular periods (perimenopause).",
   yes:["How much do you drink in a typical week?","Have you started any new medicines, or had a baby recently?"],no:"Have bloods and medicines been checked recently and been normal?",check:"TFT, FBC, ferritin, HbA1c. AUDIT-C. Medication review."}],
 mnm:[
  {n:"Suicide risk",story:"Hopelessness, plans, previous attempts, older men, living alone, recent loss, alcohol, chronic pain, access to means.",
   atyp:"Physical complaints only, or seeming unexpectedly calm after deciding.",ask:["Have you thought about how you would do it?","What has stopped you so far?"],
   act:"Plan or intent: same-day crisis team. Safety plan, reduce access to means, small prescriptions, involve family if they agree."},
  {n:"Bipolar disorder",story:"Past episodes of high or irritable mood, little sleep, overspending, risky behaviour; family history of bipolar disorder.",
   atyp:"Often first presents with depression.",ask:["Have you had times when you felt really high or wired for days at a time?"],act:"Don't start an antidepressant alone. Refer to mental health services."},
  {n:"Psychotic depression or postnatal psychosis",story:"Severe depression with delusions (guilt, ruin) or hallucinations; or rapid onset of confusion and strange beliefs within weeks of giving birth.",
   atyp:"",ask:["Have you heard voices or had thoughts that others found strange?"],act:"Same-day crisis or perinatal mental health team."}],
 order:["Open question","Mood and enjoyment","How long, and what started it","Sleep, appetite, energy, concentration","Suicide and self-harm, directly","Past highs","Alcohol and drugs","Support, work, dependants","ICE and impact"],
 overlap:"Grief and depression overlap. In grief, sadness comes in waves linked to the loss and self-esteem is preserved; in depression, low mood is constant and there is worthlessness or guilt."});

V("breathless",{
 think:"Is it the lungs (asthma, COPD, infection, clot) or the heart (failure, arrhythmia)? Or anaemia or anxiety? First check how breathless they are now: speaking in sentences, sats, rate.",
 ask:["Are you short of breath right now, sitting still?","Did it come on suddenly, or over days or weeks?","Any chest pain, especially sharp on breathing in, or coughing up blood?","Do you wake at night gasping, or need more pillows to sleep?","Have your ankles been swelling?","Any recent operation, long journey, the pill or HRT, or cancer?"],
 cues:["“I'm just unfit”","Stopped doing something they enjoy","A smoker who “knows what you'll say”","Someone they know with lung cancer or a clot","Recent COVID or chest infection"],
 ice:{i:["You said you put it down to being unfit. Is that what you think it is?","You mentioned it started after that chest infection. What do you think has been going on?"],
  c:["You said you've smoked for years. Has anything been worrying you about your lungs?","You mentioned your brother's lung cancer. I wonder if that's been on your mind?"],
  e:["What were you hoping we could find out today?","You mentioned an inhaler that hasn't helped. What were you hoping we'd try?"],
  none:"Some people who get breathless worry about their heart or lungs. Has anything like that crossed your mind?",
  imp:"You said you've stopped walking the dog. What else has it stopped you doing?"},
 dx:[
  {n:"Asthma",story:"Any age, often atopic (eczema, hay fever). Wheeze, cough and tight chest that come and go, worse at night, with exercise, colds or allergens. Normal between episodes.",
   yes:["Does it come and go, and is it worse at night or with exercise?","Do you wheeze, and have you had eczema or hay fever?"],no:"Is it there all the time, getting steadily worse over years?",check:"Peak flow variability, FeNO, spirometry with reversibility. Treatment: ICS-formoterol as needed (e.g. budesonide-formoterol) per BTS/NICE/SIGN."},
  {n:"COPD",story:"Over 35, smoker or ex-smoker. Gradually worsening breathlessness on exertion over years, daily cough with sputum, winter chest infections.",
   yes:["Have you smoked, and for how long?","Do you cough up phlegm most mornings?"],no:"Did it start before you were 35, and does it vary a lot day to day?",check:"Spirometry: FEV1/FVC under 0.7 after bronchodilator. MRC dyspnoea score. Stop smoking, SABA, then LAMA plus LABA."},
  {n:"Heart failure",story:"Older, with previous heart attack, high blood pressure, AF or valve disease. Breathless on exertion and lying flat, waking breathless at night, swollen ankles, tiredness.",
   yes:["Do you get more breathless lying flat, or wake up gasping?","Have your ankles been swelling?"],no:"Is it only with colds, with normal ankles?",check:"NT-proBNP: over 2000 ng/L refer within 2 weeks; 400 to 2000 within 6 weeks. ECG."},
  {n:"Anaemia or anxiety",story:"Anaemia: tired, pale, heavy periods or GI symptoms. Anxiety: feeling they can't get a satisfying breath in, sighing, tingling, at rest, normal sats.",
   yes:["Have you been very tired, or had heavy periods or black stools?","Do you feel you can't get a deep enough breath in, even at rest?"],no:"Do you get breathless walking up a hill but fine at rest?",check:"FBC, ferritin. Normal sats and peak flow for anxiety; GAD-7."}],
 mnm:[
  {n:"Pulmonary embolism",story:"Sudden breathlessness, pleuritic pain, sometimes haemoptysis or a fast pulse, with risk factors.",atyp:"Breathlessness alone, a faint, or a fast pulse.",ask:["Did it come on suddenly?","Any recent surgery, long journey, the pill or HRT, pregnancy or cancer?"],act:"Wells score; PE likely: same-day emergency assessment."},
  {n:"Acute severe asthma or exacerbation",story:"Can't finish sentences, peak flow under 50%, rate 25 or more, pulse 110 or more.",atyp:"Silent chest, exhaustion, low sats (life-threatening).",ask:["Can you speak in full sentences?"],act:"Salbutamol via spacer, prednisolone 40 to 50 mg. Life-threatening signs: 999."},
  {n:"Pneumonia with sepsis, or lung cancer",story:"Fever, productive cough, focal crackles, confusion. Or: smoker over 40 with persistent cough, weight loss, haemoptysis.",atyp:"Older people: confusion without fever.",ask:["Any fever, or coughing up blood, or weight loss?"],act:"CRB-65 for pneumonia. Unexplained haemoptysis over 40: suspected cancer pathway; urgent chest X-ray."}],
 order:null,
 overlap:"Wheeze isn't only asthma: heart failure can wheeze too (cardiac asthma). Ask about lying flat, night waking and ankle swelling."});

V("cough",{
 think:"How long? Under 3 weeks is usually a viral infection. Over 8 weeks, think asthma, reflux, postnasal drip, ACE inhibitor, then lung cancer or TB. In smokers over 40, a persistent cough needs a chest X-ray.",
 ask:["Have you coughed up any blood?","Have you lost weight without trying, or had night sweats?","Are you short of breath, or have you had chest pain?","How long has it been going on?","(Over 40) Do you smoke, or have you smoked?","Have you been in contact with TB, or lived in a country where TB is common?"],
 cues:["“It won't go away”","Can't sleep, partner disturbed","A smoker worried about cancer","Off work, wanting antibiotics","A family member who had TB or lung cancer"],
 ice:{i:["You said it's been weeks now. What do you think is keeping it going?","You mentioned it started with a cold. Have you had any thoughts about why it's hung on?"],
  c:["You mentioned you've smoked for 30 years. Has anything been worrying you about your chest?","You said your uncle had TB. Is that something on your mind?"],
  e:["You said the last antibiotics helped. Were you hoping for some today?","What would help you most: sleeping better, getting back to work, or knowing what it is?"],
  none:"Some people come in worried a cough might be something serious, others just want it gone. Where are you with it?",
  imp:"You said it keeps you up at night. How is it affecting you and the people you live with?"},
 dx:[
  {n:"Viral upper respiratory infection or acute bronchitis",story:"Under 3 weeks, started with a cold or sore throat, maybe mild fever, chest otherwise clear.",
   yes:["Did it start with a cold or sore throat?","Is it slowly getting better?"],no:"Has it lasted more than 3 weeks?",check:"Clear chest, normal observations. No antibiotic; honey (over 1 year), fluids. Usually settles in 3 weeks."},
  {n:"Asthma, reflux or postnasal drip",story:"Chronic dry cough: worse at night or with exercise (asthma); with heartburn or after meals (reflux); with blocked nose and throat clearing (postnasal drip).",
   yes:["Is it worse at night or with exercise?","Do you get heartburn, or feel mucus dripping down the back of your throat?"],no:"Have you coughed up blood or lost weight?",check:"Peak flow diary or FeNO. Trial of PPI or nasal steroid. Check medicines."},
  {n:"ACE inhibitor cough",story:"Dry tickly cough starting weeks to months after ramipril, lisinopril or perindopril.",
   yes:["Are you taking ramipril, lisinopril or a similar tablet?","Did the cough start after you began it?"],no:"Did the cough start before the tablet?",check:"Switch to an ARB, e.g. losartan; cough settles within about 4 weeks."},
  {n:"Pneumonia",story:"Fever, productive cough, breathlessness, pleuritic pain, focal crackles.",
   yes:["Have you had a high temperature and been coughing up coloured phlegm?","Does it hurt on one side when you breathe in?"],no:"Is your chest clear and are you otherwise well?",check:"CRB-65: 0 home with amoxicillin 500 mg three times a day for 5 days; 1 to 2 consider hospital; 3 to 4 urgent admission."}],
 mnm:[
  {n:"Lung cancer",story:"Smoker or ex-smoker over 40 with a persistent or changed cough, haemoptysis, weight loss, hoarseness, or recurrent chest infections.",atyp:"Never-smokers, especially women; only fatigue or shoulder pain.",ask:["Has the cough changed recently, or have you coughed up blood?","Have you lost weight without trying?"],act:"Chest X-ray within 2 weeks (NG12). Haemoptysis over 40: suspected cancer pathway."},
  {n:"Tuberculosis",story:"Cough over 3 weeks, night sweats, weight loss, fever; from or travelled to a high-prevalence country, homeless, HIV, prison, contact.",atyp:"Older people or the immunosuppressed with few symptoms.",ask:["Have you had night sweats or lost weight?","Have you been in contact with TB?"],act:"Chest X-ray, sputum for AFB. Refer to TB service."},
  {n:"Heart failure, PE, inhaled foreign body",story:"Breathless on lying flat with swollen ankles; sudden breathless with pleuritic pain; sudden cough after choking (children).",atyp:"",ask:["Do you get breathless lying flat?","(Child) Did it start suddenly after choking on something?"],act:"NT-proBNP; Wells score; foreign body: same-day referral."}],
 order:null,
 overlap:"Chronic cough often has more than one cause (asthma plus reflux plus postnasal drip). Treat the most likely and review."});

V("palpitations",{
 think:"Is the heartbeat fast and regular, fast and irregular, or just extra beats? Most are ectopics or anxiety. Look for AF (stroke risk) and dangerous arrhythmias: palpitations with fainting, chest pain, on exertion, or family sudden death.",
 ask:["Have you fainted or nearly fainted with them?","Do they come on when you're exercising?","Have you had chest pain or breathlessness with them?","Has anyone in your family died suddenly or young, under 40?","Do you know of any heart problem yourself?"],
 cues:["Lying awake noticing their heart","Lots of coffee, energy drinks or alcohol","Stress or a recent loss","A relative with a pacemaker or sudden death","Pregnancy or menopause"],
 ice:{i:["You said you notice them at night when it's quiet. What do you think is going on?","You mentioned a lot of coffee at work. Do you think that's connected?"],
  c:["You mentioned your uncle died suddenly. Is that on your mind with these?","You said it frightens you when it happens. What do you worry it might be?"],
  e:["Were you hoping for a heart tracing today?","What would help you feel reassured?"],
  none:"Many people worry that palpitations mean something's wrong with their heart. Has that been on your mind?",
  imp:"You said you've stopped running. What else has it changed for you?"},
 dx:[
  {n:"Ectopic beats",story:"A thump, a missed beat or a flutter, at rest or lying down, worse with caffeine, alcohol, tiredness or stress. Otherwise well.",
   yes:["Does it feel like a missed beat or a thump, then normal?","Is it worse when you're resting or lying in bed?"],no:"Does your heart race fast for minutes at a time?",check:"ECG and bloods (TFT, FBC, U&E) normal. Reduce caffeine and alcohol. Reassure."},
  {n:"Anxiety or panic",story:"Fast regular heartbeat with fear, breathlessness, tingling, at times of stress, building and settling over minutes.",
   yes:["Do you feel frightened or on edge when it happens?","Do your fingers or lips tingle?"],no:"Does it start and stop suddenly, like a switch?",check:"Normal ECG. GAD-7."},
  {n:"Atrial fibrillation",story:"Older, high blood pressure, heart disease, alcohol, thyroid. Irregular fast heartbeat, breathless, tired; sometimes no symptoms.",
   yes:["Is the heartbeat irregular, all over the place?","Do you feel breathless or tired with it?"],no:"Is your pulse completely regular during an episode?",check:"Irregular pulse: ECG. CHA2DS2-VASc for anticoagulation (e.g. apixaban); rate control with a beta-blocker, e.g. bisoprolol."},
  {n:"SVT",story:"Younger adult. Sudden fast regular racing heart starting and stopping like a switch, lasting minutes to hours, sometimes stopped by straining or cold water.",
   yes:["Does it start and stop suddenly?","Can you stop it by holding your breath and straining?"],no:"Does it build up gradually?",check:"ECG during an episode if possible (pre-excitation on resting ECG: WPW). Refer to cardiology."}],
 mnm:[
  {n:"Ventricular arrhythmia or structural heart disease",story:"Palpitations with fainting, on exertion, or with chest pain; family history of sudden death; known cardiomyopathy or previous MI.",atyp:"Faint only, with no palpitations.",ask:["Have you fainted?","Does it happen during exercise?"],act:"Palpitations with syncope or chest pain now: 999. Otherwise urgent cardiology; ECG for long QT, Brugada, WPW, HCM."},
  {n:"Hyperthyroidism or anaemia",story:"Weight loss, tremor, heat intolerance; or tiredness and pallor.",atyp:"",ask:["Have you lost weight or felt shaky and hot?"],act:"TFT, FBC."}],
 order:null,
 overlap:"Anxiety and arrhythmia can coexist: a sudden on-off pattern or an irregular pulse points to arrhythmia even in an anxious person."});

V("dizziness",{
 think:"Ask what they mean by dizzy: is the room spinning (vertigo), are they lightheaded as if about to faint (presyncope), or unsteady on their feet (disequilibrium)? Each points to different causes.",
 ask:["When you say dizzy, do you mean the room spins, or that you feel faint, or unsteady on your feet?","Have you had any weakness, numbness, double vision, slurred speech or trouble swallowing?","Have you fainted?","Any new, severe headache with it?","Any loss of hearing in one ear?"],
 cues:["Fear of falling","Recently started a new tablet","Off work, can't drive","Someone they know had a stroke","Anxiety"],
 ice:{i:["You said it happens when you roll over in bed. What do you think is causing it?","You mentioned your new blood pressure tablets. Do you think it's connected?"],
  c:["You mentioned your friend's stroke. I wonder if that's on your mind?","You said you're scared of falling. Has anything happened that's worried you?"],
  e:["You said you need to drive for work. What were you hoping we could do?","Was there anything you were hoping I'd check today?"],
  none:"Some people with dizziness worry it might be a stroke or something in the brain. Has that crossed your mind?",
  imp:"You said you've stopped driving. How else is it affecting you?"},
 dx:[
  {n:"BPPV",story:"Brief spinning lasting under a minute, triggered by rolling over in bed, looking up or bending. Otherwise well, no hearing loss.",
   yes:["Does the room spin when you roll over in bed or look up?","Does it last less than a minute?"],no:"Does it last for hours, with hearing loss?",check:"Dix–Hallpike positive. Epley manoeuvre. Usually settles over weeks."},
  {n:"Vestibular neuritis or labyrinthitis",story:"Sudden severe constant vertigo lasting days, with vomiting, often after a cold; hearing loss in labyrinthitis.",
   yes:["Did it start suddenly and last for days?","Have you had a cold recently?"],no:"Any new weakness, numbness or slurred speech?",check:"Normal neurology, head impulse test abnormal. Short course of prochlorperazine (no more than 3 days); vestibular rehabilitation."},
  {n:"Postural hypotension or medicines",story:"Older, lightheaded on standing, on antihypertensives, diuretics, alpha-blockers or antidepressants; or dehydrated.",
   yes:["Do you feel faint when you stand up quickly?","Have any tablets changed recently?"],no:"Does the room spin when you're lying still?",check:"Lying and standing BP: drop of 20 systolic or 10 diastolic. Medication review."},
  {n:"Ménière's disease or anxiety",story:"Ménière's: attacks of vertigo for hours with fluctuating hearing loss, tinnitus and fullness in one ear. Anxiety: lightheaded, in crowds, with fear and tingling.",
   yes:["During attacks, does one ear feel full, ring or go deaf?","Does it happen in busy places with a feeling of panic?"],no:"Is it triggered only by head movements?",check:"Audiometry; refer ENT. GAD-7."}],
 mnm:[
  {n:"Posterior circulation stroke or TIA",story:"Sudden vertigo with any other neurology: double vision, slurred speech, swallowing difficulty, limb weakness or ataxia, severe headache. Older, vascular risk factors.",atyp:"Vertigo with unsteady walking alone (cerebellar), normal head impulse test.",ask:["Any double vision, slurred speech, trouble swallowing or weakness?","Can you walk unaided?"],act:"Symptoms now: 999. Resolved: TIA clinic within 24 hours."},
  {n:"Arrhythmia or cardiac syncope",story:"Lightheaded or fainting with palpitations or on exertion.",atyp:"",ask:["Does your heart race or beat irregularly when it happens?"],act:"ECG; urgent cardiology if exertional or with syncope."},
  {n:"Acoustic neuroma",story:"Gradual one-sided hearing loss and tinnitus with imbalance.",atyp:"",ask:["Have you lost hearing in one ear?"],act:"MRI internal auditory meatus via ENT."}],
 order:["Open question","What do they mean by dizzy?","Onset, duration, triggers","Red flags: neurology, headache, faint","Hearing and tinnitus","Medicines","ICE and impact (driving, falls)"],
 overlap:"Vestibular neuritis and posterior circulation stroke both cause sudden constant vertigo. Any other neurological sign, inability to walk or a normal head impulse test points to stroke."});

V("collapse",{
 think:"Was it a faint (vasovagal), a fit, or a cardiac cause? The story from a witness is key. Cardiac syncope is the dangerous one: on exertion, while lying down, with palpitations, or with a family history of sudden death.",
 ask:["Did it happen during exercise, or while you were lying down?","Did your heart race or beat irregularly before?","Did you have chest pain or breathlessness?","Has anyone in your family died suddenly under 40?","Did you bite the side of your tongue, or were you confused for a long time afterwards?","Did you hit your head, and are you on blood thinners?"],
 cues:["Driving or job worries","A witness who was frightened","Recent new medicine","Pregnancy","Alcohol the night before"],
 ice:{i:["You said it happened in the hot shower. What do you think caused it?","You mentioned you hadn't eaten. Do you think that was part of it?"],
  c:["You mentioned your mum thought you'd had a fit. Is that what's worrying you?","You said your cousin died suddenly. I wonder if that's been on your mind?"],
  e:["You said you need to drive for work. What were you hoping to find out today?","Were you hoping for any tests?"],
  none:"People who've blacked out often worry about their heart or epilepsy. Has either crossed your mind?",
  imp:"You said you haven't driven since. How is it affecting you?"},
 dx:[
  {n:"Vasovagal syncope",story:"Young, standing for a long time, hot, pain or seeing blood. Warning: lightheaded, hot, sweaty, tunnel vision. Brief loss of consciousness, a few jerks possible, quick full recovery.",
   yes:["Did you feel hot, sweaty or lightheaded before you went down?","Were you standing, hot, or had something upsetting happened?"],no:"Did it happen during exercise, or with no warning at all?",check:"Normal examination, lying and standing BP and ECG. Explain triggers and counter-pressure manoeuvres. DVLA: no restriction if typical."},
  {n:"Orthostatic hypotension",story:"Older, on antihypertensives or diuretics, dehydrated, Parkinson's or diabetes. Goes down on standing up.",
   yes:["Did it happen just after you stood up?","Have any tablets changed recently?"],no:"Did it happen while sitting or lying?",check:"Lying and standing BP. Medication review."},
  {n:"Seizure",story:"Witnessed stiffening then jerking, lasting over a minute, tongue bitten on the side, incontinence, confused and drowsy for a long time after.",
   yes:["Did you bite the side of your tongue?","Were you confused for a while after you came round?"],no:"Did you come round quickly and feel normal straight away?",check:"Refer to first fit clinic. Advise no driving; patient must tell DVLA."}],
 mnm:[
  {n:"Cardiac syncope",story:"No warning, during exercise or lying down, with palpitations or chest pain; known heart disease; family sudden death; abnormal ECG (long QT, Brugada, WPW, heart block, HCM).",atyp:"An older person with recurrent unexplained falls.",ask:["Did it happen during exercise or while lying down?","Did your heart race, or was there no warning at all?"],act:"Abnormal ECG, exertional or with heart failure: same-day or urgent cardiology. No driving until assessed."},
  {n:"Head injury or GI bleed",story:"Injury after collapse, on anticoagulants; or black stools, pale.",atyp:"",ask:["Did you hit your head? Are you on blood thinners?","Have your stools been black?"],act:"CT criteria; GI bleed: same-day assessment."}],
 order:null,
 overlap:"Faints can cause a few jerks and seizures can follow a faint. Rely on the warning, the posture, the tongue biting and how quickly they recovered."});

V("tatt",{
 think:"Tiredness is usually low mood, stress, poor sleep or a busy life, but rule out anaemia, thyroid, diabetes, sleep apnoea and, in older people, cancer. Weight loss, night sweats or swollen glands change everything.",
 ask:["Have you lost weight without trying?","Have you had night sweats or fevers?","Have you found any lumps, or had any bleeding?","Have you been feeling low, or lost interest in things?","Do you snore heavily, or fall asleep during the day?"],
 cues:["“I'm just not myself”","Long hours, shift work, young children","A recent loss or break-up","“I think I need some bloods”","A friend diagnosed with something serious"],
 ice:{i:["You said you've been running on empty since the baby arrived. What do you think is behind it?","You mentioned work's been relentless. Do you think that's part of it?"],
  c:["You mentioned your friend's leukaemia. Is something like that on your mind?","You said you're worried it's your thyroid, like your mum. Tell me more about that."],
  e:["You mentioned blood tests. What were you hoping they'd show?","What would make the biggest difference for you right now?"],
  none:"Some people worry tiredness means something serious, others that it's “all in their head”. Where are you with it?",
  imp:"You said you're falling asleep at your desk. How is this affecting work and home?"},
 dx:[
  {n:"Low mood, stress or poor sleep",story:"Tired all day, unrefreshed sleep, stress, low mood or loss of enjoyment, long working hours. Physically normal.",
   yes:["How have you been feeling in yourself, in your mood?","How many hours do you sleep, and do you wake refreshed?"],no:"Have you lost weight or had night sweats?",check:"PHQ-9, sleep history. Sleep hygiene, exercise. Bloods only if indicated."},
  {n:"Anaemia, hypothyroidism or diabetes",story:"Anaemia: heavy periods, vegetarian, GI symptoms, pale. Thyroid: weight gain, cold, constipation, dry skin. Diabetes: thirst, passing urine, infections.",
   yes:["Have your periods been heavy, or have you noticed black stools?","Have you been thirsty, cold or putting on weight?"],no:"Have your bloods been checked recently and been normal?",check:"FBC, ferritin, TFT, HbA1c, U&E, LFT, CRP, coeliac serology if indicated."},
  {n:"Obstructive sleep apnoea",story:"Overweight, loud snoring, partner notices pauses in breathing, waking unrefreshed, falling asleep in the day, morning headaches.",
   yes:["Does your partner say you snore or stop breathing in your sleep?","Do you nod off during the day, even driving?"],no:"Do you sleep well and wake refreshed?",check:"Epworth score, STOP-BANG. Refer sleep clinic. Sleepy driving: advise not to drive, DVLA."}],
 mnm:[
  {n:"Cancer or lymphoma",story:"Older, with weight loss, night sweats, lumps, bleeding or new persistent symptoms.",atyp:"Tiredness alone in an older person.",ask:["Have you lost weight, had night sweats or found any lumps?"],act:"Bloods including FBC, calcium, LFT, CRP; follow NG12 for symptom-specific referral."},
  {n:"Suicidal depression",story:"Exhaustion with hopelessness and loss of interest.",atyp:"",ask:["Have things ever felt so bad you've thought of ending your life?"],act:"Assess risk; same-day crisis team if intent."}],
 order:null,overlap:""});

V("weight-loss",{
 think:"Is it real and unintentional (over 5% in 6 to 12 months)? Then think cancer, diabetes, thyroid, malabsorption, depression, and in older people poor intake. Look for the clue: GI symptoms, cough, lumps, thirst, mood.",
 ask:["How much have you lost, and over how long?","Any change in your bowels, bleeding, difficulty swallowing or tummy pain?","Any cough, coughing up blood, or night sweats?","Have you been very thirsty, or passing a lot of urine?","How has your appetite and mood been?"],
 cues:["Clothes getting loose, others noticing","Living alone, recently bereaved","Money worries, can't afford food","A family history of cancer","Pleased about the weight loss at first"],
 ice:{i:["You said your trousers are falling down. What have you put it down to?","You mentioned you've not been eating since your wife died. How do you make sense of it?"],
  c:["You mentioned your brother's bowel cancer. I wonder if that's been on your mind?","You said your daughter is worried. Are you worried too?"],
  e:["What were you hoping we could do today?","Were you expecting some tests?"],
  none:"When people lose weight without trying, they often worry it's something serious. Has that crossed your mind?",
  imp:"You said you've got no energy. What is it stopping you doing?"},
 dx:[
  {n:"Depression, poor intake or social causes",story:"Low mood, bereavement, living alone, poor dentition, can't shop or cook, financial hardship, dementia.",
   yes:["What have you eaten in the last day?","How have you been in yourself since…?"],no:"Have you got any bowel, chest or other new symptoms?",check:"PHQ-9, MUST score, social assessment."},
  {n:"Diabetes, hyperthyroidism or malabsorption",story:"Thirst and polyuria (diabetes); tremor, heat intolerance, palpitations (thyroid); diarrhoea, bloating, iron deficiency (coeliac).",
   yes:["Have you been thirsty or passing a lot of urine?","Any diarrhoea, or feeling shaky and hot?"],no:"Are your bloods normal?",check:"HbA1c, TFT, coeliac serology, FBC, ferritin."}],
 mnm:[
  {n:"Cancer",story:"Over 40 to 60, with weight loss and a pointer: change in bowel habit, rectal bleeding, dysphagia, haemoptysis, cough, abdominal pain, lumps, jaundice.",atyp:"Weight loss as the only symptom.",ask:["Any change in bowels, swallowing, cough or new lumps?"],
   act:"Follow NG12: e.g. over 60 with weight loss and diarrhoea or abdominal pain (bowel); over 40 with weight loss and dysphagia/pain (OGD); urgent CXR if smoker; CT for pancreas over 60 with weight loss plus symptoms."},
  {n:"TB, HIV or inflammatory bowel disease",story:"Night sweats, cough, risk factors; bloody diarrhoea, abdominal pain in a younger person.",atyp:"",ask:["Night sweats, bloody diarrhoea, risk factors?"],act:"CXR, HIV test, faecal calprotectin."}],
 order:null,overlap:""});

V("abdo-pain",{
 think:"Where is it, how long, and are they unwell? Acute pain needs you to rule out surgical causes (appendicitis, obstruction, perforation, ectopic, AAA). Chronic pain is usually IBS, gallstones, reflux or constipation, but watch for cancer in the over-50s.",
 ask:["Did it come on suddenly, and is it constant and severe?","Have you been sick, and are you passing wind and opening your bowels?","Could you be pregnant?","Any blood in your stools or vomit, or black stools?","Have you lost weight, or felt a lump?","(Over 60) Does the pain go through to your back, or have you felt faint?"],
 cues:["A relative with bowel or ovarian cancer","Stress, relationship or work problems","“I can't eat anything”","Recent change of diet or new medicine","Missed period"],
 ice:{i:["You said it's worse after fatty meals. What do you think is going on?","You mentioned stress at work. Do you think it's connected?"],
  c:["You mentioned your aunt's ovarian cancer. Is that on your mind?","You said it's been going on for months. What's worrying you most?"],
  e:["Were you hoping for a scan or some tests?","What would help you most right now?"],
  none:"Some people with tummy pain worry it's something serious, like cancer. Has that crossed your mind?",
  imp:"You said you've had time off work. How is it affecting you?"},
 dx:[
  {n:"IBS or gastroenteritis",story:"IBS: young adult, months of cramping pain relieved by opening bowels, bloating, alternating bowel habit, worse with stress. Gastroenteritis: acute, with diarrhoea and vomiting, contacts unwell.",
   yes:["Does opening your bowels ease the pain?","Is your tummy bloated, and do your bowels go between loose and hard?"],no:"Have you lost weight, bled, or are you over 50 with new symptoms?",check:"FBC, CRP, coeliac serology, faecal calprotectin (under 40), CA125 in women over 50 with IBS-type symptoms."},
  {n:"Gallstones",story:"Overweight, female, 40s. Severe right upper or central pain after fatty meals, lasting hours, sometimes into the right shoulder.",
   yes:["Does it come on after fatty food and last a few hours?","Is it under your right ribs, or into your shoulder?"],no:"Is it there all the time, mildly, for months?",check:"LFTs, ultrasound. Fever or jaundice: same-day assessment (cholecystitis, cholangitis)."},
  {n:"Urinary or gynaecological cause",story:"Loin to groin colicky pain with blood in urine (stones); dysuria and suprapubic pain (UTI); pelvic pain with periods or discharge.",
   yes:["Any burning or blood when passing urine?","Is it linked to your periods, or have you had any discharge?"],no:"Are your urine and pregnancy test normal?",check:"Urine dip, pregnancy test, swabs."}],
 mnm:[
  {n:"Appendicitis or perforation",story:"Central pain moving to the right iliac fossa, anorexia, vomiting, fever, tender with guarding; or sudden severe pain with rigid abdomen.",atyp:"Older people, children and pregnant women: vague pain, little fever.",ask:["Did the pain start in the middle and move to the right lower side?","Does moving or coughing make it worse?"],act:"Same-day surgical assessment."},
  {n:"Ectopic pregnancy",story:"Woman of childbearing age, missed period, one-sided pain, bleeding, shoulder tip pain, dizziness.",atyp:"Diarrhoea and vomiting only.",ask:["When was your last period, and could you be pregnant?"],act:"Pregnancy test; positive with pain: same-day early pregnancy unit or 999 if unstable."},
  {n:"Ruptured AAA, bowel obstruction, mesenteric ischaemia",story:"Over 60, smoker: sudden abdominal or back pain, collapse. Obstruction: colicky pain, distension, vomiting, no wind. Ischaemia: AF, pain far worse than examination.",atyp:"AAA presenting as 'renal colic' in an older man.",ask:["Have you passed wind or opened your bowels?","Does it go through to your back, and have you felt faint?"],act:"999."}],
 order:null,
 overlap:"IBS doesn't start after 50: new 'IBS' in an older person needs tests for bowel and ovarian cancer."});

V("dyspepsia",{
 think:"Most indigestion is functional dyspepsia or reflux. Check for alarm features (age 55 or over with weight loss, dysphagia, bleeding, anaemia, vomiting) and medicine causes (NSAIDs, aspirin, bisphosphonates). Then test for H. pylori or try a PPI.",
 ask:["Do you have any difficulty swallowing, or food sticking?","Have you lost weight without trying?","Have you been sick, vomited blood or had black stools?","(55 or over) Is this new for you?","Do you take ibuprofen, aspirin, steroids or bone tablets like alendronate?"],
 cues:["Stress","Late meals, alcohol, smoking","Someone they know with stomach cancer","Using over-the-counter antacids a lot","Worried it's their heart"],
 ice:{i:["You said it's worse after a curry or a drink. What do you think is happening?","You mentioned it started with the new job. Do you think stress is part of it?"],
  c:["You mentioned your uncle's stomach cancer. Is that on your mind?","You said you weren't sure if it was your heart. Tell me more about that."],
  e:["You've been buying Gaviscon. What were you hoping we could add?","Were you expecting a camera test?"],
  none:"Some people with indigestion worry about ulcers or cancer. Has anything like that crossed your mind?",
  imp:"You said it keeps you awake. How else is it affecting you?"},
 dx:[
  {n:"Functional dyspepsia or GORD",story:"Burning upper abdominal or chest pain after meals, lying flat or bending, sour taste, belching; worse with alcohol, coffee, smoking, weight gain.",
   yes:["Is it a burning feeling after meals or lying down?","Do you get a sour taste coming up?"],no:"Do you have trouble swallowing or have you lost weight?",check:"Lifestyle advice. Full-dose PPI (omeprazole 20 mg) for 4 weeks, or test and treat H. pylori first."},
  {n:"Peptic ulcer or H. pylori",story:"Gnawing epigastric pain, sometimes eased by food or worse at night, NSAID or aspirin use, smoker.",
   yes:["Do you take ibuprofen, naproxen or aspirin?","Does it wake you at night, or ease with food?"],no:"Is it only after big meals when lying flat?",check:"H. pylori stool antigen or breath test (2 weeks off PPI). Stop NSAIDs. Eradication: PPI plus amoxicillin plus clarithromycin or metronidazole for 7 days."}],
 mnm:[
  {n:"Oesophageal or gastric cancer",story:"55 or over with weight loss plus dyspepsia, reflux or upper abdominal pain; any age with dysphagia; upper abdominal mass.",atyp:"Iron-deficiency anaemia alone.",ask:["Does food stick when you swallow?","Have you lost weight?"],act:"Dysphagia any age, or 55+ with weight loss and dyspepsia: suspected cancer pathway (urgent OGD)."},
  {n:"Upper GI bleed or cardiac pain",story:"Black stools, vomiting blood, faint. Or 'indigestion' on exertion in someone with cardiac risk.",atyp:"",ask:["Black stools or vomiting blood?","Does it come on with exertion?"],act:"Bleed with shock: 999. Exertional: ECG, chest pain clinic."}],
 order:null,overlap:"Indigestion on exertion in someone at cardiac risk is angina until proven otherwise."});

V("diarrhoea",{
 think:"Acute (under 2 weeks) is usually infective; check for dehydration and blood. Chronic or a change in bowel habit: think IBS, coeliac, IBD, medicines, and colorectal cancer in older people.",
 ask:["Is there any blood in your stools?","Are you managing to keep fluids down? Passing urine?","Have you lost weight?","Have you been abroad, had antibiotics recently, or been in hospital?","Does it wake you at night?","(Over 50) Is this a new change for you?"],
 cues:["Travel","Recent antibiotics","A relative with bowel cancer or Crohn's","Embarrassment","Food handler or carer (work exclusion)"],
 ice:{i:["You said it started after the barbecue. What do you think caused it?","You mentioned it's been on and off for months. How do you make sense of it?"],
  c:["You mentioned your dad's bowel cancer. Is that on your mind?","You said you're scared to go out in case you can't find a toilet. That sounds hard. What worries you most?"],
  e:["Were you hoping for a stool test, or something to settle it?","What would help you most?"],
  none:"Some people worry changes in their bowels might mean something serious. Has that crossed your mind?",
  imp:"You said you've missed work. How is it affecting you?"},
 dx:[
  {n:"Infective gastroenteritis",story:"Sudden onset with vomiting and cramps, contacts unwell or suspect food, settling within days to a week.",
   yes:["Did it come on suddenly with vomiting?","Is anyone else you live with ill?"],no:"Has it lasted more than 2 weeks?",check:"Hydration (oral rehydration). Stool culture if blood, travel, immunocompromised, outbreak or over 7 days. Exclude from work or school until 48 hours symptom-free."},
  {n:"IBS",story:"Under 40 to 50, months of loose stools with urgency, bloating and pain relieved by defecation, worse with stress, no blood or weight loss.",
   yes:["Does opening your bowels ease the pain?","Is it worse when you're stressed?"],no:"Does it wake you at night, or is there blood?",check:"FBC, CRP, coeliac serology, faecal calprotectin (normal). Fibre, low FODMAP, loperamide."},
  {n:"Coeliac disease or medicine side effect",story:"Coeliac: bloating, weight loss, iron or B12 deficiency, family history, type 1 diabetes or thyroid disease. Medicines: metformin, PPIs, antibiotics, SSRIs, magnesium, GLP-1.",
   yes:["Have you started any new tablets?","Does anyone in the family have coeliac disease?"],no:"Has your coeliac test been negative while eating gluten?",check:"tTG IgA with total IgA (while eating gluten). Review medicines."}],
 mnm:[
  {n:"Colorectal cancer",story:"Over 50 to 60 with a change to looser stools, rectal bleeding, iron-deficiency anaemia, weight loss, abdominal mass.",atyp:"Anaemia only.",ask:["Is this a new change for you? Any bleeding or weight loss?"],act:"FIT test; FIT 10 µg/g or more: suspected cancer pathway. Rectal or abdominal mass: refer directly."},
  {n:"Inflammatory bowel disease",story:"Younger adult, bloody diarrhoea, nocturnal symptoms, weight loss, mouth ulcers, joint pains.",atyp:"",ask:["Is there blood, and does it wake you at night?"],act:"Faecal calprotectin, bloods. Severe (6+ bloody stools a day, fever, pulse over 90): same-day admission."},
  {n:"C. difficile or dehydration",story:"After antibiotics or hospital stay; older or frail with reduced urine and dizziness.",atyp:"",ask:["Have you had antibiotics recently?"],act:"Stool C. diff test; stop the antibiotic if possible. Severe dehydration: admit."}],
 order:null,overlap:"IBS and IBD can look alike: blood, nocturnal symptoms, weight loss and a raised calprotectin point to IBD."});

V("constipation",{
 think:"Usually diet, fluids, inactivity or medicines (opioids, iron, calcium channel blockers). In older people, a new change needs thought about bowel cancer; and always ask about calcium and thyroid if no obvious cause.",
 ask:["(Over 50) Is this a new change for you?","Any blood in your stools, or weight loss?","Any tummy swelling, being sick, or not passing wind?","Any numbness around your bottom or new leg weakness?"],
 cues:["Painkillers after an injury","Older, living alone, poor appetite","Embarrassed to talk about it","Pregnant","Long-term laxative use"],
 ice:{i:["You said it started with the co-codamol. Do you think that's connected?","You mentioned you've been eating less. What do you think is going on?"],
  c:["You mentioned your neighbour's bowel cancer. Is that on your mind?","You said you've been straining a lot. Is something worrying you about it?"],
  e:["What have you tried so far, and what were you hoping we could do?"],
  none:"Some people worry that changes in their bowels might be serious. Has that crossed your mind?",
  imp:"How is it affecting your day-to-day life?"},
 dx:[
  {n:"Diet, fluid or inactivity",story:"Low fibre, low fluids, immobility, travel, ignoring the urge. Hard pellets, straining.",
   yes:["How much fibre and fluid do you have in a day?","Has your routine changed recently?"],no:"Is this a new change with blood or weight loss?",check:"Fibre, fluids, exercise. Bulk-forming (ispaghula), then osmotic (macrogol), then stimulant (senna)."},
  {n:"Medicines or metabolic cause",story:"Opioids, iron, calcium, amitriptyline, verapamil, antacids; hypothyroidism (cold, weight gain); hypercalcaemia (thirst, confusion).",
   yes:["Have you started any new tablets, especially painkillers or iron?","Have you felt cold, tired or very thirsty?"],no:"No medicines and normal bloods?",check:"Medication review; TFT, calcium if no clear cause. Opioid-induced: macrogol plus senna, not bulk-forming."}],
 mnm:[
  {n:"Colorectal cancer or obstruction",story:"Over 60, new change in bowel habit, bleeding, anaemia, weight loss; or colicky pain, distension and vomiting.",atyp:"",ask:["Is this new? Any blood or weight loss?","Have you passed wind?"],act:"FIT; positive or mass: suspected cancer pathway. Obstruction: same-day."},
  {n:"Cauda equina or spinal cord compression",story:"New constipation or retention with saddle numbness, back pain, leg weakness; cancer history.",atyp:"",ask:["Any numbness around your bottom or new weakness in your legs?"],act:"Same-day emergency MRI."}],
 order:null,overlap:""});

V("rectal-bleed",{
 think:"Most bright red blood on the paper is haemorrhoids or a fissure, but you can't assume that without examining and thinking about age, bowel change and anaemia. Dark blood mixed in, weight loss or over 50 means think cancer.",
 ask:["Is the blood mixed in with the stool, or just on the paper or on the surface?","Has your bowel habit changed, looser or more often?","Have you lost weight, or felt more tired or breathless?","Is there pain when you open your bowels?","Are you on any blood thinners?"],
 cues:["Embarrassment","A family member with bowel cancer","“It's probably just piles”","Pregnancy or after childbirth","Constipation, straining"],
 ice:{i:["You said you've had piles before. Is that what you think it is?","You mentioned it's only when you strain. What do you make of it?"],
  c:["You mentioned your mum had bowel cancer. I wonder if that's on your mind?","You said it's been going on a while. What's been worrying you most?"],
  e:["Were you hoping I'd examine you today, or arrange tests?"],
  none:"Seeing blood often makes people worry about cancer. Has that crossed your mind?",
  imp:"How has it been affecting you?"},
 dx:[
  {n:"Haemorrhoids",story:"Bright red blood on the paper or dripping into the pan after straining, painless, sometimes a lump or itch, constipation or pregnancy.",
   yes:["Is it bright red, on the paper or in the pan, after straining?","Do you feel a lump that comes down?"],no:"Is the blood mixed in with your stool?",check:"Abdominal and rectal examination (proctoscopy). Fibre, fluids, topical treatment. Still examine and consider FIT in older people."},
  {n:"Anal fissure",story:"Sharp tearing pain on opening bowels lasting minutes to hours, bright red blood on the paper, often after a hard stool.",
   yes:["Is it very painful when you open your bowels, and does it last afterwards?"],no:"Is it painless?",check:"Fissure on gentle inspection (posterior midline). Stool softeners, topical GTN 0.4% or diltiazem."},
  {n:"Inflammatory bowel disease",story:"Younger adult, bloody diarrhoea with mucus, urgency, nocturnal symptoms, weight loss.",
   yes:["Is there blood mixed with loose stool and mucus?","Does it wake you at night?"],no:"Are your stools formed and the blood only on the paper?",check:"Faecal calprotectin, FBC, CRP. Refer gastroenterology."}],
 mnm:[
  {n:"Colorectal cancer",story:"Over 50, blood mixed with stool, change in bowel habit, iron-deficiency anaemia, weight loss, abdominal or rectal mass.",atyp:"Younger people are increasingly affected; anaemia alone.",ask:["Has your bowel habit changed?","Have you lost weight or felt tired?"],act:"Rectal bleeding over 50 with abdominal pain, change in habit, weight loss or anaemia: FIT then suspected cancer pathway (FIT 10 or more). Mass: direct referral."},
  {n:"Heavy lower GI bleed",story:"Large amounts of blood, dizzy, fast pulse.",atyp:"",ask:["How much blood, and do you feel faint?"],act:"999."}],
 order:null,overlap:"Haemorrhoids are common in people with bowel cancer too. Don't let piles explain the bleeding in someone over 50 with a change in habit."});

V("back-pain",{
 think:"Most back pain is non-specific and settles in weeks. Screen for red flags (cauda equina, cancer, infection, fracture) and decide if there's sciatica. Then think about yellow flags that predict chronicity.",
 ask:["Any numbness around your bottom or genitals, or in the saddle area?","Any problems passing urine or controlling your bladder or bowels?","Any weakness in your legs, or both legs affected?","Have you ever had cancer, or lost weight without trying?","Any fever, or have you injected drugs or been on immunosuppressants?","Did it start after a fall, or are you on steroids or have thin bones?","Is the pain worse at night, or there even when lying still?"],
 cues:["Fear that movement will damage the back","Off work, worried about the job","Wanting a scan","Low mood","Heavy lifting job"],
 ice:{i:["You said it went when you lifted the boxes. What do you think you've done?","You mentioned your sciatica years ago. Does this feel the same?"],
  c:["You said you're scared to move in case it gets worse. What are you worried might happen?","You mentioned your friend had a slipped disc and needed surgery. Is that on your mind?"],
  e:["You mentioned a scan. What were you hoping it would show?","What would help you most: pain relief, getting back to work, or knowing what it is?"],
  none:"Some people with back pain worry about something serious, others about how long it will last. What's on your mind?",
  imp:"You said you're off work. How is it affecting things at home?"},
 dx:[
  {n:"Non-specific mechanical back pain",story:"Age 20 to 55, after lifting or twisting, pain in the lower back, worse with movement, better with rest, no leg symptoms below the knee.",
   yes:["Did it start after lifting or twisting?","Is it worse when you move and better when you rest?"],no:"Is it worse at night or when lying still?",check:"Normal neurology. Keep active, NSAID (ibuprofen or naproxen), no opioids for chronic pain. STarT Back tool. Usually improves in 6 weeks."},
  {n:"Sciatica (radiculopathy)",story:"Leg pain worse than back pain, shooting below the knee, with numbness or pins and needles in a dermatome, worse coughing or sitting.",
   yes:["Does the pain shoot down your leg below the knee?","Any numbness or pins and needles in your foot?"],no:"Is the pain only in your back?",check:"Straight leg raise; reflexes and power. Most settle in 6 to 12 weeks. Neuropathic agents (not gabapentinoids for sciatica). Persistent: physio, MRI if considering surgery."},
  {n:"Inflammatory back pain (axial spondyloarthritis)",story:"Under 45, gradual onset over months, morning stiffness over 30 minutes, better with exercise, wakes in the second half of the night; uveitis, psoriasis, IBD.",
   yes:["Is your back stiff for over half an hour in the morning, and better after moving?","Does it wake you in the early hours?"],no:"Is it better with rest?",check:"CRP, HLA-B27; refer rheumatology if 4 or more criteria."}],
 mnm:[
  {n:"Cauda equina syndrome",story:"Back pain with bilateral sciatica, saddle numbness, bladder or bowel disturbance, sexual dysfunction.",atyp:"Subtle reduced sensation when wiping, or difficulty starting urination only.",ask:["Is there numbness when you wipe after the toilet?","Any change in passing urine?"],act:"Same-day emergency MRI (A&E or on-call spinal)."},
  {n:"Malignancy (metastatic cord compression)",story:"History of cancer (breast, lung, prostate, kidney, thyroid, myeloma), over 50, weight loss, thoracic pain, night pain.",atyp:"",ask:["Have you ever had cancer?","Is the pain worse at night?"],act:"Neurological signs: same-day MRI (MSCC). Pain only with cancer history: MRI within 1 week."},
  {n:"Infection, fracture or AAA",story:"Fever, IV drug use, immunosuppression (discitis); osteoporosis or steroids (fracture); older man with abdominal pulsation (AAA).",atyp:"",ask:["Any fever? On steroids?"],act:"Same-day assessment."}],
 order:null,overlap:"Leg pain going only to the thigh is often referred back pain, not sciatica. True sciatica goes below the knee with dermatomal symptoms."});

V("hot-joint",{
 think:"A single hot swollen joint is septic arthritis until proven otherwise. Most are gout or pseudogout, but you must think about infection first, especially with fever, a prosthetic joint or immunosuppression.",
 ask:["Have you had a fever or felt shivery and unwell?","Is it a joint replacement?","Are you on steroids, methotrexate or other immune treatment, or diabetic?","Any skin wound or infection, or recent joint injection?","Any recent sexual contact or urethral discharge?"],
 cues:["Can't walk, missing work","“My dad had gout”","Recent holiday with alcohol","On a new water tablet","Worried about losing the joint"],
 ice:{i:["You said it came on overnight after the party. What do you think it is?","You mentioned your dad had gout. Do you think it's the same?"],
  c:["You said it's never been this painful. What's worrying you most?"],
  e:["What were you hoping we could do today?","Were you hoping for something to take the pain away quickly?"],
  none:"A hot swollen joint can be worrying. Is there anything in particular on your mind?",
  imp:"You said you can't get your shoe on. How is it affecting you?"},
 dx:[
  {n:"Gout",story:"Middle-aged man or postmenopausal woman. Sudden severe pain overnight in the big toe (or ankle, knee), red, hot, can't bear the sheet; alcohol, diuretics, kidney disease, high urate.",
   yes:["Did it come on suddenly overnight, so painful you couldn't bear the sheet?","Have you had this before, or are you on a water tablet?"],no:"Do you feel feverish and generally unwell?",check:"Urate (best 2 weeks after the flare). NSAID (naproxen) or colchicine 500 micrograms 2 to 4 times a day; prednisolone if contraindicated. Offer urate-lowering therapy (allopurinol)."},
  {n:"Pseudogout (CPPD), OA flare or injury",story:"Older person, knee or wrist, often with osteoarthritis or after illness; or after a twisting injury.",
   yes:["Has this knee given you trouble before?","Did it follow an injury?"],no:"Any fever or feeling unwell?",check:"Joint aspiration for crystals if possible. NSAID, rest."},
  {n:"Reactive arthritis",story:"Young adult, joint swelling 1 to 4 weeks after diarrhoea or chlamydia; eye inflammation, urethritis.",
   yes:["Did you have diarrhoea or a urinary or genital infection in the last month?"],no:"No preceding infection?",check:"STI screen, CRP. NSAID; refer rheumatology."}],
 mnm:[
  {n:"Septic arthritis",story:"Hot, swollen, very painful joint with reduced movement, fever, often a prosthetic joint, older, diabetic, immunosuppressed, or IV drug use.",atyp:"No fever in older or immunosuppressed people; prosthetic joint infection may be subtle.",ask:["Have you had a fever or felt unwell?","Is it a joint replacement?"],act:"Same-day admission for aspiration before antibiotics."},
  {n:"Gonococcal arthritis",story:"Young sexually active adult, migratory joint pain, tenosynovitis, pustular skin lesions.",atyp:"",ask:["Any new sexual partner or discharge?"],act:"Same-day assessment."}],
 order:null,overlap:"Gout and septic arthritis can coexist and both cause fever. If in doubt, it needs aspirating."});

V("joints-many",{
 think:"Is it inflammatory (morning stiffness over 30 minutes, swelling, better with use) or mechanical (osteoarthritis, worse with use)? Over 50 with shoulder and hip girdle stiffness: think PMR. Early inflammatory arthritis needs urgent referral.",
 ask:["How long are your joints stiff in the morning?","Are the joints swollen, or just painful?","(Over 50) Any headache, scalp tenderness, jaw pain or vision change?","Any fever, rash, mouth ulcers or eye problems?","Have you lost weight or felt unwell?"],
 cues:["Struggling at work with hands","Family history of rheumatoid","Psoriasis or bowel problems","Recent viral illness","Fear of ending up in a wheelchair"],
 ice:{i:["You said your hands are stiff every morning. What do you think is going on?","You mentioned it started after the flu. Do you think it's connected?"],
  c:["You mentioned your gran was crippled by arthritis. Is that on your mind?"],
  e:["What were you hoping we could do today?"],
  none:"People with sore joints sometimes worry about rheumatoid arthritis. Has that crossed your mind?",
  imp:"You said you can't open jars. What else is it making difficult?"},
 dx:[
  {n:"Osteoarthritis",story:"Over 45, knees, hips, base of thumb and finger end joints; pain worse with use, morning stiffness under 30 minutes, bony swelling.",
   yes:["Is it worse after using the joint and at the end of the day?","Does stiffness in the morning ease within half an hour?"],no:"Are your joints soft and swollen, and stiff for over an hour?",check:"Clinical diagnosis. Exercise, weight loss, topical NSAID, then oral NSAID with PPI."},
  {n:"Polymyalgia rheumatica",story:"Over 50, sudden bilateral shoulder and hip girdle aching and stiffness, worse in the morning, can't lift arms to brush hair, raised ESR or CRP.",
   yes:["Are both shoulders and hips stiff, so that it's hard to get out of bed or lift your arms?","Is it worst in the morning?"],no:"Are your small hand joints swollen?",check:"ESR/CRP raised. Prednisolone 15 mg: dramatic response within a week. Check for GCA symptoms."},
  {n:"Viral arthralgia",story:"Recent viral illness (parvovirus, hepatitis), symmetrical small joint pains, rash, settling within weeks.",
   yes:["Have you or the children had a viral illness or rash recently?"],no:"Has it lasted over 6 weeks?",check:"Parvovirus serology if needed; review in 6 weeks."}],
 mnm:[
  {n:"Rheumatoid or other inflammatory arthritis",story:"Symmetrical swelling of small joints of hands and feet, morning stiffness over 30 minutes, positive squeeze test; psoriasis (psoriatic), IBD or back pain (spondyloarthritis).",atyp:"Older-onset RA starting in large joints like PMR.",ask:["Are the knuckles swollen, and does squeezing them hurt?","Do you have psoriasis?"],act:"Urgent rheumatology referral (within 3 weeks) even if RF negative. Don't delay for blood results."},
  {n:"Lupus, vasculitis or giant cell arteritis",story:"Rash, mouth ulcers, Raynaud's, kidney problems; or over 50 with headache and jaw claudication.",atyp:"",ask:["Any rash on your face, mouth ulcers or fingers changing colour?"],act:"ANA, urine dip; GCA: same-day."}],
 order:null,overlap:"PMR and early rheumatoid in older people can look identical; swollen small joints point to RA."});

V("shoulder",{
 think:"Is it the shoulder joint, the rotator cuff, or referred pain (neck, heart, lung apex, diaphragm)? Age and the pattern of lost movement tell you most.",
 ask:["Does the pain come on with exertion, or with breathlessness?","Did it follow a fall or injury, and can you lift your arm at all?","Any fever, or is the joint hot and swollen?","(Smoker) Any cough, weight loss or arm weakness?","Any neck pain or pins and needles down the arm?"],
 cues:["Struggling at work","Can't sleep on that side","Diabetic (frozen shoulder)","Recent fall","Worried about a heart attack"],
 ice:{i:["You said it started after you painted the ceiling. What do you think you've done?"],
  c:["You said it keeps you awake. Is something in particular worrying you?"],
  e:["Were you hoping for an injection or physio?"],
  none:"Is there anything in particular that's worrying you about it?",
  imp:"You said you can't do your hair. How else is it affecting you?"},
 dx:[
  {n:"Rotator cuff tendinopathy",story:"Over 35, overhead activity, pain on lifting the arm sideways (painful arc 60 to 120 degrees), night pain lying on it, full passive movement.",
   yes:["Does it hurt when you lift your arm out to the side, halfway up?","Is it painful to lie on that side?"],no:"Is turning your arm outwards blocked even when I move it for you?",check:"Painful arc, full passive range. Analgesia, physio; steroid injection if not improving."},
  {n:"Frozen shoulder (adhesive capsulitis)",story:"40 to 60, often diabetic. Severe pain then progressive stiffness; external rotation lost both actively and passively. Lasts 1 to 3 years.",
   yes:["Is your shoulder getting stiffer, so you can't reach behind your back?"],no:"Can I turn your arm outwards fully when you relax?",check:"Loss of passive external rotation. X-ray to exclude OA. Analgesia, physio, steroid injection."},
  {n:"Osteoarthritis or rotator cuff tear",story:"Older, gradual pain and stiffness (OA); or weakness after a fall in an older person (cuff tear).",
   yes:["Since the fall, can you lift your arm at all?"],no:"Is your strength normal?",check:"Acute tear in under 65 after trauma: refer within 2 weeks. X-ray for OA."}],
 mnm:[
  {n:"Referred pain: cardiac, lung apex or diaphragm",story:"Left shoulder pain on exertion (angina); smoker with shoulder pain, Horner's, hand weakness (Pancoast tumour); right shoulder tip pain with gallbladder or ectopic.",atyp:"",ask:["Does it come on when you walk or climb stairs?","Any cough or weight loss?"],act:"ECG; chest X-ray; examine abdomen."},
  {n:"Dislocation, fracture or septic arthritis",story:"After trauma with deformity; hot swollen joint with fever.",atyp:"",ask:["Did it follow a fall?"],act:"Same-day X-ray or orthopaedics."}],
 order:null,overlap:"Frozen shoulder and rotator cuff problems both cause night pain; loss of passive external rotation means frozen shoulder."});

V("knee-pain",{
 think:"Was there an injury? If yes, think ligament, meniscus or fracture (Ottawa rules). If not, think osteoarthritis (older), patellofemoral pain (younger), or a hot joint (gout, septic). In children with knee pain, examine the hip.",
 ask:["Did it follow an injury, and could you walk on it straight after?","Did it swell up quickly within a couple of hours?","Does it lock, catch or give way?","Is it hot, and have you had a fever?","(Child or teen) Do you have any pain in the hip or groin?"],
 cues:["Sport or running goals","Job on their knees","Overweight","Wanting a scan or surgery","Family member with a knee replacement"],
 ice:{i:["You said it went when you twisted at football. What do you think you've done?"],
  c:["You mentioned your mum needed a knee replacement. Is that on your mind?"],
  e:["You mentioned an MRI. What were you hoping it would show?"],
  none:"Is there anything in particular you're worried about with your knee?",
  imp:"You said you've stopped running. How else is it affecting you?"},
 dx:[
  {n:"Osteoarthritis",story:"Over 45, gradual pain worse with use and stairs, brief morning stiffness, crepitus, bony swelling.",
   yes:["Is it worse on stairs and after walking?","Is it stiff for less than half an hour in the morning?"],no:"Did it swell up after an injury?",check:"Clinical diagnosis over 45. Exercise, weight loss, topical NSAID."},
  {n:"Patellofemoral pain",story:"Teenager or young adult, front of knee pain, worse with stairs, squatting, kneeling or sitting for long.",
   yes:["Is it at the front, worse going downstairs or after sitting for a long time?"],no:"Any locking or giving way?",check:"Normal examination. Physio for quadriceps and hip strength."},
  {n:"Meniscal or ligament injury",story:"Twisting injury; ACL: pop, immediate swelling, giving way. Meniscus: swelling over hours, locking, catching, joint line pain.",
   yes:["Did you hear a pop, and did it swell within a couple of hours?","Does it lock or give way?"],no:"No injury and gradual onset?",check:"Lachman, McMurray, joint line tenderness. Locked knee: urgent orthopaedics. Others: physio, MRI if symptoms persist."}],
 mnm:[
  {n:"Septic arthritis or gout",story:"Hot swollen knee with fever or severe pain.",atyp:"",ask:["Is it hot, and have you felt feverish?"],act:"Septic arthritis suspected: same-day admission for aspiration."},
  {n:"Fracture or referred hip pain (SUFE, Perthes)",story:"Ottawa rules after injury; child or overweight teen with knee pain and a limp.",atyp:"Normal knee examination in a limping child.",ask:["(Child) Does your hip or groin hurt?"],act:"X-ray of the hip for SUFE (same-day if acute)."}],
 order:null,overlap:""});

V("neck-pain",{
 think:"Most neck pain is non-specific. Check for myelopathy, infection, cancer and trauma, and for arm symptoms (radiculopathy).",
 ask:["Any weakness or clumsiness in your hands, or trouble walking?","Any fever, or a severe headache with a stiff neck?","Have you ever had cancer, or lost weight?","Did it follow a fall or accident?","Does pain or tingling go down your arm?"],
 cues:["Desk job, screen time","Stress, poor sleep","After a car accident (claim?)","Fear of stroke","Wanting a scan"],
 ice:{i:["You said it started after a long drive. What do you think caused it?"],
  c:["You said the tingling in your fingers worried you. What did you think it might be?"],
  e:["What were you hoping we could do today?"],
  none:"Is there anything in particular worrying you about your neck?",
  imp:"How is it affecting work and sleep?"},
 dx:[
  {n:"Non-specific neck pain or acute torticollis",story:"Stiff, painful neck after sleeping awkwardly, posture or strain, no arm symptoms, normal neurology.",
   yes:["Did it start after sleeping awkwardly or long hours at a screen?"],no:"Does pain shoot down your arm with tingling?",check:"Normal neurology. Keep moving, analgesia. Most settle within weeks."},
  {n:"Cervical radiculopathy",story:"Neck pain with arm pain in a dermatome, numbness or pins and needles, possibly weak or reduced reflexes.",
   yes:["Does the pain go down your arm into your hand?","Any numbness or pins and needles in your fingers?"],no:"Is it only in your neck?",check:"Neurological examination. Analgesia, physio; progressive weakness: urgent referral."}],
 mnm:[
  {n:"Cervical myelopathy",story:"Older, clumsy hands, numbness, unsteady gait, sometimes little neck pain; brisk reflexes, upgoing plantars.",atyp:"",ask:["Have you become clumsy with buttons or writing, or unsteady on your feet?"],act:"Refer urgently to spinal surgeons (MRI)."},
  {n:"Meningitis, infection, cancer or fracture",story:"Fever and neck stiffness; IV drug use; cancer history; trauma.",atyp:"",ask:["Any fever, cancer, or injury?"],act:"Same-day assessment as appropriate."}],
 order:null,overlap:""});

V("leg-swelling",{
 think:"One leg or both? One swollen leg: DVT or cellulitis until proven otherwise. Both legs: think heart failure, medicines (amlodipine), venous insufficiency, low albumin (liver, kidney), or pregnancy.",
 ask:["Is it one leg or both?","Is the calf painful, hot or red?","Are you breathless, especially lying flat?","Any recent surgery, long journey, immobility, cancer, pregnancy or the pill?","Are you on amlodipine, nifedipine, steroids or NSAIDs?"],
 cues:["Long-haul flight","New blood pressure tablet","Pregnant","Standing all day at work","Worried about a clot"],
 ice:{i:["You said it started after your holiday flight. What do you think is going on?"],
  c:["You mentioned your friend's blood clot. Is that on your mind?"],
  e:["Were you hoping for a scan?"],
  none:"Some people worry a swollen leg means a clot or their heart. Has that crossed your mind?",
  imp:"How is it affecting you day to day?"},
 dx:[
  {n:"Venous insufficiency or medicines",story:"Both legs, worse at the end of the day, varicose veins, pigmentation; or after starting amlodipine.",
   yes:["Is it both legs, worse in the evening and better in the morning?","Did it start after a new tablet?"],no:"Is it one leg only, painful and hot?",check:"Check ABPI before compression. Switch amlodipine if needed."},
  {n:"Heart failure, kidney or liver disease",story:"Both legs, pitting, breathless lying flat, tired; or frothy urine, or liver disease.",
   yes:["Are you short of breath, especially lying flat?","Has your urine been frothy?"],no:"Normal BNP, kidney and liver tests?",check:"NT-proBNP, U&E, urine ACR, LFT, albumin."}],
 mnm:[
  {n:"Deep vein thrombosis",story:"One-sided swollen, tender calf, recent surgery, immobility, flight, cancer, pregnancy, pill or HRT.",atyp:"Little pain; swelling only.",ask:["Is it one leg only, with a painful calf?","Any recent operation, travel, cancer, pill or pregnancy?"],act:"Two-level Wells score. Likely: proximal leg ultrasound within 4 hours; if not possible, interim apixaban and scan within 24 hours. Unlikely: D-dimer."},
  {n:"Cellulitis or ruptured Baker's cyst",story:"Hot, red, spreading skin with fever; or sudden calf pain after knee swelling.",atyp:"",ask:["Is the skin red and hot, and do you feel feverish?"],act:"Antibiotics for cellulitis (flucloxacillin); exclude DVT."}],
 order:null,overlap:"Cellulitis and DVT both cause a hot, swollen leg. Redness with a spreading edge and fever favour cellulitis, but if in doubt, exclude DVT."});

V("rash",{
 think:"Most itchy rashes are eczema, contact dermatitis, urticaria, fungal infection or scabies. Is the patient unwell? Does the skin hurt or blister, or is the rash non-blanching? Those need same-day action.",
 ask:["Do you feel unwell, or have a fever?","Is the skin painful, blistering or peeling, or are your mouth or eyes sore?","Does the rash fade when you press a glass on it?","Have you started any new medicines in the last 2 months?","Any swelling of lips or tongue, or trouble breathing?"],
 cues:["Others in the house itching (scabies)","New soap, cosmetic, job, or pet","Can't sleep for itching","Embarrassed by appearance","Childhood eczema"],
 ice:{i:["You said the kids are scratching too. What do you think it is?","You mentioned you changed washing powder. Do you think that's connected?"],
  c:["You said you're embarrassed to go out. What worries you most about it?","You mentioned your friend had an allergic reaction. Is that on your mind?"],
  e:["What have you tried, and what were you hoping we could do?"],
  none:"Is there anything in particular worrying you about the rash?",
  imp:"You said the itch keeps you awake. How is it affecting you?"},
 dx:[
  {n:"Eczema or contact dermatitis",story:"Dry, red, itchy patches in flexures (atopic), or a rash matching where something touched the skin (nickel, perfume, gloves, hair dye).",
   yes:["Do you get dry, itchy patches in the creases of your elbows or knees?","Did it start where something touched your skin?"],no:"Do individual spots fade within a day?",check:"Emollients plus topical steroid by severity (e.g. hydrocortisone 1% face, clobetasone or betamethasone body). Patch testing for persistent contact dermatitis."},
  {n:"Urticaria",story:"Raised itchy wheals that move around and each fade within 24 hours; may follow a viral illness, food or drug.",
   yes:["Do the bumps come and go, each one fading within a day?"],no:"Does each patch stay in the same place for days?",check:"Non-sedating antihistamine, e.g. cetirizine 10 mg (up to 4 times the dose for chronic urticaria)."},
  {n:"Scabies or fungal infection",story:"Scabies: intense itch worse at night, others in the household itchy, burrows in finger webs and wrists. Fungal: ring with a scaly edge and clearer centre.",
   yes:["Is it worse at night, and is anyone else you live with itchy?","Is it a ring that's slowly spreading?"],no:"No one else is itchy, and it's not ring-shaped?",check:"Scabies: permethrin 5% for everyone in the household, repeated after 7 days. Fungal: skin scrapings, topical terbinafine."}],
 mnm:[
  {n:"Meningococcal sepsis",story:"Non-blanching purpuric rash in an unwell person with fever.",atyp:"Early rash can blanch; adults may look well initially.",ask:["Does the rash fade when you press a glass on it?"],act:"999; IM or IV benzylpenicillin if transfer delayed."},
  {n:"SJS/TEN, DRESS or anaphylaxis",story:"Painful skin, blistering, mucosal involvement, fever after a new drug (allopurinol, lamotrigine, carbamazepine, antibiotics); or swelling and breathing difficulty.",atyp:"",ask:["Is your skin painful or peeling, and are your mouth or eyes sore?"],act:"Stop the drug; same-day admission. Anaphylaxis: IM adrenaline, 999."}],
 order:null,overlap:"Steroid creams make fungal infections worse (tinea incognito). If an itchy ring isn't improving on steroid, scrape it."});

V("earache",{
 think:"In children: usually acute otitis media. In adults: otitis externa, or referred pain (teeth, jaw, throat). Watch for mastoiditis, and in adults, persistent one-sided earache with a normal ear can be head and neck cancer.",
 ask:["Is there any swelling or redness behind the ear, or is the ear pushed forward?","Any weakness of the face, or dizziness?","(Adult) Has it lasted over 3 weeks, with a normal-looking ear, or any trouble swallowing or a lump in the neck?","Are you diabetic or immunosuppressed, with severe pain?"],
 cues:["Child not sleeping, parent exhausted","Swimming","Wanting antibiotics","Hearing aid user","Recent flight"],
 ice:{i:["You said she's been pulling at her ear since the cold started. What do you think is going on?"],
  c:["You mentioned last time it burst. Is that what you're worried about?"],
  e:["Were you hoping for antibiotics or drops today?"],
  none:"Is there anything in particular you were worried about?",
  imp:"You said nobody's slept. How is it affecting you all?"},
 dx:[
  {n:"Acute otitis media",story:"Child, after a cold, ear pain, fever, irritable, red bulging drum; may discharge if it perforates.",
   yes:["Did it start after a cold, with a temperature?","(Child) Is she pulling at her ear?"],no:"Does it hurt when you pull on the ear or press in front of it?",check:"Most settle in 3 days. Paracetamol or ibuprofen. Antibiotics if systemically unwell, under 2 with both ears, or discharge: amoxicillin for 5 to 7 days."},
  {n:"Otitis externa",story:"Adult, swimming or eczema, itchy painful ear canal, pain on moving the pinna or tragus, discharge.",
   yes:["Does it hurt when you pull on your ear or press in front of it?","Have you been swimming, or do you use cotton buds?"],no:"Is the canal normal with a red bulging drum?",check:"Acetic acid 2% spray or a steroid-antibiotic drop (e.g. Otomize). Keep the ear dry."},
  {n:"Referred pain (teeth, TMJ, throat)",story:"Normal ear examination; pain with chewing, jaw clicking, dental problems, or a sore throat.",
   yes:["Does it hurt when you chew, or does your jaw click?","Any toothache?"],no:"Is the ear itself red or discharging?",check:"Examine teeth, TMJ, throat. Dentist for dental cause."}],
 mnm:[
  {n:"Mastoiditis",story:"Child after otitis media: swelling, redness and tenderness behind the ear, ear pushed forward, fever.",atyp:"",ask:["Is there swelling behind the ear?"],act:"Same-day ENT."},
  {n:"Necrotising otitis externa or head and neck cancer",story:"Older diabetic with severe pain and granulation tissue; or persistent one-sided ear pain with a normal ear in a smoker or drinker.",atyp:"",ask:["Has it lasted over 3 weeks with a normal-looking ear?"],act:"Necrotising: same-day ENT. Persistent unexplained otalgia: suspected cancer pathway."}],
 order:null,overlap:""});

V("red-eye",{
 think:"Painless red eye with normal vision is usually conjunctivitis or subconjunctival haemorrhage. Pain, reduced vision, light sensitivity or contact lens use means same-day eye assessment.",
 ask:["Is your vision blurred, even after blinking?","Is the eye painful, rather than gritty or itchy?","Does bright light hurt?","Do you wear contact lenses?","Have you had any injury, or anything fly into the eye?","Any headache, nausea or haloes around lights?"],
 cues:["Contact lens wearer","Child at nursery (exclusion?)","Hay fever","On blood thinners","Arthritis or bowel disease (uveitis)"],
 ice:{i:["You said it started after your little one had pink eye. What do you think it is?"],
  c:["You said you were worried about your sight. Tell me more about that."],
  e:["Were you hoping for drops today?"],
  none:"Is there anything in particular worrying you about your eye?",
  imp:"Is it stopping you working or driving?"},
 dx:[
  {n:"Conjunctivitis",story:"Gritty, red, sticky eye(s), normal vision. Bacterial: sticky discharge. Viral: watery, recent cold, often both eyes. Allergic: itchy, both eyes, hay fever.",
   yes:["Does it feel gritty rather than painful, and is your vision normal?","Is it sticky, watery or itchy?"],no:"Is it painful, with blurred vision or light sensitivity?",check:"Normal acuity. Most settle in 1 to 2 weeks; chloramphenicol drops if severe. No school exclusion needed."},
  {n:"Subconjunctival haemorrhage or episcleritis",story:"Painless bright red patch after coughing or straining (haemorrhage); mild ache with a sectoral red area (episcleritis).",
   yes:["Was it a painless bright red patch you noticed in the mirror?"],no:"Is it painful or your vision blurred?",check:"Check BP and INR if on warfarin. Reassure; settles in 2 weeks."}],
 mnm:[
  {n:"Acute angle-closure glaucoma",story:"Older, long-sighted: painful red eye, blurred vision, haloes, headache, vomiting, fixed mid-dilated pupil.",atyp:"Presents as headache and vomiting.",ask:["Do you see haloes around lights, and do you feel sick?"],act:"Same-day emergency eye unit."},
  {n:"Keratitis, uveitis or scleritis",story:"Contact lens wearer with painful red eye (keratitis); light sensitivity, small pupil, ciliary flush, ankylosing spondylitis (uveitis); severe boring pain (scleritis).",atyp:"",ask:["Do you wear contact lenses?","Does light hurt?"],act:"Same-day eye assessment."},
  {n:"Penetrating injury or chemical",story:"High-velocity injury (hammering, grinding) or chemical splash.",atyp:"",ask:["Were you hammering or grinding metal?"],act:"Chemical: irrigate now. Same-day eye unit."}],
 order:null,overlap:""});

V("dysuria",{
 think:"In a woman under 65 with dysuria and frequency, it's usually a simple UTI. Think about STIs, vaginal causes, pyelonephritis, pregnancy, and in men, prostatitis or STI. In over-65s, don't diagnose UTI from a dipstick alone.",
 ask:["Any fever, shivers or pain in your back or side?","Could you be pregnant?","Any new vaginal discharge, or a new partner?","(Man) Any pain between your legs or in your testicles, or discharge?","Any blood in your urine?","(Recurrent) Is this happening again and again?"],
 cues:["New relationship","Holiday plans","Pregnant","Recurrent episodes","Embarrassment about sexual history"],
 ice:{i:["You said it feels like the cystitis you had before. Is that what you think?"],
  c:["You mentioned a new partner. Is something worrying you about that?"],
  e:["Were you hoping for antibiotics today?"],
  none:"Is there anything in particular worrying you?",
  imp:"How is it affecting you?"},
 dx:[
  {n:"Lower UTI (cystitis)",story:"Woman, dysuria, frequency, urgency, suprapubic pain, cloudy urine, no discharge, no fever.",
   yes:["Does it burn when you pass urine, and are you going more often?","Is the urine cloudy?"],no:"Have you got a new vaginal discharge?",check:"Women under 65: diagnose on symptoms (dip if unclear). Nitrofurantoin 100 mg MR twice a day for 3 days (eGFR 45 or more), or trimethoprim if low resistance risk. Pregnancy and men: 7 days and culture."},
  {n:"STI or vaginal cause",story:"New partner, vaginal or urethral discharge, pain on sex, itching, external burning.",
   yes:["Have you noticed any discharge or itching?","Have you had a new partner in the last few months?"],no:"Is there no discharge and no new partner?",check:"NAAT for chlamydia and gonorrhoea; vulvovaginal swab."},
  {n:"Prostatitis (men)",story:"Man with dysuria, perineal or testicular pain, fever, tender prostate.",
   yes:["Do you have pain between your legs or in your bottom?"],no:"Simple dysuria with no pain or fever?",check:"Urine culture, STI test. Acute prostatitis: ciprofloxacin or trimethoprim for 14 days."}],
 mnm:[
  {n:"Pyelonephritis or urosepsis",story:"Fever, rigors, loin pain, vomiting, unwell.",atyp:"Older: confusion only.",ask:["Any fever, shivering or pain in your back?"],act:"Cefalexin or co-amoxiclav (non-pregnant, 7 days); sepsis signs or vomiting: admit."},
  {n:"Bladder cancer or pregnancy",story:"Visible haematuria, especially over 45; possible pregnancy changes antibiotic choice.",atyp:"",ask:["Any blood in your urine? Could you be pregnant?"],act:"Visible haematuria over 45 without UTI, or persisting after treatment: suspected cancer pathway."}],
 order:null,overlap:""});

V("haematuria",{
 think:"Visible blood in the urine needs a reason. If there's a UTI, treat and recheck. If not, or it persists, adults over 45 need the suspected cancer pathway for bladder or kidney cancer.",
 ask:["Is the blood visible, or found on a dipstick?","Any pain passing urine, or going more often?","Any pain in your side or back?","Have you lost weight?","Do you smoke, or have you worked with dyes, rubber or chemicals?"],
 cues:["Smoker","Frightened by seeing blood","On blood thinners","Recent heavy exercise","Period at the time"],
 ice:{i:["You said you'd been running a lot. Do you think that's connected?"],c:["You mentioned your dad's bladder cancer. Is that on your mind?"],e:["Were you expecting a scan or camera test?"],none:"Seeing blood often makes people worry about something serious. Has that crossed your mind?",imp:"How has this been affecting you?"},
 dx:[
  {n:"UTI",story:"Dysuria, frequency, cloudy urine with blood.",yes:["Does it burn or sting when you pass urine?"],no:"Is it painless blood?",check:"Culture, treat, repeat dip after treatment."},
  {n:"Stones or prostate cause",story:"Colicky loin to groin pain (stones); older man with LUTS (BPH).",yes:["Did you have severe pain in your side going to your groin?"],no:"Painless visible blood?",check:"U&E, imaging; PSA counselling in men."}],
 mnm:[
  {n:"Bladder or kidney cancer",story:"Painless visible haematuria, 45 or over; or non-visible haematuria with dysuria or raised white cells, 60 or over; smoker.",atyp:"",ask:["Was it painless?","Do you smoke?"],act:"NG12: 45+ with unexplained visible haematuria, or persisting after UTI: suspected cancer pathway. 60+ non-visible with dysuria or raised WCC: same."},
  {n:"Glomerulonephritis",story:"Non-visible haematuria with protein, raised BP or falling eGFR.",atyp:"",ask:["Any swelling, frothy urine?"],act:"ACR, U&E, BP; refer nephrology if eGFR falling or ACR high."}],
 order:null,overlap:""});

V("male-luts",{
 think:"Storage symptoms (frequency, urgency, nocturia) or voiding symptoms (weak flow, hesitancy, dribbling)? Most are benign prostatic enlargement. Think about prostate cancer, retention, infection, diabetes and evening fluids.",
 ask:["Have you been unable to pass urine at all?","Any blood in your urine or semen?","Any bone pain or weight loss?","Any back pain with leg weakness or numbness around your bottom?","Any fever or pain between your legs?"],
 cues:["Friend with prostate cancer","Disturbed nights","Worried about sex life","Wanting a PSA test","Afraid of the examination"],
 ice:{i:["You said you're up three times a night. What do you think is going on?"],c:["You mentioned your friend's prostate cancer. Is that on your mind?"],e:["Were you hoping for a blood test today?"],none:"Many men with these symptoms worry about prostate cancer. Has that crossed your mind?",imp:"You said you plan journeys around toilets. How else is it affecting you?"},
 dx:[
  {n:"Benign prostatic enlargement",story:"Over 50, weak stream, hesitancy, straining, dribbling, nocturia, smooth enlarged prostate.",yes:["Is your stream weaker, and do you have to wait to start?"],no:"Any blood or bone pain?",check:"DRE, urinalysis, U&E, PSA after counselling, frequency volume chart. Alpha-blocker (tamsulosin); add finasteride if large prostate."},
  {n:"Overactive bladder, diabetes or too much fluid at night",story:"Urgency and frequency with normal flow; thirst; tea, coffee or alcohol in the evening; evening diuretic.",yes:["Do you get sudden urges you can't put off?","How much do you drink in the evening?"],no:"Is your stream weak?",check:"Bladder diary; HbA1c. Bladder training; antimuscarinic or mirabegron."}],
 mnm:[
  {n:"Prostate cancer",story:"Hard, irregular prostate, raised PSA, bone pain, weight loss.",atyp:"Often no symptoms.",ask:["Any bone pain, blood in urine or weight loss?"],act:"Abnormal DRE or raised age-specific PSA: suspected cancer pathway."},
  {n:"Urinary retention or cauda equina",story:"Painful inability to pass urine; or painless chronic retention with overflow; saddle numbness.",atyp:"",ask:["Have you been unable to pass urine?"],act:"Acute retention: catheter, same-day. Cauda equina: emergency MRI."}],
 order:null,overlap:""});

V("discharge",{
 think:"Is it thrush, bacterial vaginosis or an STI? The character of the discharge, itch, smell and sexual history usually tell you. Pelvic pain, fever or bleeding change the picture.",
 ask:["Any pain low in your tummy, or pain during sex?","Any bleeding after sex or between periods?","Any fever?","Could you be pregnant?","Have you had a new partner, or does your partner have symptoms?"],
 cues:["New relationship","Partner had symptoms","Recurrent thrush","Embarrassment","Recent antibiotics"],
 ice:{i:["You said it feels like thrush again. Is that what you think it is?"],c:["You mentioned a new partner. Is that something you're worried about?"],e:["Were you hoping for treatment today, or a check for infections?"],none:"Some people with discharge worry about infections passed on through sex. Has that crossed your mind?",imp:"How is it affecting you and your relationship?"},
 dx:[
  {n:"Vulvovaginal candidiasis (thrush)",story:"Thick white non-smelly discharge, itching, soreness, after antibiotics, diabetes, pregnancy.",yes:["Is it itchy, with a thick white discharge?","Have you had antibiotics recently?"],no:"Does it smell fishy?",check:"Clinical diagnosis. Clotrimazole 500 mg pessary or fluconazole 150 mg oral (not in pregnancy). Recurrent (4+ a year): HbA1c, longer course."},
  {n:"Bacterial vaginosis",story:"Thin grey-white discharge with a fishy smell, worse after sex or periods, no itch.",yes:["Does it have a fishy smell, especially after sex?"],no:"Is it very itchy?",check:"pH over 4.5. Metronidazole 400 mg twice a day for 7 days (or gel)."},
  {n:"STI (chlamydia, gonorrhoea, trichomonas)",story:"New partner, discharge, intermenstrual or postcoital bleeding, dysuria, pelvic pain; trichomonas: frothy yellow-green, itch.",yes:["Have you had a new partner in the last 3 months?","Any bleeding after sex or between periods?"],no:"Long-term partner, no other symptoms?",check:"Vulvovaginal NAAT; refer GUM for partner notification."}],
 mnm:[
  {n:"Pelvic inflammatory disease",story:"Lower abdominal pain, deep dyspareunia, abnormal bleeding, cervical motion tenderness, fever.",atyp:"Mild or no symptoms.",ask:["Any pain low in your tummy or deep inside during sex?"],act:"Treat empirically (ceftriaxone IM plus doxycycline plus metronidazole for 14 days); unwell or pregnant: admit."},
  {n:"Cervical cancer or foreign body",story:"Bloodstained, offensive discharge; postcoital bleeding; abnormal cervix; retained tampon.",atyp:"",ask:["Any bleeding after sex? Is your smear up to date?"],act:"Abnormal-looking cervix: suspected cancer pathway."}],
 order:null,overlap:""});

V("heavy-periods",{
 think:"How heavy, and what's the impact? Most is dysfunctional uterine bleeding. Look for fibroids, polyps, adenomyosis, thyroid or bleeding disorders, and endometrial cancer in older women or those with risk factors.",
 ask:["Are you bleeding between periods or after sex?","Are you over 45, or have you had persistent irregular bleeding?","Do you get pelvic pain or pressure, or have you felt a lump?","Are you feeling tired, breathless or dizzy?","Do you bruise easily or bleed a lot after dental work?"],
 cues:["Flooding, leaking at work","Avoiding social events","Wanting to avoid hormones","Fertility plans","Relative with a hysterectomy or cancer"],
 ice:{i:["You said it's got worse since your 40s. What do you think is going on?"],c:["You mentioned your aunt's womb cancer. Is that on your mind?"],e:["Were you hoping for tablets, a coil, or to be referred?"],none:"Some women worry heavy periods mean something serious. Has that crossed your mind?",imp:"You said you've had to leave work early. How else is it affecting you?"},
 dx:[
  {n:"Heavy menstrual bleeding with no structural cause",story:"Regular heavy periods, flooding, clots, normal examination.",yes:["Do you flood through pads or need to change at night?","Are your periods regular?"],no:"Any bleeding between periods?",check:"FBC. LNG-IUS (Mirena) first; or tranexamic acid plus mefenamic acid, combined pill, or oral progestogen."},
  {n:"Fibroids, adenomyosis or hypothyroidism",story:"Pelvic pressure, enlarged uterus, painful heavy periods (adenomyosis); tired, cold, weight gain (thyroid).",yes:["Any pressure, frequency of urine, or a swollen tummy?","Are your periods very painful as well as heavy?"],no:"Normal-sized uterus on examination?",check:"Pelvic ultrasound if uterus palpable or symptoms suggest; TFT if symptomatic."}],
 mnm:[
  {n:"Endometrial or cervical cancer",story:"Over 45 with persistent intermenstrual bleeding or treatment failure; risk factors: obesity, PCOS, tamoxifen, diabetes, Lynch.",atyp:"",ask:["Any bleeding between periods or after sex?"],act:"Ultrasound and refer for hysteroscopy/biopsy; abnormal cervix: suspected cancer pathway."},
  {n:"Severe anaemia or bleeding disorder",story:"Very low haemoglobin, breathless, or heavy periods since menarche, family history.",atyp:"",ask:["Have you had heavy bleeding since your periods started?"],act:"FBC; coagulation and von Willebrand screen."}],
 order:null,overlap:""});

V("pelvic-pain",{
 think:"First: could she be pregnant (ectopic)? Then acute or chronic? Acute: ectopic, PID, torsion, appendicitis, ruptured cyst. Chronic: dysmenorrhoea, endometriosis, IBS, adhesions, and in older women, ovarian cancer.",
 ask:["When was your last period, and could you be pregnant?","Did it come on suddenly and severely?","Any fever, or new discharge?","Any shoulder-tip pain or feeling faint?","(Over 50) Are you feeling bloated, full quickly, or passing urine more often?"],
 cues:["Trying to conceive","Painful sex affecting relationship","Off school or work with periods","Family history of endometriosis or ovarian cancer","Past STI"],
 ice:{i:["You said it's always been bad with periods. What do you think is going on?"],c:["You mentioned you've been trying for a baby. Is that something you're worried about?"],e:["Were you hoping for a scan, or a referral?"],none:"Is there anything in particular you've been worried it might be?",imp:"You said you miss days every month. How is it affecting you?"},
 dx:[
  {n:"Primary dysmenorrhoea or endometriosis",story:"Cramping pain with periods since teens (primary); worsening painful periods, deep dyspareunia, painful bowel movements, subfertility (endometriosis).",yes:["Is the pain mainly around your periods?","Is sex painful deep inside?"],no:"Is the pain unrelated to your cycle?",check:"NSAID (mefenamic acid) and/or combined pill; suspected endometriosis: ultrasound, refer gynaecology if not responding."},
  {n:"PID or ovarian cyst",story:"PID: new partner, discharge, fever, cervical excitation. Cyst: one-sided ache, mid-cycle.",yes:["Any new discharge or partner?","Is it on one side?"],no:"Normal swabs and scan?",check:"NAAT; pelvic ultrasound."},
  {n:"IBS or urinary cause",story:"Bloating, bowel changes eased by defecation; dysuria, frequency.",yes:["Does opening your bowels ease it?","Any burning passing urine?"],no:"Is it linked to your cycle?",check:"Urine dip; IBS criteria."}],
 mnm:[
  {n:"Ectopic pregnancy",story:"Missed period, one-sided pain, bleeding, shoulder-tip pain, faint.",atyp:"Diarrhoea, or no missed period.",ask:["Could you be pregnant?"],act:"Pregnancy test; positive with pain: early pregnancy unit same day, 999 if unstable."},
  {n:"Ovarian torsion",story:"Sudden severe one-sided pain with vomiting, often with a known cyst.",atyp:"",ask:["Did it come on suddenly with vomiting?"],act:"Same-day gynaecology."},
  {n:"Ovarian cancer",story:"Over 50, persistent bloating, early satiety, pelvic pain, urinary frequency, new IBS symptoms.",atyp:"",ask:["Have you been bloated most days, or full quickly?"],act:"CA125; raised: ultrasound; ascites or mass: suspected cancer pathway."}],
 order:null,overlap:""});

V("breast-lump",{
 think:"Most breast lumps in younger women are fibroadenomas or cysts, but the decision rests on age and examination. Women 30 and over with an unexplained lump go on the suspected cancer pathway.",
 ask:["Any skin dimpling, puckering or nipple change?","Any blood from the nipple?","Any lump in the armpit?","Is it painful, hot and red (abscess)?","Have you had breast or ovarian cancer in the family?"],
 cues:["Friend or relative with breast cancer","Found it in the shower and panicked","Breastfeeding","On HRT","Fear of the examination"],
 ice:{i:["You said it seems to change with your periods. What do you think it might be?"],c:["You mentioned your mum's breast cancer. Is that what's worrying you?","You said you haven't slept since you found it. What's going through your mind?"],e:["Were you expecting to be referred?"],none:"Finding a lump makes many women worry about cancer. Has that been on your mind?",imp:"How has it been affecting you since you found it?"},
 dx:[
  {n:"Fibroadenoma or cyst",story:"Under 35: smooth, rubbery, mobile lump (fibroadenoma). 40s to menopause: smooth, round, sometimes tender lump appearing suddenly (cyst).",yes:["Is it smooth and does it move around under your fingers?","Has it changed with your periods?"],no:"Is it hard, fixed or with skin changes?",check:"Under 30 with non-suspicious lump: routine referral or review after a period. 30 and over: suspected cancer pathway."},
  {n:"Fibrocystic change or infection",story:"Lumpy tender breasts before periods; or a hot, red, tender area when breastfeeding (mastitis/abscess).",yes:["Does it get more lumpy and tender before your period?"],no:"Is it a single distinct lump?",check:"Review after a period; mastitis: flucloxacillin; abscess: same-day surgical."}],
 mnm:[
  {n:"Breast cancer",story:"Hard, irregular, fixed lump, skin tethering or peau d'orange, nipple inversion or bloody discharge, axillary lump.",atyp:"Men; inflammatory cancer looking like mastitis.",ask:["Have you noticed any skin dimpling or nipple change?"],act:"30 and over with unexplained lump, or 50 and over with nipple discharge, retraction or change: suspected cancer pathway. Under 30: consider non-urgent."}],
 order:null,overlap:""});

V("anxiety",{
 think:"Is it generalised anxiety, panic, a reaction to stress, or part of depression, PTSD or substance use? Then check for physical mimics (thyroid, arrhythmia, caffeine, medicines) and risk.",
 ask:["Have you had thoughts of harming yourself or ending your life?","How much alcohol, caffeine or other substances are you using?","Has anything frightening or traumatic happened?","Any palpitations, weight loss, tremor or heat intolerance?","How's your mood, and are you still enjoying things?"],
 cues:["“I can't switch off”","Avoiding places or people","Recent trauma or crisis","Fear of a heart attack during panic","Using alcohol to relax"],
 ice:{i:["You said you can't switch off at night. What do you think is driving it?","You mentioned the panic attacks started after the accident. How do you make sense of that?"],
  c:["You said during the attacks you feel you're going to die. What goes through your mind?"],
  e:["Were you hoping for talking therapy, tablets, or something else?"],
  none:"Some people worry that anxiety means they're losing control or going mad. Has anything like that crossed your mind?",
  imp:"You said you've stopped going to the shops. What else is it stopping you doing?"},
 dx:[
  {n:"Generalised anxiety disorder",story:"Excessive worry about many things most days for 6 months, restless, tense, poor sleep and concentration.",yes:["Do you find it hard to stop worrying about lots of different things?","Has it been going on for months?"],no:"Do you have sudden attacks of intense fear out of the blue?",check:"GAD-7. Self-help, then CBT or applied relaxation; SSRI (sertraline) if needed."},
  {n:"Panic disorder",story:"Recurrent sudden attacks of intense fear with palpitations, breathlessness, chest tightness, tingling, peaking within 10 minutes; fear of further attacks.",yes:["Do the attacks come suddenly, peak within minutes, and then settle?","Do you worry about having another?"],no:"Is the anxiety constant, without attacks?",check:"CBT; SSRI. Avoid benzodiazepines."},
  {n:"PTSD, depression or substance-related",story:"Flashbacks, nightmares, avoidance after trauma; low mood and anhedonia; alcohol or stimulant use.",yes:["Do memories of something that happened keep coming back?","How much do you drink?"],no:"No trauma, and mood otherwise fine?",check:"PTSD: refer for trauma-focused CBT or EMDR; AUDIT-C."}],
 mnm:[
  {n:"Suicide risk",story:"Hopelessness, plans, alcohol, recent crisis.",atyp:"",ask:["Have things ever felt so bad you've thought of ending your life?"],act:"Plans or intent: same-day crisis team."},
  {n:"Physical cause",story:"Hyperthyroidism, arrhythmia, phaeochromocytoma, hypoglycaemia, medicines (salbutamol, levothyroxine excess, steroids).",atyp:"",ask:["Any weight loss, tremor, palpitations?"],act:"TFT; ECG if palpitations."}],
 order:null,overlap:""});

V("insomnia",{
 think:"Is it short-term (stress), or chronic insomnia? Look for the cause: low mood, anxiety, pain, nocturia, medicines, caffeine, alcohol, shift work, and sleep apnoea or restless legs.",
 ask:["Do you snore loudly or stop breathing in your sleep, and fall asleep during the day?","Do you get an urge to move your legs in the evening?","How has your mood been?","Do you drink alcohol or caffeine in the evening?","Are you sleepy when driving?"],
 cues:["Shift work, new baby","Worry at night","Wanting sleeping tablets","Pain","Screens in bed"],
 ice:{i:["You said your mind races at night. What do you think is keeping you awake?"],c:["You mentioned you're worried about driving tired. Tell me more."],e:["You mentioned sleeping tablets. Were you hoping for some today?"],none:"Some people worry poor sleep is damaging their health. Has that crossed your mind?",imp:"How is it affecting your days?"},
 dx:[
  {n:"Primary insomnia or poor sleep habits",story:"Trouble getting to or staying asleep at least 3 nights a week, screens, irregular hours, caffeine, worry about sleep.",yes:["Do you lie awake worrying about not sleeping?","Do you use your phone in bed or nap in the day?"],no:"Do you wake refreshed?",check:"Sleep diary. Sleep hygiene and CBT for insomnia (CBT-I, e.g. Sleepio). Hypnotics only short term (z-drug up to 2 weeks)."},
  {n:"Depression, anxiety, pain or medicines",story:"Early morning waking with low mood; worry; pain; nocturia; steroids, SSRIs, beta-blockers, decongestants.",yes:["Do you wake early and can't get back to sleep, feeling low?","Has a tablet changed recently?"],no:"Is your mood good, with no pain?",check:"PHQ-9, GAD-7, medication review."},
  {n:"Restless legs",story:"Uncomfortable urge to move the legs in the evening, eased by moving; iron deficiency, pregnancy, kidney disease.",yes:["Do your legs feel uncomfortable at night, eased by moving them?"],no:"No leg symptoms?",check:"Ferritin (aim over 75); dopamine agonist if severe."}],
 mnm:[
  {n:"Obstructive sleep apnoea",story:"Overweight, loud snoring, witnessed apnoeas, daytime sleepiness, hypertension.",atyp:"",ask:["Does your partner say you stop breathing in your sleep?","Do you nod off while driving?"],act:"Epworth/STOP-BANG; refer sleep clinic. Sleepy driving: stop driving, DVLA."}],
 order:null,overlap:""});

V("memory",{
 think:"Is it normal ageing, depression, a reversible cause (medicines, thyroid, B12, alcohol), delirium, or dementia? Acute onset or fluctuating confusion is delirium until proven otherwise. A collateral history from someone who knows them is essential.",
 ask:["Has it come on suddenly over hours or days, or does it come and go?","Have there been any falls or head injuries, especially on blood thinners?","Any new tablets?","How much alcohol do you drink?","Is anyone worried about your safety: getting lost, leaving the gas on, driving, money?"],
 cues:["Family member brought them","Driving concerns","A parent who had dementia","Low mood","Patient minimising (“I'm fine”)"],
 ice:{i:["You said you keep losing your keys. What do you make of it?"],c:["You mentioned your mum had Alzheimer's. Is that what's worrying you?","Your daughter said she's worried. Are you worried too?"],e:["Were you hoping for a memory test today?"],none:"Some people with memory problems worry about dementia. Has that crossed your mind?",imp:"You said you've stopped driving. How else is it affecting you?"},
 dx:[
  {n:"Mild cognitive impairment or age-related change",story:"Older, mild forgetfulness (names, where things are), independent, aware of the problem.",yes:["Do you forget names and where you put things, but manage everything at home?"],no:"Have family noticed you getting lost or repeating yourself a lot?",check:"Cognitive test (6CIT, Mini-Cog). Review in 6 to 12 months."},
  {n:"Depression, medicines or reversible causes",story:"Low mood, poor concentration; anticholinergics, benzodiazepines, opioids; hypothyroidism, B12 deficiency, alcohol, poor sleep.",yes:["How has your mood been?","Which tablets do you take?"],no:"Normal mood, bloods and medicines?",check:"FBC, U&E, calcium, LFT, TFT, B12, folate, HbA1c; ACB score."}],
 mnm:[
  {n:"Dementia",story:"Progressive memory loss over months with impact on daily life, repeating, getting lost, often noticed by family more than patient.",atyp:"Behaviour or personality change first (frontotemporal); fluctuations and hallucinations (Lewy body).",ask:["Has anyone noticed you repeating yourself or getting lost?"],act:"Bloods, cognitive test; refer memory clinic. Capacity, LPA, driving (DVLA)."},
  {n:"Delirium or subdural haematoma",story:"Sudden or fluctuating confusion, drowsy; infection, constipation, retention, medicines; fall on anticoagulants.",atyp:"Hypoactive delirium: quiet and withdrawn.",ask:["Did it come on over days? Any falls?"],act:"Find and treat cause; same-day if unwell or head injury on anticoagulants."}],
 order:null,overlap:"Depression can look like dementia (pseudodementia): patients with depression often complain about their memory more than their family does."});

V("child-fever",{
 think:"Most fever in children is viral. Use the NICE traffic light system to spot serious illness: look at colour, activity, breathing, hydration and other signs. Under 3 months with 38°C or more is high risk.",
 ask:["(Under 3 months) Has the temperature been 38 or more?","Is your child unusually sleepy, floppy, or hard to wake?","Have you noticed a rash that doesn't fade when you press a glass on it?","Is the breathing fast or noisy, or are they grunting?","How many wet nappies, and are they drinking?","Has there been a fit?"],
 cues:["Parent's instinct that something is wrong","First child","Fever for 5 days or more","Nursery pressure","A friend's child who had meningitis"],
 ice:{i:["You said she's not herself. What do you think is going on?"],c:["You mentioned your friend's son had meningitis. Is that what's worrying you?","You said this feels different. What's worrying you most?"],e:["Were you hoping for antibiotics, or to be reassured?"],none:"Many parents worry about meningitis when their child has a high temperature. Has that crossed your mind?",imp:"How have you all been coping at night?"},
 dx:[
  {n:"Viral illness",story:"Cold symptoms, alert and interactive when temperature down, drinking, normal colour and breathing.",yes:["Is she playing and drinking when the temperature comes down?","Has she got a runny nose or cough?"],no:"Is she drowsy or floppy even when the fever is down?",check:"Green on traffic light: home with paracetamol or ibuprofen (not together routinely), fluids, safety-net."},
  {n:"UTI, otitis media or pneumonia",story:"Smelly urine, vomiting (UTI); pulling ear (otitis); fast breathing, cough (pneumonia).",yes:["Any vomiting, or smelly urine?","Is she breathing fast?"],no:"No focus on examination?",check:"Urine sample in under 5s with fever and no source; examine ears, chest."}],
 mnm:[
  {n:"Meningitis or sepsis",story:"Drowsy, floppy, mottled or pale, cold hands with fever, non-blanching rash, bulging fontanelle, neck stiffness.",atyp:"Infants: poor feeding, irritability, no rash.",ask:["Is she hard to wake, floppy or not responding normally?","Any rash that doesn't fade?"],act:"999. IM benzylpenicillin if meningococcal suspected (under 1: 300 mg; 1 to 9 years: 600 mg)."},
  {n:"Kawasaki disease",story:"Fever 5 days or more with red eyes, red cracked lips, rash, swollen hands and feet, neck node.",atyp:"Incomplete forms in infants.",ask:["Has the fever lasted 5 days or more?"],act:"Same-day paediatrics."}],
 order:null,overlap:""});

V("child-cough",{
 think:"Most coughs and wheezes in children are viral. Look for signs of respiratory distress, and for croup, bronchiolitis in infants, asthma, pneumonia, and an inhaled foreign body.",
 ask:["Is your child struggling to breathe: sucking in under the ribs, grunting, or too breathless to feed?","Have their lips gone blue, or have they stopped breathing for a moment?","Did it start suddenly after choking on something?","Do they make a whooping noise after coughing fits?","How much are they drinking or feeding?"],
 cues:["Sleepless nights","Nursery wanting them home","Family history of asthma","Parental smoking","Wanting antibiotics or an inhaler"],
 ice:{i:["You said it's worse at night and with running. What do you think it might be?"],c:["You mentioned her breathing frightened you last night. What were you most worried about?"],e:["Were you hoping for an inhaler or antibiotics?"],none:"Many parents worry about their child's breathing with a bad cough. What's been worrying you?",imp:"How has everyone been sleeping?"},
 dx:[
  {n:"Viral URTI or bronchiolitis",story:"Cold symptoms; bronchiolitis: under 1, cough, fast breathing, wheeze and crackles, poor feeding, peaking days 3 to 5.",yes:["Did it start with a cold?","(Baby) Is she feeding less than usual?"],no:"Is she struggling to breathe or feeding less than half?",check:"Sats, rate, feeding. Bronchiolitis: admit if sats under 92%, apnoea, severe distress, feeding under 50%."},
  {n:"Viral-induced wheeze, asthma or croup",story:"Wheeze with colds only (viral-induced); interval symptoms, atopy (asthma); barking cough, stridor, worse at night, 6 months to 3 years (croup).",yes:["Does she wheeze only with colds, or also between colds?","Is the cough like a bark, with a noise on breathing in?"],no:"No wheeze or stridor?",check:"Croup: single dose dexamethasone 0.15 mg/kg. Wheeze: salbutamol via spacer."}],
 mnm:[
  {n:"Pneumonia or sepsis",story:"Fever, fast breathing, recession, crackles, unwell, low sats.",atyp:"",ask:["Is she breathing fast or working hard to breathe?"],act:"Amber/red: same-day assessment or admission."},
  {n:"Inhaled foreign body or pertussis",story:"Sudden onset after choking, one-sided wheeze; whoop or vomiting after coughing fits, apnoea in infants.",atyp:"",ask:["Did it start suddenly after choking?"],act:"Foreign body: same-day referral. Pertussis under 6 months: admit; notify."}],
 order:null,overlap:""});

V("numbness",{
 think:"Where is it, and is it one nerve, a pattern (glove and stocking), one side of the body, or both legs? Sudden one-sided numbness is a stroke or TIA. Gradual symmetrical feet numbness is neuropathy (diabetes, B12, alcohol).",
 ask:["Did it come on suddenly, with weakness, face drooping or speech problems?","Any numbness around your bottom or problems with bladder or bowels?","Any weakness, clumsiness or trouble walking?","Any visual loss or double vision in the past (MS)?","Are you diabetic, or how much do you drink?"],
 cues:["Fear of stroke or MS","Typing or manual work","Diabetes","Vegan or on metformin (B12)","Pregnant (carpal tunnel)"],
 ice:{i:["You said it's worse at night in your hand. What do you think is going on?"],c:["You mentioned your friend's MS. Is that what's worrying you?"],e:["Were you hoping for a nerve test or scan?"],none:"Some people with numbness worry about a stroke or MS. Has that crossed your mind?",imp:"Is it affecting your work or sleep?"},
 dx:[
  {n:"Carpal tunnel syndrome",story:"Tingling in thumb, index and middle fingers, worse at night, shaking the hand helps; pregnancy, hypothyroidism, diabetes, repetitive wrist use.",yes:["Do the thumb and first fingers tingle, waking you at night?","Does shaking your hand help?"],no:"Is your little finger affected too?",check:"Phalen's, Tinel's. Wrist splint at night, steroid injection; thenar wasting: refer."},
  {n:"Peripheral neuropathy or B12 deficiency",story:"Gradual symmetrical numbness in feet then hands (glove and stocking); diabetes, alcohol, B12 deficiency (metformin, vegan), chemotherapy.",yes:["Did it start in both feet and creep up?","Are you diabetic, or take metformin?"],no:"Is it only on one side of the body?",check:"HbA1c, B12, folate, TFT, U&E, LFT, alcohol history."}],
 mnm:[
  {n:"Stroke or TIA",story:"Sudden one-sided numbness of face, arm or leg, with weakness or speech problems.",atyp:"",ask:["Did it come on suddenly on one side?"],act:"Now: 999. Resolved: TIA clinic within 24 hours."},
  {n:"Multiple sclerosis or cord compression",story:"Young adult with numbness lasting days, past visual loss or bladder symptoms (MS); bilateral leg numbness with a sensory level, back pain, cancer (cord).",atyp:"",ask:["Have you ever lost vision in one eye with pain?","Is it both legs, with back pain?"],act:"MS: refer neurology. Cord compression: same-day MRI."}],
 order:null,overlap:""});

V("hot-flushes",{
 think:"In a woman 45 or over with flushes and irregular or absent periods, perimenopause or menopause is a clinical diagnosis. Under 40, think premature ovarian insufficiency. Exclude other causes of flushing and sweats if atypical.",
 ask:["(Under 40 to 45) Have your periods stopped or become irregular?","Any bleeding after your periods have stopped for 12 months?","Any weight loss, night sweats drenching the bed, or lumps?","Have you had breast cancer or a blood clot?","How is your mood?"],
 cues:["Worried about HRT and breast cancer","Partner relationship strain","Work performance","Mother had early menopause","Using alternative remedies"],
 ice:{i:["You said you think it's the change. Is that what you think it is?"],c:["You mentioned your friend's breast cancer. Is that something you worry about with HRT?"],e:["Were you hoping to start HRT today?"],none:"Many women have worries about HRT. Is there anything on your mind about it?",imp:"You said you're struggling at work. How else is it affecting you?"},
 dx:[
  {n:"Perimenopause or menopause",story:"45 or over, flushes, night sweats, irregular periods, low mood, poor sleep, vaginal dryness, joint aches.",yes:["Have your periods become irregular or stopped?","Do you get hot flushes and night sweats?"],no:"Are your periods regular and unchanged?",check:"Clinical diagnosis 45 and over (no FSH needed). HRT: estrogen (e.g. transdermal estradiol) plus progestogen if uterus (e.g. micronised progesterone or Mirena); vaginal estrogen for local symptoms."},
  {n:"Thyroid, anxiety or medicines",story:"Weight loss, tremor, palpitations; anxiety; SSRIs, tamoxifen, opioids.",yes:["Any weight loss, tremor or racing heart?","Any new tablets?"],no:"Normal TFT?",check:"TFT."}],
 mnm:[
  {n:"Premature ovarian insufficiency",story:"Under 40 with menopausal symptoms and absent periods.",atyp:"",ask:["(Under 40) Have your periods stopped?"],act:"FSH twice 4 to 6 weeks apart; HRT or combined pill until at least 51."},
  {n:"Lymphoma, TB or postmenopausal bleeding",story:"Drenching sweats with weight loss and lumps; bleeding after 12 months of no periods.",atyp:"",ask:["Any drenching sweats with weight loss?","Any bleeding after your periods stopped?"],act:"Investigate; PMB on HRT: follow BMS unscheduled bleeding guidance."}],
 order:null,overlap:""});
