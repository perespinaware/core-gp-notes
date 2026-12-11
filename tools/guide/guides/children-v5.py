"""Core Children and Young People for the GP AKT · Volume 5 (rebuild agreed 8 Dec 2026; plan: children-plan.md)"""
import os
from kit import *
ID, NAME, FILE = "children-v5", "Children and Young People · Volume 5", "Core_Children_and_Young_People_Vol5_for_the_GP_AKT"
_art = open(os.path.join(os.path.dirname(os.path.dirname(__file__)), "art", "children.svg")).read()
GUIDE = {"full_title": "Core Children and Young People for the GP AKT · Volume 5", "cover_title": ("Core Children", "and Young People", "Volume 5"), "accent": "#ffb86b",
  "subtitle": "Bones and joints, skin, hormones, blood and cancer, chromosomes, heart and eyes",
  "cover_note": "Based on NICE, NICE CKS, RCPCH, UKHSA, Resuscitation Council UK, GMC and BNF for Children guidance · personal educational resource · check current sources before clinical use",
  "art": f'<div style="position:absolute;top:348pt;left:54pt">{_art}</div>',
  "toc_note": "Clinical topics run Basics, Recognise, Diagnose, Manage, Prescribe / Refer; programme and law topics run Basics, The rules, Spot it, Act, Involve and record. Every topic ends with a worked case, a one-page summary and ten AKT questions, each with its learning point."}
_SECS = [(1, 11, "A · The normal child and screening"), (12, 19, "B · The acutely unwell child"), (20, 30, "C · Infections and rashes"),
  (31, 39, "D · Respiratory"), (40, 54, "E · Gut"), (55, 58, "F · Newborn"), (59, 65, "G · Neurology"), (66, 70, "H · Neurodevelopment, learning and behaviour"),
  (71, 75, "I · Mental health"), (76, 85, "J · Kidney, urology and genitals"), (86, 94, "K · Muscles, bones and joints"), (95, 97, "L · Skin"),
  (98, 100, "M · Hormones"), (101, 104, "N · Blood and cancer"), (105, 109, "O · Chromosomal, congenital, heart and eyes"),
  (110, 121, "P · Safeguarding, young people and services"), (122, 124, "Q · Minor topics")]
def _catalogue():
    import re as _re
    plan = open(os.path.join(os.path.dirname(os.path.dirname(__file__)), "children-plan.md")).read()
    out = []
    for no, title, st, vol in _re.findall(r"^\| (\d+) \| (.+?) \| (★+) \| (\d) \|", plan, _re.M):
        no = int(no); sec = next(n for a, b, n in _SECS if a <= no <= b)
        out.append((no, title, len(st), int(vol), sec))
    return out
GUIDE["catalogue"] = _catalogue()
GUIDE["alt_html"] = "Programme and law topics (screening, immunisation, basic life support, safeguarding, consent) follow the same shape with their own five steps: <b>Basics, The rules, Spot it, Act, Involve and record</b>."
TOPICS = load_topics(__file__)
