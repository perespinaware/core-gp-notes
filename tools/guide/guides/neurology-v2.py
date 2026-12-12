"""Core Neurology for the GP AKT · Volume 2 (rebuild agreed 12 Dec 2026; plan: neurology-plan.md)"""
import os
from kit import *
ID, NAME, FILE = "neurology-v2", "Neurology · Volume 2", "Core_Neurology_Vol2_for_the_GP_AKT"
_art = open(os.path.join(os.path.dirname(os.path.dirname(__file__)), "art", "neurology.svg")).read()
GUIDE = {"full_title": "Core Neurology for the GP AKT · Volume 2", "cover_title": ("Core", "Neurology", "Volume 2"), "accent": "#9f7aea",
  "subtitle": "Seizures, movement, multiple sclerosis and muscle",
  "cover_note": "Based on NICE, NICE CKS, MHRA, DVLA, ABN, BSR and BNF guidance · personal educational resource · check current sources before clinical use",
  "art": f'<div style="position:absolute;top:348pt;left:54pt">{_art}</div>',
  "toc_note": "Clinical topics run Basics, Recognise, Diagnose, Manage, Prescribe / Refer; programme and law topics run Basics, The rules, Spot it, Act, Involve and record. Every topic ends with a worked case, a one-page summary and ten AKT questions, each with its learning point."}
_SECS = [(1, 2, "A · Assessment"), (3, 11, "B · Headache and facial pain"), (12, 20, "C · Stroke and neurological emergencies"),
  (21, 24, "D · Seizures and epilepsy"), (25, 29, "E · Movement and balance"), (30, 33, "F · Multiple sclerosis, MND and muscle"),
  (34, 38, "G · Cranial and peripheral nerves"), (39, 39, "H · Dizziness"), (40, 42, "I · Memory and cognition"),
  (43, 45, "J · Functional, fatigue and sleep"), (46, 49, "K · Driving, long-term care and services")]
def _catalogue():
    import re as _re
    plan = open(os.path.join(os.path.dirname(os.path.dirname(__file__)), "neurology-plan.md")).read()
    out = []
    for no, title, st, vol in _re.findall(r"^\| (\d+) \| (.+?) \| (★+) \| (\d) \|", plan, _re.M):
        no = int(no); sec = next(n for a, b, n in _SECS if a <= no <= b)
        out.append((no, title, len(st), int(vol), sec))
    return out
GUIDE["catalogue"] = _catalogue()
GUIDE["alt_html"] = "Programme and law topics (driving, referrals and investigations) follow the same shape with their own five steps: <b>Basics, The rules, Spot it, Act, Involve and record</b>."
TOPICS = load_topics(__file__)
