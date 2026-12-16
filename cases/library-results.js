/* Road to GP · clinical library: abnormal results (17 Dec 2026).
   Each: think, ask (what to ask the patient), dx (likely causes with typical story and questions), act (what to do by result),
   tell (what to tell the patient), mnm. For revision; written from NICE CKS and UK guidance at the time of writing: check current thresholds. */
const KIND_LBL={sym:"Symptom",res:"Abnormal result",mon:"Drug monitoring",rev:"Annual review",req:"Request"};
function E(kind,id,name,aka,o){SYMPTOMS.push({id,name,aka,ceg:[],red:[],dx:[["",[],[]],["",[],[]],["",[],[]]],area:kind,kind});SYMV2[id]={kind,...o}}
function R(id,name,aka,o){E("res",id,name,aka,o)}

R("res-anaemia","Anaemia on a blood test",["low haemoglobin","low Hb","iron deficiency anaemia","microcytic"],{
 think:"Look at the MCV first: low (iron deficiency, thalassaemia trait), normal (chronic disease, kidney, bleeding), high (B12, folate, alcohol, liver, thyroid, drugs). Iron deficiency in a man or postmenopausal woman means GI investigation.",
 ask:["Any heavy periods, black stools or blood in your stools?","Any change in bowel habit, indigestion or weight loss?","Are you vegetarian or vegan, or eating poorly?","How much alcohol do you drink?","Any breathlessness, chest pain or dizziness?"],
 dx:[
  {n:"Iron deficiency (low MCV, low ferritin)",story:"Heavy periods, pregnancy, poor diet, NSAIDs, GI blood loss, coeliac.",yes:["Are your periods heavy?","Do you take ibuprofen or aspirin?"],no:"Is your ferritin normal?",check:"Ferritin, coeliac serology. Ferrous sulfate 200 mg once daily (or alternate days); recheck Hb in 2 to 4 weeks, continue 3 months after normal."},
  {n:"Anaemia of chronic disease or kidney disease",story:"Normal MCV, inflammatory disease, CKD.",yes:["Do you have arthritis, kidney disease or a long-term infection?"],no:"Low ferritin?",check:"CRP, U&E, ferritin, transferrin saturation."},
  {n:"B12 or folate deficiency, alcohol, hypothyroidism (high MCV)",story:"Pernicious anaemia, vegan, metformin, PPIs; alcohol; tired and cold.",yes:["Pins and needles in your feet?","How much do you drink?"],no:"Normal B12, folate, TFT?",check:"B12, folate, TFT, LFT, reticulocytes."}],
 act:[["Iron deficiency, man any age or postmenopausal woman","Coeliac serology, then FIT; NG12: 60+ with iron deficiency anaemia: suspected cancer pathway (lower GI); consider upper GI"],["Premenopausal woman with heavy periods","Treat iron; investigate only if GI symptoms, family history or not responding"],["Hb under 70, or symptomatic (chest pain, breathless at rest)","Same-day assessment"],["Unexplained pancytopenia or blasts","Same-day haematology"]],
 tell:"Your blood count is low, which is called anaemia. It's usually from low iron, and we need to find out why, because that matters more than the iron itself.",
 mnm:[{n:"GI cancer",story:"Iron deficiency in a man or postmenopausal woman, especially 60+.",atyp:"No GI symptoms at all.",ask:["Any change in bowels or weight?"],act:"FIT and suspected cancer pathway per NG12."}]});

R("res-polycythaemia","Raised haemoglobin",["polycythaemia","high Hb","high haematocrit"],{
 think:"Repeat first. Secondary causes are common (smoking, dehydration, COPD, sleep apnoea, testosterone, diuretics). Primary (polycythaemia vera) if JAK2 positive, itch after bathing, splenomegaly.",
 ask:["Do you smoke, or use testosterone?","Do you snore heavily or fall asleep in the day?","Itching after a hot bath?","Any headaches, visual problems or red face?"],
 dx:[
  {n:"Relative (dehydration, diuretics, alcohol)",story:"Raised Hct, normal red cell mass.",yes:["On water tablets?"],no:"Still raised when well hydrated?",check:"Repeat."},
  {n:"Secondary (smoking, hypoxia, OSA, testosterone)",story:"Smoker, COPD, OSA, testosterone.",yes:["Do you smoke or use testosterone?"],no:"Non-smoker, normal sats?",check:"Sats, sleep studies, review testosterone."},
  {n:"Polycythaemia vera",story:"Aquagenic itch, splenomegaly, raised WCC or platelets, thrombosis.",yes:["Itchy after a bath?"],no:"JAK2 negative?",check:"JAK2; refer haematology."}],
 act:[["Hct over 0.52 men or 0.48 women on repeat","Investigate; refer if no secondary cause"],["Hct over 0.60 or thrombosis","Urgent haematology"]],
 tell:"Your blood is a bit thicker than usual. Often that's from smoking or not drinking enough, but we'll check the cause.",mnm:[]});

