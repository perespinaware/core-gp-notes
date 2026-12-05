"""Core Haematology for the GP AKT"""
import os
from kit import *
ID, NAME, FILE = "haematology", "Haematology", "Core_Haematology_for_the_GP_AKT"
_art = open(os.path.join(os.path.dirname(os.path.dirname(__file__)), "art", "haematology.svg")).read()
GUIDE = {"full_title": "Core Haematology for the GP AKT", "cover_title": ("Core", "Haematology", "for the GP AKT"), "accent": "#fc8181",
  "subtitle": "Anaemia, the FBC and blood film, haemolysis and transfusion, haematological cancers, lymphadenopathy and lymphoedema, VTE diagnosis and anticoagulation, thrombophilia, haemoglobinopathies, bleeding disorders, haemochromatosis and marrow failure",
  "cover_note": "Based on NICE, NICE CKS, British Society for Haematology, BSG, MHRA and BNF guidance · check current sources before clinical use",
  "art": f'<div style="position:absolute;top:348pt;left:54pt">{_art}</div>',
  "toc_note": "Every topic follows Recognise, Diagnose, Manage, Prescribe / Refer, then ten AKT questions and a readiness guide."}
TOPICS = load_topics(__file__)
