"""Core Infectious Diseases for the GP AKT"""
import os
from kit import *
ID, NAME, FILE = "infection", "Infectious Diseases", "Core_Infectious_Diseases_for_the_GP_AKT"
_art = open(os.path.join(os.path.dirname(os.path.dirname(__file__)), "art", "infection.svg")).read()
GUIDE = {"full_title": "Core Infectious Diseases for the GP AKT", "cover_title": ("Core Infectious", "Diseases", "for the GP AKT"), "accent": "#4fd1c5",
  "subtitle": "The feverish child, childhood rashes, skin infections, immunisation, travel, viral hepatitis, immunosuppression, notifiable diseases and stewardship, worms and zoonoses, serious infections and COVID-19, bites, TB, HIV, Lyme disease and investigating infection",
  "cover_note": "Based on NICE, NICE CKS, UKHSA, the Green Book, BHIVA, BASHH and BNF guidance · check current sources before clinical use",
  "art": f'<div style="position:absolute;top:348pt;left:54pt">{_art}</div>',
  "toc_note": "Every topic opens with The basics (a plain-English explainer and key terms), then Recognise, Diagnose, Manage, Prescribe / Refer, a worked example, a one-page summary, ten AKT questions and a readiness guide."}
TOPICS = load_topics(__file__)
