"""Core Allergy and Clinical Immunology for the GP AKT: lessons for topics 1–10 (clinical format).
Questions and recaps come from the guide's topic files (/home/claude/af/alNN.py). Run from the site root:
python3 tools/al_lessons.py [topic numbers]"""
import sys
sys.path.insert(0, "tools")
from clin_lessons_common import Gen, cards, sorter, trap

G = Gen("al", "allergy", "allergy", "Allergy and Clinical Immunology", "allergy and immunology",
        "Core Allergy and Clinical Immunology for the GP AKT", "Core_Allergy_and_Clinical_Immunology_for_the_GP_AKT.pdf", "ALLERGY")
T = G.topic

T(1, "anaphylaxis.html", "Anaphylaxis: recognition, emergency treatment and aftercare", "NG258 · IM adrenaline · 2 auto-injectors",
 ["<b>Recognising</b> anaphylaxis: sudden ABC problems", "<b>IM adrenaline</b> doses by age", "<b>Observation</b> times and tryptase", "<b>Aftercare</b>: two auto-injectors and referral"], [
 sorter(1, "Anaphylaxis or not?", ["Anaphylaxis", "Something else"], [
   ["Lip swelling, wheeze and BP 80/50 after peanuts", "Anaphylaxis", ""], ["Widespread wheals only, ABC normal", "Something else", "Urticaria"],
   ["Pale, slow pulse, faint after a needle", "Something else", "Vasovagal"], ["Tongue swelling on ramipril, no wheals", "Something else", "Bradykinin angioedema"]]),
 sorter(2, "IM adrenaline dose (1 mg/mL)?", ["500 micrograms", "300 micrograms", "150 micrograms"], [
   ["Adult", "500 micrograms", "0.5 mL"], ["Child 6–12 years", "300 micrograms", "0.3 mL"], ["Child 6 months–6 years", "150 micrograms", "0.15 mL"]], "Match each, then press next."),
 cards(3, "Emergency steps", [("First", ["Call for help; lie flat (sit if breathing is hard)", "<b>IM adrenaline</b>, anterolateral thigh"], "red"),
   ("Repeat", ["After <b>5 minutes</b> if no better"]), ("Not first-line", ["Antihistamines and steroids"], "teal"), ("Bloods", ["Mast cell tryptase: soon after, 1–2 h, and baseline"])]),
 cards(4, "Aftercare", [("Prescribe", ["<b>Two</b> adrenaline auto-injectors, carried at all times"], "teal"), ("Teach", ["When and how to use; written plan"]),
   ("Refer", ["Specialist allergy clinic"]), ("Observe", ["At least 6–12 hours in hospital after emergency treatment (2 h for some)"], "red")]),
 trap([["Chlorphenamine is the first drug to give", "Trap", "Adrenaline first"], ["Adrenaline has no absolute contraindication in anaphylaxis", "True", ""],
   ["One auto-injector is enough", "Trap", "Two"], ["Skin changes can be absent", "True", "In up to 20%"]])])

