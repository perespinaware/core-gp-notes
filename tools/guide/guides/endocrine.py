"""Core Metabolic and Endocrine for the GP AKT"""
import os
from kit import *
ID, NAME, FILE = "endocrine", "Metabolic and Endocrine", "Core_Metabolic_and_Endocrine_for_the_GP_AKT"
_art = open(os.path.join(os.path.dirname(os.path.dirname(__file__)), "art", "endocrine.svg")).read()
GUIDE = {"full_title": "Core Metabolic and Endocrine for the GP AKT", "cover_title": ("Core Metabolic", "and Endocrine", "for the GP AKT"), "accent": "#ecc94b",
  "subtitle": "Type 1 and type 2 diabetes, complications and emergencies, thyroid, adrenal and pituitary disease, calcium and vitamin D, obesity, sodium and potassium, sex hormones and endocrine tumours, lipids, metabolic syndrome, inherited metabolic disease, growth and puberty",
  "cover_note": "Based on NICE, NICE CKS, Society for Endocrinology, MHRA, DVLA and BNF guidance · check current sources before clinical use",
  "art": f'<div style="position:absolute;top:348pt;left:54pt">{_art}</div>',
  "toc_note": "Every topic opens with The basics (a plain-English explainer and key terms), then Recognise, Diagnose, Manage, Prescribe / Refer, a worked example, a one-page summary, ten AKT questions and a readiness guide. For registers, annual reviews, QOF 2026/27 targets and multimorbidity, see Core Long-Term Conditions and Cancer."}
TOPICS = load_topics(__file__)
