"""NICE in 5 Steps for Core Allergy and Clinical Immunology for the GP AKT (10 topics).
Replaces every 'allergy' entry. Run from the site root: python3 tools/al_steps.py"""
import sys
sys.path.insert(0, "tools")
from clin_steps_common import E, replace_area

N = lambda g: f"https://www.nice.org.uk/guidance/{g}"
C = lambda p: f"https://cks.nice.org.uk/topics/{p}/"
G = lambda p: f"https://www.gov.uk/{p}"
T = [
 E('alganaph', 'anaphylaxis adrenaline auto-injector EpiPen NG258 tryptase biphasic Resuscitation Council anaphylactic shock', 'Anaphylaxis', 'NICE NG258 · Resuscitation Council UK', N('ng258'), 'anaphylaxis.html',
  ['Recognise sudden airway, breathing or circulation problems', 'Give IM adrenaline into the thigh at once', 'Repeat after 5 minutes if no better; fluids', 'Tryptase timings; observe in hospital', 'Two auto-injectors, a plan and allergy referral'],
  ['Skin changes may be absent.', 'Adult 500, 6–12 y 300, under 6 y 150 micrograms.', 'Refractory: specialist help.', 'Soon after, 1–2 h, and baseline.', 'Carry both at all times.'],
  [('First drug in anaphylaxis?', ['IM adrenaline', 'Chlorphenamine', 'Hydrocortisone', 'Salbutamol'], 'Antihistamines are not first-line.'), ('Adult IM dose?', ['500 micrograms', '1 mg', '150 micrograms', '50 micrograms'], '0.5 mL of 1 mg/mL.'),
   ('When to repeat?', ['After 5 minutes', 'After 30 minutes', 'Never', 'After 1 hour'], 'If no improvement.'), ('Which blood test confirms later?', ['Mast cell tryptase', 'Total IgE', 'CRP', 'Troponin'], 'Timed samples.'),
   ('How many auto-injectors?', ['Two', 'One', 'Three', 'None'], 'Carried at all times.')]),
 E('algurt', 'urticaria hives wheals angioedema chronic spontaneous urticaria antihistamine up-dosing omalizumab hereditary angioedema C4 C1 inhibitor ACE inhibitor', 'Urticaria and angioedema', 'NICE CKS Urticaria · Angio-oedema', C('urticaria'), 'urticaria-angioedema.html',
  ['Acute (under 6 weeks) or chronic; any trigger?', 'No allergy tests for chronic spontaneous urticaria', 'Regular non-sedating antihistamine', 'Up-dose to 4 times; then specialist', 'Angioedema without wheals: ACE inhibitor or C4'],
  ['Inducible: scratch, cold, pressure.', 'Wheal over 24 h: think vasculitis.', 'Daily, not when needed.', 'Omalizumab in secondary care.', 'Bradykinin: adrenaline won\'t help.'],
  [('Chronic urticaria lasts?', ['Over 6 weeks', 'Over 1 week', 'Over 1 year', 'Over 2 days'], 'Most days.'), ('Allergy tests in CSU?', ['Not needed', 'IgE panel', 'IgG panel', 'Patch tests'], 'Usually autoimmune or idiopathic.'),
   ('First-line?', ['Daily non-sedating antihistamine', 'Prednisolone', 'Adrenaline', 'Montelukast alone'], 'Regular dosing.'), ('Not controlled?', ['Up to 4 times the dose', 'Stop', 'Add codeine', 'Depot steroid'], 'Off-label.'),
   ('Swelling without wheals on ramipril?', ['Stop the ACE inhibitor', 'Increase it', 'Switch to lisinopril', 'Add antihistamine only'], 'Can occur after years.')]),
 E('algfood', 'food allergy CG116 pollen food syndrome oral allergy syndrome alpha-gal red meat exercise wheat nut allergy Natasha\'s Law 14 allergens IgG testing', 'Food allergy in adults and older children', 'NICE CG116 · BSACI', N('cg116'), 'food-allergy.html',
  ['Take an allergy-focused history', 'IgE (fast) or non-IgE (delayed)?', 'Test only the suspected food (SPT or sIgE)', 'Avoid, read labels, written plan', 'Refer systemic reactions and diagnostic doubt'],
  ['What, how much, how fast.', 'Patterns: pollen food, alpha-gal, exercise.', 'Never IgG or kinesiology.', '14 allergens; Natasha\'s Law.', 'AAI if high risk.'],
  [('Itchy mouth with raw apple, hay fever?', ['Pollen food syndrome', 'Anaphylaxis', 'Coeliac', 'Lactose intolerance'], 'Cooked is fine.'), ('Hives 4 h after red meat, tick bites?', ['Alpha-gal', 'Peanut', 'IBS', 'Scombroid'], 'Delayed.'),
   ('Which test should never be used?', ['Food IgG', 'Specific IgE', 'Skin prick', 'Oral food challenge'], 'Not valid.'), ('Labelling law for prepacked food sold on site?', ['Natasha\'s Law', 'Caldicott', 'Equality Act', 'Care Act'], 'Full ingredients.'),
   ('Anaphylaxis jogging after wheat?', ['Food-dependent exercise', 'Asthma', 'Panic', 'Vasovagal'], 'Cofactor.')]),
 E('algdrug', 'drug allergy CG183 penicillin allergy label de-labelling Stevens-Johnson TEN DRESS HLA-B*1502 carbamazepine abacavir HLA-B*5701 cephalosporin', 'Drug allergy and penicillin labels', 'NICE CG183', N('cg183'), 'drug-allergy.html',
  ['Allergy or side effect?', 'Record drug, reaction, date and certainty', 'Severe skin reaction: stop and admit', 'Choose a safe alternative', 'Refer when the label limits care'],
  ['Diarrhoea is a side effect.', 'Share with the patient.', 'SJS/TEN, DRESS.', 'Doxycycline or clarithromycin.', 'Most labels are wrong.'],
  [('Diarrhoea on amoxicillin?', ['Side effect', 'Allergy', 'Anaphylaxis', 'SJS'], 'Update the record.'), ('Blisters and mouth ulcers?', ['SJS/TEN: admit', 'Antihistamine', 'Continue drug', 'Topical steroid'], 'Stop the drug.'),
   ('Rash, fever, eosinophilia at 3 weeks?', ['DRESS', 'Urticaria', 'Viral rash', 'Measles'], 'Check LFTs.'), ('HLA-B*15:02 before?', ['Carbamazepine', 'Abacavir', 'Allopurinol', 'Penicillin'], 'Han Chinese, Thai.'),
   ('Proportion of penicillin labels that are wrong?', ['About 90%', '10%', '50%', '1%'], 'Tested negative.')]),
 E('algrhin', 'allergic rhinitis hay fever conjunctivitis nasal steroid fluticasone mometasone azelastine Dymista Kenalog depot decongestant xylometazoline montelukast immunotherapy', 'Allergic rhinitis and conjunctivitis', 'NICE CKS · BSACI', C('allergic-rhinitis'), 'allergic-rhinitis.html',
  ['Seasonal or perennial? Any red flags?', 'Mild: antihistamine', 'Moderate–severe: regular nasal steroid', 'Still poor: azelastine–fluticasone', 'Refer severe or unilateral'],
  ['Unilateral, bloody: ENT.', 'Oral or nasal.', 'Start 2 weeks before season.', 'No depot steroid.', 'Immunotherapy in secondary care.'],
  [('When to start nasal steroids?', ['2 weeks before the season', 'Only on bad days', 'After the season', 'Never'], 'Regular use.'), ('Depot triamcinolone?', ['Not recommended', 'First line', 'Monthly', 'For children'], 'Systemic harm.'),
   ('Decongestant limit?', ['5–7 days', '3 months', '1 year', 'No limit'], 'Rebound.'), ('Unilateral blocked nose with blood?', ['ENT referral', 'Nasal steroid', 'Antihistamine', 'Reassure'], 'Red flag.'),
   ('Montelukast warning?', ['Neuropsychiatric effects', 'Hearing loss', 'Hair loss', 'Gout'], 'MHRA.')]),
 E('algven', 'insect sting wasp bee venom large local reaction systemic reaction venom immunotherapy TA246 latex allergy type I type IV banana kiwi avocado', 'Insect venom and latex allergy', 'NICE TA246 · BSACI', N('ta246'), 'venom-latex.html',
  ['Normal, large local or systemic?', 'Large local: antihistamine and cold', 'Systemic: auto-injectors and refer', 'Venom immunotherapy (3–5 years)', 'Latex: type I vs type IV'],
  ['Large local: over 10 cm, days.', 'No AAI needed.', 'Allergy clinic.', 'Specialist.', 'Latex–fruit syndrome.'],
  [('Arm swollen wrist to elbow, no other symptoms?', ['Large local reaction', 'Anaphylaxis', 'Cellulitis', 'DRESS'], 'Low risk.'), ('Needs auto-injector?', ['Systemic reaction', 'Large local', 'Small lump', 'Pain only'], 'And refer.'),
   ('Venom immunotherapy usual length?', ['3–5 years', '1 week', '6 months', 'Lifelong'], 'TA246.'), ('Hand eczema 2 days after gloves?', ['Type IV latex', 'Type I latex', 'Anaphylaxis', 'Urticaria'], 'Patch test.'),
   ('Latex cross-reacts with?', ['Banana, kiwi, avocado', 'Apple', 'Wheat', 'Milk'], 'Latex–fruit.')]),
 E('algtest', 'allergy testing skin prick test specific IgE RAST patch test tryptase component testing Ara h 2 Ara h 8 total IgE IgG food test sensitisation', 'Allergy tests', 'NICE CG116 · CG183 · BSACI', N('cg116'), 'allergy-tests.html',
  ['Start from the history', 'IgE-mediated: SPT or specific IgE', 'Delayed contact: patch test', 'Suspected anaphylaxis: tryptase', 'Never IgG or total IgE as a screen'],
  ['Sensitisation is not allergy.', 'Stop antihistamines before SPT.', 'Dermatology.', 'Timed samples.', 'Coeliac: total IgA.'],
  [('Positive sIgE to a food eaten safely?', ['Sensitisation only', 'Allergy', 'Anaphylaxis risk', 'Coeliac'], 'Keep eating it.'), ('SPT and antihistamines?', ['Stop first', 'No effect', 'Increase dose', 'Use steroids'], 'False negative.'),
   ('Ara h 2 positive?', ['True peanut risk', 'Birch-related', 'Meaningless', 'Latex'], 'Ara h 8 is birch.'), ('Contact dermatitis test?', ['Patch test', 'SPT', 'Tryptase', 'IgG'], 'Delayed.'),
   ('Food IgG panel?', ['Not valid', 'Gold standard', 'For anaphylaxis', 'For coeliac'], 'Shows exposure.')]),
 E('algimmune', 'immunodeficiency recurrent infections immunoglobulins IgA deficiency CVID XLA SCID complement deficiency neisseria protein electrophoresis HIV test rituximab', 'Recognising immunodeficiency', 'UKPIN · RCPath', C('hiv-infection-and-aids'), 'immunodeficiency.html',
  ['Too many, too severe, too unusual infections', 'FBC, immunoglobulins, SPEP, HIV test', 'Look for secondary causes first', 'Match the infection pattern', 'Refer to clinical immunology'],
  ['4+ antibiotic courses a year.', 'Plus U&E, albumin, urine protein.', 'Drugs, HIV, CLL, myeloma, protein loss.', 'Neisseria: complement.', 'Infant: same-day paediatrics.'],
  [('First-line tests?', ['FBC, Ig, SPEP, HIV', 'Total IgE', 'ANA', 'Skin prick'], 'Then refer.'), ('Commonest primary immunodeficiency?', ['IgA deficiency', 'CVID', 'SCID', 'XLA'], 'Often silent.'),
   ('Recurrent meningococcal disease?', ['Complement', 'IgE', 'IgA', 'T cells'], 'Late components.'), ('Low IgG after rituximab?', ['Secondary', 'CVID', 'XLA', 'Normal'], 'B-cell depletion.'),
   ('Adult, bronchiectasis, low IgG and IgA?', ['CVID', 'IgA deficiency', 'SCID', 'CGD'], 'Immunoglobulin replacement.')]),
 E('algspleen', 'asplenia splenectomy hyposplenism sickle cell penicillin V prophylaxis pneumococcal MenB MenACWY live vaccines immunosuppression Green Book steroid threshold chickenpox exposure aciclovir steroid emergency card', 'Asplenia and immunosuppression', 'UKHSA Green Book ch 6–7', G('government/publications/immunisation-of-individuals-with-underlying-medical-conditions-the-green-book-chapter-7'), 'asplenia-immunosuppression.html',
  ['Identify asplenia or immunosuppression', 'Asplenia: vaccines and daily penicillin V', 'Standby antibiotics, alert card, travel and bite advice', 'No live vaccines when immunosuppressed', 'Chickenpox contact: VZV IgG, antivirals day 7–14'],
  ['Sickle cell counts.', 'Pneumo, MenACWY, MenB, Hib, flu.', 'Malaria, dog bites.', 'Pred over 20 mg for over 14 days.', 'UKHSA 2023.'],
  [('Daily antibiotic after splenectomy?', ['Phenoxymethylpenicillin', 'Doxycycline', 'Trimethoprim', 'Ciprofloxacin'], 'Macrolide if allergic.'), ('Live vaccine?', ['Nasal flu', 'Shingrix', 'Pneumococcal', 'Hepatitis B'], 'LAIV.'),
   ('Steroid dose that stops live vaccines?', ['Over 20 mg for over 14 days', '5 mg for a week', 'Inhaled', 'Topical'], 'Or over 40 mg for a week.'), ('Non-immune on azathioprine after chickenpox contact?', ['Aciclovir day 7–14', 'MMR', 'Nothing', 'Varicella vaccine'], 'Oral antiviral.'),
   ('Steroid Emergency Card?', ['Pred 5 mg+ for 4 weeks+', 'Any steroid', 'Creams', 'IV only'], 'Adrenal crisis.')]),
 E('algabs', 'autoantibodies ANA dsDNA anti-histone Ro La centromere Scl-70 Jo-1 rheumatoid factor anti-CCP ANCA GBM tTG AMA smooth muscle TPO TRAb intrinsic factor AChR antiphospholipid complement', 'Autoantibodies and immunology results', 'NICE CKS · NG100 · NG20', N('ng100'), 'autoantibodies.html',
  ['Test only when there are symptoms', 'Match the antibody to the disease', 'Low-titre ANA alone: reassure', 'Coeliac: tTG IgA + total IgA; APS: twice 12 weeks apart', 'ANCA or anti-GBM with renal signs: same day'],
  ['ANA is sensitive, not specific.', 'dsDNA SLE; centromere CREST.', 'Common in healthy people.', 'Gluten 6 weeks first.', 'Vasculitis.'],
  [('Most specific for SLE?', ['Anti-dsDNA', 'ANA', 'RF', 'AMA'], 'Or anti-Sm.'), ('Drug-induced lupus?', ['Anti-histone', 'Anti-dsDNA', 'Anti-Jo-1', 'TRAb'], 'Hydralazine.'),
   ('Anti-Ro in pregnancy?', ['Congenital heart block', 'Neural tube defect', 'Cleft lip', 'Macrosomia'], 'Fetal monitoring.'), ('More specific for RA?', ['Anti-CCP', 'RF', 'ANA', 'p-ANCA'], 'NG100.'),
   ('ANCA with haematuria?', ['Same-day referral', 'Routine', 'Repeat in 3 months', 'Reassure'], 'Vasculitis.')]),
]

if __name__ == "__main__":
    replace_area("allergy", "allergy", T)
