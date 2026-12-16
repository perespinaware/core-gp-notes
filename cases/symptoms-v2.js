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
