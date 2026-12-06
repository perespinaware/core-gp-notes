"""Core Learning Disability for the GP AKT"""
import os
from kit import *
ID, NAME, FILE = "learningdisability", "Learning Disability", "Core_Learning_Disability_for_the_GP_AKT"
_art = open(os.path.join(os.path.dirname(os.path.dirname(__file__)), "art", "learningdisability.svg")).read()
GUIDE = {"full_title": "Core Learning Disability for the GP AKT", "cover_title": ("Core Learning", "Disability", "for the GP AKT"), "accent": "#63b3ed",
  "subtitle": "Annual health checks and physical health, capacity and best interests, behaviour that challenges and STOMP, causes of learning disability and cerebral palsy, and the life course from puberty to end of life",
  "cover_note": "Based on NICE, NHS England, Mental Capacity Act Code of Practice, LeDeR, RCGP and BNF guidance · check current sources before clinical use",
  "art": f'<div style="position:absolute;top:348pt;left:54pt">{_art}</div>',
  "toc_note": "Every topic opens with The basics (a plain-English explainer and key terms), then Recognise, Diagnose, Manage, Prescribe / Refer, a worked example, a one-page summary, ten AKT questions and a readiness guide."}
TOPICS = load_topics(__file__)
