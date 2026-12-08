"""Core Children and Young People for the GP AKT · Volume 1 (rebuild agreed 8 Dec 2026; plan: children-plan.md)"""
import os
from kit import *
ID, NAME, FILE = "children-v1", "Children and Young People · Volume 1", "Core_Children_and_Young_People_Vol1_for_the_GP_AKT"
_art = open(os.path.join(os.path.dirname(os.path.dirname(__file__)), "art", "children.svg")).read()
GUIDE = {"full_title": "Core Children and Young People for the GP AKT · Volume 1", "cover_title": ("Core Children", "and Young People", "Volume 1"), "accent": "#ffb86b",
  "subtitle": "The normal child, screening, the acutely unwell child and the newborn",
  "cover_note": "Based on NICE, NICE CKS, RCPCH, UKHSA, Resuscitation Council UK, GMC and BNF for Children guidance · personal educational resource · check current sources before clinical use",
  "art": f'<div style="position:absolute;top:348pt;left:54pt">{_art}</div>',
  "toc_note": "Clinical topics run Basics, Recognise, Diagnose, Manage, Prescribe / Refer; programme and law topics run Basics, The rules, Spot it, Act, Involve and record. Every topic ends with a worked case, a one-page summary and ten AKT questions, each with its learning point."}
TOPICS = load_topics(__file__)
