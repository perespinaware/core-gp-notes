"""Core ENT for the GP AKT"""
import os
from kit import *
ID, NAME, FILE = "ent", "ENT", "Core_ENT_for_the_GP_AKT"
_art = open(os.path.join(os.path.dirname(os.path.dirname(__file__)), "art", "ent.svg")).read()
GUIDE = {"full_title": "Core ENT for the GP AKT", "cover_title": ("Core ENT", "Ear, Nose", "and Throat"), "accent": "#f6ad55",
  "subtitle": "Sore throat and tonsils, ear infections and wax, hearing loss and tinnitus, vertigo, nose and sinuses, head and neck cancer and the mouth, and throat, voice, salivary glands, airway and hearing technology",
  "cover_note": "Based on NICE, NICE CKS, SIGN, ENT UK, BSACI, DVLA and BNF guidance · check current sources before clinical use",
  "art": f'<div style="position:absolute;top:348pt;left:54pt">{_art}</div>',
  "toc_note": "Every topic opens with The basics (a plain-English explainer and key terms), then Recognise, Diagnose, Manage, Prescribe / Refer, a worked example, a one-page summary, ten AKT questions and a readiness guide."}
TOPICS = load_topics(__file__)