R("res-low-platelets","Low platelets",["thrombocytopenia"],{
 think:"Check it's real (repeat in citrate). Common: viral, alcohol, liver disease, drugs, ITP, pregnancy. Urgent if very low, bleeding, or other cell lines abnormal (leukaemia, marrow failure).",
 ask:["Any bruising, nosebleeds, bleeding gums or blood spots on the skin?","How much alcohol do you drink?","Any new medicines (heparin, quinine, antibiotics)?","Any recent viral illness?","Are you pregnant?"],
 dx:[{n:"Viral, alcohol or drug-induced",story:"After infection; heavy drinker; new drug.",yes:["Recent illness or new tablets?"],no:"Persistent on repeat?",check:"Repeat in 2 to 4 weeks."},{n:"Liver disease or ITP",story:"Splenomegaly, abnormal LFTs; isolated low platelets in a well person.",yes:["Any liver problems?"],no:"Normal LFT and spleen?",check:"LFT, film, B12, folate."}],
 act:[["Platelets under 30, or bleeding","Same-day haematology"],["Platelets under 100 with other abnormal counts or film","Urgent haematology"],["Mild isolated (100 to 150), well","Repeat in 4 to 6 weeks"]],
 tell:"Your platelets, which help blood clot, are a bit low. Usually this settles, but we'll recheck and look for a cause.",
 mnm:[{n:"Leukaemia or HIT",story:"Low platelets with other abnormal counts; low platelets 5 to 10 days after starting heparin.",atyp:"",ask:["Have you had heparin injections?"],act:"Same-day haematology."}]});

R("res-high-platelets","Raised platelets",["thrombocytosis"],{
 think:"Usually reactive (infection, inflammation, iron deficiency, bleeding, after surgery). NG12: in 40+ unexplained raised platelets can be the only sign of lung, oesophageal, stomach, colorectal, endometrial cancer.",
 ask:["Any recent infection or inflammation?","Any heavy periods or blood loss?","Any cough, swallowing difficulty, bowel change, or postmenopausal bleeding?","Any weight loss?"],
 dx:[{n:"Reactive",story:"Infection, inflammation, iron deficiency.",yes:["Have you been unwell recently?"],no:"Persists when well?",check:"Repeat in 4 to 6 weeks with CRP and ferritin."},{n:"Essential thrombocythaemia",story:"Persistent over 450, no cause, JAK2/CALR.",yes:["Any clots or burning in the fingers?"],no:"Settles?",check:"Refer haematology if persistent."}],
 act:[["Persistent over 450 with no cause","Refer haematology"],["40+ with unexplained raised platelets plus symptoms","Follow NG12: e.g. urgent CXR (lung), OGD (with dyspepsia, 55+), FIT, ultrasound (endometrial)"]],
 tell:"Your platelets are a bit high. This usually happens after infection or with low iron, but we'll recheck.",mnm:[]});

R("res-wcc","Low or high white cells",["neutropenia","lymphocytosis","leucocytosis","high white count"],{
 think:"Low neutrophils: viral, drugs (carbimazole, clozapine, methotrexate), ethnic (benign in Black African/Caribbean people), B12. High: infection, steroids, smoking; persistent lymphocytosis in older people often CLL.",
 ask:["Any fever, sore throat or mouth ulcers?","Any new medicines?","Any swollen glands, night sweats, weight loss?","Are you on steroids?"],
 dx:[{n:"Viral, drug-induced or benign ethnic neutropenia",story:"Recent virus; new drug; stable mild neutropenia in someone of Black heritage.",yes:["New tablets, or recent virus?"],no:"Falling on repeat?",check:"Repeat; stop offending drug."},{n:"Infection, steroids, smoking (high)",story:"Neutrophilia with infection or steroids.",yes:["On steroids or unwell?"],no:"Persistent?",check:"Repeat when well."},{n:"CLL or other haematological",story:"Older, persistent lymphocytosis, nodes.",yes:["Any lumps?"],no:"",check:"Film; refer if over 5 persistently or nodes."}],
 act:[["Neutrophils under 0.5 or under 1.0 with fever","Same-day: neutropenic sepsis"],["Neutrophils 1.0 to 1.5, well","Repeat in 1 to 2 weeks"],["Blasts on film","Same-day haematology"]],
 tell:"Your white blood cells are a bit out of range. We'll recheck and look for a reason.",
 mnm:[{n:"Neutropenic sepsis or leukaemia",story:"Fever on chemotherapy; blasts.",atyp:"",ask:["Any fever?"],act:"Same-day."}]});

R("res-low-ferritin","Low ferritin with normal haemoglobin",["iron deficiency without anaemia","low iron"],{
 think:"Iron deficiency without anaemia still needs a cause in men and postmenopausal women. Treat symptoms (tiredness, restless legs, hair loss).",
 ask:["Any heavy periods or GI symptoms?","Vegetarian or poor diet?","Restless legs, hair loss or tiredness?"],
 dx:[{n:"Menstrual loss or diet",story:"Premenopausal woman, heavy periods, vegetarian.",yes:["Heavy periods?"],no:"Man or postmenopausal?",check:"Oral iron 3 months."},{n:"Coeliac or GI blood loss",story:"Man or postmenopausal woman; bloating, diarrhoea.",yes:["Any bowel symptoms?"],no:"Negative tests?",check:"Coeliac serology, FIT; consider GI referral."}],
 act:[["Man or postmenopausal woman","Coeliac serology and consider GI investigation"]],
 tell:"Your iron stores are low even though your blood count is normal. We'll top them up and check why.",mnm:[]});

