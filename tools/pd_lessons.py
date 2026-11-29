"""Core Children and Young People for the GP AKT: lessons for topics 1–24 (clinical format).
Questions and recaps come from the guide's topic files (/home/claude/af/pdNN.py). Run from the site root:
python3 tools/pd_lessons.py [topic numbers]"""
import sys
sys.path.insert(0, "tools")
from clin_lessons_common import Gen, cards, sorter, trap

G = Gen("pd", "children", "children", "Children and Young People", "children and young people",
        "Core Children and Young People for the GP AKT", "Core_Children_and_Young_People_for_the_GP_AKT.pdf", "CHILDREN")
T = G.topic

T(1, "feverish-child.html", "Fever in under 5s and sepsis", "NG143 · NG51 · antipyretics",
 ["The <b>traffic light</b> system", "<b>Age thresholds</b> for temperature", "<b>Sepsis</b> in children", "Antipyretics and <b>safety-netting</b>"], [
 sorter(1, "Green, amber or red?", ["Green", "Amber", "Red"], [
   ["Smiles, responds normally", "Green", ""], ["CRT 3 seconds", "Amber", ""], ["Grunting", "Red", ""], ["3–6 months, 39 °C", "Amber", ""], ["Under 3 months, 38 °C", "Red", ""]]),
 cards(2, "Clues to the source", [("Non-blanching rash", ["Meningococcal disease"], "red"), ("Bulging fontanelle, neck stiffness", ["Meningitis"]),
   ("Fever 5 days or more", ["Think <b>Kawasaki</b>"]), ("Under 3 months", ["Urine for everyone"], "teal")]),
 cards(3, "Fever care at home", [("Antipyretics", ["For <b>distress</b> only", "Don't alternate unless distress continues"]), ("Fluids", ["Regular drinks; check for dehydration"], "teal"),
   ("Don't", ["Tepid sponge; under-dress or over-wrap"]), ("Safety-net", ["Non-blanching rash, fit, 5 days of fever, dehydration"], "red")]),
 trap([["Height of fever over 6 months predicts serious illness", "Trap", "Not by itself"], ["Antipyretics prevent febrile seizures", "Trap", "They don't"],
   ["Any amber feature needs a safety-net or review", "True", ""], ["Under 3 months with 38 °C is red", "True", ""]])])

T(2, "meningitis-encephalitis.html", "Meningitis, meningococcal disease and encephalitis", "NG240 · benzylpenicillin · notify",
 ["<b>Meningococcal</b> septicaemia signs", "<b>Benzylpenicillin</b> doses", "<b>Encephalitis</b> clues", "<b>Prophylaxis</b> and notification"], [
 cards(1, "Recognise early", [("Early", ["Leg pain, cold hands and feet, abnormal skin colour"], "red"), ("Septicaemia", ["Non-blanching rash, CRT over 2 s, tachycardia"]),
   ("Meningitis", ["Neck stiffness, photophobia, bulging fontanelle"]), ("Encephalitis", ["Fever with confusion, behaviour change, seizures"], "teal")]),
 sorter(2, "Benzylpenicillin dose?", ["300 mg", "600 mg", "1.2 g"], [["8-month-old", "300 mg", ""], ["4-year-old", "600 mg", ""], ["12-year-old", "1.2 g", ""]], "Match each, then press next."),
 cards(3, "Before transfer", [("Give", ["IM or IV benzylpenicillin if non-blanching rash"], "red"), ("Don't delay", ["Transfer for a dose"]),
   ("Encephalitis", ["IV aciclovir in hospital"], "teal"), ("Contacts", ["UKHSA arranges ciprofloxacin prophylaxis"])]),
 trap([["Notify on clinical suspicion", "True", ""], ["Penicillin allergy history means never give benzylpenicillin", "Trap", "Only withhold for anaphylaxis"],
   ["A glass test that blanches excludes meningitis", "Trap", "Meningitis may have no rash"], ["MenB vaccine is in the routine schedule", "True", ""]])])

T(3, "febrile-seizures-epilepsy.html", "Febrile seizures, epilepsy and funny turns in children", "Simple vs complex · buccal midazolam",
 ["<b>Simple</b> vs <b>complex</b> febrile seizures", "Rescue <b>buccal midazolam</b>", "Childhood <b>epilepsy</b> types", "Funny turns that aren't epilepsy"], [
 sorter(1, "Simple or complex?", ["Simple", "Complex"], [["Generalised, 3 minutes, one in 24 hours", "Simple", ""], ["Lasting 20 minutes", "Complex", ""],
   ["Focal features", "Complex", ""], ["Two in the same illness", "Complex", ""]]),
 sorter(2, "Name the event", ["Absence", "Reflex anoxic seizure", "Breath-holding", "Vasovagal"], [["Staring spells, hyperventilation triggers", "Absence", ""],
   ["Bumps head, goes pale and stiff", "Reflex anoxic seizure", ""], ["Cries, goes blue, then limp", "Breath-holding", ""], ["Teenager faints in assembly", "Vasovagal", ""]]),
 cards(3, "After a seizure", [("First febrile seizure", ["Usually assess same day"], "red"), ("Recurrence risk", ["About 1 in 3"]),
   ("Prolonged (5 min)", ["Buccal midazolam; 999"], "red"), ("Advice", ["Recovery position; time it; video it"], "teal")]),
 trap([["Antipyretics prevent febrile seizure recurrence", "Trap", ""], ["Absence seizures can be triggered by hyperventilation", "True", ""],
   ["Every febrile seizure needs an EEG", "Trap", "Not for simple"], ["Children's epilepsy drugs are started by specialists", "True", ""]])])

