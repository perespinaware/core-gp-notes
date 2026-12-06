"""Core Respiratory for the GP AKT"""
import os
from kit import *
ID, NAME, FILE = "respiratory", "Respiratory", "Core_Respiratory_for_the_GP_AKT"
_art = open(os.path.join(os.path.dirname(os.path.dirname(__file__)), "art", "respiratory.svg")).read()
GUIDE = {"full_title": "Core Respiratory for the GP AKT", "cover_title": ("Core", "Respiratory", "for the GP AKT"), "accent": "#63b3ed",
  "subtitle": "Asthma, COPD, chest infections, lung cancer, TB, PE, pleural disease, ILD and occupational lung disease, bronchiectasis and CF, sleep apnoea and chronic cough, children, breathlessness and oxygen, and respiratory tests and inhalers",
  "cover_note": "Based on BTS/NICE/SIGN, NICE, NICE CKS, BNF, UKHSA and DVLA guidance · check current sources before clinical use",
  "art": f'<div style="position:absolute;top:348pt;left:54pt">{_art}</div>',
  "toc_note": "Every topic opens with The basics (a plain-English explainer and key terms), then Recognise, Diagnose, Manage, Prescribe / Refer, a worked example, a one-page summary, ten AKT questions and a readiness guide. For registers, annual reviews, QOF 2026/27 targets and multimorbidity, see Core Long-Term Conditions and Cancer."}
TOPICS = load_topics(__file__)