T(2, "urticaria-angioedema.html", "Urticaria and angioedema", "Antihistamine up to x4 · HAE · ACE inhibitors",
 ["<b>Acute vs chronic</b> urticaria", "The <b>antihistamine ladder</b> (up to 4 times)", "<b>Hereditary angioedema</b> and C4", "<b>ACE inhibitor</b> angioedema"], [
 sorter(1, "Name the type", ["Acute urticaria", "Chronic spontaneous", "Inducible", "Bradykinin angioedema"], [
   ["Wheals for 2 weeks after a viral illness", "Acute urticaria", "Under 6 weeks"], ["Daily wheals for 4 months, no trigger", "Chronic spontaneous", ""],
   ["Wheals where the skin is scratched", "Inducible", "Dermographism"], ["Swelling without wheals on an ACE inhibitor", "Bradykinin angioedema", ""]]),
 cards(2, "Tests", [("Chronic spontaneous", ["Usually <b>no allergy tests</b>", "FBC, CRP/ESR if needed"], "teal"), ("Angioedema without wheals", ["<b>C4</b>; if low, C1-inhibitor"], "red"),
   ("Wheal over 24 h, bruising", ["Think <b>urticarial vasculitis</b>"]), ("Don't", ["IgE panels for chronic urticaria"])]),
 sorter(3, "Next step on the ladder?", ["Standard antihistamine", "Up-dose to 4x", "Specialist (omalizumab)"], [
   ["New chronic urticaria", "Standard antihistamine", "Non-sedating, daily"], ["Uncontrolled after 2–4 weeks", "Up-dose to 4x", "Off-label"],
   ["Uncontrolled on 4x dose", "Specialist (omalizumab)", ""]], "Match each, then press next."),
 trap([["Adrenaline works in hereditary angioedema", "Trap", "Needs C1-inhibitor or icatibant"], ["ACE inhibitor angioedema can start years later", "True", ""],
   ["Chronic urticaria is usually allergic", "Trap", "Usually autoimmune or idiopathic"], ["Short oral steroid courses are fine for flares", "True", ""]])])

T(3, "food-allergy.html", "Food allergy in adults and older children", "Pollen food syndrome · alpha-gal · 14 allergens",
 ["<b>IgE vs non-IgE</b> reactions", "<b>Pollen food syndrome</b>", "Unusual patterns: <b>alpha-gal</b>, exercise", "Tests to <b>avoid</b> (IgG, kinesiology)"], [
 sorter(1, "Name the pattern", ["Pollen food syndrome", "Alpha-gal", "Food-dependent exercise", "Peanut allergy"], [
   ["Itchy mouth with raw apple, fine cooked, hay fever", "Pollen food syndrome", ""], ["Hives 4 hours after red meat, tick bites", "Alpha-gal", ""],
   ["Anaphylaxis only when jogging after wheat", "Food-dependent exercise", ""], ["Lip swelling and wheeze minutes after satay", "Peanut allergy", ""]]),
 cards(2, "Diagnosis", [("History first", ["What, how much, how fast, how often"], "teal"), ("Then", ["Skin prick or specific IgE <b>to the suspected food</b>"]),
   ("Never", ["IgG tests, hair analysis, kinesiology"], "red"), ("Remember", ["Sensitisation is not allergy"])]),
 cards(3, "Living with it", [("Avoid", ["Read labels: 14 major allergens"]), ("Natasha's Law", ["Full ingredient labels on prepacked-for-direct-sale food"], "teal"),
   ("Plan", ["Written plan; adrenaline if high risk"], "red"), ("Refer", ["Any systemic reaction; diagnostic doubt"])]),
 trap([["Food IgG testing diagnoses intolerance", "Trap", "Not valid"], ["Cooking often removes pollen food syndrome reactions", "True", ""],
   ["Alpha-gal reactions are immediate", "Trap", "Delayed 3–6 hours"], ["Asthma raises the risk of severe food reactions", "True", ""]])])