T(4, "bronchiolitis.html", "Bronchiolitis", "NG9 thresholds · SpO2 92% · RSV",
 ["<b>Who</b> gets bronchiolitis", "<b>Admission</b> thresholds", "<b>No drugs</b> help", "<b>RSV</b> prevention"], [
 cards(1, "Recognise", [("Age", ["Under 2, peak 3–6 months"]), ("Course", ["Coryza, then cough, crackles or wheeze", "Worst day 3–5"], "teal"),
   ("High risk", ["Premature, under 3 months, heart or lung disease"], "red"), ("Look-alike", ["High fever: think pneumonia"])]),
 sorter(2, "Admit or home?", ["Admit", "Home with safety-net"], [["SpO2 90% in air", "Admit", "Under 92%"], ["Apnoea", "Admit", ""],
   ["Feeding 50% of usual", "Admit", "Less than 50–75%"], ["Mild cough, feeding well, SpO2 96%", "Home with safety-net", ""]]),
 cards(3, "Management", [("Supportive", ["Fluids, nasal suction if needed"], "teal"), ("Don't", ["Salbutamol, steroids, antibiotics, hypertonic saline"], "red"),
   ("Safety-net", ["Worse breathing, poor feeding, pauses"]), ("Prevention", ["RSV vaccine in pregnancy (28 weeks)"])]),
 trap([["Salbutamol helps bronchiolitis", "Trap", ""], ["Symptoms peak around day 3–5", "True", ""], ["Cough can last 3 weeks", "True", ""], ["Antibiotics shorten illness", "Trap", ""]])])

T(5, "croup-stridor.html", "Croup, stridor and the noisy-breathing child", "Dexamethasone 0.15 mg/kg · epiglottitis",
 ["<b>Croup</b> severity", "<b>Dexamethasone</b> dose", "<b>Epiglottitis</b> and foreign body", "Who to admit"], [
 sorter(1, "Name the cause", ["Croup", "Epiglottitis", "Foreign body", "Bacterial tracheitis"], [["Barking cough, coryza, 2-year-old", "Croup", ""],
   ["Drooling, toxic, sitting forward", "Epiglottitis", ""], ["Sudden choking while playing", "Foreign body", ""], ["Croup then high fever and toxic", "Bacterial tracheitis", ""]]),
 cards(2, "Severity", [("Mild", ["Barking cough, no stridor at rest"], "teal"), ("Moderate", ["Stridor at rest, some recession"]),
   ("Severe", ["Agitation, marked recession"], "red"), ("Life-threatening", ["Drowsy, cyanosis, silent"], "red")]),
 cards(3, "Treat", [("All severities", ["<b>Dexamethasone 0.15 mg/kg</b> oral single dose"], "teal"), ("Epiglottitis", ["Don't examine the throat; 999"], "red"),
   ("Admit", ["Moderate–severe, under 3 months, unsure carer"]), ("Safety-net", ["Stridor at rest, drowsiness"])]),
 trap([["Examine the throat in suspected epiglottitis", "Trap", "May obstruct"], ["Mild croup still gets dexamethasone", "True", ""], ["Croup is usually viral", "True", ""], ["Steam inhalation is recommended", "Trap", ""]])])

