"""Core Renal and Urology for the GP AKT"""
import os
from kit import *
ID, NAME, FILE = "renal", "Renal and Urology", "Core_Renal_and_Urology_for_the_GP_AKT"
_art = open(os.path.join(os.path.dirname(os.path.dirname(__file__)), "art", "renal.svg")).read()
GUIDE = {"full_title": "Core Renal and Urology for the GP AKT", "cover_title": ("Core Renal", "and Urology", "for the GP AKT"), "accent": "#fc8181",
  "subtitle": "AKI and CKD, UTI, haematuria and urological cancers, prostate and LUTS, incontinence, stones, scrotal and penile problems, glomerular and inherited kidney disease, and catheters, dialysis, transplants and prescribing",
  "cover_note": "Based on NICE, NICE CKS, UK Kidney Association, BAUS, BASHH and BNF guidance · check current sources before clinical use",
  "art": f'<div style="position:absolute;top:348pt;left:54pt">{_art}</div>',
  "toc_note": "Every topic follows Recognise, Diagnose, Manage, Prescribe / Refer, then ten AKT questions and a readiness guide. For registers, annual reviews, QOF 2026/27 targets and multimorbidity, see Core Long-Term Conditions and Cancer."}
TOPICS = load_topics(__file__)
