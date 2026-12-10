#!/usr/bin/env python3
"""Road to GP · publishes one volume of a multi-volume guide into an existing site category.
  python3 tools/guide/publish_volume.py <volume guide id> <category id> <superseded lesson files, comma-separated>
Example: python3 tools/guide/publish_volume.py children-v1 children feverish-child.html,newborn-check.html

- builds the volume's lessons into <category>/ (same shelf as before, so progress and links stay in one place)
- rewrites the category's lesson list in lessons.js: every built volume's lessons in topic-number order, then any older
  lessons not yet superseded by a volume (the previous guide still covers those topics until their volume is built)
- copies the volume PDFs into guides/ and lists every PDF for the category in PDFS as [[file, pages, label], ...]
Agreed with Peres, 8 December 2026 (Children and Young People rebuilt in six volumes)."""
import sys, os, json, re, shutil, glob
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, HERE); os.chdir(ROOT)
import build, pymupdf

vid, cat, sup = sys.argv[1], sys.argv[2], [x for x in (sys.argv[3] if len(sys.argv) > 3 else "").split(",") if x]
g = build.load(vid)
vol = int(re.search(r"v(\d+)$", vid).group(1))
g.ID = cat                                    # lessons live on the category's shelf
ls = build.build_lessons(g)                   # [[title, meta, file, stars], ...]
nos = {T.slug + ".html": T.no for T in g.TOPICS}

js = open("lessons.js").read()
m = re.search(r' \{id:"' + cat + r'",(.*?)lessons:\[\n(.*?)\]\},\n', js, re.S)
head, body = m.group(1), m.group(2)
old = json.loads("[" + body.strip().rstrip(",") + "]")
# remember which lessons came from volumes (and their numbers) in a sidecar file, so later volumes can merge
side = os.path.join(HERE, "guides", f"{cat}-volumes.json")
vols = json.load(open(side)) if os.path.exists(side) else {"superseded": [], "lessons": {}}
vols["superseded"] = sorted(set(vols["superseded"]) | set(sup))
for l in ls: vols["lessons"][l[2]] = [nos[l[2]], vol] + l
json.dump(vols, open(side, "w"), ensure_ascii=False, indent=1)
volfiles = set(vols["lessons"])
new_list = [v[2:] for v in sorted(vols["lessons"].values(), key=lambda v: v[0])]
keep_old = [l for l in old if l[2] not in volfiles and l[2] not in vols["superseded"]]
entries = new_list + keep_old
head = re.sub(r'src:"[^"]*"', 'src:"Core Children and Young People for the GP AKT (rebuilt in volumes; older topics from the previous guide until their volume is published)"', head)
block = f' {{id:"{cat}",{head}lessons:[\n  ' + ",".join(json.dumps(l, ensure_ascii=False) for l in entries) + "]},\n"
js = js[:m.start()] + block + js[m.end():]

# PDFs: copy the volume, list every PDF for the category
for suf in ("", "_Dark"):
    f = f"/tmp/guides/{g.FILE}{suf}.pdf"
    if os.path.exists(f): shutil.copy(f, f"guides/{g.FILE}{suf}.pdf")
pm = re.search(r"const PDFS=\{(.*?)\};", js)
entries_pdf = dict(re.findall(r'(\w+):(\[\[.*?\]\]|\[[^\[\]]*\])', pm.group(1)))
cur = json.loads(entries_pdf.get(cat, "[]"))
if cur and not isinstance(cur[0], list): cur = [cur + ["Previous guide (topics not yet rebuilt)"]]
cur = [p for p in cur if p[0] != g.FILE + ".pdf"]
pages = pymupdf.open(f"guides/{g.FILE}.pdf").page_count
cur.insert(sum(1 for p in cur if "Vol" in p[0]), [g.FILE + ".pdf", pages, f"Volume {vol}"])
entries_pdf[cat] = json.dumps(cur, ensure_ascii=False)
js = js[:pm.start()] + "const PDFS={" + ",".join(f"{k}:{v}" for k, v in entries_pdf.items()) + "};" + js[pm.end():]
open("lessons.js", "w").write(js)
print(f"{len(ls)} volume lessons; {len(keep_old)} older lessons kept; PDFs for {cat}: {[p[2] for p in cur]}")
