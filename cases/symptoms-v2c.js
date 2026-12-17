/* Road to GP · symptom library, new layout: added 17 Dec 2026.
   Bleeding on HRT, written from the BMS joint guideline on unscheduled bleeding on HRT (2024, updated 2026),
   NICE NG23 and NG12, at the time of writing. For revision: check current guidance. */
V("hrt-bleed",{
 think:"Is this expected settling-in bleeding, or bleeding that needs investigating? Timing and risk factors decide, not how the bleeding looks. Some bleeding is common in the first 6 months after starting HRT, or 3 months after changing the dose or type. Outside that window, or with one major or three minor risk factors for endometrial cancer at any time, it needs investigating.",
 ask:["When did you start your HRT, and when did you last change the dose or type?","Is it a monthly-bleed HRT, or one that should give no bleeds? Had your bleeding stopped before this started?","Is the bleeding heavy, with clots, lasting over a week, or happening on most days?","What's your weight? Do you have diabetes or PCOS, or a family history of bowel or womb cancer (Lynch syndrome)?","Have you ever taken tamoxifen, or used oestrogen without a progestogen?","Any bleeding after sex, pelvic pain or a lump?"],
 cues:["Thinking of stopping HRT because of the bleeding","Fear of womb cancer","Patches falling off or tablets missed","Recently switched from tablets to a gel or patch","Recently increased the oestrogen dose"],
 ice:{i:["You said it started when you moved to the gel. Do you think the change is behind it?"],
  c:["You mentioned your friend had womb cancer. Is that on your mind with this bleeding?"],
  e:["You said you don't want to give up the HRT. What were you hoping we could do today?"],
  none:"Some women who bleed on HRT worry it could be something serious. Has that crossed your mind?",
  imp:"You said you're thinking of stopping it. How have the flushes and your sleep been since you started?"},
 dx:[
  {n:"Expected settling-in bleeding",story:"Light, irregular spotting within 6 months of starting HRT, or within 3 months of a change in dose or type. No risk factors, and the bleeding is getting less.",
   yes:["Did it start in the first few months after starting or changing your HRT?","Is it light, and getting less over time?"],no:"Still bleeding more than 6 months after starting, or new bleeding after it had stopped?",
   check:"Examine (abdomen and speculum), check BMI, smear if due, swabs if any STI risk. If there are no risk factors: reassure, adjust the HRT if the bleeding bothers her, and review every 4 weeks, for up to 6 months in total."},
  {n:"Adherence, dose or regimen problem",story:"Missed or late tablets, patches coming off, progestogen days missed on sequential HRT, a progestogen dose too low for the oestrogen dose (often after the oestrogen was increased), or enzyme-inducing drugs such as carbamazepine or St John's wort.",
   yes:["Do you ever miss tablets, or do your patches come off?","Was your oestrogen dose increased recently?"],no:"Taking it exactly as prescribed, with a progestogen dose that matches the oestrogen dose?",
   check:"Step 1: check how she takes it, and fix any problem. Step 2: match the progestogen to the oestrogen dose; for example, on continuous combined HRT increase micronised progesterone (Utrogestan) from 100 mg to 200 mg daily. Step 3: offer the 52 mg levonorgestrel IUS (Mirena), which gives the least unscheduled bleeding. Step 4: if no risk factors, oral continuous combined HRT (for example Femoston Conti, estradiol with dydrogesterone) gives more bleed-free months than patches or gel. If started within a year of her last period, sequential HRT may suit her better. Still bleeding after 6 months of adjustments: refer."},
  {n:"Atrophy, polyp, cervical or STI cause",story:"Spotting after sex or with dryness, a polyp or ectropion on speculum, an overdue smear, or a new partner.",
   yes:["Any dryness, or bleeding after sex?","Is your smear up to date? Any new partner?"],no:"Normal vagina and cervix on speculum, normal smear and swabs?",
   check:"Speculum examination. Atrophy: vaginal oestrogen (for example estriol cream or estradiol vaginal tablets). Smear if due, swabs if any risk. A polyp or abnormal-looking cervix needs referral."}],
 mnm:[
  {n:"Endometrial hyperplasia or cancer",story:"Bleeding still going on 6 months after starting, or 3 months after a change. New bleeding on continuous combined HRT after a time with no bleeds. Bleeding most days, flooding, or withdrawal bleeds over 7 days on sequential HRT. Or any unscheduled bleeding with risk factors.",
   atyp:"Can be light spotting only. Major risk factors: BMI 40 or more, Lynch or Cowden syndrome, tamoxifen, oestrogen without enough progestogen for a long time. Minor risk factors: BMI 30 to 39, diabetes, PCOS.",
   ask:["When did you start or last change your HRT, and had the bleeding stopped before?","Any diabetes, PCOS or Lynch syndrome, and have you ever taken tamoxifen?"],
   act:"One major or three minor risk factors: urgent suspected cancer referral, whatever the timing. No risk factors: adjust the HRT for up to 6 months; if bleeding continues, or starts after the expected window, refer for transvaginal ultrasound. Endometrial thickness over 4 mm on continuous combined HRT, or over 7 mm on sequential HRT, leads to biopsy. HRT can usually continue while she waits."},
  {n:"Cervical cancer or a pelvic mass",story:"Bleeding after sex, an abnormal-looking cervix, or a mass on examination.",atyp:"",
   ask:["Any bleeding after sex, or pelvic pain or a lump?"],
   act:"An abnormal-looking cervix goes on the suspected cancer pathway, whatever the smear history. Pelvic mass: urgent ultrasound or referral."}],
 order:null,
 overlap:"Settling-in bleeding and early endometrial cancer can look exactly the same. Decide on timing (how long since starting or changing) and risk factors, never on how light the bleeding is.",
 also:["pmb","imb-pcb"]});
