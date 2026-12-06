"""Core Sexual Health for the GP AKT"""
import os
from kit import *
ID, NAME, FILE = "sexualhealth", "Sexual Health", "Core_Sexual_Health_for_the_GP_AKT"
_art = open(os.path.join(os.path.dirname(os.path.dirname(__file__)), "art", "sexualhealth.svg")).read()
GUIDE = {"full_title": "Core Sexual Health for the GP AKT", "cover_title": ("Core Sexual", "Health", "for the GP AKT"), "accent": "#f687b3",
  "subtitle": "STI testing and chlamydia, gonorrhoea and pelvic inflammatory disease, genital ulcers and warts, HIV, PrEP and prevention, young people, consent and sexual assault, sexual dysfunction, and gender identity and trans health",
  "cover_note": "Based on BASHH, BHIVA, UKHSA, FSRH, NICE CKS and BNF guidance · check current sources before clinical use",
  "art": f'<div style="position:absolute;top:348pt;left:54pt">{_art}</div>',
  "toc_note": "Every topic opens with The basics (a plain-English explainer and key terms), then Recognise, Diagnose, Manage, Prescribe / Refer, a worked example, a one-page summary, ten AKT questions and a readiness guide."}
TOPICS = load_topics(__file__)
