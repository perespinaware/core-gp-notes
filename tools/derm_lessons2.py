"""Core Dermatology lessons for topics 8–24 (topics 1–7 are in derm_lessons.py).
Questions come from the guide's topic files (/home/claude/af/dermNN.py). Run from the site root:
python3 tools/derm_lessons2.py [topic numbers]"""
import sys, re, importlib
sys.path.insert(0, "tools"); sys.path.insert(0, "/home/claude/af")
from make_lesson import build

COMMON = dict(cat_name="Dermatology", guide="Core Dermatology for the GP AKT", pdf="Core_Dermatology_for_the_GP_AKT.pdf")
TAG = {1: "STEP 1 · RECOGNISE", 2: "STEP 2 · DIAGNOSE", 3: "STEP 3 · MANAGE", 4: "STEP 4 · PRESCRIBE / REFER"}
TRAP = ["True", "Trap"]
plain = lambda s: re.sub(r"<[^>]+>", "", s).replace("&amp;", "and")

def qs(n):
    T = importlib.import_module(f"derm{n:02d}")
    return [{"s": q[0], "o": q[1], "a": "ABCDE".index(a[0]), "e": a[1].rstrip(".") + ". " + a[2]} for q, a in zip(T.Q, T.A)]

def recap(n, last):
    T = importlib.import_module(f"derm{n:02d}")
    html = T.PAGES[3]
    items = re.findall(r'<div style="background:[^"]+"><b>(.*?)</b>(.*?)</div>', html)
    out = [(plain(a), plain(b), f"{plain(b)}: {plain(a)}.") for a, b in items]
    a, b, s = out[-1]; out[-1] = (a, b, s + " " + last)
    return dict(kind="recap", items=out)

def cards(ch, h, cs, grid="g2"):
    return dict(kind="cards", ch=ch, h=h, grid=grid, cards=cs, say=[f"{c[0]}. " + ". ".join(plain(x).rstrip(".") for x in c[1]) + "." for c in cs])

def sorter(ch, h, opts, data, say="Sort each one, then press next."):
    return dict(kind="sorter", ch=ch, h=h, opts=opts, data=data, say=say)

def intro(n, title, items):
    return dict(kind="intro", h="What examiners test", items=items,
                say=[f"Dermatology topic {n}: {title.lower()}."] + [plain(i).rstrip(".") + "." for i in items])

SPEC = {}
def topic(n, file, title, sources, scenes):
    for sc in scenes:
        if sc.get("ch") in TAG: sc["tag"] = TAG[sc["ch"]]
    SPEC[n] = dict(COMMON, file="dermatology/" + file, num=n, title=title, sources=sources, qs=qs(n),
                   scenes=scenes + [dict(kind="quiz"), recap(n, f"That's dermatology topic {n}.")])

topic(8, "topical-steroids-emollients.html", "Topical steroids and emollients", "NICE CKS · TA81 · BNF · MHRA", [
 intro(8, "Topical steroids and emollients", ["The <b>potency ladder</b> by name", "<b>Which potency</b> for which site", "<b>Fingertip units</b> and quantities", "<b>Fire risk</b> and <b>steroid withdrawal</b>"]),
 sorter(1, "Name the potency", ["Mild", "Moderate", "Potent", "Very potent"], [
   ["Hydrocortisone 1%", "Mild", ""], ["Clobetasone butyrate 0.05% (Eumovate)", "Moderate", ""], ["Betamethasone valerate 0.1% (Betnovate)", "Potent", ""],
   ["Mometasone 0.1% (Elocon)", "Potent", ""], ["Clobetasol propionate 0.05% (Dermovate)", "Very potent", "Not clobetasone"]], "Place each steroid on the ladder, then press next."),
 cards(2, "How much?", [("Fingertip unit", ["1 FTU = about <b>0.5 g</b>", "Covers two flat adult hands"], "red"), ("Face and neck", ["<b>2.5 FTU</b>"]),
   ("Emollient for an adult", ["<b>250–500 g a week</b>"]), ("Frequency", ["Steroid <b>once daily</b>", "Emollient liberally, often"], "teal")]),
 cards(3, "Safety", [("Fire risk (MHRA)", ["<b>All</b> emollients, paraffin-free too", "Soaked fabric burns fast; warn smokers"], "red"),
   ("Steroid withdrawal", ["After long, frequent use of moderate to potent steroids", "Spreading redness and burning after stopping"]),
   ("Tinea incognito", ["Steroid on fungus: spreads, less scale"]), ("Face and eyelids", ["Mild only, briefly; calcineurin inhibitor second line"], "teal")]),
 sorter(4, "True, or exam trap?", TRAP, [["Ointments suit dry, scaly skin", "True", ""], ["Paraffin-free emollients carry no fire risk", "Trap", "All emollients"],
   ["Clobetasol and clobetasone are the same strength", "Trap", "Very potent vs moderate"], ["Weekend steroid therapy can prevent flares", "True", "Twice weekly"]])])