T(6, "asthma-wheeze.html", "Asthma and wheeze in children", "NG245 · FeNO · low-dose ICS · MART",
 ["<b>Viral wheeze</b> vs asthma", "Diagnosis by <b>age</b>", "<b>Low-dose ICS</b> and MART", "<b>Acute</b> asthma doses"], [
 cards(1, "Who has asthma?", [("Under 5", ["Treat on clinical grounds; often viral wheeze"]), ("5–16", ["Test: FeNO, then reversibility, PEF"], "teal"),
   ("Clues", ["Interval symptoms, atopy, night cough"]), ("Life-threatening", ["SpO2 under 92%, silent chest, exhaustion"], "red")]),
 sorter(2, "FeNO 35 ppb in a 9-year-old?", ["Supports asthma", "Doesn't"], [["FeNO 35 ppb", "Supports asthma", "35+ in 5–16"], ["FeNO 20 ppb", "Doesn't", "Go on testing"]]),
 sorter(3, "Next step?", ["8–12 week low-dose ICS trial", "Low-dose MART", "AIR"], [["Under 5, recurrent wheeze, suspected asthma", "8–12 week low-dose ICS trial", ""],
   ["9-year-old uncontrolled on ICS + SABA", "Low-dose MART", ""], ["13-year-old newly diagnosed", "AIR", ""]], "Match each, then press next."),
 cards(4, "Prednisolone in an attack", [("2–5 years", ["<b>20 mg</b> for 3 days"]), ("6–11 years", ["<b>30–40 mg</b>"], "teal"),
   ("Under 2", ["<b>10 mg</b>"]), ("Follow-up", ["Within 2 working days"], "red")]),
 trap([["Under-5s get a moderate-dose ICS trial", "Trap", "Low dose"], ["MART is off-label under 12", "True", ""], ["Montelukast has neuropsychiatric warnings", "True", ""], ["SABA alone is fine for 13-year-olds", "Trap", "AIR"]])])

T(7, "ent-infections.html", "Ear, nose and throat infections in children", "Otitis media · FeverPAIN · tonsillectomy",
 ["<b>Otitis media</b> and who needs antibiotics", "<b>FeverPAIN</b>", "<b>Quinsy</b> and mastoiditis", "<b>Tonsillectomy</b> criteria"], [
 sorter(1, "Name it", ["AOM", "Glue ear", "Mastoiditis", "Quinsy"], [["Bulging red drum, fever", "AOM", ""], ["Hearing loss, dull drum, no pain", "Glue ear", ""],
   ["Ear pushed forward, swelling behind", "Mastoiditis", "Same day"], ["Trismus, uvula deviated", "Quinsy", "Same day"]]),
 sorter(2, "Antibiotics for AOM?", ["Yes", "No or delayed"], [["Under 2, bilateral", "Yes", ""], ["Otorrhoea", "Yes", ""], ["4-year-old, 1 day, unilateral", "No or delayed", ""], ["Systemically unwell", "Yes", ""]]),
 cards(3, "Sore throat", [("FeverPAIN 0–1", ["No antibiotic"], "teal"), ("2–3", ["Consider delayed"]), ("4–5", ["Immediate or delayed"]),
   ("Antibiotic", ["Phenoxymethylpenicillin <b>5–10 days</b>"], "red")]),
 trap([["Amoxicillin is first line for AOM", "True", "5–7 days"], ["Glue ear always needs grommets", "Trap", "Watch 3 months"], ["Tonsillectomy: 7 episodes in 1 year", "True", "Paradise"], ["Sinusitis under 10 days needs antibiotics", "Trap", ""]])])

T(8, "uti-children.html", "Urinary tract infection in children", "NG224 · under 3 months · imaging",
 ["Who to <b>test</b>", "Collecting urine", "<b>Under 3 months</b> = refer", "<b>Imaging</b> rules"], [
 cards(1, "Suspect UTI", [("Infants", ["Fever, vomiting, poor feeding, irritability"], "red"), ("Older", ["Dysuria, frequency, abdominal pain, wetting"]),
   ("Fever 38 °C+", ["Test urine without an obvious source"], "teal"), ("Atypical", ["Poor stream, mass, sepsis, non-E. coli"])]),
 sorter(2, "Interpret the dipstick (3+)", ["Treat as UTI", "Not UTI", "Send culture, judge"], [["Leucocytes + nitrite +", "Treat as UTI", ""],
   ["Leucocytes − nitrite −", "Not UTI", ""], ["Leucocytes + nitrite −", "Send culture, judge", ""]]),
 cards(3, "Treat", [("Under 3 months", ["Refer to paediatrics"], "red"), ("Lower UTI", ["Trimethoprim or nitrofurantoin 3 days"]),
   ("Upper UTI", ["Cefalexin or co-amoxiclav 7–10 days"], "teal"), ("Imaging", ["Ultrasound if atypical, recurrent or under 6 months"])]),
 trap([["Dipstick is reliable under 3 months", "Trap", "Microscopy and culture"], ["Pads are acceptable to collect urine", "True", ""], ["Every first UTI needs a DMSA", "Trap", ""], ["Constipation increases UTI risk", "True", ""]])])

