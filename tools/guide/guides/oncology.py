"""Core Oncology for the GP AKT"""
import os
from kit import *
ID, NAME, FILE = "oncology", "Oncology", "Core_Oncology_for_the_GP_AKT"
_art = open(os.path.join(os.path.dirname(os.path.dirname(__file__)), "art", "oncology.svg")).read()
GUIDE = {"full_title": "Core Oncology for the GP AKT", "cover_title": ("Core", "Oncology", "for the GP AKT"), "accent": "#f687b3",
  "subtitle": "Recognising cancer and referral pathways, tumour markers, upper GI and hepatobiliary cancers, oncological emergencies, treatment side effects, children and young people's cancers and sarcoma, screening and prevention, and survivorship",
  "cover_note": "Based on NICE NG12, NG234, CG151, UK NSC, NHS England screening programmes, UKONS, Macmillan and BNF guidance · check current sources before clinical use",
  "art": f'<div style="position:absolute;top:348pt;left:54pt">{_art}</div>',
  "toc_note": "Every topic opens with The basics (a plain-English explainer and key terms), then Recognise, Diagnose, Manage, Prescribe / Refer, a worked example, a one-page summary, ten AKT questions and a readiness guide."}
TOPICS = load_topics(__file__)
