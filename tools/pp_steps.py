"""Adds NICE in 5 Steps entries for Core Population and Planetary Health for General Practice (8 topics).
Run once from the site root: python3 tools/pp_steps.py (skips ids already present)."""
import json

def E(i, kw, topic, src, url, lesson, steps, ex, cs): return (i, kw, topic, src, url, lesson, steps, ex, cs)
EA = "https://www.legislation.gov.uk/ukpga/2010/15/contents"
T = [
 E("phprev", "public health prevention primordial primary secondary tertiary quaternary Rose prevention paradox population strategy high-risk Dahlgren Whitehead Bradshaw need health needs assessment JSNA Health and Wellbeing Board Ottawa Charter Nuffield ladder Acheson", "Public health principles: prevention and populations", "Faculty of Public Health", "https://www.fph.org.uk/", "public-health-prevention.html",
  ["Know the three domains: improvement, protection, healthcare public health", "Place each intervention on the five levels of prevention", "Choose population or high-risk strategy (Rose)", "Assess need: Bradshaw's four types and the JSNA", "Use the system: local authority, UKHSA, ICB, JCVI, UK NSC"],
  ["Acheson (1988): the science and art of preventing disease, prolonging life and promoting health through the organised efforts of society.", "Primordial, primary, secondary (screening), tertiary (rehab), quaternary (avoid overmedicalisation).", "Prevention paradox: many people at small risk give rise to more cases than the few at high risk.", "Normative, felt, expressed and comparative need; the Health and Wellbeing Board writes the JSNA.", "Since April 2013 local authorities commission stop smoking, sexual health and NHS Health Checks."],
  [("Bowel screening is?", ["Secondary prevention", "Primary prevention", "Tertiary prevention", "Primordial prevention"], "Step 2."),
   ("Salt cut in all bread?", ["Population strategy", "High-risk strategy", "Quaternary prevention", "Tertiary prevention"], "Step 3."),
   ("Who writes the JSNA?", ["Health and Wellbeing Board", "CQC", "UKHSA", "The PCN"], "Step 4."),
   ("Need versus neighbours?", ["Comparative", "Normative", "Felt", "Expressed"], "Step 4."),
   ("Who commissions stop smoking services?", ["Local authority", "NHS England", "The practice", "UKHSA"], "Step 5.")]),
 E("pchildimm", "childhood immunisation schedule 2026 6-in-1 hexavalent MenB rotavirus PCV MMRV 18 months Hib/MenC removed pre-school booster HPV single dose Td/IPV MenACWY pertussis pregnancy RSV pregnancy BCG hepatitis B prematurity", "The routine childhood and pregnancy immunisation schedule", "UKHSA, Routine childhood immunisation schedule", "https://www.gov.uk/government/publications/routine-childhood-immunisation-schedule", "childhood-immunisation.html",
  ["8 and 12 weeks: 6-in-1, MenB, rotavirus", "16 weeks: 6-in-1 and PCV", "1 year: PCV, MMRV and MenB boosters", "18 months: 6-in-1 and MMRV; 3 years 4 months: 4-in-1", "Pregnancy: pertussis from 16 weeks, RSV from 28 weeks"],
  ["Rotavirus first dose by 15 weeks; paracetamol with infant MenB doses.", "PCV moved from 12 to 16 weeks in July 2025.", "Hib/MenC removed for children born on or after 1 July 2024.", "The 18-month visit and MMRV started on 1 January 2026; HPV is one dose at 12 to 13; Td/IPV and MenACWY at 14.", "Premature babies are vaccinated at chronological age; live vaccines are not given in pregnancy."],
  [("Rotavirus first dose latest?", ["15 weeks", "8 weeks", "24 weeks", "1 year"], "Step 1."),
   ("Vaccines at 16 weeks?", ["6-in-1 and PCV", "6-in-1 and MenB", "MMRV", "Hib/MenC"], "Step 2."),
   ("Removed from 1 year?", ["Hib/MenC", "PCV", "MenB", "MMRV"], "Step 3."),
   ("Second MMRV given at?", ["18 months", "1 year", "3 years 4 months", "14 years"], "Step 4."),
   ("RSV vaccine in pregnancy from?", ["28 weeks", "16 weeks", "12 weeks", "36 weeks"], "Step 5.")]),
 E("padultimm", "adult immunisation flu eligibility 65 clinical risk PCV20 pneumococcal shingles Shingrix immunosuppressed 18 RSV 75 80 care home 65 to 74 asplenia LAIV Zostavax 4CMenB gonorrhoea HPV GBMSM", "Adult and at-risk immunisation", "UKHSA, Complete routine immunisation schedule", "https://www.gov.uk/government/publications/the-complete-routine-immunisation-schedule", "adult-immunisation.html",
  ["Flu: 65+, risk groups, pregnancy, carers, staff", "Pneumococcal: PCV20 at 65 and for risk groups", "Shingles: Shingrix at 65 or 70; immunosuppressed from 18", "RSV: turning 75, all 80+, care homes, some 65–74", "Asplenia and targeted groups: MenB, MenACWY, HPV, hepatitis B"],
  ["Adults from 1 October; children and pregnant women from 1 September; most by end of November.", "PCV20 replaced PPV23 from January 2026.", "Shingrix is non-live, two doses; immunocompetent people who had Zostavax are not re-vaccinated.", "A single dose, all year round; 80+ since April 2026 and 65–74 at risk since September 2026.", "4CMenB is offered in sexual health clinics to reduce gonorrhoea (August 2025)."],
  [("Flu start for most adults?", ["1 October", "1 September", "1 August", "1 November"], "Step 1."),
   ("Pneumococcal at 65?", ["PCV20", "PPV23", "PCV13", "MenACWY"], "Step 2."),
   ("Shingrix for 30-year-old on biologics?", ["Eligible", "Wait until 50", "Contraindicated", "Zostavax instead"], "Step 3."),
   ("RSV for 84-year-old?", ["Eligible", "Too old", "Only in care homes", "Annual dose"], "Step 4."),
   ("Asplenia needs?", ["PCV, MenB, MenACWY, flu", "BCG", "Yellow fever", "MMR only"], "Step 5.")]),
 E("pvaccine", "vaccine principles live attenuated inactivated conjugate herd immunity R0 threshold contraindications anaphylaxis immunosuppression pregnancy egg allergy intervals catch-up uncertain status consent Gillick hesitancy confidence complacency convenience Yellow Card black triangle", "Vaccine principles, herd immunity and vaccine hesitancy", "UKHSA, the Green Book", "https://www.gov.uk/government/collections/immunisation-against-infectious-disease-the-green-book", "vaccine-principles.html",
  ["Know which vaccines are live", "Herd immunity threshold = 1 − 1/R0", "Check true contraindications; ignore false ones", "Never restart; unknown status means unvaccinated", "Explore hesitancy: confidence, complacency, convenience"],
  ["Live: MMR(V), varicella, rotavirus, BCG, nasal flu, yellow fever, oral typhoid.", "Measles R0 12–18, so about 95% coverage is needed.", "Anaphylaxis to a dose or component; live vaccines in severe immunosuppression or pregnancy. Egg allergy is not a contraindication to MMR.", "Use the UKHSA algorithm for uncertain or incomplete status.", "Gillick-competent young people can consent; report reactions via Yellow Card."],
  [("Live vaccine?", ["Rotavirus", "Shingrix", "PCV", "HPV"], "Step 1."),
   ("R0 of 4: threshold?", ["75%", "25%", "50%", "96%"], "Step 2."),
   ("Egg allergy and MMR?", ["Give as normal", "Hospital only", "Omit", "Split doses"], "Step 3."),
   ("Interrupted course?", ["Continue it", "Restart", "Check antibodies", "Abandon"], "Step 4."),
   ("“Nobody gets measles now”?", ["Complacency", "Confidence", "Convenience", "Calculation"], "Step 5.")]),
 E("pprotect", "health protection school exclusion chickenpox measles mumps scarlet fever whooping cough diarrhoea impetigo slapped cheek post-exposure prophylaxis VZV pregnancy aciclovir MMR 72 hours immunoglobulin travel health malaria ABCD atovaquone proguanil doxycycline yellow fever typhoid hepatitis A", "Health protection: exclusion, contacts and travel health", "UKHSA, Health protection in children and young people settings", "https://www.gov.uk/government/publications/health-protection-in-schools-and-other-childcare-facilities", "health-protection-travel.html",
  ["Advise exclusion using the UKHSA table", "Manage exposures in pregnancy and immunosuppression", "Take a structured travel history", "Give NHS-free travel vaccines; refer for yellow fever", "Malaria: ABCD and the right regimen"],
  ["Chickenpox 5 days from rash; measles 4 days; mumps 5 days; scarlet fever 24 hours of antibiotics; D&V 48 hours; slapped cheek none.", "Non-immune pregnant chickenpox contact: antiviral from day 7 to 14; measles: MMR within 72 hours or immunoglobulin within 6 days.", "Where, when, how long, what activities; visiting friends and relatives is highest risk.", "Hepatitis A, typhoid, cholera and polio are free; yellow fever certificate lasts for life.", "Atovaquone–proguanil 7 days after; doxycycline and mefloquine 4 weeks after; fever after travel is malaria until proven otherwise."],
  [("Chickenpox exclusion?", ["5 days from rash", "Until spots gone", "24 hours", "None"], "Step 1."),
   ("Pregnant, not immune, chickenpox contact?", ["Antiviral from day 7", "Varicella vaccine", "Reassure", "Immediate aciclovir for 3 days"], "Step 2."),
   ("Highest malaria risk traveller?", ["Visiting friends and relatives", "Business traveller", "Cruise passenger", "Skier"], "Step 3."),
   ("Free NHS travel vaccine?", ["Typhoid", "Yellow fever", "Rabies", "Japanese encephalitis"], "Step 4."),
   ("Atovaquone–proguanil after return?", ["7 days", "4 weeks", "1 day", "2 weeks"], "Step 5.")]),
 E("ptobacco", "tobacco vaping alcohol policy Tobacco and Vapes Act 2026 smoke-free generation 2009 disposable vape ban MPOWER varenicline cytisine NRT very brief advice pregnancy CO 14 units AUDIT-C minimum unit pricing 65p Scotland Wales", "Tobacco, vaping and alcohol: policy and prevention", "NICE NG209 Tobacco", "https://www.nice.org.uk/guidance/ng209", "tobacco-alcohol-policy.html",
  ["Know the law: smoke-free generation and vape rules", "Use MPOWER to name the policy lever", "Offer support plus medication to every smoker", "Count units and screen with AUDIT-C", "Know where minimum unit pricing applies"],
  ["Tobacco and Vapes Act 2026: no tobacco sales to anyone born on or after 1 January 2009; disposable vapes banned since June 2025.", "Monitor, protect, offer help, warn, enforce bans, raise taxes; tax works best.", "Varenicline, combination NRT or cytisine with behavioural support; vapes are an option; opt-out referral in pregnancy.", "14 units a week over 3+ days; units = ABV × ml ÷ 1000; AUDIT-C 5+ needs full AUDIT.", "Scotland and Wales 65p per unit; England none."],
  [("Smoke-free generation born from?", ["1 January 2009", "1 January 2000", "2010", "2005"], "Step 1."),
   ("Most effective tobacco measure?", ["Raising taxes", "Pack warnings", "Leaflets", "Mass media"], "Step 2."),
   ("Best quit approach?", ["Support plus medication", "Willpower", "Leaflet", "Hypnosis"], "Step 3."),
   ("750 ml of 12% wine?", ["9 units", "6 units", "12 units", "7.5 units"], "Step 4."),
   ("MUP in Wales from October 2026?", ["65p", "50p", "None", "40p"], "Step 5.")]),
 E("pobesity", "obesity diet physical activity sugar levy SDIL 2028 milk HFSS location volume promotions advertising 9pm online January 2026 free school meals CMO guidelines 150 minutes 75 strength children 60 minutes under-5s 180 Eatwell salt fibre BMI 27.5 waist-to-height NCMP tiers tirzepatide", "Obesity, diet and physical activity: population action", "UK Chief Medical Officers' physical activity guidelines", "https://www.gov.uk/government/publications/physical-activity-guidelines-uk-chief-medical-officers-report", "obesity-activity-policy.html",
  ["Change the environment: levy, HFSS rules, ad limits", "Give age-specific activity advice", "Use the Eatwell numbers", "Measure BMI and waist with the right thresholds", "Offer support by tier"],
  ["SDIL 2018 (4.5 g and milk drinks from 2028); multibuys banned October 2025; TV ads after 9pm and no paid online ads from January 2026.", "Under-5s 180 minutes; 5–18 average 60 minutes; adults 150 moderate or 75 vigorous plus strength on 2 days.", "5 a day; fibre 30 g; salt 6 g; free sugars under 5% of energy.", "Obesity BMI 30, or 27.5 for South Asian, Chinese, Black and other higher-risk groups; waist-to-height under 0.5.", "Tier 1 population; tier 2 behavioural; tier 3 specialist; tier 4 surgery."],
  [("Sugar levy paid by?", ["Producers", "Shoppers", "Cafés", "Schools"], "Step 1."),
   ("Children 5–18 need?", ["Average 60 minutes a day", "150 minutes a week", "180 minutes a day", "30 minutes"], "Step 2."),
   ("Adult salt limit?", ["6 g", "3 g", "10 g", "12 g"], "Step 3."),
   ("Obesity in South Asian adult from BMI?", ["27.5", "30", "25", "35"], "Step 4."),
   ("Bariatric surgery is tier?", ["4", "1", "2", "3"], "Step 5.")]),
 E("pclimate", "climate change planetary health heat-health alert cold-health alert yellow amber red heat stroke medicines diuretics anticholinergics lithium air pollution PM2.5 NO2 DAQI Ella Adoo-Kissi-Debrah damp mould Awaab's Law flooding carbon monoxide vector-borne West Nile One Health co-benefits", "Climate change, air pollution and planetary health", "UKHSA, Adverse Weather and Health Plan", "https://www.gov.uk/government/publications/adverse-weather-and-health-plan", "climate-planetary-health.html",
  ["Know the health pathways of climate change", "Act on heat and cold alerts", "Review heat-sensitive medicines", "Advise on air quality, damp and mould", "Promote co-benefits"],
  ["Heat, cold, air pollution, flooding, vectors, food and migration; One Health links humans, animals and environment.", "Heat-health alerts 1 June to 30 September; cold 1 November to 31 March; red = risk to life for all.", "Diuretics, ACE inhibitors, SGLT2 inhibitors, anticholinergics, antipsychotics, lithium; review rather than stop; heat stroke is above 40 °C with confusion.", "PM2.5 has the largest burden; Ella Adoo-Kissi-Debrah (2020); Awaab's Law for social housing damp and mould (2025).", "Active travel, plant-rich diet and insulation help health and the climate."],
  [("Heat alert core season?", ["1 June to 30 September", "All year", "1 May to 31 August", "1 July to 31 August"], "Step 2."),
   ("Red alert means?", ["Risk to life for all", "Vulnerable only", "Preparedness", "Hospitals only"], "Step 2."),
   ("Reduces sweating?", ["Anticholinergics", "Statins", "PPIs", "Levothyroxine"], "Step 3."),
   ("Biggest health burden pollutant?", ["PM2.5", "CO2", "Radon", "Ozone"], "Step 4."),
   ("Cycling to work is a?", ["Co-benefit", "Trade-off", "Harm", "Risk"], "Step 5.")]),
]

