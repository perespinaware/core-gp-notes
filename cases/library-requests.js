/* Road to GP · clinical library: requests (17 Dec 2026).
   Each: think, ask (key questions), criteria (rules, eligibility, law), offer (options), red (red flags), no (saying no well).
   For revision; written from UK guidance (FSRH, NICE, GMC, DVLA, BMA) at the time of writing: check current rules. */
function Q(id,name,aka,o){E("req",id,name,aka,o)}

Q("req-contraception","Starting or switching contraception",["contraception","the pill","coil","implant","injection"],{
 think:"Find out what matters to them (effectiveness, periods, hormones, reversibility), check UKMEC, and offer LARC as most effective.",
 ask:["What's most important to you in a method?","Any migraine with aura, clots, high BP, breast cancer, smoking (35+)?","Any chance you could be pregnant now?","Any medicines (enzyme inducers)?"],
 criteria:["UKMEC categories 1 to 4","Under 16: Fraser guidelines and safeguarding","Pregnancy reasonably excluded (FSRH criteria) before quick start"],
 offer:["LARC: copper IUD, LNG-IUS (Mirena), implant (Nexplanon), injection","Pills: COC, POP (desogestrel)","Barrier methods; condoms for STI protection"],
 red:["Coercion, under 13, CSE indicators"],no:"That method isn't safe for you because of your migraines with aura, as it raises the risk of stroke. Let's look at the options that are both safe and fit what you want."});

Q("req-preconception","Pre-pregnancy advice",["preconception","planning pregnancy","folic acid"],{
 think:"Folic acid, medicines review, chronic disease optimisation, vaccines, lifestyle.",
 ask:["Any long-term conditions or regular medicines?","Do you smoke, drink, or use drugs?","Are your vaccinations up to date (MMR, chickenpox)?","Any previous pregnancy problems?"],
 criteria:["Folic acid 400 micrograms daily (5 mg if diabetes, BMI 30+, epilepsy drugs, previous NTD, family history, sickle cell, coeliac)","Teratogens: valproate, isotretinoin, methotrexate, warfarin, ACEi, statins: review before conception"],
 offer:["Folic acid ± vitamin D","Specialist pre-pregnancy clinic (diabetes, epilepsy)","Smoking cessation, alcohol advice"],red:["On teratogenic drug and already pregnant: urgent review"],no:""});

Q("req-top","Termination of pregnancy request",["abortion","TOP","unwanted pregnancy"],{
 think:"Non-judgemental support, confirm gestation, exclude ectopic, discuss options, refer promptly, and screen for coercion and safeguarding.",
 ask:["How many weeks since your last period?","Any pain or bleeding?","Have you had time to think about your options? Does anyone know?","Is anyone pressuring you?"],
 criteria:["Abortion Act 1967 (England, Wales, Scotland): two doctors, up to 24 weeks for most grounds","Self-referral to providers is available","Conscientious objection: you must refer promptly to another doctor (GMC)"],
 offer:["Refer or signpost to local abortion service (medical or surgical)","Contraception afterwards","STI screen"],red:["Under 16 or CSE concerns","Domestic abuse or coercion","Pain and bleeding: ectopic"],no:""});

Q("req-meds-pregnancy","Medicines in pregnancy or breastfeeding",["safe in pregnancy","breastfeeding medicines","UKTIS"],{
 think:"Use UKTIS/bumps (pregnancy) and SPS/Lactation resources (breastfeeding). Weigh risk of untreated illness against drug risk.",
 ask:["How many weeks pregnant, or how old is the baby?","What's the medicine for, and how long have you taken it?","Have you stopped anything already?"],
 criteria:["Common safe choices: paracetamol, sertraline (breastfeeding), nitrofurantoin (avoid near term), cefalexin","Avoid: NSAIDs in third trimester, ACEi, statins, warfarin, valproate, isotretinoin"],
 offer:["Check UKTIS/bumps leaflets","Discuss with specialist if complex"],red:["Stopped essential medicine abruptly (antiepileptic, antidepressant)"],no:""});

