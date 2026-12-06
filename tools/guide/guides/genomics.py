"""Core Genomic Medicine for the GP AKT"""
import os
from kit import *
ID, NAME, FILE = "genomics", "Genomic Medicine", "Core_Genomic_Medicine_for_the_GP_AKT"
_art = open(os.path.join(os.path.dirname(os.path.dirname(__file__)), "art", "genomics.svg")).read()
GUIDE = {"full_title": "Core Genomic Medicine for the GP AKT", "cover_title": ("Core Genomic", "Medicine", "for the GP AKT"), "accent": "#4fd1c5",
  "subtitle": "Inheritance and the family history, familial cancer and FH, pharmacogenomics, chromosomal disorders, single-gene conditions, and genomic tests, screening and new developments",
  "cover_note": "Based on NICE, NHS Genomic Medicine Service, National Genomic Test Directory, UK NSC, MHRA and BNF guidance · check current sources before clinical use",
  "art": f'<div style="position:absolute;top:348pt;left:54pt">{_art}</div>',
  "toc_note": "Every topic opens with The basics (a plain-English explainer and key terms), then Recognise, Diagnose, Manage, Prescribe / Refer, a worked example, a one-page summary, ten AKT questions and a readiness guide."}
TOPICS = load_topics(__file__)
