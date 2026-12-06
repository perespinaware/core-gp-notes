"""Core Mental Health for the GP AKT"""
import os
from kit import *
ID, NAME, FILE = "mentalhealth", "Mental Health", "Core_Mental_Health_for_the_GP_AKT"
_art = open(os.path.join(os.path.dirname(os.path.dirname(__file__)), "art", "mentalhealth.svg")).read().replace('width="487pt" height="170pt"', 'width="487pt" height="150pt"')
GUIDE = {"full_title": "Core Mental Health for the GP AKT", "cover_title": ("Core", "Mental Health", "for the GP AKT"), "accent": "#b794f4",
  "subtitle": "Depression and antidepressants, self-harm, anxiety, OCD and PTSD, bipolar disorder, psychosis, eating disorders, perinatal, personality disorders, insomnia, the Mental Health Act, young people, persistent physical symptoms, grief and work, assessment and therapies, and abuse and safeguarding",
  "cover_note": "Based on NICE, NICE CKS, BNF, MHRA and Mental Health Act 1983 Code of Practice guidance · check current sources before clinical use",
  "art": f'<div style="position:absolute;top:348pt;left:54pt">{_art}</div>',
  "toc_note": "Every topic opens with The basics (a plain-English explainer and key terms), then Recognise, Diagnose, Manage, Prescribe / Refer, a worked example, a one-page summary, ten AKT questions and a readiness guide. For registers, annual reviews, QOF 2026/27 targets and multimorbidity, see Core Long-Term Conditions and Cancer."}

TOPICS = load_topics(__file__)
