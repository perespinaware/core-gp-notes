"""Core Long-Term Conditions and Cancer for the GP AKT"""
import os
from kit import *
ID, NAME, FILE = "longterm", "Long-Term Conditions and Cancer", "Core_Long_Term_Conditions_and_Cancer_for_the_GP_AKT"
_art = open(os.path.join(os.path.dirname(os.path.dirname(__file__)), "art", "longterm.svg")).read()
GUIDE = {"full_title": "Core Long-Term Conditions and Cancer for the GP AKT", "cover_title": ("Core Long-Term", "Conditions and Cancer", "for the GP AKT"), "accent": "#63b3ed",
  "subtitle": "Running long-term condition care: registers, QOF 2026/27, annual reviews, multimorbidity and medication review, with each condition group seen through the LTC lens, plus frailty and cancer as long-term conditions",
  "cover_note": "Based on NICE, NHS England QOF 2026/27, NICE CKS, MHRA and BNF guidance; condition detail lives in the specialty guides · check current sources before clinical use",
  "art": f'<div style="position:absolute;top:348pt;left:54pt">{_art}</div>',
  "toc_note": "Every topic follows Recognise, Diagnose, Manage, Prescribe / Refer, then ten AKT questions and a readiness guide."}
TOPICS = load_topics(__file__)
