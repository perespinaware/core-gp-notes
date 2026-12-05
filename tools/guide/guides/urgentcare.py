"""Core Urgent and Unscheduled Care for the GP AKT"""
import os
from kit import *
ID, NAME, FILE = "urgentcare", "Urgent and Unscheduled Care", "Core_Urgent_and_Unscheduled_Care_for_the_GP_AKT"
_art = open(os.path.join(os.path.dirname(os.path.dirname(__file__)), "art", "urgentcare.svg")).read()
GUIDE = {"full_title": "Core Urgent and Unscheduled Care for the GP AKT", "cover_title": ("Core Urgent and", "Unscheduled Care", "for the GP AKT"), "accent": "#fc8181",
  "subtitle": "Sepsis, chest pain, stroke, headache, collapse and seizures, the acute abdomen, head injury, fractures, wounds and burns, poisoning, metabolic and vascular emergencies",
  "cover_note": "Based on NICE, NICE CKS, Resuscitation Council UK, UKHSA Green Book, TOXBASE, BNF and DVLA guidance · check current sources before clinical use",
  "art": f'<div style="position:absolute;top:348pt;left:54pt">{_art}</div>',
  "toc_note": "Every topic follows Recognise, Diagnose, Manage, Prescribe / Refer, then ten AKT questions and a readiness guide."}
TOPICS = load_topics(__file__)
