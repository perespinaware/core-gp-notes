# Curriculum coverage plan (RCGP curriculum, August 2025 supercondensed guides)

Goal (Peres, 5 Dec 2026): every guide must give full AKT-depth coverage of its RCGP topic guide, organised so revision is easy. No scanty topics. Each topic: full Recognise / Diagnose / Manage / Prescribe-Refer, 10 Qs, readiness page. Aim 6–8+ pages per topic, rich tables.

SCCG URLs: https://www.rcgp.org.uk/mrcgp-exams/gp-curriculum/super-condensed-guides

## Order of work
1. NEW Core Oncology guide (id oncology, after longterm)
   01 Recognising cancer: NG12 principles, PPV 3%, vague symptoms, cancer of unknown primary, diagnostic overshadowing, safety-netting, FDS 28 days
   02 Tumour markers: PSA, CA125, CEA, CA19-9, AFP, hCG, LDH, paraproteins/SFLC, calcitonin, chromogranin; uses and limits
   03 Upper GI, pancreatic, liver and biliary cancers (NG12 criteria, risk factors, Barrett's)
   04 Oncological emergencies: neutropenic sepsis, MSCC (NG234), SVCO, hypercalcaemia of malignancy, tumour lysis, raised ICP, haemorrhage
   05 Cancer treatment effects: chemo, immunotherapy irAEs, radiotherapy, hormone therapy, targeted therapy; vaccines; fertility
   06 Children, teenagers and young adults: leukaemia, brain tumours, neuroblastoma, Wilms', retinoblastoma, bone sarcoma, soft tissue sarcoma, testicular, lymphoma
   07 Screening and prevention: bowel (FIT 50–74, threshold), breast (50–71), cervical (HPV, 5-yearly 25–49 from 2025), lung health checks/targeted lung screening, prostate (BRCA2 targeted), AAA; HPV/HBV vaccines; lifestyle; decision aids
   08 Survivorship, recurrence, rehab, return to work, finances, carers, cancer symptom management (pain, fatigue, cachexia), link to End of Life
   (consider 09 skin cancers in summary if not adequately covered by Dermatology; 10 CNS/brain tumours)
2. Haematology: add 05 Reading the FBC and blood film (normal ranges, reticulocytes, haemolysis incl. AIHA, G6PD, spherocytosis, Rh disease and anti-D, transfusion reactions); 06 Lymphadenopathy and splenomegaly; 07 VTE diagnosis (Wells, D-dimer, NG158 investigation, unprovoked VTE, APS and recurrent miscarriage, thrombophilia, near-patient INR testing); 08 Pancytopenia, myelodysplasia, aplastic anaemia, neutropenia, lymphoedema
3. Genomics: add 04 Chromosomal disorders (Down, Edwards, Patau, Turner, Klinefelter, 22q11, fragile X); 05 Single-gene conditions (ADPKD, NF1, Marfan and losartan, Huntington's, CF, DMD/Becker, factor V Leiden, HHT); 06 Genomic tests and screening (diagnostic/predictive/carrier, antenatal and newborn screening, NIPT, WGS, polygenic risk, pathogen sequencing, recurrent miscarriage red flags)
4. Neurodevelopmental: add 04 Neurodivergence in adults (sensory, hypermobility/EDS, dysautonomia, atypical illness, trauma/homelessness/prison, transitions, sex differences, screening tools AQ-10/ASRS, Autism Act/Care Act/Equality Act); 05 Developmental language disorder, dyslexia, dyscalculia (split from 03)
5. Learning disability: add 04 Causes, diagnosis and PMLD (prenatal/perinatal/postnatal causes, FASD, cerebral palsy, prenatal screening, genetic discussion); 05 Life course: puberty, menstruation, contraception, sexual health, safeguarding, carers, EHCP, transition, dementia, end of life, comorbidities (osteoporosis, obesity, malnutrition, GORD, epilepsy)
6. Long-Term Conditions: deepen every topic (illness trajectories, chronic HF management, cancer symptom management, investigations for surveillance)
7. Audit all other guides against their SCCG (cardiology, derm, gastro, gynae, maternity, MSK, neuro, endocrine, renal, respiratory, mental health, urgent care, infection, sexual health, ENT, eyes, substances, children, older adults, end of life, allergy) and add missing topics.

## Status
- [x] 1 Oncology (8 topics, published)
- [x] 2 Haematology (8 topics)
- [x] 3 Genomics (6 topics)
- [x] 4 Neurodevelopmental (5 topics)
- [x] 5 Learning disability (5 topics)
- [ ] 6 LTC deepen
- [ ] 7 Audit others

## Audit of this session's guides vs SCCG (5 Dec 2026) — DONE: endocrine 10, renal 10, infection 10, sexual health 8, ENT 7, eyes 7, substances 5
- Endocrine: + 09 sex hormones/hypogonadism/gynaecomastia/hirsutism/MEN/carcinoid; + 10 diabetes emergencies, hypoglycaemia and special situations (DKA/HHS, steroids, Ramadan, end of life, work/insurance)
- Renal: + 09 glomerular/nephrotic/nephritic/renovascular/inherited; + 10 catheters, dialysis, transplant, prescribing in CKD
- Infection: + 09 worms, zoonoses, tick-borne; + 10 serious system infections (meningitis/encephalitis, septic arthritis/osteomyelitis, endocarditis), HCAI (MRSA, C. diff), COVID-19 and pandemics, occupational
- Sexual health: + 07 sexual dysfunction (male and female); + 08 gender identity and trans health; pubic lice
- ENT: + 07 throat, voice, salivary glands, airway (globus, dysphonia, tracheostomy), hearing aids/cochlear implants, congenital
- Eyes: + 07 refractive error, cornea/conjunctiva (keratoconus, pterygium), colour vision, retinitis pigmentosa, systemic disease and the eye, dual sensory loss
- Substances: + 05 consequences, families, safeguarding, special groups (pregnancy, young people, older adults, chemsex), near-patient testing
- Then audit pre-existing guides (cardiology, dermatology, gastro, gynae, maternity, MSK, neurology, respiratory, mental health, urgent care, children, older adults, end of life, allergy)

## Round 3 (Peres, 5 Dec 22:10): still too scanty
1. Build narrated walkthroughs (<slug>-walkthrough.html via tools/make_lesson.py) for every new-pipeline topic, auto-generated from the kit topic (tools/guide/walk.py), and link them from the lesson (pdf2lesson walk_file).
2. Put the PDFs on the site: copy light + dark to guides/, add each to PDFS in lessons.js (file, pages) so category pages show "Open the PDF guide".
3. Expand every guide with 1-, 2- and 3-star topics too. Infection first: dedicated topics on human and animal bites, TB (latent and active, screening, contacts), HIV (link/overlap with sexual health), Lyme disease (own topic). Then go guide by guide (mentalhealth, respiratory, urgentcare, gynaebreast, maternity, gastro, msk, neurology, endocrine, renal, sexualhealth, ent, eyes, haematology, substances, neurodev, learningdisability, genomics, longterm, oncology) adding lower-yield but examinable topics.

## Round 3 progress (6 Dec 2026)
- [x] Walkthroughs for every topic (auto via walk.py); PDFs on site (guides/, PDFS)
- [x] Infection +4: bites, TB, HIV natural history/OIs, Lyme (14)
- [x] MSK +3 (children's MSK, vasculitis/Paget's/bone, neck/spine/sports) = 11
- [x] Neurology +2 (dementia/delirium, sleep/RLS/IIH/DVLA) = 9
- [x] Gastro +4 (specific liver, gallstones/pancreas/diverticular/hernia, dysphagia/nutrition, children's GI) = 13
- [x] Respiratory +2 (children's respiratory, breathlessness/oxygen/flying) = 14
- [x] Mental health +3 (CYP, somatic/health anxiety/ME-CFS, grief/stress/work/special groups) = 15
- [x] Urgent care +3 (resus/anaphylaxis/choking, palpitations/breathlessness, environmental) = 15
- [x] Gynae +1 (gynae cancers) = 13; Maternity +2 (newborn/feeding, labour/obstetric emergencies) = 12
- [x] Endocrine +1 (growth/puberty) = 11; Renal +1 (children's urology) = 11
- [x] ENT +2 (children's ENT, dental/facial pain) = 9; Eyes +1 (neuro-ophthalmology) = 8
- [x] Haematology +1 (pregnancy/children) = 9; Substances +2 (gambling NG248, club drugs) = 7; Oncology +1 (cancers at a glance) = 9
- [ ] Next: deepen Long-Term Conditions; sexual health/genomics/neurodev/LD extras; older-format guides (cardiology, dermatology, children, older adults, end of life, allergy) into the new pipeline with PDFs

## Round 4: richer format rollout (approved 6 Dec 2026; spec in tools/guide/FORMAT.md)
Process per guide: audit against the RCGP SCCG/topic guide → add missing topics → rewrite every topic to FORMAT.md → build, publish, smoke test, commit.
- [x] Infectious Diseases (15 topics, 172 pages): audit done (added 15 Investigating infection; leishmaniasis, mpox, diphtheria context covered)
- [ ] Next order: Respiratory, Mental Health, Endocrine, Urgent Care, Gastro, MSK, Neurology, Renal, Gynae, Maternity, Haematology, ENT, Eyes, Sexual Health, Substances, Oncology, Long-Term Conditions, Neurodevelopmental, Learning Disability, Genomics; then convert older guides (Cardiology, Dermatology, Children, Older Adults, End of Life, Allergy) keeping their hand-made walkthroughs

### RCGP SCCG 2025 PDFs (for audits; fetch with WebFetch)
allergy e91ea5d2-0d83-4722-8e55-1cd9d05afed5/Allergy-Clinical-Immunology · cardio 4087985f-ee86-4443-9b17-ca005845339c/Cardiovascular-Health · children 0b71e4cc-37c0-44b9-8f89-cf1264a66a4c/Children-Young-People · derm d0f081c0-8ecc-49ee-854a-f1877edb28d7/Dermatology · ENT 0410916f-d09f-4776-9eaf-37342dbf5788/Ear-Nose-Throat-Speech-Hearing · eyes 3da43891-d1cf-4539-915b-852272042c06/Eyes-Vision · gastro 9c3110e2-8f32-4080-b83a-417c17d350f8/Gastroenterology · genomics 561e62a1-bf0b-4b52-b700-48b47df8eb34/Genomic-Medicine · gynae a45c397f-922a-4873-8a15-96328cc0f0b2/Gynaecology-breast-health · haem 2a33276c-3e01-4456-b305-317cbbe54b84/Haematology · infection 638c1667-20bb-4aa8-af58-8c5abe305f77/Infectious-diseases-travel-health · LD e3a10024-e7fb-4426-a7ac-f3696eff4746/Learning-disability · maternity da568e21-b371-4617-b31a-c9f883bf71e3/Maternity-Reproductive-Health · mental 486cdb13-9e13-4160-9484-48759feadb55/Mental-Health · endocrine ff4cdd2d-7b67-4a9a-a004-aff01365c268/Metabolic-problems-endocrinology · msk a4fe854b-8af9-4e67-9783-3f288bf1154f/Musculoskeletal-Health · neurodev 54fc0af6-8a88-4733-bb93-b68480e58fb1/Neurodevelopmental-conditions-neurodiversity · neuro 3b671ffc-113c-498e-9afa-025b2da4a8e3/Neurology · older 56e41ec1-8919-4835-8595-b950e19c63a1/Older-Adults · EoL 647f5f7a-d46d-47a2-8dfa-f4740eafb2aa/People-at-end-life · LTC a6e7b759-5307-4e7e-9699-cfa75bdb21e8/People-with-long-term-conditions-including-cancer · renal 19e7e14a-3720-4982-8393-56f7b368e688/Renal-Urology · resp 27bf973a-fb82-4a2a-8aa6-3a9562e41da7/Respiratory-Health · sexual 4b80030b-5994-4299-9f4e-a2a0b07469f1/Sexual-Health · substances 0d8f3256-9853-4e27-a12f-842f99bcd1ee/Smoking-alcohol-substance-misuse · urgent 789da9e7-14c4-4236-9cfe-e33b5f15e3d0/Urgent-unscheduled-care
URL pattern: https://www.rcgp.org.uk/getmedia/<id>-SCCG-2025.pdf
- [x] Respiratory (15 topics, 157 pages): + 15 Respiratory tests and inhalers; TB topic now shared with Infection 12
- [x] Mental Health (17 topics, 171 pages): + 16 Assessment, organic/drug causes, therapies, ECT, driving; + 17 Domestic abuse and safeguarding; phobias, trichotillomania, cyclothymia, narcissistic PD, sleepwalking added

- [x] Round 4 Endocrine: all 11 topics enriched (basics, worked example, summary); thyroid storm/myxoedema coma, sick euthyroid, SADMANS added; new 12 lipids, metabolic syndrome, FH, triglycerides, drug-induced metabolic effects, PKU/MCADD/newborn screening (NG238 verified). 116 pages.
- [x] Round 4 Urgent Care: all 15 topics enriched; new 16 delirium/frail/capacity (4AT, CG103 2023, MCA) and 17 remote triage, near-patient tests, vaccine reactions, LA toxicity, palliative emergencies, death verification/2024 MCCD reforms. 169 pages.
- [x] Round 4 Gastro: all 13 topics enriched; new 14 chronic diarrhoea/malabsorption/weight loss (BSG 2018, NG12 pancreas) and 15 GI drug effects, stomas, post-op, PEG, faecal incontinence (CG49). 144 pages.
- [x] Round 4 MSK: all 11 topics enriched; new 12 bone/joint infection, reactive arthritis, sarcoma, myeloma (NG12/NG35) and 13 tests, imaging, steroid injections, muscle disease (statin CK, myositis, Duchenne, Down syndrome).
- [x] Round 4 Neurology: all 9 topics enriched; new 10 examination/localisation (UMN/LMN, roots, III palsy, Horner's, fields, cerebellar) and 11 movement disorders, spinal cord (stenosis, dysreflexia), NF, CRPS, encephalitis, CVST.
- [x] Round 4 Renal: all 11 topics enriched; new 12 kidney tests (eGFR validity, CrCl, cystatin C, ACR/PCR, imaging), polyuria/nocturia, haematospermia, CPPS, vasectomy.
- [ ] Remaining Round 4 order: Gynae, Maternity, Haematology, ENT, Eyes, Sexual Health, Substances, Oncology, LTC, Neurodev, LD, Genomics; then convert Cardiology, Dermatology, Children, Older Adults, End of Life, Allergy (keep hand-made walkthroughs).
- [x] Round 4 Gynae: all 13 topics enriched; new 14 intimate examination, FGM (mandatory reporting), sexual pain, trans health.
- [x] Round 4 Maternity: all 12 topics enriched; new 13 pre-existing conditions, VTE (GTG37a), domestic abuse/safeguarding, maternity rights and 14 screening timetable, NIPT/CVS/amnio, SFH/SGA, anti-D, stillbirth, sterilisation.
- [x] Round 4 Haematology: all 9 topics enriched (SCCG already covered by earlier expansion). 85 pages.
- [x] Round 4 ENT: all 9 topics enriched (halitosis added; SCCG already covered). 84 pages.
- [x] Round 4 Eyes: all 8 topics enriched (SCCG already covered). 75 pages. ENT toc updated.
- [x] Round 4 Sexual health: all 8 topics enriched (SCCG covered). 75 pages.
- [x] Round 4 Substances: all 7 topics enriched (SCCG covered). 66 pages.
- [x] Round 4 Oncology: all 9 topics enriched. 86 pages.
- [x] Round 4 LTC: all 9 topics enriched (deepened). 83 pages.
- [x] Round 4 Neurodev (48p), Learning disability (48p), Genomics (57p): all topics enriched. All new-format guides now complete. Next: convert old-format guides (Cardiology, Dermatology, Children, Older Adults, End of Life, Allergy) keeping hand-made walkthroughs.
- [x] Cardiology converted to new pipeline: 24 topics rewritten (5 reuse other guides' content), hand-made walkthroughs kept (KEEP_WALK). SCCG gaps filled with 2 new topics: congenital heart disease/children's murmurs/Kawasaki; aortic dissection, carotid stenosis, Raynaud's, lymphoedema, postural hypotension. HF updated to NICE NG106 2025 (four drugs together). 244 pages.
- [x] Dermatology converted to new pipeline: 24 topics rewritten + 1 new (other common skin problems: discoid/asteatotic eczema, hyperhidrosis, granuloma annulare, PLE, bites, pruritus ani, morphoea/DLE, pressure ulcers). Hand-made walkthroughs kept. 232 pages.
- [x] Children converted to new pipeline: 24 topics (11 newly written: meningitis, febrile seizures/epilepsy, bronchiolitis, neonatal jaundice, infant feeding, development/autism/ADHD, gastroenteritis, constipation, food allergy/anaphylaxis (NG258), T1DM children, genital/enuresis, young people; 12 reuse matching new-format topics) + 2 new (childhood immunisation; safeguarding). Hand-made walkthroughs kept. 249 pages.
- [x] Older Adults converted: 10 topics (5 newly written: falls/syncope NG249, results, vaccines 2026, capacity/LPA/DoLS incl. June 2026 Supreme Court, adult safeguarding; 5 reuse) + 2 new (osteoporosis reuse; nutrition/senses/later life). Walkthroughs kept. 114 pages.
- [x] End of Life converted: 8 topics (7 newly written incl. 2024 medical examiner system, assisted dying bill fell April 2026; palliative emergencies reuses oncology/04). Walkthroughs kept. 75 pages.
- [x] Allergy converted: 10 topics (8 newly written incl. NG258 anaphylaxis 2026; urticaria reuses derm/15, asplenia reuses infection/07). Walkthroughs kept. 95 pages. Derm and Children rebuilt with 2026 Shingrix/RSV eligibility fixes. ALL SIX OLD-FORMAT GUIDES NOW CONVERTED.

## To do with the guide-by-guide work (agreed 6 Dec 2026)
- Split the topics that were combined; write AKT cases for each guide/topic; fix the 33 renamed topics and 50 cases with old names.
- Daily Review full fix (replaces the stopgap in akt/index.html `studyLines`):
  - a study card for every question, saved with it in the topic file (Q(...)): the rule, why the answer is right,
    why each wrong option is wrong (and when it would be right), the exam trap; 5–8 lines; checked against NICE/the guide.
  - tag each question to the exact passage that teaches it (card/table row/paragraph id), shown inline in Daily Review,
    and "Open in lesson" jumps to it and highlights it.
