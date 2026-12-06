"""Core Gastroenterology for the GP AKT"""
import os
from kit import *
ID, NAME, FILE = "gastro", "Gastroenterology", "Core_Gastroenterology_for_the_GP_AKT"
_art = open(os.path.join(os.path.dirname(os.path.dirname(__file__)), "art", "gastro.svg")).read()
GUIDE = {"full_title": "Core Gastroenterology for the GP AKT", "cover_title": ("Core", "Gastroenterology", "for the GP AKT"), "accent": "#ed8936",
  "subtitle": "Dyspepsia, colorectal cancer and FIT, IBS, IBD, coeliac disease, liver tests and MASLD, cirrhosis and GI bleeding, gastroenteritis, constipation and anal conditions, specific liver diseases, gallstones, pancreas and diverticular disease, dysphagia and nutrition, children's GI problems, chronic diarrhoea and weight loss, drugs, stomas and post-operative problems",
  "cover_note": "Based on NICE, NICE CKS, BSG, UKHSA, NHS screening programmes and BNF guidance · check current sources before clinical use",
  "art": f'<div style="position:absolute;top:348pt;left:54pt">{_art}</div>',
  "toc_note": "Every topic opens with The basics (a plain-English explainer and key terms), then Recognise, Diagnose, Manage, Prescribe / Refer, a worked example, a one-page summary, ten AKT questions and a readiness guide."}
TOPICS = load_topics(__file__)