R("res-high-ferritin","Raised ferritin",["high ferritin","haemochromatosis"],{
 think:"Ferritin rises with inflammation, alcohol, fatty liver, obesity and liver disease. Check transferrin saturation: if raised (over 45 to 50%), test for haemochromatosis (HFE).",
 ask:["How much alcohol do you drink?","Any joint pain, tiredness, diabetes?","Family history of haemochromatosis or liver disease?"],
 dx:[{n:"Inflammation, alcohol, fatty liver",story:"Raised CRP, alcohol, obesity, metabolic syndrome; normal transferrin saturation.",yes:["How much do you drink?"],no:"High transferrin saturation?",check:"CRP, LFT, transferrin saturation; repeat after cause addressed."},{n:"Haemochromatosis",story:"North European, joint pain, raised transferrin saturation.",yes:["Family history?"],no:"Normal transferrin saturation?",check:"HFE genotype; refer if ferritin over 1000 or abnormal LFT."}],
 act:[["Ferritin over 1000","Refer (gastro/haematology)"],["Transferrin saturation raised","HFE testing"]],
 tell:"Your iron store marker is high. Often that's from inflammation or the liver, but we'll check for a genetic iron condition.",mnm:[]});

R("res-b12","Low B12 or folate",["B12 deficiency","folate deficiency","pernicious anaemia"],{
 think:"Causes: pernicious anaemia, vegan diet, metformin, PPIs, malabsorption (coeliac, Crohn's, surgery). Neurological symptoms need urgent treatment.",
 ask:["Any pins and needles, numbness, unsteadiness or memory problems?","Vegan or poor diet?","On metformin or a PPI?","Any bowel problems or stomach surgery?"],
 dx:[{n:"Pernicious anaemia",story:"Autoimmune, older, other autoimmune disease.",yes:["Thyroid or other autoimmune conditions?"],no:"Intrinsic factor antibody negative?",check:"Intrinsic factor antibodies; lifelong IM hydroxocobalamin."},{n:"Dietary or drug-induced",story:"Vegan, metformin, PPI.",yes:["Vegan, or on metformin?"],no:"",check:"Oral cyanocobalamin (diet); IM if malabsorption."}],
 act:[["Neurological symptoms","Hydroxocobalamin 1 mg IM alternate days until no improvement, then every 2 months; urgent"],["No neurology","1 mg IM three times a week for 2 weeks, then every 3 months"],["Folate low","Folic acid 5 mg daily 4 months, after B12 checked"]],
 tell:"Your vitamin B12 is low. We'll replace it with injections, and look for why.",mnm:[]});

R("res-vitd","Low vitamin D",["vitamin D deficiency"],{
 think:"Common. Treat if deficient (under 25 nmol/L) or insufficient with risk factors. Check calcium before and a month after loading.",
 ask:["Any bone pain or muscle weakness?","Do you get sun on your skin, or cover up?","Any bowel or kidney problems?"],
 dx:[{n:"Low sun exposure or dark skin",story:"Housebound, covered, darker skin.",yes:["Do you get outdoors?"],no:"",check:"Colecalciferol loading (e.g. 40,000 units weekly for 7 weeks) then maintenance 800 to 2000 units daily."},{n:"Malabsorption or drugs",story:"Coeliac, enzyme inducers.",yes:["Any bowel problems?"],no:"",check:"Coeliac serology."}],
 act:[["Under 25","Loading then maintenance; check calcium 1 month after"],["25 to 50","Maintenance if risk factors"]],
 tell:"Your vitamin D is low, which is common in the UK. A course of tablets should fix it.",mnm:[]});

R("res-egfr","Raised creatinine or low eGFR",["CKD","acute kidney injury","AKI","kidney function"],{
 think:"Is it acute (AKI) or chronic (CKD)? Compare with previous results. Check medicines (NSAIDs, ACEi, diuretics, metformin), hydration, obstruction. CKD: stage with eGFR and ACR.",
 ask:["Have you been unwell, vomiting or not drinking?","Any new tablets, especially painkillers or water tablets?","Any problems passing urine?","Any blood in your urine or frothy urine?"],
 dx:[{n:"AKI (dehydration, drugs, obstruction)",story:"Creatinine up 50% or more from baseline, recent illness, NSAIDs.",yes:["Been unwell or dehydrated?"],no:"Stable for 3 months?",check:"Stop NSAIDs; sick-day rules; repeat in 48 hours; bladder scan."},{n:"CKD",story:"eGFR under 60 for 3 months, or ACR 3+; diabetes, hypertension.",yes:["Diabetes or high blood pressure?"],no:"",check:"ACR, BP; statin (atorvastatin 20 mg); ACEi/ARB if ACR over 30 (or 3 with diabetes); SGLT2i (dapagliflozin) per NICE."}],
 act:[["AKI stage 3, or with hyperkalaemia over 6.5, or unwell","Same-day admission"],["eGFR under 30, or fall of 25% and stage change, or ACR 70+","Refer nephrology"],["5-year KFRE risk over 5%","Refer nephrology"]],
 tell:"Your kidney test is lower than it should be. We'll check whether it's a short-term blip or a longer-term problem.",
 mnm:[{n:"Obstruction or rapidly progressive disease",story:"Retention; haematuria and proteinuria with falling eGFR.",atyp:"",ask:["Can you pass urine properly?"],act:"Bladder scan; urgent nephrology."}]});

