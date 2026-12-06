"""Core Eyes for the GP AKT"""
import os
from kit import *
ID, NAME, FILE = "eyes", "Eyes", "Core_Eyes_for_the_GP_AKT"
_art = open(os.path.join(os.path.dirname(os.path.dirname(__file__)), "art", "eyes.svg")).read()
GUIDE = {"full_title": "Core Eyes for the GP AKT", "cover_title": ("Core Eyes", "Ophthalmology", "for the GP AKT"), "accent": "#68d391",
  "subtitle": "The red eye, sudden and gradual visual loss, eyelids, tear ducts and orbit, children's eyes, eye injuries, driving and drug toxicity, and refractive, corneal, inherited and systemic eye disease",
  "cover_note": "Based on NICE, NICE CKS, Royal College of Ophthalmologists, College of Optometrists, DVLA and BNF guidance · check current sources before clinical use",
  "art": f'<div style="position:absolute;top:348pt;left:54pt">{_art}</div>',
  "toc_note": "Every topic opens with The basics (a plain-English explainer and key terms), then Recognise, Diagnose, Manage, Prescribe / Refer, a worked example, a one-page summary, ten AKT questions and a readiness guide."}
TOPICS = load_topics(__file__)
