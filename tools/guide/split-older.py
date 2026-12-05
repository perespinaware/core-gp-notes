#!/usr/bin/env python3
"""Splits Core Older People and Palliative Care into the two curriculum guides:
Core Older Adults for the GP AKT, and Core People at the End of Life for the GP AKT (light and dark)."""
import sys, os, json, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import front
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SRC, SRCD, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
cats = json.loads(subprocess.run(["node", "-e", "global.window={};eval(require('fs').readFileSync('%s/lessons.js','utf8')+';global.C=CATS');console.log(JSON.stringify(C.find(c=>c.id=='older').lessons))" % ROOT], capture_output=True, text=True).stdout)
L = {l[2]: l for l in cats}
def topic(i, f):  # i = original topic number (1-18); each topic is 8 pages from page 4
    l = L[f]; return {"title": l[0], "meta": l[1], "stars": l[3], "pages": (4 + (i - 1) * 8, 11 + (i - 1) * 8), "file": f}
ICON = {"walker": (88.5, 384.4, 182.0, 477.8), "brain": (251.0, 384.4, 344.5, 477.8), "pill": (413.5, 384.4, 507.0, 477.8),
        "candle": (88.5, 541.8, 182.0, 635.2), "heart": (251.0, 541.8, 344.5, 635.2), "scales": (413.5, 541.8, 507.0, 635.2)}
ROW = [(88.5, 384.4, 182.0, 477.8), (251.0, 384.4, 344.5, 477.8), (413.5, 384.4, 507.0, 477.8)]
NOTE = "Based on NICE, UKHSA Green Book, MHRA, DHSC, GMC, Mental Capacity Act and Care Act guidance · law and guidance change: check current sources"
older = {"full_title": "Core Older Adults for the GP AKT", "cover_title": ("Core", "Older Adults", "for the GP AKT"), "accent": "#f6ad55",
  "subtitle": "Frailty, falls, dementia, delirium, continence, medicines, results, vaccines, capacity and safeguarding in later life", "cover_note": NOTE,
  "topics": [topic(1, "frailty-cga.html"), topic(2, "falls-syncope.html"), topic(3, "dementia.html"), topic(4, "delirium.html"), topic(5, "continence.html"),
             topic(11, "polypharmacy-deprescribing.html"), topic(12, "results-older-people.html"), topic(13, "vaccines-older-adults.html"), topic(14, "capacity-lpa-dols.html"), topic(18, "adult-safeguarding.html")],
  "alt_html": "<b>Topics 6–10</b> (medicines review, results, vaccines, capacity and safeguarding) are not single conditions, so they use four steps of their own: <b>The idea · The detail · In practice · Traps and AKT facts</b>, then the same ten questions and readiness guide.",
  "toc_note": "Topics 1–5 follow Recognise, Diagnose, Manage, Prescribe / Refer; topics 6–10 follow The idea, The detail, In practice, Traps and AKT facts. Every topic ends with ten AKT questions.",
  "icons": [(ICON["walker"], ROW[0]), (ICON["brain"], ROW[1]), (ICON["pill"], ROW[2])]}
eol = {"full_title": "Core People at the End of Life for the GP AKT", "cover_title": ("Core People", "at the End of Life", "for the GP AKT"), "accent": "#4fd1c5",
  "subtitle": "Pain and symptom control, palliative emergencies, the last days of life, non-cancer conditions, ethics, advance care planning and care after death", "cover_note": NOTE,
  "topics": [topic(6, "palliative-pain.html"), topic(7, "symptom-control.html"), topic(8, "palliative-emergencies.html"), topic(9, "last-days-of-life.html"), topic(10, "non-cancer-palliative.html"),
             topic(15, "end-of-life-ethics.html"), topic(16, "advance-care-planning.html"), topic(17, "death-certification.html")],
  "alt_html": "<b>Topics 6–8</b> (ethics, advance care planning, and care after death) are not single conditions, so they use four steps of their own: <b>The idea · The detail · In practice · Traps and AKT facts</b>, then the same ten questions and readiness guide.",
  "toc_note": "Topics 1–5 follow Recognise, Diagnose, Manage, Prescribe / Refer; topics 6–8 follow The idea, The detail, In practice, Traps and AKT facts. Every topic ends with ten AKT questions.",
  "icons": [(ICON["candle"], ROW[0]), (ICON["heart"], ROW[1]), (ICON["scales"], ROW[2])]}
os.makedirs(OUT, exist_ok=True)
for g, name in ((older, "Core_Older_Adults_for_the_GP_AKT"), (eol, "Core_People_at_the_End_of_Life_for_the_GP_AKT")):
    for theme, src, suf in (("light", SRC, ""), ("dark", SRCD, "_Dark")):
        n = front.assemble(g, src, theme, os.path.join(OUT, name + suf + ".pdf"))
        print(name + suf, n, "pages")
json.dump({"older": [t["file"] for t in older["topics"]], "endoflife": [t["file"] for t in eol["topics"]]}, open(os.path.join(OUT, "split.json"), "w"))