R("res-potassium","Raised potassium",["hyperkalaemia","high potassium"],{
 think:"Repeat urgently unless clearly haemolysed. Causes: kidney disease, ACEi, ARB, spironolactone, NSAIDs, trimethoprim. 6.5 or more, or ECG changes: emergency.",
 ask:["Any palpitations, weakness or chest symptoms?","Are you on ramipril, losartan, spironolactone or trimethoprim?","Any kidney problems?"],
 dx:[{n:"Haemolysed or delayed sample",story:"Isolated, sample delayed.",yes:["Was the sample delayed?"],no:"Confirmed on fresh sample?",check:"Repeat same day."},{n:"Drugs or CKD",story:"ACEi, ARB, spironolactone, trimethoprim, NSAIDs.",yes:["On these tablets?"],no:"",check:"Review drugs; U&E."}],
 act:[["6.5 or more, or ECG changes","Same-day admission"],["6.0 to 6.4","Repeat within 24 hours; review drugs"],["5.5 to 5.9","Repeat; review drugs"]],
 tell:"Your potassium is high. We need to recheck it quickly because high levels can affect the heart.",mnm:[]});

R("res-sodium","Low sodium",["hyponatraemia"],{
 think:"Is it acute and symptomatic? Common causes: thiazides, SSRIs, PPIs, carbamazepine, heart failure, liver disease, SIADH, hypothyroidism, adrenal insufficiency, excess fluid.",
 ask:["Any confusion, headache, nausea, falls or fits?","On a thiazide, SSRI, carbamazepine or PPI?","How much fluid do you drink?","Any vomiting or diarrhoea?"],
 dx:[{n:"Drug-induced",story:"Thiazide, SSRI, carbamazepine, PPI.",yes:["New tablets?"],no:"",check:"Stop or switch; recheck."},{n:"SIADH, hypothyroidism, adrenal insufficiency",story:"Euvolaemic, lung or brain disease; tired, low BP.",yes:["Tired, dizzy?"],no:"",check:"Serum and urine osmolality, urine sodium, TFT, cortisol."}],
 act:[["Under 125, or symptomatic","Same-day admission"],["125 to 130, well","Review drugs, repeat in days"],["130 to 135","Review drugs, repeat"]],
 tell:"Your salt level is a bit low. Often a tablet is the cause.",mnm:[]});

R("res-acr","Raised urine albumin:creatinine ratio",["ACR","proteinuria","microalbuminuria"],{
 think:"ACR 3 or more confirms CKD (with repeat). It predicts kidney and cardiovascular risk. Exclude UTI, check BP, and optimise ACEi/ARB, SGLT2 inhibitor and statin.",
 ask:["Any urinary symptoms (to exclude infection)?","Any swelling or frothy urine?","Diabetes or high blood pressure?"],
 dx:[{n:"Diabetic or hypertensive kidney disease",story:"Diabetes, hypertension.",yes:["Diabetic?"],no:"",check:"Repeat ACR (early morning) to confirm."},{n:"Glomerulonephritis or nephrotic syndrome",story:"ACR very high, oedema, haematuria.",yes:["Swelling?"],no:"",check:"ACR 70+ or 30+ with haematuria: refer."}],
 act:[["ACR 3 to 30, diabetes","ACEi or ARB; SGLT2 inhibitor; statin"],["ACR 30+","ACEi or ARB (max tolerated)"],["ACR 70+ (or 30+ with haematuria)","Refer nephrology"]],
 tell:"There's some protein leaking into your urine, which is an early sign of strain on the kidneys. We can protect them with treatment.",mnm:[]});

R("res-lft","Abnormal liver tests",["raised ALT","raised GGT","abnormal LFTs","fatty liver"],{
 think:"Hepatitic (ALT high) or cholestatic (ALP, GGT high)? Common: NAFLD, alcohol, drugs. Use NICE/BSG approach: full liver screen, ultrasound, and FIB-4 or ELF for fibrosis.",
 ask:["How much alcohol do you drink?","Any new medicines, supplements or herbal remedies?","Any jaundice, pale stools, dark urine, abdominal pain?","Risk factors: travel, IV drugs, tattoos, sexual risk?","Any weight gain or diabetes?"],
 dx:[{n:"NAFLD (fatty liver)",story:"Overweight, diabetes, metabolic syndrome, ALT mildly raised.",yes:["Overweight or diabetic?"],no:"",check:"Ultrasound; FIB-4 (then ELF if indeterminate); weight loss."},{n:"Alcohol or drugs",story:"GGT up with alcohol; statins, antibiotics, methotrexate.",yes:["How much do you drink?"],no:"",check:"AUDIT; review drugs."},{n:"Viral, autoimmune, haemochromatosis",story:"Risk factors; other autoimmune disease.",yes:["Any risk factors?"],no:"",check:"Hepatitis B and C serology, autoantibodies, immunoglobulins, ferritin, transferrin saturation."}],
 act:[["ALT over 10 times upper limit, or jaundice","Same-day"],["Advanced fibrosis (FIB-4 over 2.67 or ELF 10.51+)","Refer hepatology"],["Cholestatic with dilated ducts","Urgent referral"]],
 tell:"Your liver tests are a bit up. Most often that's from fatty liver or alcohol, and we'll check further.",mnm:[{n:"Liver cancer or biliary obstruction",story:"Jaundice, weight loss, mass.",atyp:"",ask:["Any yellowing?"],act:"Urgent imaging; NG12."}]});

