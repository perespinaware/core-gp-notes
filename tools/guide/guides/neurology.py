"""Core Neurology for the GP AKT"""
import os
from kit import *
ID, NAME, FILE = "neurology", "Neurology", "Core_Neurology_for_the_GP_AKT"
_art = open(os.path.join(os.path.dirname(os.path.dirname(__file__)), "art", "neurology.svg")).read()
GUIDE = {"full_title": "Core Neurology for the GP AKT", "cover_title": ("Core", "Neurology", "for the GP AKT"), "accent": "#9f7aea",
  "subtitle": "Migraine and primary headache, epilepsy, Parkinson's and tremor, multiple sclerosis, neuromuscular disease, facial palsy and neuropathy, functional disorders and brain tumours",
  "cover_note": "Based on NICE, NICE CKS, MHRA, DVLA, ABN and BNF guidance · check current sources before clinical use",
  "art": f'<div style="position:absolute;top:348pt;left:54pt">{_art}</div>',
  "toc_note": "Every topic follows Recognise, Diagnose, Manage, Prescribe / Refer, then ten AKT questions and a readiness guide. For registers, annual reviews, QOF 2026/27 targets and multimorbidity, see Core Long-Term Conditions and Cancer."}
TOPICS = load_topics(__file__)
