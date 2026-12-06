"""Core Neurodevelopmental Conditions for the GP AKT"""
import os
from kit import *
ID, NAME, FILE = "neurodev", "Neurodevelopmental Conditions", "Core_Neurodevelopmental_Conditions_for_the_GP_AKT"
_art = open(os.path.join(os.path.dirname(os.path.dirname(__file__)), "art", "neurodev.svg")).read()
GUIDE = {"full_title": "Core Neurodevelopmental Conditions for the GP AKT", "cover_title": ("Core Neurodevelopmental", "Conditions", "for the GP AKT"), "accent": "#f6e05e",
  "subtitle": "Autism, ADHD, developmental delay and tics, neurodivergent adults and the law, and speech, language and specific learning difficulties",
  "cover_note": "Based on NICE, NICE CKS, RCPCH, DVLA and BNF guidance · check current sources before clinical use",
  "art": f'<div style="position:absolute;top:348pt;left:54pt">{_art}</div>',
  "toc_note": "Every topic opens with The basics (a plain-English explainer and key terms), then Recognise, Diagnose, Manage, Prescribe / Refer, a worked example, a one-page summary, ten AKT questions and a readiness guide."}
TOPICS = load_topics(__file__)