T(4, "drug-allergy.html", "Drug allergy, including penicillin allergy labels", "CG183 · SJS/TEN · DRESS · de-labelling",
 ["<b>Documenting</b> drug allergy (CG183)", "<b>Severe</b> reactions: SJS/TEN, DRESS", "<b>Penicillin</b> labels and alternatives", "<b>HLA</b> and other safety checks"], [
 sorter(1, "Allergy or side effect?", ["Allergy", "Side effect"], [
   ["Hives within an hour of amoxicillin", "Allergy", ""], ["Diarrhoea on co-amoxiclav", "Side effect", ""],
   ["Nausea on erythromycin", "Side effect", ""], ["Lip swelling after cefalexin", "Allergy", ""]]),
 sorter(2, "Name the severe reaction", ["SJS/TEN", "DRESS", "Anaphylaxis"], [
   ["Blistering, mucosal erosions, skin peeling", "SJS/TEN", ""], ["Rash, fever, eosinophilia, hepatitis 3 weeks after starting", "DRESS", ""],
   ["Wheeze and hypotension minutes after a dose", "Anaphylaxis", ""]]),
 cards(3, "Record and act", [("Record", ["Drug, reaction, date, how sure"], "teal"), ("Severe skin reaction", ["Stop drug; same-day admission"], "red"),
   ("Penicillin allergy", ["Alternatives: doxycycline, clarithromycin"]), ("Refer", ["Suspected allergy that limits treatment"])]),
 cards(4, "Safety", [("HLA-B*15:02", ["Before carbamazepine in Han Chinese or Thai ancestry"], "red"), ("HLA-B*57:01", ["Before abacavir"]),
   ("Most labels are wrong", ["About 90% tolerate penicillin when tested"], "teal"), ("De-labelling", ["Specialist or pathway"])]),
 trap([["Diarrhoea on amoxicillin means allergy", "Trap", "Side effect"], ["Anaphylaxis to penicillin: avoid all beta-lactams unless advised", "True", ""],
   ["SJS can be managed at home", "Trap", "Admit"], ["DRESS appears weeks after starting", "True", "2–8 weeks"]])])

T(5, "allergic-rhinitis.html", "Allergic rhinitis and allergic conjunctivitis", "Nasal steroid · azelastine-fluticasone · no depot",
 ["<b>Seasonal vs perennial</b> rhinitis", "<b>Nasal steroid</b> technique and timing", "Step-up and <b>what to avoid</b>", "<b>Red flags</b>: unilateral symptoms"], [
 sorter(1, "Name the cause", ["Seasonal allergic", "Perennial allergic", "Rhinitis medicamentosa", "Needs ENT"], [
   ["Sneezing every June, itchy eyes", "Seasonal allergic", "Grass pollen"], ["All year, worse in the bedroom", "Perennial allergic", "House dust mite"],
   ["Blocked after weeks of xylometazoline", "Rhinitis medicamentosa", ""], ["One-sided blockage and blood-stained discharge", "Needs ENT", ""]]),
 cards(2, "Treat", [("Mild/intermittent", ["Oral or nasal antihistamine"], "teal"), ("Moderate/persistent", ["<b>Nasal steroid</b>, regularly", "Start <b>2 weeks before</b> the season"]),
   ("Still poor", ["Azelastine–fluticasone combination"]), ("Eyes", ["Sodium cromoglicate or antihistamine drops"])]),
 cards(3, "Avoid", [("Depot steroid injections", ["Not recommended"], "red"), ("Decongestants", ["No more than 5–7 days"], "red"),
   ("Montelukast", ["Not routine; MHRA neuropsychiatric warning"]), ("Immunotherapy", ["Specialist, for severe uncontrolled"], "teal")]),
 trap([["Kenalog injection is a good option for hay fever", "Trap", "Not recommended"], ["Nasal steroids need regular use to work", "True", ""],
   ["Unilateral nasal symptoms need ENT assessment", "True", ""], ["Decongestant sprays are safe long term", "Trap", "Rebound"]])])

T(6, "venom-latex.html", "Insect venom and latex allergy", "Large local vs systemic · VIT · latex-fruit",
 ["<b>Large local</b> vs <b>systemic</b> sting reactions", "<b>Venom immunotherapy</b>", "<b>Latex</b>: type I vs type IV", "The <b>latex–fruit</b> link"], [
 sorter(1, "What type of sting reaction?", ["Normal", "Large local", "Systemic"], [
   ["Small painful swelling for a few hours", "Normal", ""], ["Swelling 15 cm across the forearm for 3 days", "Large local", ""],
   ["Hives all over and wheeze after a wasp sting", "Systemic", ""]]),
 cards(2, "Management", [("Large local", ["Antihistamine, cold compress; no referral needed"], "teal"), ("Systemic", ["Adrenaline auto-injectors; <b>refer</b>"], "red"),
   ("Venom immunotherapy", ["Specialist; usually 3–5 years (TA246)"]), ("Bee sting", ["Scrape out the sting"])]),
 sorter(3, "Latex reaction type?", ["Type I (IgE)", "Type IV (delayed)"], [
   ["Itchy eczema on the hands 2 days after gloves", "Type IV (delayed)", "Patch test"], ["Wheeze during a dental check", "Type I (IgE)", ""],
   ["Lip swelling blowing up a balloon", "Type I (IgE)", ""]]),
 trap([["Large local reactions need venom immunotherapy", "Trap", ""], ["Latex allergy links with banana, kiwi and avocado", "True", ""],
   ["Systemic sting reactions need specialist referral", "True", ""], ["Type IV latex allergy causes anaphylaxis", "Trap", "Contact dermatitis"]])])