topic(9, "melanoma-pigmented-lesions.html", "Melanoma and pigmented lesions", "NICE NG12 · NG14 · QS130", [
 intro(9, "Melanoma and pigmented lesions", ["The <b>weighted 7-point checklist</b>", "<b>3 or more</b>: suspected cancer pathway", "<b>Nodular</b> and <b>nail</b> melanoma", "<b>Never excise</b> in primary care"]),
 cards(1, "Weighted 7-point checklist", [("Major: 2 points each", ["Change in <b>size</b>", "Irregular <b>shape</b>", "Irregular <b>colour</b>"], "red"),
   ("Minor: 1 point each", ["Diameter <b>7 mm</b> or more", "Inflammation", "Oozing", "Change in sensation"]), ("Score 3 or more", ["<b>Suspected cancer pathway</b>"], "teal")], "g3"),
 sorter(2, "Score these lesions", ["Refer urgently", "Lower concern"], [
   ["Mole grown and changed shape, 5 mm", "Refer urgently", "2 + 2 = 4"], ["Firm pink nodule growing over 6 weeks, bleeds", "Refer urgently", "Nodular melanoma: EFG"],
   ["New brown nail streak with pigment on the nail fold", "Refer urgently", "Hutchinson's sign"], ["Stuck-on, warty, waxy plaque, like many others", "Lower concern", "Seborrhoeic keratosis"],
   ["Mole itches only, 4 mm, unchanged", "Lower concern", "Score 1: review in 8 weeks"]], "Who needs the suspected cancer pathway? Then press next."),
 cards(3, "After referral", [("Don't excise", ["Specialist removes with planned margins"], "red"), ("Breslow thickness", ["Main prognostic factor"]),
   ("Vitamin D", ["Check at diagnosis (NG14)"]), ("Prevention", ["SPF 30+, 4-star UVA; no sunbeds; shade 11 to 3"], "teal")]),
 sorter(4, "True, or exam trap?", TRAP, [["A pink lesion can't be melanoma", "Trap", "Amelanotic melanoma"], ["ABCDE is NICE's scoring tool", "Trap", "NICE uses the 7-point checklist"],
   ["Score 3 or more means suspected cancer pathway", "True", ""], ["Melanoma diagnosis within 28 days of urgent referral", "True", "QS130"]])])

topic(10, "bcc-scc-actinic-keratosis.html", "BCC, SCC and actinic keratosis", "NICE NG12 · CKS · BAD", [
 intro(10, "BCC, SCC and actinic keratosis", ["Recognising <b>BCC</b>, <b>SCC</b>, <b>AK</b> and Bowen's", "<b>SCC</b>: suspected cancer pathway", "<b>BCC</b>: usually routine", "<b>5-FU</b>, imiquimod, diclofenac"]),
 sorter(1, "Name the lesion", ["BCC", "SCC", "Actinic keratosis", "Bowen's"], [
   ["Pearly papule, rolled edge, telangiectasia", "BCC", ""], ["Tender crusted nodule growing over weeks, ear", "SCC", ""],
   ["Rough sandpaper patches on a bald scalp", "Actinic keratosis", ""], ["Red scaly plaque on an older woman's shin", "Bowen's", "SCC in situ"],
   ["Dome with central keratin plug in 5 weeks", "SCC", "Keratoacanthoma: treat as SCC"]], "Name each lesion, then press next."),
 cards(3, "How fast?", [("SCC", ["<b>Suspected cancer pathway</b>", "Can spread to nodes"], "red"), ("BCC", ["<b>Routine</b> referral", "Urgent only if delay harmful (e.g. near eye)"]),
   ("Actinic keratosis", ["Treat in primary care", "Diclofenac 60–90 days; 5-FU 3–4 weeks"]), ("Transplant recipient", ["Low threshold: SCC risk very high"], "teal")]),
 sorter(4, "True, or exam trap?", TRAP, [["Redness and crusting with 5-FU means stop: allergy", "Trap", "Expected reaction"],
   ["BCC almost never metastasises", "True", ""], ["A tender, thick 'AK' should be treated with cream", "Trap", "Possible SCC: refer"], ["Daily sunscreen reduces new AKs", "True", ""]])])