T(9, "neonatal-jaundice.html", "Neonatal jaundice", "First 24 hours · prolonged · pale stools",
 ["Jaundice in the <b>first 24 hours</b>", "<b>Prolonged</b> jaundice", "<b>Pale stools</b> and biliary atresia", "<b>Breast milk</b> jaundice"], [
 sorter(1, "Timing", ["Pathological", "Probably physiological", "Prolonged"], [["Visible at 12 hours", "Pathological", "Same day"],
   ["Day 3, feeding well", "Probably physiological", "Measure bilirubin"], ["Day 16 in a term baby", "Prolonged", "Over 14 days"]]),
 cards(2, "Prolonged jaundice screen", [("Bilirubin", ["<b>Split</b>: conjugated over 25 µmol/L is abnormal"], "red"), ("Bloods", ["FBC, blood group, DAT, TFTs"]),
   ("Stools and urine", ["Pale stools, dark urine"], "red"), ("Urine", ["Culture"])]),
 cards(3, "Management", [("Bilirubin", ["Measure in all visibly jaundiced; don't rely on eyes"], "teal"), ("Treatment", ["Phototherapy by threshold charts"]),
   ("Breastfeeding", ["Keep going"]), ("Biliary atresia", ["Surgery best before 6–8 weeks"], "red")]),
 trap([["Visual inspection is enough to estimate bilirubin", "Trap", ""], ["Jaundice under 24 hours is always pathological", "True", ""], ["Stop breastfeeding for breast milk jaundice", "Trap", ""], ["Pale stools need urgent assessment", "True", ""]])])

T(10, "newborn-check.html", "The newborn and the 6–8 week check", "Hips · heart · eyes · testes",
 ["The <b>four</b> screening checks", "<b>DDH</b> risk factors", "<b>Red reflex</b>", "<b>Undescended</b> testes"], [
 cards(1, "The four checks", [("Eyes", ["Red reflex: cataract, retinoblastoma"], "red"), ("Heart", ["Murmur, femoral pulses, cyanosis"]),
   ("Hips", ["Barlow and Ortolani"], "teal"), ("Testes", ["Both descended?"])]),
 sorter(2, "Hip ultrasound by 6 weeks?", ["Yes", "No"], [["Breech at 36 weeks", "Yes", ""], ["First-degree family history", "Yes", ""], ["Clicky hip only", "No", "Clicks alone aren't DDH"]]),
 cards(3, "Act on findings", [("Absent red reflex", ["Urgent ophthalmology"], "red"), ("Weak femorals", ["Same day: coarctation"], "red"),
   ("Unstable hip", ["Orthopaedics"]), ("Undescended testis", ["Refer at 3 months"], "teal")]),
 sorter(1, "Skin and navel: what is it?", ["Salmon patch", "Erythema toxicum", "Umbilical hernia", "Port-wine stain"], [["Pink forehead patch, fading by 1 year", "Salmon patch", "Reassure"],
   ["Day 3: red blotches with pale papules, baby well", "Erythema toxicum", "Gone within 2 weeks"], ["Soft swelling at the navel, bigger when crying", "Umbilical hernia", "Most close by 4–5"],
   ["Permanent purple patch over forehead and eyelid", "Port-wine stain", "Refer: Sturge–Weber"]]),
 trap([["The 6–8 week check is a repeat screen", "True", ""], ["A soft innocent murmur needs urgent echo", "Trap", "If well"], ["Vitamin K is given at birth", "True", ""], ["Bilateral impalpable testes can wait", "Trap", "Same day"]])])

T(11, "infant-feeding.html", "Infant feeding: reflux, colic, vomiting and cow's milk allergy", "GORD · CMPA formulas · red flags",
 ["<b>Reflux</b> vs GORD", "<b>Colic</b>", "<b>Cow's milk allergy</b>", "Vomiting <b>red flags</b>"], [
 sorter(1, "Name it", ["Reflux", "Colic", "Pyloric stenosis", "CMPA"], [["Happy spitter, gaining weight", "Reflux", ""], ["Evening crying, well, gaining", "Colic", ""],
   ["Projectile, 5 weeks, hungry", "Pyloric stenosis", ""], ["Eczema, blood in stool, after formula", "CMPA", ""]]),
 cards(2, "Red flags in vomiting", [("Bilious", ["Volvulus"], "red"), ("Projectile", ["Pyloric stenosis"]), ("Blood", ["Haematemesis or in stool"], "red"), ("Faltering growth", ["Not simple reflux"])]),
 cards(3, "Step up for reflux", [("First", ["Review feeds: smaller, more often"], "teal"), ("Formula-fed", ["Trial thickener"]),
   ("Breastfed", ["Alginate trial 1–2 weeks"]), ("Only if GORD", ["PPI or H2RA trial 4 weeks"], "red")]),
 trap([["Soya formula is first line for CMPA under 6 months", "Trap", "eHF"], ["Most reflux resolves by 1 year", "True", ""], ["Simethicone is proven for colic", "Trap", ""], ["Bilious vomiting is a surgical emergency", "True", ""]])])