Q("req-hrt","HRT request",["HRT","menopause treatment","hormone replacement"],{
 think:"Diagnose menopause clinically (45+). Explain benefits and risks in absolute terms; choose estrogen route and progestogen. Transdermal estrogen has no increased VTE risk.",
 ask:["What symptoms bother you most?","Do you still have a womb?","Any breast cancer, clots, liver disease, migraine with aura?","Any unexplained bleeding?"],
 criteria:["Contraindications: breast cancer, undiagnosed bleeding, active VTE (oral), active liver disease","Uterus: add progestogen (micronised progesterone, LNG-IUS)","Under 40: POI, treat until 51"],
 offer:["Transdermal estradiol (gel or patch) + micronised progesterone or Mirena","Vaginal estrogen for urogenital symptoms (safe long-term, no progestogen needed)","Non-hormonal: CBT; fezolinetant per NICE; SSRIs"],red:["Postmenopausal bleeding"],no:""});

Q("req-weight","Help with weight loss, including GLP-1 requests",["weight loss injection","Wegovy","Mounjaro","obesity"],{
 think:"Assess BMI, comorbidities and readiness. Tier 2 lifestyle services first. Weight-loss GLP-1s on the NHS are via specialist services per NICE criteria (tirzepatide phased primary care rollout); warn about online purchases.",
 ask:["What have you tried before?","Any diabetes, high BP, sleep apnoea, joint pain?","Any eating disorder history?","Are you buying injections online?"],
 criteria:["NICE: semaglutide/tirzepatide criteria by BMI and comorbidity via specialist or local rollout","Avoid in pregnancy, history of pancreatitis, medullary thyroid cancer"],
 offer:["Tier 2 weight management, NHS digital programme","Orlistat","Refer tier 3 or bariatric if criteria met"],red:["Eating disorder, unregulated online injections"],no:"I can't prescribe that injection here, because on the NHS it's only through the specialist service for people who meet certain criteria. Let's look at what I can offer and whether you'd qualify for a referral."});

Q("req-antibiotics","Wanting antibiotics",["antibiotic request","antibiotics for cold"],{
 think:"Explore ICE, examine, use decision tools (FeverPAIN, CRB-65, NICE NG antibiotic guidance), and consider a back-up prescription.",
 ask:["What were you hoping antibiotics would do?","What's worrying you most?","How have you been managing?"],
 criteria:["Most respiratory infections are viral and self-limiting","Back-up prescription when borderline"],
 offer:["Self-care, symptom relief","Back-up prescription with clear instructions","Safety-net"],red:["Sepsis signs, focal chest signs, immunosuppression"],no:"I can see how rough you feel. This sounds like a virus, and antibiotics won't speed it up but could give you side effects. Here's what will help, and here's exactly when to come back."});

Q("req-hypnotics","Wanting sleeping tablets, benzodiazepines or opioids",["sleeping tablets","diazepam","zopiclone","codeine request"],{
 think:"Understand the need, assess risk of dependence and misuse, offer effective alternatives. Short courses only where justified.",
 ask:["What's been happening that's made this hard?","What have you tried?","Have you taken these before, and from where?","How much alcohol do you drink?"],
 criteria:["Z-drugs: up to 2 weeks for severe insomnia","Benzodiazepines: short term for severe anxiety only","Controlled drugs: check records, don't prescribe early"],
 offer:["CBT-I (Sleepio), sleep hygiene","Talking therapies, SSRIs for anxiety","Pain: non-drug and non-opioid options"],red:["Drug-seeking (lost scripts, early requests)","Mixing with alcohol or opioids"],no:"I'm not going to prescribe diazepam, because it quickly loses effect and can become hard to stop. I do want to help with what's going on, so let's look at what works longer-term."});

Q("req-abroad","Prescription for medicines bought abroad or privately",["private prescription","medicines from abroad","continue private treatment"],{
 think:"You're responsible for what you prescribe. Check the indication, evidence, licensing in the UK, local formulary, and whether you have the competence and monitoring in place.",
 ask:["What is it for, and who started it?","Do you have documentation?","How long have you been on it?"],
 criteria:["GMC: prescribe only within competence, with adequate information","NHS doesn't have to take over private care","Unlicensed or non-formulary drugs: may decline"],
 offer:["Equivalent UK formulary medicine","Referral for NHS assessment","Continue private supply"],red:["Unknown substances, controlled drugs, counterfeit risk"],no:"I can't take over prescribing this, because it isn't something I can safely monitor here. I can refer you for an NHS assessment, or you can continue with the private clinic."});