topic(11, "benign-skin-lesions.html", "Benign skin lesions", "NICE CKS · NG12 · EBI", [
 intro(11, "Benign skin lesions", ["Name the lesion from <b>one clue</b>", "The <b>growing lump</b> red flag", "<b>Drain</b>, don't excise, an inflamed cyst", "No <b>cosmetic</b> removal on the NHS"]),
 sorter(1, "One clue, one lesion", ["Seborrhoeic keratosis", "Dermatofibroma", "Epidermoid cyst", "Pyogenic granuloma", "Lipoma"], [
   ["Stuck-on, warty, greasy", "Seborrhoeic keratosis", ""], ["Dimples when pinched", "Dermatofibroma", ""], ["Central punctum, cheesy contents", "Epidermoid cyst", ""],
   ["Grows fast, bleeds easily, pregnancy", "Pyogenic granuloma", ""], ["Soft, mobile, rubbery", "Lipoma", "Refer if over 5 cm or growing"]], "Match the clue to the lesion, then press next."),
 cards(2, "Red flags", [("Lump increasing in size", ["<b>Urgent ultrasound</b> within 2 weeks (sarcoma)"], "red"), ("Bleeding, ulcerating, fast", ["Refer for removal with histology"]),
   ("Many new SKs suddenly", ["Leser–Trélat: internal cancer"]), ("Xanthelasma", ["Check lipids"], "teal")]),
 sorter(4, "True, or exam trap?", TRAP, [["Excise an acutely inflamed cyst immediately", "Trap", "Drain first"], ["Benign lesions can be removed for symptoms or diagnostic doubt", "True", ""],
   ["Freeze undiagnosed pigmented lesions", "Trap", "No histology"], ["A soft lump that's growing needs an ultrasound", "True", "NG12"]])])

topic(12, "bacterial-skin-infections.html", "Bacterial skin infections", "NICE NG153 · NG141 · NG184", [
 intro(12, "Bacterial skin infections", ["<b>Hydrogen peroxide 1%</b> for localised impetigo", "<b>Flucloxacillin</b> 5–7 days for cellulitis", "<b>Co-amoxiclav</b> for bites", "<b>Necrotising fasciitis</b> and <b>PVL</b>"]),
 cards(3, "First choices", [("Localised impetigo", ["<b>Hydrogen peroxide 1%</b> for 5 days", "Then fusidic acid if unsuitable"], "teal"), ("Widespread or bullous", ["Flucloxacillin 500 mg QDS for 5 days"]),
   ("Cellulitis", ["<b>Flucloxacillin</b> 500 mg–1 g QDS for 5–7 days", "Clarithromycin or doxycycline if allergic"]), ("Cat bite", ["<b>Co-amoxiclav</b> prophylaxis for 3 days"], "red")]),
 sorter(2, "Home or hospital?", ["Home", "Same-day hospital"], [
   ["Well, unilateral leg cellulitis, no comorbidity", "Home", "Eron class I"], ["Pain out of proportion, fever, dusky skin", "Same-day hospital", "Necrotising fasciitis"],
   ["Eyelid cellulitis with painful eye movements", "Same-day hospital", "Orbital"], ["Localised impetigo in a well child", "Home", ""], ["Cellulitis with confusion and hypotension", "Same-day hospital", "Sepsis"]], "Home, or same-day hospital? Then press next."),
 sorter(4, "True, or exam trap?", TRAP, [["Bilateral red legs are usually cellulitis", "Trap", "Usually venous eczema"], ["Recurrent boils in a household: swab for PVL", "True", ""],
   ["Impetigo: return 48 hours after antibiotics", "True", "Or when crusted"], ["Treat tinea pedis to prevent cellulitis", "True", "Entry point"]])])

