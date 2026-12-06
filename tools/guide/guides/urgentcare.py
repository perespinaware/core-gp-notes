"""Core Urgent and Unscheduled Care for the GP AKT"""
import os
from kit import *
ID, NAME, FILE = "urgentcare", "Urgent and Unscheduled Care", "Core_Urgent_and_Unscheduled_Care_for_the_GP_AKT"
_art = open(os.path.join(os.path.dirname(os.path.dirname(__file__)), "art", "urgentcare.svg")).read()
GUIDE = {"full_title": "Core Urgent and Unscheduled Care for the GP AKT", "cover_title": ("Core Urgent and", "Unscheduled Care", "for the GP AKT"), "accent": "#fc8181",
  "subtitle": "Sepsis, chest pain, stroke and TIA, headache red flags, collapse and seizures, the acute abdomen, head injury, injuries, wounds, burns and bites, poisoning, metabolic emergencies, DVT and limb ischaemia, resuscitation and anaphylaxis, palpitations and breathlessness, environmental emergencies, delirium and capacity, remote triage, near-patient tests and death",
  "cover_note": "Based on NICE, NICE CKS, Resuscitation Council UK, UKHSA Green Book, TOXBASE, BNF and DVLA guidance · check current sources before clinical use",
  "art": f'<div style="position:absolute;top:348pt;left:54pt">{_art}</div>',
  "toc_note": "Every topic opens with The basics (a plain-English explainer and key terms), then Recognise, Diagnose, Manage, Prescribe / Refer, a worked example, a one-page summary, ten AKT questions and a readiness guide."}
TOPICS = load_topics(__file__)
