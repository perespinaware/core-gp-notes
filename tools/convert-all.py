#!/usr/bin/env python3
"""Road to GP · converts every lesson of the newer-layout guides into a full lesson (see pdf2lesson.py).
  python3 tools/convert-all.py <pdf folder> [category ...]
The narrated version of each lesson is kept as <name>-walkthrough.html."""
import sys, os, re, json, subprocess, difflib
import pymupdf
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pdf2lesson as P

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
PDFDIR = sys.argv[1]
ONLY = set(sys.argv[2:])
GUIDES = {
 "cardiology": ("Core_Cardiology_for_the_GP_AKT.pdf", "Core Cardiology"),
 "dermatology": ("Core_Dermatology_for_the_GP_AKT.pdf", "Core Dermatology"),
 "children": ("Core_Children_and_Young_People_for_the_GP_AKT.pdf", "Core Children and Young People"),
 "longterm": ("Core_Long_Term_Conditions_and_Cancer_for_the_GP_AKT.pdf", "Core Long-Term Conditions and Cancer"),
 "older": ("Core_Older_Adults_for_the_GP_AKT.pdf", "Core Older Adults"),
 "endoflife": ("Core_People_at_the_End_of_Life_for_the_GP_AKT.pdf", "Core People at the End of Life"),
 "allergy": ("Core_Allergy_and_Clinical_Immunology_for_the_GP_AKT.pdf", "Core Allergy and Clinical Immunology"),
 "prescribing": ("Core_Prescribing_and_Medicines_Safety_for_the_GP_AKT.pdf", "Core Prescribing and Medicines Safety"),
 "calculations": ("Core_Calculations_for_the_GP_AKT.pdf", "Core Calculations"),
 "consulting": ("Core_Consulting_in_General_Practice.pdf", "Core Consulting in General Practice"),
 "equality": ("Core_Equality_Diversity_and_Inclusion_for_General_Practice.pdf", "Core Equality, Diversity and Inclusion"),
 "evidence": ("Core_Evidence_and_Learning_for_General_Practice.pdf", "Core Evidence and Learning"),
 "quality": ("Core_Quality_and_Safety_for_General_Practice.pdf", "Core Quality and Safety"),
 "leadership": ("Core_Leadership_and_Management_for_General_Practice.pdf", "Core Leadership and Management"),
 "population": ("Core_Population_and_Planetary_Health_for_General_Practice.pdf", "Core Population and Planetary Health"),
 "statistics": ("Core_Statistics_for_the_GP_AKT.pdf", "Core Statistics"),
 "admin": ("Core_Admin_and_Management_for_the_GP_AKT.pdf", "Core Admin and Management"),
}
cats = json.loads(subprocess.run(["node", "-e", "global.window={};eval(require('fs').readFileSync('lessons.js','utf8')+';global.C=CATS');console.log(JSON.stringify(C.map(c=>({id:c.id,name:c.name||c.title||c.id,lessons:c.lessons}))))"], capture_output=True, text=True, check=True).stdout)

def topics(pdf):
    d = pymupdf.open(pdf); out = []
    for i in range(2, d.page_count):
        t = d[i].get_text()
        if "The AKT angle" in t[:900]:
            lines = [x.strip() for x in t.split("\n") if x.strip()]
            title = " ".join(lines[:3])
            out.append([i + 1, None, title])
        elif re.search(r"\nTOPIC \d+\n", t[:400]):
            m = re.search(r"\nTOPIC \d+\n(.+?)\n", t)
            out.append([i + 1, None, m.group(1).strip()])
    for k, tp in enumerate(out):
        end = d.page_count
        for j in range(tp[0], d.page_count):
            if re.sub(r"\s", "", d[j].get_text().lstrip().split("\n", 1)[0]) == "READINESS": end = j + 1; break
            if k + 1 < len(out) and j + 1 >= out[k + 1][0]: end = j; break
        tp[1] = end
    return out

def sim(a, b):
    a, b = re.sub(r"[^a-z0-9 ]", " ", a.lower()), re.sub(r"[^a-z0-9 ]", " ", b.lower())
    return max(difflib.SequenceMatcher(None, a[:len(b) + 25], b).ratio(), 1.0 if b in a else 0)

report = []
TOPICS = {}
for c in cats:
    if c["id"] not in GUIDES or (ONLY and c["id"] not in ONLY): continue
    pdf, gname = GUIDES[c["id"]]; pdf = os.path.join(PDFDIR, pdf)
    tps = topics(pdf)
    for li, l in enumerate(c["lessons"]):
        name, _, fn = l[0], l[1], l[2]
        if not fn: continue
        path = f"{c['id']}/{fn}"
        src = open(path, encoding="utf-8").read() if os.path.exists(path) else ""
        if "/lesson/full.js" in src and "convert-all" not in src: report.append((path, "skip: hand-built full lesson")); continue
        # pick the topic: same position if the title matches, else the best title match
        cand = tps[li] if li < len(tps) and sim(tps[li][2], name) > 0.55 else max(tps, key=lambda t: sim(t[2], name))
        tpdf = pdf
        if sim(cand[2], name) < 0.8:   # not in its own guide: look through the others
            for g2 in GUIDES.values():
                p2 = os.path.join(PDFDIR, g2[0])
                if p2 not in TOPICS: TOPICS[p2] = topics(p2)
                for t2 in TOPICS[p2]:
                    if sim(t2[2], name) > sim(cand[2], name) + 0.05: cand, tpdf = t2, p2
        if sim(cand[2], name) < 0.45: report.append((path, f"NO MATCH (best: {cand[2][:60]})")); continue
        walk = path.replace(".html", "-walkthrough.html")
        if not os.path.exists(walk):
            if "/lesson/full.js" in src: report.append((path, "no walkthrough")); continue
            subprocess.run(["git", "mv", path, walk], check=True)
            w = open(walk, encoding="utf-8").read()
            w = w.replace('<p class="sub">', f'<p class="sub"><a href="{fn}" style="font-weight:700">← Full lesson</a> · ', 1)
            open(walk, "w", encoding="utf-8").write(w)
        try:
            P.ART.update(dir=os.path.join(c["id"], "img"), prefix=fn[:-5], n=0)
            import glob as _g
            for old in _g.glob(os.path.join(c["id"], "img", fn[:-5] + "-*.png")): os.remove(old)
            info = P.convert(tpdf, cand[0], cand[1], c["id"], fn, walk)
            html_ = P.build(info, c["id"], c["name"], name, fn, walk, gname).replace("<html lang=\"en-GB\">", "<html lang=\"en-GB\"><!-- built by tools/convert-all.py -->", 1)
            open(path, "w", encoding="utf-8").write(html_)
            empty = [s["t"] for s in info["steps"] if not "".join(s["html"]).strip()]
            report.append((path, f"{os.path.basename(tpdf)[:14]} pages {cand[0]}-{cand[1]} · steps {[s['n'] for s in info['steps']]} · qs {len(info['qs'])} · themes {len(info['themes'])} · bands {len(info['bands'])}{' · EMPTY ' + str(empty) if empty else ''}"))
        except Exception as e:
            report.append((path, "ERROR " + repr(e)[:200]))
for r in report: print(r[0], "|", r[1])
