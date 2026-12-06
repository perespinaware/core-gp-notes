"""Core People at the End of Life for the GP AKT (new format; hand-made walkthroughs kept)"""
import os
from kit import *
ID, NAME, FILE = "endoflife", "People at the End of Life", "Core_People_at_the_End_of_Life_for_the_GP_AKT"
KEEP_WALK = True
_art = open(os.path.join(os.path.dirname(os.path.dirname(__file__)), "art", "endoflife.svg")).read()
GUIDE = {"full_title": "Core People at the End of Life for the GP AKT", "cover_title": ("Core People at", "the End of Life", "for the GP AKT"), "accent": "#81e6d9",
  "subtitle": "Pain control and opioid conversions, symptom control, palliative emergencies, the last days of life, non-cancer palliative care, ethics and the law, advance care planning, and verification and certification of death",
  "cover_note": "Based on NICE, NICE CKS, GMC, BNF, Resuscitation Council UK and DHSC guidance · check current sources before clinical use",
  "art": f'<div style="position:absolute;top:348pt;left:54pt">{_art}</div>',
  "toc_note": "Every topic opens with The basics (a plain-English explainer and key terms), then Recognise, Diagnose, Manage, Prescribe / Refer, a worked example, a one-page summary, ten AKT questions and a readiness guide."}
TOPICS = load_topics(__file__)