Q("req-shared-care","Shared-care request from a private clinic (e.g. ADHD)",["private ADHD","shared care request","private psychiatrist"],{
 think:"Shared care is voluntary and requires a formal agreement, specialist monitoring and your competence. Check local ICB policy on private diagnoses.",
 ask:["Who diagnosed you, and when?","Has your dose been stable?","What monitoring is the clinic doing?"],
 criteria:["Accept only with a valid shared-care agreement and stable dose","Local policy may require NHS assessment","Can decline; must explain"],
 offer:["Agree shared care per protocol","Refer to NHS service","Continue private prescribing"],red:["Cardiovascular risk, misuse"],no:"I'm not able to agree to shared care on this, because our local policy needs an NHS specialist to oversee it. I can refer you, and in the meantime the private clinic would need to keep prescribing."});

Q("req-scan","Wanting a scan or test",["want a scan","MRI request","worried well","blood tests request"],{
 think:"Explore why (ICE). Tests can cause harm (incidental findings, false reassurance). Explain your reasoning and safety-net.",
 ask:["What are you hoping the scan would show?","What's worrying you most?","Has something happened that made you want it now?"],
 criteria:["Request tests when the result would change management"],
 offer:["Examination and explanation","Watchful waiting with a plan","Test if clinically indicated"],red:["Genuine red flags: test or refer"],no:"I understand you want certainty. A scan wouldn't show what's causing this kind of back pain and could find harmless things that worry you more. Here's what would make me arrange one."});

Q("req-referral","Wanting a referral or second opinion",["second opinion","referral request"],{
 think:"Patients can request a second opinion but have no automatic right to one. Consider whether referral would change management, respect autonomy, and offer choice of provider.",
 ask:["What are you hoping a specialist would do?","What hasn't worked so far?","What's worrying you?"],
 criteria:["NHS Constitution: right to choice of provider for first outpatient appointments","No legal right to a second opinion, but should be considered reasonably"],
 offer:["Referral (with choice)","Advice and guidance","Second opinion in GP practice"],red:[],no:""});

Q("req-results","\"Can you explain my results?\"",["explain results","test results"],{
 think:"Check what they've seen (NHS App), what they understand, and what they're worried about. Explain in plain language with a clear next step.",
 ask:["What have you seen, and what did you make of it?","What's worrying you most?"],criteria:[],offer:["Plain explanation, next step, written info"],red:["Results needing urgent action not yet acted on"],no:""});

Q("req-fitnote","Fit note or fitness for work",["sick note","fit note","statement of fitness"],{
 think:"Fit notes cover more than 7 days off (self-certify first 7). Consider 'may be fit for work' with adjustments. Be honest about fitness.",
 ask:["What does your job involve?","What can and can't you do at the moment?","What would help you get back?"],
 criteria:["Any registered healthcare professional can issue (since 2022)","Can be backdated if assessed","Self-certification for first 7 days"],
 offer:["'May be fit' with phased return, amended duties, altered hours, workplace adaptations","Occupational health, Access to Work"],red:["Safety-critical role with impairment"],no:"I can't say you're unfit for any work, but I can recommend lighter duties and a phased return while you recover."});

Q("req-dvla","Fitness to drive (DVLA)",["DVLA","driving","can I drive"],{
 think:"The patient must inform DVLA of notifiable conditions. You advise. If they continue driving against advice, GMC guidance allows disclosure to DVLA after informing them.",
 ask:["Do you drive, and what licence (car or HGV/bus)?","Any blackouts, seizures, vision problems, sleepiness?"],
 criteria:["Check DVLA 'Assessing fitness to drive' guide","Seizure: 6 months (provoked/first unprovoked) to 12 months (epilepsy) for car","Stroke/TIA: 1 month","Insulin: hypo awareness rules"],
 offer:["Clear advice documented","Leaflet"],red:["Continuing to drive unsafely: GMC disclosure process"],no:"I know not driving is a big deal. By law, you mustn't drive until DVLA says so, and I'll have to record that I've told you."});