topic(13, "fungal-infections.html", "Fungal skin and nail infections", "NICE CKS · BNF", [
 intro(13, "Fungal skin and nail infections", ["Topical first for <b>body, groin and feet</b>", "<b>Oral</b> for tinea capitis", "<b>Sample</b> before oral antifungals", "<b>Miconazole</b> and warfarin"]),
 sorter(1, "Name the infection", ["Tinea", "Candida", "Pityriasis versicolor"], [
   ["Ring with scaly edge and clear centre", "Tinea", ""], ["Glazed red fold with satellite pustules", "Candida", ""], ["Pale scaly patches on the upper back after a holiday", "Pityriasis versicolor", ""],
   ["Itchy peeling between the toes", "Tinea", "Tinea pedis"]], "Name each one, then press next."),
 cards(3, "Durations", [("Fingernails", ["Terbinafine 250 mg: <b>6 weeks–3 months</b>"]), ("Toenails", ["Terbinafine: <b>3–6 months</b>"], "red"),
   ("Amorolfine lacquer", ["Superficial: 6 months fingers; 9–12 months toes"]), ("Pityriasis versicolor", ["<b>Ketoconazole 2% shampoo</b> as a lotion, up to 5 days"], "teal")]),
 sorter(4, "True, or exam trap?", TRAP, [["Treat a thick nail as fungal without a sample", "Trap", "Only half are fungal"], ["Tinea capitis needs oral treatment", "True", ""],
   ["Miconazole gel is fine with warfarin", "Trap", "INR rises"], ["Check LFTs before oral terbinafine", "True", ""]])])

topic(14, "viral-skin-infections.html", "Viral skin infections", "NICE CKS · CG173 · UKHSA", [
 intro(14, "Viral skin infections", ["Shingles antivirals <b>within 72 hours</b>", "<b>Hutchinson's sign</b> and <b>Ramsay Hunt</b>", "Warts and molluscum <b>resolve</b>", "Pregnant contacts: <b>antivirals</b>, not VZIG"]),
 cards(3, "Shingles: who gets antivirals?", [("Within 72 hours if", ["Aged <b>50+</b>", "Immunocompromised (any time)", "Non-truncal, especially ophthalmic", "Moderate or severe pain or rash"], "red"),
   ("Drug", ["<b>Aciclovir 800 mg five times daily for 7 days</b>"]), ("Postherpetic neuralgia", ["Amitriptyline, duloxetine, gabapentin or pregabalin"], "teal")], "g3"),
 sorter(2, "Same day, or routine?", ["Same day", "Routine or self-care"], [
   ["Shingles with vesicles on the tip of the nose", "Same day", "Hutchinson's sign"], ["Ear vesicles with facial weakness", "Same day", "Ramsay Hunt"],
   ["Punched-out erosions on eczema, febrile", "Same day", "Eczema herpeticum"], ["Molluscum on a 4-year-old's trunk", "Routine or self-care", "No exclusion"], ["Verruca on the sole", "Routine or self-care", "Can swim"]], "Same day, or routine? Then press next."),
 sorter(4, "True, or exam trap?", TRAP, [["Pregnant non-immune contacts get VZIG", "Trap", "Oral antivirals days 7–14"], ["Hand, foot and mouth needs exclusion", "Trap", "Not if well"],
   ["Salicylic acid is fine on facial warts", "Trap", "Avoid on the face"], ["Shingles can give non-immune people chickenpox", "True", ""]])])

