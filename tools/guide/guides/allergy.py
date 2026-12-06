"""Core Allergy and Clinical Immunology for the GP AKT (new format; hand-made walkthroughs kept)"""
import os
from kit import *
ID, NAME, FILE = "allergy", "Allergy and Clinical Immunology", "Core_Allergy_and_Clinical_Immunology_for_the_GP_AKT"
KEEP_WALK = True
_art = open(os.path.join(os.path.dirname(os.path.dirname(__file__)), "art", "allergy.svg")).read()
GUIDE = {"full_title": "Core Allergy and Clinical Immunology for the GP AKT", "cover_title": ("Core Allergy and", "Clinical Immunology", "for the GP AKT"), "accent": "#f78fb3",
  "subtitle": "Anaphylaxis, urticaria and angioedema, food allergy, drug allergy and penicillin labels, allergic rhinitis, venom and latex allergy, allergy tests, immunodeficiency, asplenia and immunosuppression, and autoantibodies",
  "cover_note": "Based on NICE, NICE CKS, Resuscitation Council UK, BSACI, UKHSA Green Book, MHRA and BNF guidance · check current sources before clinical use",
  "art": f'<div style="position:absolute;top:348pt;left:54pt">{_art}</div>',
  "toc_note": "Every topic opens with The basics (a plain-English explainer and key terms), then Recognise, Diagnose, Manage, Prescribe / Refer, a worked example, a one-page summary, ten AKT questions and a readiness guide."}
TOPICS = load_topics(__file__)
