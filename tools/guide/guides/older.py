"""Core Older Adults for the GP AKT (new format; hand-made walkthroughs kept)"""
import os
from kit import *
ID, NAME, FILE = "older", "Older Adults", "Core_Older_Adults_for_the_GP_AKT"
KEEP_WALK = True
_art = open(os.path.join(os.path.dirname(os.path.dirname(__file__)), "art", "older.svg")).read()
GUIDE = {"full_title": "Core Older Adults for the GP AKT", "cover_title": ("Core", "Older Adults", "for the GP AKT"), "accent": "#f6c177",
  "subtitle": "Frailty, falls and syncope, dementia, delirium, continence, polypharmacy, results in older people, vaccines, capacity and liberty, safeguarding, osteoporosis, nutrition, senses and wellbeing in later life",
  "cover_note": "Based on NICE, NICE CKS, BGS, UKHSA, Mental Capacity Act, Care Act and BNF guidance · check current sources before clinical use",
  "art": f'<div style="position:absolute;top:348pt;left:54pt">{_art}</div>',
  "toc_note": "Every topic opens with The basics (a plain-English explainer and key terms), then Recognise, Diagnose, Manage, Prescribe / Refer, a worked example, a one-page summary, ten AKT questions and a readiness guide."}
TOPICS = load_topics(__file__)