topic(15, "urticaria-angioedema.html", "Urticaria and angioedema", "NICE CKS · BSACI · TA339", [
 intro(15, "Urticaria and angioedema", ["The <b>6-week</b> line", "Antihistamine <b>up to four times</b> the dose", "Wheals over <b>24 hours</b>", "Angioedema <b>without wheals</b>"]),
 cards(3, "The ladder", [("1", ["Non-sedating antihistamine <b>regularly</b>"]), ("2", ["Not controlled after 2–4 weeks: up to <b>four times</b> the dose"]),
   ("3", ["Refer: <b>omalizumab</b> (TA339)"], "red"), ("Flare", ["Short prednisolone course for severe acute flares"], "teal")]),
 sorter(2, "What is it?", ["Chronic spontaneous", "Urticarial vasculitis", "ACE inhibitor angioedema", "Hereditary angioedema"], [
   ["Wheals most days for 3 months, each fading in hours", "Chronic spontaneous", ""], ["Painful wheals for 3 days, leaving bruises", "Urticarial vasculitis", "Biopsy"],
   ["Tongue swelling, no wheals, on ramipril for 2 years", "ACE inhibitor angioedema", "Stop it"], ["Recurrent swelling and gut pain, father similar, low C4", "Hereditary angioedema", ""]], "Name each one, then press next."),
 sorter(4, "True, or exam trap?", TRAP, [["Order an IgE allergy panel for chronic spontaneous urticaria", "Trap", "Rarely helpful"], ["Avoid NSAIDs and codeine in chronic urticaria", "True", ""],
   ["Adrenaline treats hereditary angioedema attacks", "Trap", "C1 inhibitor or icatibant"], ["Loratadine is preferred in pregnancy", "True", ""]])])

topic(16, "seb-derm-pityriasis-rosea.html", "Seborrhoeic dermatitis and pityriasis rosea", "NICE CKS · BASHH", [
 intro(16, "Seborrhoeic dermatitis and pityriasis rosea", ["<b>Ketoconazole 2%</b> for seb derm", "Severe seb derm: think <b>HIV</b> or <b>Parkinson's</b>", "<b>Herald patch</b> then Christmas tree", "Palms and soles: test for <b>syphilis</b>"]),
 cards(1, "Two scaly rashes", [("Seborrhoeic dermatitis", ["Greasy scale: scalp, eyebrows, nasolabial folds, chest", "Cradle cap in babies"]),
   ("Pityriasis rosea", ["Herald patch, then oval patches along skin lines", "Settles in <b>6–12 weeks</b>"], "teal")]),
 cards(3, "Treatment", [("Scalp", ["Ketoconazole 2% shampoo twice weekly for 2–4 weeks, then maintenance"]), ("Face", ["Ketoconazole 2% cream for 4 weeks"]),
   ("Cradle cap", ["Oil or emollient, baby shampoo, gentle brushing"]), ("Pityriasis rosea", ["Reassure; emollient, steroid or antihistamine for itch"], "teal")]),
 sorter(4, "True, or exam trap?", TRAP, [["Rosea-like rash on palms and soles: test for syphilis", "True", ""], ["Pityriasis rosea needs antifungals", "Trap", "Symptomatic only"],
   ["Long-term facial steroids suit seb derm", "Trap", "Antifungal; steroids briefly"], ["Tell the midwife about rosea in early pregnancy", "True", ""]])])

topic(17, "hair-loss.html", "Hair loss", "NICE CKS · TA958 · MHRA", [
 intro(17, "Hair loss", ["<b>Exclamation-mark</b> hairs", "Shedding <b>2–3 months</b> after a trigger", "<b>Ferritin and TFTs</b> in diffuse loss", "<b>Scarring</b> alopecia is urgent"]),
 sorter(1, "Name the hair loss", ["Alopecia areata", "Telogen effluvium", "Androgenetic", "Tinea capitis", "Scarring"], [
   ["Smooth round patches, exclamation-mark hairs", "Alopecia areata", ""], ["Diffuse shedding 3 months after childbirth", "Telogen effluvium", ""],
   ["Crown thinning with a widening parting", "Androgenetic", ""], ["Scaly patches with broken hairs in a child", "Tinea capitis", "Oral antifungal"], ["Shiny scalp with lost follicle openings", "Scarring", "Urgent"]], "Name each one, then press next."),
 cards(3, "Treatment", [("Alopecia areata", ["Potent topical steroid up to 3 months; refer if extensive"]), ("Telogen effluvium", ["Reassure; treat cause; recovers in about 6 months"]),
   ("Minoxidil", ["4–6 months to work; continue to keep benefit; not NHS"]), ("Finasteride (MHRA)", ["Depression, suicidal thoughts, sexual dysfunction"], "red")]),
 sorter(4, "True, or exam trap?", TRAP, [["Scarring alopecia can wait for routine referral", "Trap", "Urgent"], ["Check testosterone and SHBG if androgen excess signs", "True", ""],
   ["Treat tinea capitis with cream", "Trap", "Oral"], ["Wigs are available on the NHS", "True", "Charges apply"]])])

