"""Core Cardiology for the GP AKT (new format; hand-made walkthroughs kept)"""
import os
from kit import *
ID, NAME, FILE = "cardiology", "Cardiology", "Core_Cardiology_for_the_GP_AKT"
KEEP_WALK = True
_art = open(os.path.join(os.path.dirname(os.path.dirname(__file__)), "art", "cardiology.svg")).read()
GUIDE = {"full_title": "Core Cardiology for the GP AKT", "cover_title": ("Core", "Cardiology", "for the GP AKT"), "accent": "#ff6b7d",
  "subtitle": "Hypertension and lipids, ECGs, AF and other arrhythmias, ACS and angina, heart failure, valves and cardiomyopathy, endocarditis and pericarditis, PAD, VTE, stroke, devices, congenital heart disease, vascular disease and driving",
  "cover_note": "Based on NICE, NICE CKS, ESC, Resuscitation Council UK, DVLA and BNF guidance · check current sources before clinical use",
  "art": f'<div style="position:absolute;top:348pt;left:54pt">{_art}</div>',
  "toc_note": "Every topic opens with The basics (a plain-English explainer and key terms), then Recognise, Diagnose, Manage, Prescribe / Refer, a worked example, a one-page summary, ten AKT questions and a readiness guide."}
TOPICS = load_topics(__file__)
