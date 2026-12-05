#!/usr/bin/env python3
"""Road to GP · publishes a built guide to the site.
  python3 tools/guide/publish.py <id> <colour> [--after <cat id>]
Builds the lessons, adds or updates the category in lessons.js, domains.js and akt/case.html,
and creates <id>/index.html from the End of Life category page. The shelf icon img/areas/<id>.svg is hand-drawn."""
import sys, os, json, re, subprocess
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, HERE); os.chdir(ROOT)
import build
gid, colour = sys.argv[1], sys.argv[2]
after = sys.argv[sys.argv.index("--after") + 1] if "--after" in sys.argv else "endoflife"
g = build.load(gid)
ls = build.build_lessons(g)
s = open("lessons.js").read()
entry = f' {{id:"{gid}",name:"{g.NAME}",c:"{colour}",src:"{g.GUIDE["full_title"]}",lessons:[\n  ' + ",".join(json.dumps(l, ensure_ascii=False) for l in ls) + "]},\n"
m = re.search(r' \{id:"' + gid + r'".*?\]\},\n', s, re.S)
if m: s = s[:m.start()] + entry + s[m.end():]
else:
    a = re.search(r' \{id:"' + after + r'".*?\]\},\n', s, re.S)
    s = s[:a.end()] + entry + s[a.end():]
open("lessons.js", "w").write(s)
d = open("domains.js").read()
if f"{gid}:" not in d: d = d.replace('allergy:"clin"};', f'allergy:"clin",{gid}:"clin"}};', 1); open("domains.js", "w").write(d)
a = open("akt/case.html").read()
if f'{gid}:"' not in a: a = a.replace('endoflife:"People at the End of Life"', f'endoflife:"People at the End of Life",{gid}:"{g.NAME}"', 1); open("akt/case.html", "w").write(a)
os.makedirs(gid, exist_ok=True)
t = open("endoflife/index.html").read().replace("People at the End of Life", g.NAME).replace("endoflife", gid)
open(f"{gid}/index.html", "w").write(t)

# PDFs on the site: copy light and dark from /tmp/guides and register in PDFS
import shutil
src = f"/tmp/guides/{g.FILE}.pdf"
if os.path.exists(src):
    import pymupdf
    pages = pymupdf.open(src).page_count
    os.makedirs("guides", exist_ok=True)
    for suf in ("", "_Dark"):
        f = f"/tmp/guides/{g.FILE}{suf}.pdf"
        if os.path.exists(f): shutil.copy(f, f"guides/{g.FILE}{suf}.pdf")
    js = open("lessons.js").read()
    m = re.search(r"const PDFS=\{(.*?)\};", js)
    entries = dict(re.findall(r'(\w+):(\[[^\]]*\])', m.group(1)))
    entries[gid] = json.dumps([g.FILE + ".pdf", pages])
    js = js[:m.start()] + "const PDFS={" + ",".join(f"{k}:{v}" for k, v in entries.items()) + "};" + js[m.end():]
    open("lessons.js", "w").write(js)
    print("PDF on site:", g.FILE, pages, "pages")
print(len(ls), "lessons published to", gid)