T(12, "growth-puberty.html", "Growth: faltering growth, short stature, obesity and puberty", "Centiles · weight loss · precocious puberty",
 ["<b>Faltering growth</b> thresholds", "<b>Short stature</b> clues", "<b>Obesity</b> in children", "<b>Early</b> and <b>delayed</b> puberty"], [
 sorter(1, "Concern?", ["Faltering growth", "Normal"], [["Weight falls 2 centile spaces, birthweight 25th", "Faltering growth", ""], ["Following the 9th centile steadily", "Normal", ""],
   ["Weight drops across 3 spaces", "Faltering growth", ""], ["Loses 8% of birthweight day 4", "Normal", "Under 10%"]]),
 cards(2, "Short stature", [("Familial", ["Normal velocity, short parents"], "teal"), ("Constitutional", ["Delayed bone age, late puberty"]),
   ("Pathological", ["Falling velocity: thyroid, coeliac, GH, Turner"], "red"), ("Check", ["Mid-parental height"])]),
 sorter(3, "Puberty", ["Refer", "Normal"], [["Girl with breasts at 7", "Refer", "Under 8"], ["Boy with no testicular growth at 14", "Refer", ""], ["Girl breast buds at 10", "Normal", ""]]),
 trap([["Breast budding is the first sign in girls", "True", ""], ["Short parents always explain short stature", "Trap", "Check velocity"], ["Obese children are usually tall", "True", ""], ["Weight loss of 10% after birth is normal", "Trap", "Assess"]])])

T(13, "development-autism-adhd.html", "Development, autism and ADHD", "Milestones · regression · NG87",
 ["Median <b>milestones</b>", "<b>Red flag</b> ages", "<b>Autism</b> features", "<b>ADHD</b>: refer, specialist drugs"], [
 sorter(1, "Typical age", ["6 weeks", "6–8 months", "12 months", "2 years"], [["Social smile", "6 weeks", ""], ["Sits unsupported", "6–8 months", ""],
   ["Walks, first words", "12 months", ""], ["2-word phrases", "2 years", ""]], "Match each, then press next."),
 sorter(2, "Red flag?", ["Refer", "Normal"], [["Hand preference at 9 months", "Refer", ""], ["Not walking at 18 months", "Refer", "CK in boys"], ["Loss of words at 2", "Refer", "Urgent"], ["Walking at 14 months", "Normal", ""]]),
 cards(3, "GP role", [("Speech delay", ["Hearing test first"], "teal"), ("Autism", ["Refer to autism team; support now"]),
   ("ADHD", ["Parent training; refer to CAMHS"]), ("Regression", ["Urgent paediatrics"], "red")]),
 cards(4, "ADHD medicines (shared care)", [("First line", ["Methylphenidate (age 5+)"], "teal"), ("Monitor", ["Height, weight, BP, pulse"]),
   ("Supply", ["Schedule 2: 30 days"]), ("Who starts", ["Specialist only"], "red")]),
 trap([["GPs can start methylphenidate", "Trap", ""], ["ADHD needs symptoms in 2 settings", "True", ""], ["Gowers' sign suggests Duchenne", "True", ""], ["Bilingual children are always late talkers", "Trap", ""]])])

T(14, "limping-child.html", "The limping child", "Kocher · SUFE · Perthes · NAI",
 ["Causes by <b>age</b>", "<b>Septic arthritis</b> and Kocher", "<b>Same-day</b> rules", "<b>NAI</b> fractures"], [
 sorter(1, "Name it", ["Transient synovitis", "Perthes", "SUFE", "Septic arthritis"], [["5-year-old after a cold, well", "Transient synovitis", ""],
   ["6-year-old boy, months of limp, poor internal rotation", "Perthes", ""], ["Overweight 12-year-old, knee pain", "SUFE", ""], ["Fever, won't weight bear", "Septic arthritis", ""]]),
 cards(2, "Kocher criteria", [("The four criteria", ["Non-weight bearing", "Fever over 38.5 °C", "ESR over 40 mm/h", "WCC over 12 × 10⁹/L"], "red"), ("Probability", ["0: under 1%", "2: about 40%", "4: over 99%"], "teal")]),
 sorter(3, "How fast?", ["Same day", "Review 48 h"], [["Under 3, acute limp", "Same day", ""], ["Age 10, painful hip", "Same day", "SUFE: no weight bearing"], ["Age 5, well, afebrile, after virus", "Review 48 h", ""]]),
 trap([["Knee pain can come from the hip", "True", ""], ["Growing pains cause a limp", "Trap", "Never"], ["JIA needs eye screening", "True", "Uveitis"], ["Femoral fracture in a non-mobile baby is common", "Trap", "NAI"]])])

