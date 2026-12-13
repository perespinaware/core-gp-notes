"""Core Metabolic and Endocrine for the GP AKT · Volume 3 (rebuild agreed 12 Dec 2026; plan: endocrine-plan.md)"""
import os
from kit import *
ID, NAME, FILE = "endocrine-v3", "Metabolic and Endocrine · Volume 3", "Core_Metabolic_and_Endocrine_Vol3_for_the_GP_AKT"
_art = open(os.path.join(os.path.dirname(os.path.dirname(__file__)), "art", "endocrine.svg")).read()
GUIDE = {"full_title": "Core Metabolic and Endocrine for the GP AKT · Volume 3", "cover_title": ("Core Metabolic", "and Endocrine", "Volume 3"), "accent": "#ecc94b",
  "subtitle": "Results, metabolism, weight and hormones",
  "cover_note": "Based on NICE, NICE CKS, MHRA, DVLA, Society for Endocrinology, Diabetes UK and BNF guidance · personal educational resource · check current sources before clinical use",
  "art": f'<div style="position:absolute;top:348pt;left:54pt">{_art}</div>',
  "toc_note": "Clinical topics run Basics, Recognise, Diagnose, Manage, Prescribe / Refer; programme and law topics run Basics, The rules, Spot it, Act, Involve and record. Every topic ends with a worked case, a one-page summary and ten AKT questions, each with its learning point."}
_SECS = [(1, 2, "A · Diagnosing and preventing diabetes"), (3, 6, "B · Treating type 2 diabetes"), (7, 10, "C · Type 1 diabetes and emergencies"),
  (11, 16, "D · Complications, driving and special situations"), (17, 21, "E · Thyroid"), (22, 27, "F · Adrenal and pituitary"),
  (28, 31, "G · Calcium and bone"), (32, 37, "H · Electrolytes and results"), (38, 41, "I · Liver, lipids and urate"),
  (42, 43, "J · Weight"), (44, 48, "K · Hormones, iron and rare conditions")]
def _catalogue():
    import re as _re
    plan = open(os.path.join(os.path.dirname(os.path.dirname(__file__)), "endocrine-plan.md")).read()
    out = []
    for no, title, st, vol in _re.findall(r"^\| (\d+) \| (.+?) \| (★+) \| (\d) \|", plan, _re.M):
        no = int(no); sec = next(n for a, b, n in _SECS if a <= no <= b)
        out.append((no, title, len(st), int(vol), sec))
    return out
GUIDE["catalogue"] = _catalogue()
GUIDE["alt_html"] = "Programme and law topics (driving, interpreting results) follow the same shape with their own five steps: <b>Basics, The rules, Spot it, Act, Involve and record</b>."
TOPICS = load_topics(__file__)