R("res-alp","Raised ALP",["alkaline phosphatase","bone ALP"],{
 think:"Liver or bone? Check GGT: raised with liver, normal with bone. Bone causes: vitamin D deficiency, Paget's, fractures, metastases, growth in teenagers.",
 ask:["Any bone pain?","Any jaundice or itch?","Any recent fracture?","Cancer history?"],
 dx:[{n:"Liver (cholestatic)",story:"GGT also raised.",yes:["Any itch or jaundice?"],no:"Normal GGT?",check:"Ultrasound."},{n:"Bone (vitamin D, Paget's, metastases)",story:"GGT normal, bone pain.",yes:["Bone pain?"],no:"",check:"Vitamin D, calcium, PSA in men; X-ray painful areas."}],
 act:[["Raised with bone pain, cancer history","Urgent investigation (metastases)"]],
 tell:"One of your liver or bone tests is up. We'll check which.",mnm:[]});

R("res-calcium","Raised calcium",["hypercalcaemia","high calcium"],{
 think:"Repeat with adjusted calcium and PTH. Primary hyperparathyroidism (PTH high or normal) or malignancy (PTH low). Over 3.0 or symptomatic: urgent.",
 ask:["Any thirst, passing more urine, constipation, confusion?","Any bone pain, weight loss, cough?","On thiazides, calcium or vitamin D tablets, lithium?"],
 dx:[{n:"Primary hyperparathyroidism",story:"Mild, often asymptomatic, stones, osteoporosis; PTH not suppressed.",yes:["Any kidney stones?"],no:"PTH suppressed?",check:"PTH, vitamin D, U&E; refer endocrinology."},{n:"Malignancy or myeloma",story:"PTH suppressed, weight loss, bone pain.",yes:["Weight loss or bone pain?"],no:"",check:"Myeloma screen, CXR."}],
 act:[["Adjusted calcium over 3.0, or symptomatic","Same-day admission"],["2.6 to 3.0","PTH; urgent if PTH low"]],
 tell:"Your calcium is high. Often a small gland in the neck causes it, but we need to check carefully.",mnm:[{n:"Myeloma or metastatic cancer",story:"Bone pain, anaemia, raised ESR.",atyp:"",ask:["Back pain?"],act:"Urgent investigation."}]});

R("res-hypocalcaemia","Low calcium",["hypocalcaemia"],{
 think:"Adjust for albumin. Causes: vitamin D deficiency, hypoparathyroidism (after thyroid surgery), CKD, low magnesium, PPIs. Symptoms: tingling, cramps, tetany.",
 ask:["Any tingling around the mouth or fingers, or cramps?","Any thyroid or neck surgery?","On a PPI or diuretics?"],
 dx:[{n:"Vitamin D deficiency or CKD",story:"Housebound; CKD.",yes:["Kidney disease?"],no:"",check:"Vitamin D, U&E, magnesium, PTH."},{n:"Hypoparathyroidism",story:"After neck surgery.",yes:["Any neck surgery?"],no:"",check:"PTH low."}],
 act:[["Under 1.9 or symptomatic (tetany, seizures, long QT)","Same-day admission"]],
 tell:"Your calcium is a bit low. We'll check vitamin D and replace what's needed.",mnm:[]});

R("res-glucose","Raised glucose or HbA1c",["prediabetes","diabetes diagnosis","raised HbA1c","impaired fasting glucose"],{
 think:"HbA1c 42 to 47: non-diabetic hyperglycaemia (prediabetes). 48+: diabetes (repeat if no symptoms). Consider type 1 in younger, thin, ketotic, rapid onset. HbA1c unreliable in anaemia, haemoglobinopathy, pregnancy, recent blood loss.",
 ask:["Any thirst, passing urine a lot, weight loss, tiredness, infections?","(Young or thin) Any rapid weight loss, vomiting?","Family history?","Any steroids or antipsychotics?"],
 dx:[{n:"Type 2 diabetes",story:"Overweight, family history, gradual.",yes:["Family history?"],no:"",check:"Confirm; structured education; metformin; BP, lipids, QRISK, ACR, eyes and feet."},{n:"Prediabetes",story:"HbA1c 42 to 47.",yes:["",""].filter(Boolean),no:"",check:"NHS Diabetes Prevention Programme; annual HbA1c."},{n:"Type 1 or LADA",story:"Younger, thin, rapid weight loss, ketones.",yes:["Losing weight quickly?"],no:"",check:"Ketones; same-day if unwell."}],
 act:[["HbA1c 48+, with symptoms","Diagnose; start management"],["48+, no symptoms","Repeat to confirm"],["Glucose with ketones, or child","Same-day"]],
 tell:"Your sugar level is in the diabetes range. It's very manageable, and acting now protects your heart, eyes, kidneys and feet.",mnm:[]});