T(15, "gastroenteritis.html", "Gastroenteritis and dehydration", "CG84 · ORS 50 ml/kg · HUS",
 ["<b>Dehydration</b> vs <b>shock</b>", "<b>ORS</b> volume", "<b>Red flags</b> and HUS", "What <b>not</b> to give"], [
 sorter(1, "Dehydration or shock?", ["Clinical dehydration", "Shock"], [["Sunken eyes, dry mouth, irritable", "Clinical dehydration", ""], ["Cold mottled skin", "Shock", ""],
   ["Prolonged CRT, weak pulses", "Shock", ""], ["Tachycardia, reduced urine, warm hands", "Clinical dehydration", ""]]),
 cards(2, "Stool sample and red flags", [("Send a stool sample if", ["Blood or mucus", "Travel abroad", "Immunocompromised", "Not better by day 7"], "teal"), ("Think of something else if", ["Bilious vomit", "Vomiting without diarrhoea", "Non-blanching rash", "Severe localised pain"], "red")]),
 cards(3, "Fluids", [("No dehydration", ["Continue feeds; ORS if at risk"], "teal"), ("Clinical dehydration", ["<b>ORS 50 ml/kg over 4 hours</b> + maintenance"]),
   ("Shock", ["IV fluids in hospital"], "red"), ("Exclusion", ["48 hours after last episode"])]),
 trap([["Loperamide is fine in children", "Trap", ""], ["Antibiotics for STEC", "Trap", "HUS risk"], ["Keep breastfeeding", "True", ""], ["Fruit juice helps rehydration", "Trap", ""]])])

T(16, "constipation.html", "Constipation and soiling", "CG99 · macrogol disimpaction",
 ["<b>Red flags</b> (Hirschsprung's)", "<b>Impaction</b> first", "<b>Macrogol</b> doses", "Maintain for <b>months</b>"], [
 cards(1, "Red flags", [("Meconium after 48 h", ["Hirschsprung's"], "red"), ("From birth", ["Not idiopathic"]), ("Spine or leg signs", ["Neurological cause"], "red"), ("Faltering growth", ["Coeliac, thyroid"])]),
 sorter(2, "Day 1 disimpaction (paediatric sachets)", ["2 sachets", "4 sachets"], [["3-year-old", "2 sachets", "Max 8"], ["8-year-old", "4 sachets", "Max 12"]]),
 cards(3, "Management", [("Disimpact", ["Escalating macrogol until watery"], "teal"), ("Maintain", ["About half dose; weeks after regular habit"]),
   ("Behaviour", ["Toilet after meals, footstool, rewards"]), ("Refer", ["Not better in 3 months"], "red")]),
 trap([["Do a rectal exam in primary care", "Trap", "Specialists only"], ["Soiling is usually overflow", "True", ""], ["Stop laxatives once stools are soft", "Trap", "Wean slowly"], ["Add senna if macrogol fails at 2 weeks", "True", ""]])])

T(17, "abdominal-pain-vomiting.html", "Abdominal pain and vomiting", "Intussusception · pyloric stenosis · coeliac",
 ["<b>Surgical</b> causes by age", "<b>Bilious</b> vomiting", "Causes <b>outside</b> the abdomen", "<b>Coeliac</b> and functional pain"], [
 sorter(1, "Name it", ["Pyloric stenosis", "Intussusception", "Volvulus", "Appendicitis"], [["Projectile, 5 weeks, first-born boy", "Pyloric stenosis", ""],
   ["Paroxysms, pale, 9 months", "Intussusception", ""], ["Green vomit, 2 weeks", "Volvulus", ""], ["Pain moves to RIF, 9 years", "Appendicitis", ""]]),
 cards(2, "Always check", [("Urine dip", ["UTI"], "teal"), ("Glucose", ["DKA"], "red"), ("Testes", ["Torsion in teenage boys"], "red"), ("Chest", ["Lower-lobe pneumonia"])]),
 cards(3, "Coeliac and functional", [("Coeliac test", ["tTG IgA + total IgA, eating gluten 6 weeks"], "teal"), ("Functional pain", ["Explain; keep at school"]),
   ("Abdominal mass", ["Very urgent: 48 hours"], "red"), ("IBD", ["Calprotectin; urgent referral"])]),
 trap([["Analgesia masks appendicitis", "Trap", ""], ["Pyloric stenosis: metabolic alkalosis", "True", ""], ["Bilious vomiting can wait a day", "Trap", ""], ["HSP can cause intussusception", "True", ""]])])

T(18, "rashes-kawasaki.html", "Rashes and exanthems, Kawasaki, HSP and ITP", "Exclusion · notifiable · Kawasaki",
 ["Classic <b>exanthems</b>", "<b>Exclusion</b> periods", "<b>Kawasaki</b> criteria", "Non-blanching rash in a <b>well</b> child"], [
 sorter(1, "Name the rash", ["Measles", "Roseola", "Slapped cheek", "Scarlet fever", "Kawasaki"], [
   ["Cough, coryza, conjunctivitis", "Measles", ""], ["Rash as a high fever settles", "Roseola", ""], ["Red cheeks then lacy limb rash", "Slapped cheek", ""],
   ["Sandpaper rash, strawberry tongue", "Scarlet fever", ""], ["Fever 6 days, red eyes, cracked lips", "Kawasaki", "Same day"]]),
 sorter(2, "Exclusion period", ["4 days from rash", "Until crusted", "24 h after antibiotics", "None"], [
   ["Measles", "4 days from rash", ""], ["Chickenpox", "Until crusted", ""], ["Scarlet fever", "24 h after antibiotics", ""], ["Slapped cheek", "None", ""]]),
 cards(3, "Well child, non-blanching", [("HSP", ["Legs and buttocks; normal platelets; BP and urine"], "teal"), ("ITP", ["After a virus; low platelets"]),
   ("Any petechiae", ["Same-day FBC"], "red"), ("Leukaemia", ["Pallor, bone pain, organomegaly"], "red")]),
 trap([["Ibuprofen is fine in chickenpox", "Trap", ""], ["Notify measles on suspicion", "True", ""], ["Kawasaki is treated with IVIG and aspirin", "True", ""], ["Parvovirus doesn't matter in pregnancy", "Trap", ""]])])

