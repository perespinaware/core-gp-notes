"""Core Children and Young People for the GP AKT (new format; hand-made walkthroughs kept)"""
import os
from kit import *
ID, NAME, FILE = "children", "Children and Young People", "Core_Children_and_Young_People_for_the_GP_AKT"
KEEP_WALK = True
_art = open(os.path.join(os.path.dirname(os.path.dirname(__file__)), "art", "children.svg")).read()
GUIDE = {"full_title": "Core Children and Young People for the GP AKT", "cover_title": ("Core Children", "and Young People", "for the GP AKT"), "accent": "#ffb86b",
  "subtitle": "The feverish child, meningitis, seizures, respiratory illness, ENT, UTI, the newborn, feeding, growth, development, the limping child, gut problems, rashes, allergy, diabetes, cancer, genital problems, young people, mental health, immunisation and safeguarding",
  "cover_note": "Based on NICE, NICE CKS, RCPCH, UKHSA, Resuscitation Council UK, GMC and BNF for Children guidance · check current sources before clinical use",
  "art": f'<div style="position:absolute;top:348pt;left:54pt">{_art}</div>',
  "toc_note": "Every topic opens with The basics (a plain-English explainer and key terms), then Recognise, Diagnose, Manage, Prescribe / Refer, a worked example, a one-page summary, ten AKT questions and a readiness guide."}
TOPICS = load_topics(__file__)