topic(18, "nail-disorders.html", "Nail disorders", "NICE CKS · NG12", [
 intro(18, "Nail disorders", ["Acute vs <b>chronic paronychia</b>", "<b>Ingrowing</b> toenail and <b>haematoma</b>", "Nail signs of <b>systemic disease</b>", "<b>Hutchinson's sign</b>"]),
 sorter(1, "Nail sign to disease", ["Iron deficiency", "Psoriasis", "Lung disease", "CKD", "Endocarditis"], [
   ["Koilonychia", "Iron deficiency", ""], ["Pitting and onycholysis", "Psoriasis", ""], ["New clubbing in a smoker", "Lung disease", "Urgent CXR"],
   ["Half-and-half nails", "CKD", ""], ["Splinter haemorrhages with fever and a murmur", "Endocarditis", ""]], "Match each sign, then press next."),
 cards(3, "Nail-fold problems", [("Acute paronychia", ["Warm soaks; <b>drain</b> an abscess; flucloxacillin only if spreading"]), ("Chronic paronychia", ["<b>Keep hands dry</b>; imidazole or steroid"]),
   ("Herpetic whitlow", ["<b>Don't incise</b>"], "red"), ("Ingrowing toenail", ["Podiatry: partial avulsion with phenol"], "teal")]),
 sorter(4, "True, or exam trap?", TRAP, [["Antibiotics are the key treatment for chronic paronychia", "Trap", "Keep dry"], ["Pigment on the nail fold: suspected cancer pathway", "True", "Hutchinson's"],
   ["Trephine a recent painful subungual haematoma", "True", ""], ["Unexplained clubbing at 40+: urgent CXR", "True", "NG12"]])])

topic(19, "hidradenitis-suppurativa.html", "Hidradenitis suppurativa", "NICE CKS · BAD · TA392", [
 intro(19, "Hidradenitis suppurativa", ["Painful nodules in the <b>folds</b>", "<b>Hurley</b> stages", "<b>12 weeks</b> of a tetracycline", "<b>Smoking</b>, weight and <b>mood</b>"]),
 cards(1, "Hurley stages", [("I", ["Abscesses, <b>no</b> tracts or scarring"]), ("II", ["Tracts and scarring, <b>separated</b>"]), ("III", ["<b>Interconnected</b> tracts across an area"], "red")], "g3"),
 cards(3, "Treatment ladder", [("Everyone", ["Stop smoking; weight loss; antiseptic wash; analgesia"], "teal"), ("Mild", ["Topical clindamycin 1%"]),
   ("Oral", ["<b>Lymecycline 408 mg</b> or <b>doxycycline 100 mg</b> daily for 12 weeks"]), ("Refer", ["No response, or Hurley II–III: biologics (adalimumab)"], "red")]),
 sorter(4, "True, or exam trap?", TRAP, [["Repeated incision and drainage cures HS", "Trap", "Relief only"], ["Tetracyclines are avoided in pregnancy", "True", ""],
   ["HS is linked to Crohn's disease", "True", ""], ["A 2-week antibiotic course is enough", "Trap", "12 weeks"]])])

topic(20, "skin-emergencies-drug-eruptions.html", "Skin emergencies and drug eruptions", "BAD · NICE CG183 · MHRA", [
 intro(20, "Skin emergencies and drug eruptions", ["<b>SJS/TEN</b>: mucosa, peeling, recent drug", "<b>DRESS</b>: 2–8 weeks, eosinophils", "<b>Erythroderma</b> and <b>eczema herpeticum</b>", "Document allergy; <b>Yellow Card</b>"]),
 sorter(1, "Name the emergency", ["SJS/TEN", "DRESS", "Erythroderma", "Eczema herpeticum"], [
   ["Allopurinol 3 weeks; mouth ulcers, red eyes, blisters", "SJS/TEN", ""], ["Carbamazepine 5 weeks; fever, facial swelling, eosinophilia", "DRESS", ""],
   ["Red scaly skin over 95% of body, shivering", "Erythroderma", ""], ["Punched-out erosions on eczema, febrile child", "Eczema herpeticum", ""]], "Name each emergency, then press next."),
 cards(3, "What to do", [("SJS/TEN, DRESS, erythroderma", ["<b>Stop the drug</b>; <b>admit</b>"], "red"), ("Eczema herpeticum", ["Same day; systemic aciclovir"]),
   ("Mild morbilliform rash", ["Stop the drug; emollient, steroid, antihistamine"]), ("Before carbamazepine", ["<b>HLA-B*1502</b> in Han Chinese or Thai"], "teal")]),
 sorter(4, "True, or exam trap?", TRAP, [["EBV plus amoxicillin rash means lifelong penicillin allergy", "Trap", "Usually not"], ["Fixed drug eruption recurs at the same site", "True", ""],
   ["Restart the drug at a lower dose after SJS", "Trap", "Never"], ["Amiodarone and doxycycline cause photosensitivity", "True", ""]])])