R("res-cholesterol","Raised cholesterol or QRISK",["hyperlipidaemia","high cholesterol","QRISK","familial hypercholesterolaemia"],{
 think:"Calculate QRISK3 (if no CVD). Offer statin if 10% or more (atorvastatin 20 mg primary prevention, 80 mg secondary). Total cholesterol over 7.5 with family history: consider familial hypercholesterolaemia. Exclude secondary causes (thyroid, diabetes, kidney, liver).",
 ask:["Any family history of heart disease under 60, or very high cholesterol?","Any heart attack, stroke or angina yourself?","Diabetes or kidney disease?","Thoughts about taking a statin?"],
 dx:[{n:"Primary prevention",story:"QRISK3 10%+.",yes:["",""].filter(Boolean),no:"",check:"Lifestyle; atorvastatin 20 mg; check lipids at 3 months (aim 40% non-HDL reduction), ALT."},{n:"Familial hypercholesterolaemia",story:"TC over 7.5, family premature CVD, tendon xanthomata.",yes:["Family members with high cholesterol or early heart attacks?"],no:"",check:"Simon Broome/DLCN; refer lipid clinic."}],
 act:[["Non-HDL not reduced 40% at 3 months","Check adherence; increase dose; consider ezetimibe"],["TG over 20","Urgent (pancreatitis risk)"]],
 tell:"Your risk of a heart attack or stroke in the next 10 years is about [your QRISK] in 100. A statin would lower that.",mnm:[]});

R("res-urate","Raised urate",["hyperuricaemia","uric acid"],{
 think:"Raised urate without gout doesn't need treatment. With gout, treat to target (under 360, or 300 if tophi). Look for causes: diuretics, alcohol, CKD, metabolic syndrome.",
 ask:["Have you had gout attacks?","Any kidney stones?","Diuretics, alcohol?"],
 dx:[{n:"Asymptomatic hyperuricaemia",story:"No gout.",yes:["Never had gout?"],no:"",check:"Lifestyle; no drug treatment."},{n:"Gout",story:"Recurrent attacks, tophi.",yes:["Had gout?"],no:"",check:"Allopurinol titrated to target."}],
 act:[["Gout with urate over 360","Offer allopurinol"]],tell:"Your uric acid is high. That only needs tablets if you get gout.",mnm:[]});

R("res-tsh-high","Raised TSH (underactive thyroid)",["hypothyroidism","high TSH","subclinical hypothyroidism"],{
 think:"TSH high with low FT4: overt hypothyroidism, treat. TSH high with normal FT4: subclinical; repeat in 3 months with TPO antibodies; treat if TSH over 10, or symptomatic under 65 with TSH 4 to 10 (trial).",
 ask:["Tired, cold, weight gain, constipation, dry skin?","Pregnant or planning?","Any recent illness?","On amiodarone or lithium?"],
 dx:[{n:"Overt hypothyroidism",story:"Low FT4, symptoms.",yes:["Feeling tired and cold?"],no:"",check:"Levothyroxine 1.6 micrograms/kg (start 25 to 50 in older or heart disease); TSH 6 to 8 weeks."},{n:"Subclinical hypothyroidism",story:"Normal FT4.",yes:["",""].filter(Boolean),no:"",check:"Repeat 3 months with TPO."}],
 act:[["Pregnant or planning","Treat; urgent; aim TSH in trimester range"],["TSH over 10 twice","Treat"]],tell:"Your thyroid is a bit underactive. A daily tablet usually fixes it.",mnm:[]});

R("res-tsh-low","Low TSH (overactive thyroid)",["hyperthyroidism","low TSH","thyrotoxicosis"],{
 think:"Low TSH with high FT4/FT3: hyperthyroidism (Graves', toxic nodule, thyroiditis). Low TSH with normal FT4 on levothyroxine: over-replacement. Check TRAb; refer endocrinology.",
 ask:["Weight loss, heat intolerance, palpitations, tremor, anxiety?","Any eye symptoms (gritty, bulging, double vision)?","Neck pain (thyroiditis)?","On levothyroxine or amiodarone?"],
 dx:[{n:"Graves' disease",story:"Young woman, goitre, eye signs.",yes:["Gritty or bulging eyes?"],no:"",check:"TRAb; beta-blocker (propranolol); refer; carbimazole by specialist."},{n:"Over-replacement or thyroiditis",story:"On levothyroxine; neck pain after virus.",yes:["On thyroid tablets?"],no:"",check:"Reduce dose; thyroiditis: supportive."}],
 act:[["Thyroid eye disease with visual change","Same-day ophthalmology"],["AF","Anticoagulation assessment"]],tell:"Your thyroid is overactive. We'll control the symptoms and get a specialist plan.",mnm:[]});