T(7, "allergy-tests.html", "Allergy tests: which to order and how to interpret them", "SPT vs sIgE · tryptase · components · no IgG",
 ["<b>Sensitisation</b> is not allergy", "<b>Skin prick</b> vs <b>specific IgE</b>", "<b>Patch tests</b> and tryptase", "Tests <b>not</b> to order"], [
 sorter(1, "Which test?", ["Skin prick or sIgE", "Patch test", "Tryptase", "None needed"], [
   ["Lip swelling after peanuts", "Skin prick or sIgE", ""], ["Hand eczema at work with rubber gloves", "Patch test", ""],
   ["Collapse with hypotension, ? anaphylaxis", "Tryptase", ""], ["Chronic spontaneous urticaria", "None needed", ""]]),
 cards(2, "Skin prick vs specific IgE", [("Skin prick", ["Quick; stop antihistamines first"], "teal"), ("Specific IgE (blood)", ["Fine on antihistamines; widespread eczema"]),
   ("Interpret", ["Only with the history"], "red"), ("Components", ["Ara h 2: true peanut risk; Ara h 8: birch-related"])]),
 cards(3, "Don't order", [("Food IgG", ["Shows exposure, not allergy"], "red"), ("Total IgE", ["Non-specific"]),
   ("Broad panels", ["False positives"], "red"), ("Coeliac", ["Check <b>total IgA</b> with tTG"], "teal")]),
 trap([["A positive sIgE proves allergy", "Trap", "Sensitisation"], ["Antihistamines block skin prick tests", "True", ""],
   ["Tryptase helps confirm anaphylaxis", "True", ""], ["IgG food panels guide diets", "Trap", ""]])])

T(8, "immunodeficiency.html", "Recognising immunodeficiency in primary care", "Warning signs · Ig + SPEP + HIV · CVID",
 ["<b>Warning signs</b>: too many, too severe, too unusual", "<b>First-line tests</b>", "<b>Secondary</b> causes are commoner", "Classic patterns: IgA deficiency, CVID, complement"], [
 sorter(1, "Infection pattern suggests?", ["Antibody", "Complement", "T cell", "Neutrophil"], [
   ["Recurrent sinusitis and pneumonia", "Antibody", ""], ["Second meningococcal infection", "Complement", ""],
   ["PCP and persistent thrush", "T cell", "Think HIV"], ["Recurrent Staph abscesses and Aspergillus", "Neutrophil", ""]]),
 cards(2, "First-line tests", [("Blood", ["FBC and differential", "IgG, IgA, IgM + protein electrophoresis"], "teal"), ("Always", ["<b>HIV test</b>"], "red"),
   ("Also", ["U&E, albumin, urine protein, HbA1c"]), ("Specialist", ["Vaccine responses, lymphocyte subsets, CH50"])]),
 sorter(3, "Name it", ["IgA deficiency", "CVID", "XLA", "Secondary"], [
   ["Coeliac suspected; tTG IgA negative; IgA undetectable", "IgA deficiency", ""], ["35-year-old, bronchiectasis, low IgG and IgA", "CVID", ""],
   ["Boy unwell from 6 months, no B cells", "XLA", ""], ["Low IgG after rituximab", "Secondary", ""]]),
 trap([["Primary immunodeficiency is commoner than secondary", "Trap", ""], ["IgA deficiency can give false-negative coeliac tests", "True", ""],
   ["Live vaccines are fine in suspected SCID", "Trap", ""], ["Low IgG with a paraprotein suggests myeloma", "True", ""]])])