topic(21, "blistering-disorders.html", "Blistering disorders", "NICE CKS · BAD · NG20", [
 intro(21, "Blistering disorders", ["<b>Pemphigoid</b>: older, tense, mucosa spared", "<b>Pemphigus</b>: flaccid, mouth first", "<b>Dermatitis herpetiformis</b>: coeliac", "<b>Gliptins</b> trigger pemphigoid"]),
 sorter(1, "Which blistering disease?", ["Bullous pemphigoid", "Pemphigus vulgaris", "Dermatitis herpetiformis"], [
   ["82-year-old, tense itchy blisters, mouth normal", "Bullous pemphigoid", ""], ["Mouth erosions for months, flaccid blisters, Nikolsky positive", "Pemphigus vulgaris", ""],
   ["Itchy vesicles on elbows and knees", "Dermatitis herpetiformis", "Coeliac"], ["On sitagliptin, new tense blisters", "Bullous pemphigoid", "Gliptin trigger"]], "Name each one, then press next."),
 cards(3, "Treatment", [("Pemphigoid", ["Urgent referral; <b>very potent topical steroid</b>; doxycycline; oral steroid if extensive"]),
   ("Pemphigus", ["Urgent; prednisolone plus rituximab"], "red"), ("Dermatitis herpetiformis", ["<b>Gluten-free diet</b>; dapsone (check G6PD)"], "teal")], "g3"),
 sorter(4, "True, or exam trap?", TRAP, [["Start a gluten-free diet before coeliac tests", "Trap", "Test first"], ["Bone protection with long-term oral steroids", "True", ""],
   ["Pemphigoid usually starts in the mouth", "Trap", "That's pemphigus"], ["Check G6PD before dapsone", "True", ""]])])

topic(22, "skin-signs-systemic-disease.html", "Skin signs of systemic disease and itch", "NICE CKS · NG12", [
 intro(22, "Skin signs of systemic disease and itch", ["<b>Erythema nodosum</b> causes", "<b>Erythema multiforme</b> and herpes", "<b>Pyoderma gangrenosum</b>: don't debride", "<b>Itch without a rash</b>: blood tests"]),
 sorter(1, "Sign to disease", ["Sarcoidosis", "Herpes simplex", "IBD", "Insulin resistance", "Diabetes"], [
   ["Erythema nodosum with bilateral hilar nodes", "Sarcoidosis", "Löfgren's"], ["Target lesions on the hands", "Herpes simplex", "Erythema multiforme"],
   ["Ulcer with violet undermined edge", "IBD", "Pyoderma gangrenosum"], ["Velvety dark neck in an obese teenager", "Insulin resistance", "Acanthosis nigricans"], ["Shiny yellow plaques on shins", "Diabetes", "Necrobiosis lipoidica"]], "Match each sign, then press next."),
 cards(2, "Itch without a rash", [("Bloods", ["FBC, <b>ferritin</b>, U&E, LFTs, TFTs, HbA1c, ESR"]), ("Think", ["Iron deficiency, polycythaemia, CKD, cholestasis, thyroid, <b>lymphoma</b>"]),
   ("Pregnancy", ["Palms and soles at night: <b>LFTs and bile acids</b>"], "red"), ("Older people", ["Dry skin; scabies; drugs"], "teal")]),
 sorter(4, "True, or exam trap?", TRAP, [["Debride a pyoderma gangrenosum ulcer", "Trap", "Pathergy"], ["Erythema nodosum needs a chest X-ray", "True", ""],
   ["Adult dermatomyositis needs a cancer screen", "True", ""], ["Sudden acanthosis nigricans in an older person can signal GI cancer", "True", ""]])])

