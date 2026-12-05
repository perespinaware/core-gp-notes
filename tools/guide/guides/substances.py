"""Core Smoking, Alcohol and Substance Misuse for the GP AKT"""
import os
from kit import *
ID, NAME, FILE = "substances", "Smoking, Alcohol and Substance Misuse", "Core_Smoking_Alcohol_and_Substance_Misuse_for_the_GP_AKT"
_art = open(os.path.join(os.path.dirname(os.path.dirname(__file__)), "art", "substances.svg")).read()
GUIDE = {"full_title": "Core Smoking, Alcohol and Substance Misuse for the GP AKT", "cover_title": ("Core Smoking, Alcohol", "and Substance Misuse", "for the GP AKT"), "accent": "#b794f4",
  "subtitle": "Stopping smoking and vaping, alcohol use and withdrawal, drug misuse and opioid substitution, dependence-forming medicines, and harms, families and special groups",
  "cover_note": "Based on NICE, NICE CKS, OHID/UK clinical guidelines on drug misuse, NCSCT, DVLA, MHRA and BNF guidance · check current sources before clinical use",
  "art": f'<div style="position:absolute;top:348pt;left:54pt">{_art}</div>',
  "toc_note": "Every topic follows Recognise, Diagnose, Manage, Prescribe / Refer, then ten AKT questions and a readiness guide."}
TOPICS = load_topics(__file__)
