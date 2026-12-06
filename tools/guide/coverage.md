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
