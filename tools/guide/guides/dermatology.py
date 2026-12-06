"""Core Dermatology for the GP AKT (new format; hand-made walkthroughs kept)"""
import os
from kit import *
ID, NAME, FILE = "dermatology", "Dermatology", "Core_Dermatology_for_the_GP_AKT"
KEEP_WALK = True
_art = open(os.path.join(os.path.dirname(os.path.dirname(__file__)), "art", "dermatology.svg")).read()
GUIDE = {"full_title": "Core Dermatology for the GP AKT", "cover_title": ("Core", "Dermatology", "for the GP AKT"), "accent": "#38d9a9",
  "subtitle": "Eczema, psoriasis, acne and rosacea, topical steroids, skin cancer and pigmented lesions, skin infections and infestations, urticaria, hair, nails, blistering and emergencies, skin signs of systemic disease and childhood rashes",
  "cover_note": "Based on NICE, NICE CKS, BAD, UKHSA, MHRA and BNF guidance · check current sources before clinical use",
  "art": f'<div style="position:absolute;top:348pt;left:54pt">{_art}</div>',
  "toc_note": "Every topic opens with The basics (a plain-English explainer and key terms), then Recognise, Diagnose, Manage, Prescribe / Refer, a worked example, a one-page summary, ten AKT questions and a readiness guide."}
TOPICS = load_topics(__file__)
