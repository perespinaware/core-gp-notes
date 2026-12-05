"""Core Maternity and Reproductive Health for the GP AKT"""
import os
from kit import *
ID, NAME, FILE = "maternity", "Maternity and Reproductive Health", "Core_Maternity_and_Reproductive_Health_for_the_GP_AKT"
_art = open(os.path.join(os.path.dirname(os.path.dirname(__file__)), "art", "maternity.svg")).read()
GUIDE = {"full_title": "Core Maternity and Reproductive Health for the GP AKT", "cover_title": ("Core Maternity and", "Reproductive Health", "for the GP AKT"), "accent": "#68d391",
  "subtitle": "Contraception, emergency contraception, preconception and antenatal care, pregnancy problems, medicines and infections in pregnancy, postnatal care, miscarriage, infertility and abortion care",
  "cover_note": "Based on NICE, NICE CKS, FSRH, RCOG, UKHSA Green Book, NHS screening programmes and BNF guidance · check current sources before clinical use",
  "art": f'<div style="position:absolute;top:348pt;left:54pt">{_art}</div>',
  "toc_note": "Every topic follows Recognise, Diagnose, Manage, Prescribe / Refer, then ten AKT questions and a readiness guide."}
TOPICS = load_topics(__file__)
