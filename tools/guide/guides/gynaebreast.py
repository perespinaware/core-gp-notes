"""Core Gynaecology and Breast for the GP AKT"""
import os
from kit import *
ID, NAME, FILE = "gynaebreast", "Gynaecology and Breast", "Core_Gynaecology_and_Breast_for_the_GP_AKT"
_art = open(os.path.join(os.path.dirname(os.path.dirname(__file__)), "art", "gynaebreast.svg")).read()
GUIDE = {"full_title": "Core Gynaecology and Breast for the GP AKT", "cover_title": ("Core", "Gynaecology and Breast", "for the GP AKT"), "accent": "#f687b3",
  "subtitle": "Bleeding, menopause, amenorrhoea, endometriosis, PCOS, ovarian and cervical cancer, screening, vulval and pelvic floor problems, breast symptoms and breast cancer care",
  "cover_note": "Based on NICE, NICE CKS, FSRH, BMS, RCOG, NHS screening programmes and BNF guidance · check current sources before clinical use",
  "art": f'<div style="position:absolute;top:348pt;left:54pt">{_art}</div>',
  "toc_note": "Every topic follows Recognise, Diagnose, Manage, Prescribe / Refer, then ten AKT questions and a readiness guide."}
TOPICS = load_topics(__file__)
