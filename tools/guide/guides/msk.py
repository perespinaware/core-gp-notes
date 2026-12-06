"""Core Musculoskeletal for the GP AKT"""
import os
from kit import *
ID, NAME, FILE = "msk", "Musculoskeletal", "Core_Musculoskeletal_for_the_GP_AKT"
_art = open(os.path.join(os.path.dirname(os.path.dirname(__file__)), "art", "msk.svg")).read()
GUIDE = {"full_title": "Core Musculoskeletal for the GP AKT", "cover_title": ("Core", "Musculoskeletal", "for the GP AKT"), "accent": "#f6e05e",
  "subtitle": "Low back pain, osteoarthritis, rheumatoid arthritis, gout, osteoporosis, PMR, spondyloarthritis and connective tissue disease, regional problems, chronic pain, children's MSK, vasculitis and bone disease, neck, spine and sports injuries, bone and joint infection and tumours, investigations, injections and muscle disease",
  "cover_note": "Based on NICE, NICE CKS, BSR, NOGG, BNF and shared-care guidance · check current sources before clinical use",
  "art": f'<div style="position:absolute;top:348pt;left:54pt">{_art}</div>',
  "toc_note": "Every topic opens with The basics (a plain-English explainer and key terms), then Recognise, Diagnose, Manage, Prescribe / Refer, a worked example, a one-page summary, ten AKT questions and a readiness guide. For registers, annual reviews, QOF 2026/27 targets and multimorbidity, see Core Long-Term Conditions and Cancer."}
TOPICS = load_topics(__file__)