Q("req-forms","Forms and letters (insurance, firearms, PIP, school)",["insurance form","firearms","PIP letter","school letter","private letter"],{
 think:"Non-NHS work can be charged. Be factual, with consent, and only within your knowledge. Firearms: respond to police within 21 days; flag relevant conditions.",
 ask:["What exactly is the letter for, and who will read it?","Have you consented to the information being shared?"],
 criteria:["BMA guidance on fees","GMC: honest and accurate","Firearms licensing: report relevant conditions (mental health, dementia, substance misuse)"],
 offer:["Factual report or summary","Signpost to appropriate assessor (PIP assessments are DWP's)"],red:["Firearms with risk (self-harm, domestic abuse): inform police"],no:""});

Q("req-capacity","Capacity or lasting power of attorney question",["mental capacity","LPA","power of attorney","best interests"],{
 think:"Capacity is decision-specific and time-specific. Assume capacity unless shown otherwise. Use the two-stage test (impairment, then understand, retain, weigh, communicate).",
 ask:["What decision needs to be made?","Can the person understand, retain, weigh and communicate the information?"],
 criteria:["Mental Capacity Act 2005","LPA: health and welfare vs property and financial; must be registered","Best interests decisions if lacks capacity"],
 offer:["Capacity assessment and documentation","Signpost to Office of the Public Guardian"],red:["Undue influence, financial abuse: safeguarding"],no:""});

Q("req-travel","Travel vaccines and advice",["travel vaccines","malaria tablets","travel clinic"],{
 think:"Destination, timing, activities, medical history. Some vaccines free on NHS (hep A, typhoid, cholera, polio booster); others private. Malaria prophylaxis is private.",
 ask:["Where, when and for how long?","Any medical conditions, pregnancy, immunosuppression?","Visiting friends and relatives?"],
 criteria:["Use NaTHNaC/TravelHealthPro","Yellow fever: designated centres only"],offer:["NHS vaccines","Signpost travel clinic","Bite avoidance, food and water advice"],red:["Pregnant or immunosuppressed travellers to malaria areas"],no:""});

Q("req-earwax","Ear wax",["ear syringing","ear wax removal"],{
 think:"Many practices no longer irrigate. Olive oil or sodium bicarbonate drops first; then microsuction or irrigation per local service.",
 ask:["Any ear pain, discharge, perforation or ear surgery?","Hearing loss or dizziness?"],criteria:["Irrigation contraindicated with perforation, grommets, recent surgery"],offer:["Drops 3 to 5 days","Local wax service or microsuction"],red:["Sudden hearing loss"],no:""});

Q("req-cosmetic","Removal of a benign lesion for cosmetic reasons",["mole removal","skin tag","cosmetic"],{
 think:"NHS doesn't fund cosmetic removal of benign lesions (low clinical value policies). Make sure it is benign first.",
 ask:["Has it changed in size, colour or shape?","Does it catch or bleed?"],criteria:["Local ICB policy (exceptions: symptomatic, suspected malignancy)"],offer:["Reassure if benign","Private removal"],red:["Features of malignancy: refer"],no:"This looks completely harmless, so the NHS won't remove it for appearance. If anything changes, come back and I'll look again."});

Q("req-gender","Gender dysphoria or bridging prescription",["transgender","gender identity clinic","bridging hormones"],{
 think:"Refer to a gender service (long waits). Support mental health and safety. Bridging prescriptions are specialist-advised; follow current NHS England guidance (puberty blockers for under 18s now restricted).",
 ask:["How are you feeling in yourself?","Any thoughts of self-harm?","Are you taking hormones from elsewhere?","What support do you have?"],
 criteria:["GMC: treat with respect, use preferred name and pronouns","Under 18s: NHS children and young people's gender services only","Adults: GIC referral; monitoring for self-sourced hormones (harm reduction) per GMC"],
 offer:["Referral","Mental health support","Monitoring bloods if self-medicating"],red:["Suicidal thoughts"],no:""});

Q("req-discharge","Acting on a hospital discharge letter",["discharge summary","hospital letter actions"],{
 think:"Reconcile medicines, action GP tasks (bloods, follow-up, referrals), and contact the patient if changes are significant. Check for errors.",
 ask:["(To patient) What did they tell you in hospital?","Which tablets are you taking now?"],
 criteria:["Hospital should do its own follow-up tests where possible (NHS contract)","Medicine reconciliation within 72 hours ideally"],offer:["Update records and repeat prescriptions","Book bloods or follow-up"],red:["Unclear high-risk changes (anticoagulants, insulin, opioids)"],no:""});