T(19, "food-allergy-anaphylaxis.html", "Food allergy and anaphylaxis in children", "Adrenaline doses · two AAIs · CG116",
 ["<b>IgE</b> vs <b>non-IgE</b>", "<b>Adrenaline</b> doses", "<b>Two</b> auto-injectors", "Who to <b>refer</b>"], [
 sorter(1, "IgE or non-IgE?", ["IgE", "Non-IgE"], [["Hives 10 minutes after peanut", "IgE", ""], ["Worse eczema and loose stools over days", "Non-IgE", ""], ["Lip swelling after egg", "IgE", ""], ["Reflux and colic on formula", "Non-IgE", ""]]),
 sorter(2, "IM adrenaline dose", ["150 micrograms", "300 micrograms", "500 micrograms"], [["3-year-old", "150 micrograms", ""], ["9-year-old", "300 micrograms", ""], ["15-year-old", "500 micrograms", ""]], "Match each, then press next."),
 cards(3, "After anaphylaxis", [("Hospital", ["Observe: biphasic reactions"], "red"), ("Carry", ["<b>Two</b> auto-injectors"]), ("Refer", ["Allergy clinic"], "teal"), ("Asthma", ["Optimise: highest fatal risk"])]),
 trap([["Antihistamine is first-line for anaphylaxis", "Trap", "Adrenaline"], ["IgG food tests are useful", "Trap", ""], ["Introduce peanut from around 6 months", "True", ""], ["eHF is first line for CMPA", "True", ""]])])

T(20, "type1-diabetes.html", "Type 1 diabetes and DKA in children", "Same-day referral · NG18 · hybrid closed loop",
 ["The <b>4 Ts</b>", "<b>Same-day</b> referral", "<b>HbA1c</b> and technology", "<b>Hypos</b> and sick days"], [
 cards(1, "Recognise", [("The 4 Ts", ["Toilet: polyuria, new bedwetting", "Thirsty", "Tired", "Thinner: weight loss"], "teal"), ("DKA", ["Vomiting, abdominal pain", "Deep sighing breathing", "Drowsiness"], "red")]),
 sorter(2, "Next step?", ["Same-day diabetes team", "Emergency (DKA)"], [["Thirsty, glucose 18, alert", "Same-day diabetes team", ""], ["Vomiting, deep breathing, drowsy", "Emergency (DKA)", ""]]),
 cards(3, "Living with type 1", [("HbA1c", ["48 or below"], "teal"), ("Technology", ["CGM for all; hybrid closed loop"]), ("Annual from 12", ["Eyes, ACR, BP"]), ("Sick day", ["Never stop insulin"], "red")]),
 sorter(4, "Glucagon dose", ["0.5 mg", "1 mg"], [["6-year-old, 20 kg", "0.5 mg", ""], ["10-year-old, 32 kg", "1 mg", ""]], "Match each, then press next."),
 trap([["Do a fasting glucose before referring", "Trap", ""], ["Screen for coeliac at diagnosis", "True", ""], ["Five to drive", "True", ""], ["Stop insulin if not eating", "Trap", ""]])])

T(21, "cancer-headache.html", "Childhood cancer red flags and headache", "NG12 children · HeadSmart · migraine",
 ["NG12 <b>children's</b> pathways", "<b>Timescales</b>", "<b>HeadSmart</b> symptoms", "<b>Migraine</b> treatment"], [
 sorter(1, "How fast?", ["Immediate", "Very urgent (48 h)", "Urgent (2 weeks)"], [["Petechiae and big spleen", "Immediate", ""], ["Pallor and bone pain", "Very urgent (48 h)", "FBC"],
   ["Absent red reflex", "Urgent (2 weeks)", ""], ["Abdominal mass", "Very urgent (48 h)", ""]]),
 cards(2, "HeadSmart", [("Morning vomiting", ["With headache"], "red"), ("Eyes", ["Squint, blurred vision"]), ("Balance", ["Ataxia, head tilt"]), ("Growth", ["Arrested growth or puberty"], "teal")]),
 cards(3, "Migraine in children", [("First", ["Ibuprofen at onset"], "teal"), ("12+", ["Nasal sumatriptan"]), ("Avoid", ["Codeine under 12; opioids"], "red"), ("Prevention", ["Propranolol or pizotifen"])]),
 trap([["Every child with headache needs fundoscopy", "True", ""], ["Migraine is unusual under 4", "True", ""], ["Fever on chemotherapy can wait", "Trap", "Neutropenic sepsis"], ["Topiramate is fine for teenage girls", "Trap", "PPP"]])])