R("res-prolactin","Raised prolactin",["hyperprolactinaemia"],{
 think:"Repeat (stress, sampling). Exclude pregnancy, drugs (antipsychotics, metoclopramide, domperidone), hypothyroidism. Persistent or very high: pituitary MRI and refer.",
 ask:["Any missed periods, milky discharge, low libido, erectile problems?","Headaches or visual problems?","Pregnant?","On antipsychotics or anti-sickness tablets?"],
 dx:[{n:"Drugs, pregnancy or stress",story:"Mild rise.",yes:["New tablets?"],no:"",check:"Repeat; pregnancy test; TFT."},{n:"Prolactinoma",story:"Persistent high, amenorrhoea, galactorrhoea, headache, field defects.",yes:["Headaches or vision problems?"],no:"",check:"Refer endocrinology."}],
 act:[["Visual field loss","Urgent"]],tell:"A hormone called prolactin is raised. Often a medicine causes it, but we'll check.",mnm:[]});

R("res-crp","Raised CRP or ESR",["inflammatory markers","high CRP","high ESR"],{
 think:"Non-specific. Look for infection, inflammation (PMR, GCA, RA), malignancy (myeloma, lymphoma). Very high ESR in an older person: GCA, myeloma.",
 ask:["Any fever or infection symptoms?","Any headache, jaw pain or stiff shoulders?","Weight loss, night sweats, bone pain?"],
 dx:[{n:"Infection",story:"Fever, focal symptoms.",yes:["Feeling unwell?"],no:"",check:"Find source."},{n:"PMR, GCA, inflammatory arthritis",story:"Over 50, stiffness; headache.",yes:["Stiff shoulders?"],no:"",check:"Clinical; GCA: same-day."},{n:"Malignancy or myeloma",story:"Weight loss, bone pain, anaemia.",yes:["Bone pain?"],no:"",check:"Myeloma screen."}],
 act:[["ESR very high (over 50) with headache over 50","GCA pathway same day"]],tell:"A marker of inflammation is up. We'll look for the reason.",mnm:[]});

R("res-ck","Raised CK",["creatine kinase","rhabdomyolysis","statin myopathy"],{
 think:"Exercise, muscle injury, statins, hypothyroidism, and ethnicity (higher in Black people). Very high with dark urine: rhabdomyolysis.",
 ask:["Recent exercise or fall?","On a statin?","Any muscle pain or weakness, dark urine?"],
 dx:[{n:"Exercise or injury",story:"Recent heavy exercise.",yes:["Exercised recently?"],no:"",check:"Repeat after 1 week rest."},{n:"Statin myopathy or hypothyroidism",story:"On statin; tired.",yes:["On a statin?"],no:"",check:"Statin: CK over 5x ULN, stop; TFT."}],
 act:[["CK over 10x ULN, or dark urine","Same-day (rhabdomyolysis)"],["Statin, CK over 5x ULN","Stop statin, recheck"]],tell:"A muscle enzyme is raised. Often it's from exercise, but we'll check.",mnm:[]});

R("res-paraprotein","Paraprotein",["MGUS","myeloma","monoclonal band"],{
 think:"Usually MGUS (benign, monitored). Myeloma if CRAB features: hypercalcaemia, renal impairment, anaemia, bone lesions.",
 ask:["Any bone pain, especially back?","Tired, infections?","Any thirst, confusion (calcium)?"],
 dx:[{n:"MGUS",story:"Small paraprotein, no CRAB.",yes:["",""].filter(Boolean),no:"",check:"Monitor per haematology risk (6 to 12 monthly)."},{n:"Myeloma",story:"CRAB features.",yes:["Bone pain?"],no:"",check:"Urgent haematology."}],
 act:[["CRAB features or high paraprotein","Urgent haematology"]],tell:"An abnormal protein has shown up. Usually it's harmless but needs monitoring.",mnm:[]});

R("res-psa","Raised PSA",["prostate specific antigen"],{
 think:"Use age-specific thresholds. Exclude UTI, recent ejaculation, vigorous exercise, catheter. Raised for age, or abnormal DRE: suspected cancer pathway.",
 ask:["Any urinary symptoms or infection recently?","Bone pain, weight loss?","Family history of prostate cancer?","Black ethnicity (higher risk)?"],
 dx:[{n:"BPH or infection",story:"LUTS, recent UTI.",yes:["Recent water infection?"],no:"",check:"Treat UTI; repeat 6 weeks after."},{n:"Prostate cancer",story:"Raised for age, hard prostate.",yes:["Family history?"],no:"",check:"Suspected cancer pathway."}],
 act:[["PSA above age threshold (e.g. 3.0 at 50 to 69 in some pathways; check local)","Suspected cancer pathway"],["Abnormal DRE","Suspected cancer pathway"]],
 tell:"Your PSA is higher than expected for your age. It's not a diagnosis, but it means we should look further.",mnm:[]});