T(9, "asplenia-immunosuppression.html", "Asplenia and immunosuppression: infections and vaccines", "Pen V · live vaccines · VZV contact",
 ["<b>Asplenia</b>: vaccines and antibiotics", "<b>Live</b> vs inactivated vaccines", "<b>Steroid and DMARD</b> thresholds", "<b>Chickenpox</b> exposure"], [
 sorter(1, "Live or not?", ["Live", "Not live"], [
   ["Nasal flu (LAIV)", "Live", ""], ["Shingrix", "Not live", ""], ["MMR", "Live", ""], ["Pneumococcal", "Not live", ""], ["Yellow fever", "Live", ""]]),
 cards(2, "After splenectomy", [("Vaccines", ["Pneumococcal, MenACWY, MenB, Hib, annual flu"], "teal"), ("Daily antibiotic", ["<b>Phenoxymethylpenicillin</b>"]),
   ("Standby", ["Amoxicillin at first sign of fever"], "red"), ("Educate", ["Alert card; malaria; animal bites"])]),
 sorter(3, "Immunosuppressed for live vaccines?", ["Yes", "No"], [
   ["Prednisolone 30 mg for 3 weeks", "Yes", "Over 20 mg for over 14 days"], ["Prednisolone 5 mg long term", "No", ""],
   ["Methotrexate 15 mg weekly alone", "No", "Threshold is over 25 mg"], ["Infliximab", "Yes", ""]]),
 trap([["Non-immune on azathioprine after chickenpox contact: antivirals day 7–14", "True", ""], ["Sickle cell needs asplenia precautions", "True", ""],
   ["Household contacts shouldn't have MMR", "Trap", "They should"], ["Steroid card from prednisolone 5 mg for 4 weeks", "True", ""]])])

T(10, "autoantibodies.html", "Autoantibodies and immunology results", "ANA · dsDNA · anti-CCP · ANCA · APS",
 ["<b>Match</b> the antibody to the disease", "<b>ANA</b> on its own means little", "<b>Coeliac</b> and <b>APS</b> testing rules", "<b>Urgent</b> results: ANCA, anti-GBM"], [
 sorter(1, "Which disease?", ["SLE", "Drug-induced lupus", "Limited systemic sclerosis", "Rheumatoid arthritis"], [
   ["Anti-dsDNA", "SLE", ""], ["Anti-histone on hydralazine", "Drug-induced lupus", ""], ["Anti-centromere", "Limited systemic sclerosis", ""], ["Anti-CCP", "Rheumatoid arthritis", ""]]),
 sorter(2, "Which disease?", ["Primary biliary cholangitis", "Graves'", "Pernicious anaemia", "Myasthenia gravis"], [
   ["AMA", "Primary biliary cholangitis", ""], ["TRAb", "Graves'", ""], ["Intrinsic factor antibody", "Pernicious anaemia", ""], ["Anti-AChR", "Myasthenia gravis", ""]]),
 cards(3, "Interpret", [("Low-titre ANA, well", ["Reassure"], "teal"), ("Anti-Ro in pregnancy", ["Congenital heart block risk"]),
   ("APS", ["Positive <b>twice, 12 weeks apart</b>"]), ("ANCA + haematuria", ["<b>Same-day</b> specialist"], "red")]),
 trap([["RF is more specific than anti-CCP", "Trap", ""], ["Coeliac testing needs gluten for 6 weeks", "True", ""],
   ["A single positive antiphospholipid result confirms APS", "Trap", ""], ["Low C4 alone suggests hereditary angioedema", "True", ""]])])

if __name__ == "__main__":
    G.run(sys.argv[1:])