def js(s): return json.dumps(s, ensure_ascii=False)
data = open("steps/data.js").read(); expl = open("steps/explain.js").read(); cases = open("steps/cases.js").read()
add_d, add_e, add_c = [], [], []
for (i, kw, topic, src, url, lesson, steps, ex, cs) in T:
    if f'id:"{i}"' in data: continue
    assert len(steps) == len(ex) == len(cs) == 5, i
    add_d.append(f' {{id:{js(i)},kw:{js(kw)},cat:"population",topic:{js(topic)},src:{js(src)},url:{js(url)},lesson:{js("../population/" + lesson)},steps:[\n' + ",\n".join("  " + js(s) for s in steps) + "]}")
    add_e.append(f"{i}:{js(ex)}")
    add_c.append(f"{i}:" + js([{"k": k + 1, "s": s, "o": o, "e": f"Step {k + 1}: {e}"} for k, (s, o, e) in enumerate(cs)]))
if add_d:
    data = data.rstrip().rstrip("];").rstrip() + ",\n" + ",\n".join(add_d) + "\n];\n"
    expl = expl.rstrip().rstrip("};").rstrip() + ",\n" + ",\n".join(add_e) + "\n};\n"
    cases = cases.rstrip().rstrip("};").rstrip() + ",\n" + ",\n".join(add_c) + "\n};\n"
    open("steps/data.js", "w").write(data); open("steps/explain.js", "w").write(expl); open("steps/cases.js", "w").write(cases)
print("added", len(add_d))