topic(23, "pigmentation-disorders.html", "Pigmentation disorders", "NICE CKS · BAD · TA1140", [
 intro(23, "Pigmentation disorders", ["<b>Vitiligo</b>: TFTs, sun protection", "Topical steroid or <b>calcineurin</b>; <b>ruxolitinib</b> via specialist", "<b>Melasma</b>: pregnancy and the pill", "<b>Café-au-lait</b> and Addison's"]),
 sorter(1, "Name the patch", ["Vitiligo", "Pityriasis alba", "Melasma", "Leprosy"], [
   ["Milk-white sharp symmetrical patches around eyes and mouth", "Vitiligo", ""], ["Pale scaly ill-defined cheeks in an atopic child", "Pityriasis alba", ""],
   ["Brown blotches on cheeks since starting the pill", "Melasma", ""], ["Pale patch with numbness, grew up in India", "Leprosy", "Refer"]], "Name each one, then press next."),
 cards(3, "Vitiligo treatment", [("Everyone", ["Sun protection; camouflage; support; check TFTs"], "teal"), ("Body, limited", ["Potent steroid up to 2 months"]),
   ("Face", ["Calcineurin inhibitor (tacrolimus)"]), ("Specialist", ["Narrowband UVB; <b>ruxolitinib cream</b> 12+ facial (TA1140)"], "red")]),
 sorter(4, "True, or exam trap?", TRAP, [["Hydroquinone is safe in pregnancy", "Trap", "Avoid"], ["Six café-au-lait spots over 5 mm suggest NF1", "True", ""],
   ["Generalised pigmentation with low BP: check cortisol", "True", "Addison's"], ["Nothing can be done for vitiligo", "Trap", "Early treatment helps"]])])

topic(24, "childhood-rashes-head-lice.html", "Childhood rashes and head lice", "UKHSA · NICE NG143 · CKS", [
 intro(24, "Childhood rashes and head lice", ["Recognise <b>measles</b>, <b>roseola</b>, <b>slapped cheek</b>", "<b>Exclusion</b> and <b>notification</b>", "<b>Kawasaki</b> and the non-blanching rash", "<b>Head lice</b> and <b>nappy rash</b>"]),
 sorter(1, "Name the rash", ["Measles", "Roseola", "Slapped cheek", "Scarlet fever", "Kawasaki"], [
   ["Cough, coryza, conjunctivitis, Koplik spots", "Measles", ""], ["Rash as a high fever settles", "Roseola", ""], ["Red cheeks then lacy limb rash", "Slapped cheek", ""],
   ["Sandpaper rash, strawberry tongue", "Scarlet fever", ""], ["Fever 6 days, red eyes, cracked lips, swollen hands", "Kawasaki", "Same day"]], "Name each one, then press next."),
 sorter(2, "Exclusion period", ["4 days from rash", "Until crusted", "24 h after antibiotics", "None"], [
   ["Measles", "4 days from rash", "Notifiable"], ["Chickenpox", "Until crusted", ""], ["Scarlet fever", "24 h after antibiotics", "Notifiable"],
   ["Slapped cheek", "None", "Not infectious once rash"], ["Head lice", "None", ""]], "Choose the exclusion period, then press next."),
 sorter(4, "True, or exam trap?", TRAP, [["Ibuprofen is fine in chickenpox", "Trap", "Avoid NSAIDs"], ["HSP needs urine dipstick and BP", "True", ""],
   ["Treat head lice only when a live louse is found", "True", ""], ["Parvovirus exposure doesn't matter in pregnancy", "Trap", "Hydrops risk"]])])

if __name__ == "__main__":
    want = set(sys.argv[1:])
    CH = 'const CH=["Intro","1 Recognise","2 Diagnose","3 Manage","4 Prescribe","5 Quiz","Recap"];'
    for n, spec in SPEC.items():
        if want and str(n) not in want: continue
        order = {"intro": 0, "quiz": 5, "recap": 6}
        spec["scenes"].sort(key=lambda x: order.get(x["kind"], x.get("ch", 0)))
        out = build(spec, spec["file"])
        h = open(out).read()
        h = re.sub(r'const CH=\[[^\]]*\];', CH, h, count=1)
        open(out, "w").write(h)
        print("built", out)