R("res-fit","Positive FIT result",["faecal immunochemical test","FIT positive"],{
 think:"FIT 10 µg Hb/g or more in symptomatic patients: suspected cancer pathway for colorectal cancer. Don't dismiss because of piles.",
 ask:["Any bleeding, change in bowels, weight loss?","Any anaemia symptoms?","Family history?"],
 dx:[{n:"Colorectal cancer or polyp",story:"Positive FIT with symptoms.",yes:["",""].filter(Boolean),no:"",check:"Suspected cancer pathway."},{n:"IBD or haemorrhoids",story:"",yes:["",""].filter(Boolean),no:"",check:"Still refer."}],
 act:[["FIT 10 or more","Suspected cancer pathway (colorectal)"],["FIT under 10 with ongoing concern","Safety-net; consider referral if persistent symptoms or mass"]],
 tell:"The stool test found traces of blood. That doesn't mean cancer, but you need a camera test soon.",mnm:[]});

R("res-ecg-af","Abnormal ECG: atrial fibrillation",["AF","irregular pulse"],{
 think:"Rate, rhythm, risk. Assess stroke risk (CHA2DS2-VASc) and bleeding risk (ORBIT); anticoagulate (DOAC) unless contraindicated. Rate control (bisoprolol). Look for causes: thyroid, alcohol, valve disease, heart failure.",
 ask:["Any palpitations, breathlessness, chest pain, dizziness?","When did symptoms start (under 48 hours)?","Any previous stroke or TIA?","Bleeding history?","Alcohol, thyroid?"],
 dx:[{n:"Persistent or paroxysmal AF",story:"Irregularly irregular, older, hypertension.",yes:["",""].filter(Boolean),no:"",check:"Echo, TFT; DOAC (apixaban) if CHA2DS2-VASc 2+ (consider 1 in men); bisoprolol."}],
 act:[["Pulse over 150, chest pain, breathless, syncope","Same-day"],["Onset under 48 hours","Same-day for cardioversion consideration"]],
 tell:"Your heart rhythm is irregular, called AF. It raises stroke risk, so a blood thinner is usually advised.",mnm:[]});

R("res-ecg-other","Abnormal ECG: bundle branch block, long QT, other",["LBBB","RBBB","long QT","heart block"],{
 think:"New LBBB with chest pain: treat as ACS. Long QT: review drugs (citalopram, macrolides, antipsychotics, ondansetron) and electrolytes. Second-degree Mobitz II or complete heart block: urgent.",
 ask:["Any chest pain, palpitations, blackouts?","Which medicines?","Family history of sudden death?"],
 dx:[{n:"RBBB or old LBBB",story:"Incidental, asymptomatic.",yes:["",""].filter(Boolean),no:"",check:"Compare old ECGs; echo if new LBBB."},{n:"Long QT",story:"QTc over 470 women, 450 men.",yes:["On citalopram or similar?"],no:"",check:"Stop QT drugs, check K, Mg, Ca."}],
 act:[["QTc over 500, or with syncope","Urgent cardiology"],["Mobitz II or complete heart block","Same-day"],["New LBBB with chest pain","999"]],
 tell:"Your heart tracing showed a change in how electricity travels through your heart. We'll check what it means.",mnm:[]});

R("res-smear","Abnormal cervical screening result",["HPV positive","dyskaryosis","smear result","CIN"],{
 think:"HPV primary screening: HPV positive with normal cytology: repeat in 12 months. HPV positive with abnormal cytology: colposcopy. Explain clearly; most abnormalities don't progress.",
 ask:["Any bleeding after sex or between periods?","Any discharge or pain?","Do you understand what the letter means?"],
 dx:[{n:"HPV positive, normal cells",story:"",yes:["",""].filter(Boolean),no:"",check:"Repeat in 12 months."},{n:"Abnormal cells",story:"Borderline to high grade.",yes:["",""].filter(Boolean),no:"",check:"Colposcopy (programme arranges)."}],
 act:[["Symptoms or abnormal cervix","Suspected cancer pathway regardless of result"]],
 tell:"HPV is a very common virus, and most people clear it themselves. Abnormal cells aren't cancer, and treatment, if needed, is simple.",mnm:[]});

R("res-incidental","Incidental finding on a scan",["incidentaloma","lung nodule","thyroid nodule","adrenal nodule"],{
 think:"Follow the radiology recommendation and relevant guideline (BTS for lung nodules, adrenal incidentaloma pathways, thyroid U-score). Make sure it's actioned and the patient is told.",
 ask:["Any symptoms related to the finding?","Do you smoke?","Do you understand what was found?"],
 dx:[{n:"Benign incidental finding",story:"Small, low-risk features.",yes:["",""].filter(Boolean),no:"",check:"Follow-up imaging as recommended."},{n:"Possible malignancy",story:"Suspicious features.",yes:["",""].filter(Boolean),no:"",check:"Refer per pathway."}],
 act:[["Report recommends urgent referral","Act same week; suspected cancer pathway"]],
 tell:"The scan picked up something we weren't looking for. Most of these are harmless, but we'll follow it up properly.",mnm:[]});