T(22, "genital-enuresis.html", "Genital and urological problems, and enuresis", "Undescended testes · torsion · FGM · alarm",
 ["<b>Undescended</b> testes", "<b>Torsion</b>", "<b>FGM</b> duty", "<b>Bedwetting</b> treatment"], [
 sorter(1, "Action?", ["Immediate", "Refer", "Reassure"], [["Sudden testicular pain, 13", "Immediate", ""], ["Undescended at 3 months", "Refer", ""],
   ["Ballooning foreskin, 3-year-old", "Reassure", ""], ["Hydrocele at 6 months", "Reassure", "Until 2"]]),
 cards(2, "FGM", [("Under 18, disclosed or seen", ["<b>Report to police (101)</b>"], "red"), ("At risk", ["Safeguarding referral"]), ("Record", ["Notes and FGM-IS"], "teal"), ("Law", ["FGM Act 2003"])]),
 sorter(3, "Bedwetting", ["Alarm", "Desmopressin"], [["Motivated 7-year-old, first line", "Alarm", ""], ["School trip next week", "Desmopressin", ""]]),
 trap([["Circumcise before hypospadias repair", "Trap", ""], ["Desmopressin: restrict fluids 1 h before to 8 h after", "True", ""], ["Bilateral impalpable testes: same day", "True", ""], ["Labial adhesions always need treatment", "Trap", ""]])])

T(23, "young-people.html", "Young people: consent, confidentiality and sexual health", "Gillick · Fraser · EC · chlamydia",
 ["<b>Gillick</b> and <b>Fraser</b>", "<b>Under 13</b>", "<b>Emergency contraception</b>", "<b>Chlamydia</b>"], [
 cards(1, "Consent", [("Gillick", ["Competent under-16 can consent"]), ("Fraser", ["Contraception without parents"], "teal"), ("16–17", ["Presumed capacity"]), ("Under 13", ["Always safeguarding"], "red")]),
 cards(2, "The HEEADSSS conversation", [("Ask about", ["Home and education", "Eating and activities", "Drugs and sexuality", "Suicide and safety"], "teal"), ("How", ["See them alone for part of it", "Explain confidentiality and its limits first", "Look for exploitation"], "red")]),
 sorter(3, "Emergency contraception", ["Copper IUD", "Ulipristal", "Levonorgestrel"], [["Most effective, day 4", "Copper IUD", ""], ["Oral, up to 120 hours", "Ulipristal", ""], ["Oral, within 72 hours", "Levonorgestrel", "3 mg if over 70 kg"]], "Match each, then press next."),
 trap([["Chlamydia: doxycycline 7 days", "True", ""], ["HPV vaccine is 2 doses at 12", "Trap", "One dose"], ["DMPA is UKMEC 2 under 18", "True", ""], ["Confidentiality is absolute", "Trap", "Serious harm"]])])

T(24, "mental-health.html", "Mental health in children and young people", "NG134 · NG225 · MEED",
 ["<b>Mild</b> vs moderate–severe depression", "<b>Fluoxetine</b> rules", "<b>Self-harm</b> without risk tools", "<b>Eating disorder</b> risk (MEED)"], [
 sorter(1, "First step?", ["Watchful waiting", "CAMHS", "Same-day"], [["Mild low mood, 3 weeks", "Watchful waiting", ""], ["Moderate–severe depression", "CAMHS", ""], ["Plans to end life tonight", "Same-day", ""]]),
 cards(2, "MEED red flags", [("Heart rate", ["Under 40"], "red"), ("BMI", ["Under 70% median"], "red"), ("Temperature", ["Under 35.5 °C"]), ("Muscles", ["Fails sit-up squat-stand"])]),
 cards(3, "After self-harm", [("Don't", ["Use risk scales to decide"], "red"), ("Do", ["Assess needs and safety; urgent CAMHS"]), ("Safety plan", ["Lock away medicines"], "teal"), ("Overdose", ["ED, even if well"])]),
 cards(4, "Medicines", [("Fluoxetine", ["After specialist assessment, with therapy; 10 mg"], "teal"), ("Avoid", ["Paroxetine, venlafaxine, tricyclics"], "red"), ("Warn", ["Early suicidal thoughts"]), ("Anorexia", ["Family therapy first"])]),
 trap([["Asking about suicide plants the idea", "Trap", ""], ["Use BMI alone in young people", "Trap", "% median BMI"], ["Fluoxetine is the first-line antidepressant", "True", ""], ["Psychosis: refer to EIP", "True", ""]])])

if __name__ == "__main__":
    G.run(sys.argv[1:])
