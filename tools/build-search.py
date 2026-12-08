#!/usr/bin/env python3
"""Road to GP · builds search-index.json for the site-wide search (search.js).
Run from the repo root after changing content:  python3 tools/build-search.py
Indexes: every HTML page (visible text, plus the slide/quiz text held in each page's script),
full lessons step by step, SCA clinic cases, AKT cases, the symptom library, and the two PDF guides page by page.
Your own data (My cases, calendar, My bank) is searched live on your device, not stored here."""
import json, os, re, html, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
SKIP_DIRS = {".git", "prototype", "tools", "node_modules"}
SKIP_FILES = {"sync/index.html"}
CAT_NAMES = {}

def clean(s):
    s = re.sub(r"<(script|style)[^>]*>.*?</\1>", " ", s, flags=re.S | re.I)
    s = re.sub(r"<br\s*/?>|</(p|li|tr|h\d|div|td|th)>", " . ", s, flags=re.I)
    s = re.sub(r"<[^>]+>", " ", s)
    s = html.unescape(s)
    s = re.sub(r"\s*\.\s*(\.\s*)+", ". ", s)
    return re.sub(r"\s+", " ", s).strip(" .")

def js_strings(src):
    """Text held in scripts: slide HTML, narration, quiz questions. Long string literals with spaces."""
    out = []
    for m in re.finditer(r'"((?:[^"\\\n]|\\.){12,})"|`((?:[^`\\]|\\.){12,})`', src):
        s = m.group(1) or m.group(2) or ""
        if " " not in s or re.search(r"function|=>|\bconst\b|getElementById|querySelector|\$\{[^}]{30,}", s):
            if not m.group(1): continue
        try: s = json.loads('"' + s.replace('\n', ' ') + '"') if m.group(1) else s
        except Exception: s = s.replace('\\"', '"').replace("\\/", "/")
        s = re.sub(r"\$\{[^}]*\}", " ", s)
        t = clean(s)
        if len(t) > 10 and re.search(r"[a-z]{3,} [a-z]{2,}", t, re.I) and not re.search(r"[{};]\s*[a-z]+\(|var\(--|px;|rgba\(", t):
            out.append(t)
    seen, res = set(), []
    for t in out:
        if t not in seen: seen.add(t); res.append(t)
    return " · ".join(res)

def title_of(src, path):
    m = re.search(r"<title>(.*?)</title>", src, re.S)
    t = html.unescape(m.group(1)).strip() if m else path
    return re.sub(r"\s*·\s*Road to GP\s*$", "", t)

def section_of(path):
    top = path.split("/")[0] if "/" in path else ""
    return CAT_NAMES.get(top, top.replace("-", " ").title() if top else "Home")

def node(js):
    return json.loads(subprocess.run(["node", "-e", js], capture_output=True, text=True, check=True).stdout)

entries = []
def add(u, t, c, x, k, s=""):
    x = re.sub(r"\s+", " ", x).strip()
    if c and t.endswith(" · " + c): t = t[:-len(" · " + c)]
    if t or x: entries.append({"u": u, "t": t, "c": c, "k": k, "s": s, "x": x[:24000]})

# category names and lesson list
cats = node("global.window={};eval(require('fs').readFileSync('lessons.js','utf8')+';global.C=CATS');console.log(JSON.stringify(C.map(c=>({id:c.id,name:c.name||c.title||c.id,lessons:c.lessons}))))")
for c in cats: CAT_NAMES[c["id"]] = c["name"]
lesson_files = {f"{c['id']}/{l[2]}" for c in cats for l in c["lessons"] if l[2]}

# HTML pages
for dp, dns, fns in os.walk("."):
    dns[:] = [d for d in dns if d not in SKIP_DIRS]
    for fn in fns:
        if not fn.endswith(".html"): continue
        path = os.path.normpath(os.path.join(dp, fn)).replace("\\", "/")
        if path in SKIP_FILES: continue
        src = open(path, encoding="utf-8").read()
        url = "/" + (path[:-10] if path.endswith("index.html") else path)
        t, c = title_of(src, path), section_of(path)
        if path.endswith("-walkthrough.html"): continue   # same content as the full lesson
        kind = "lesson" if path in lesson_files else "page"
        if kind == "walk": t = t + " (narrated walkthrough)"
        if 'class="step"' in src and "/lesson/full.js" in src:
            # full lesson: one entry per step, linking straight to it
            radar = 1 if re.search(r"\bradar:\[", src) else 0
            if radar:
                rm = re.search(r"radarHead:\"(.*?)\",angle:\"(.*?)\",\s*radar:(\[.*?\]),\s*\n?(?:bands|qs)", src, re.S)
                rx = clean(" ".join(re.findall(r't:"(.*?)",d:"(.*?)"', src) and [a + ". " + b for a, b in re.findall(r't:"(.*?)",d:"(.*?)"', src)]))
                add(url + "#s1", t, c, (rm.group(1) + ". " if rm else "") + clean(rm.group(2) if rm else "") + " " + rx, "lesson", "Exam radar")
            body = src[src.find('<main id="stage">'):]
            for i, m in enumerate(re.finditer(r'<section class="step"[^>]*data-t="([^"]+)"[^>]*>(.*?)</section>', body, re.S)):
                sx = clean(m.group(2))
                if "id=\"qz\"" in m.group(2): sx += " " + js_strings(src[src.find("qs:["):src.find("]]};")+3])
                add(url + "#s" + str(i + 1 + radar), t, c, sx, "lesson", m.group(1))
            # banner, think prompts
            add(url, t, c, clean(src[src.find("<header"):src.find("</header>")]) + " " + " ".join(re.findall(r'data-(?:case|q)="([^"]+)"', src)), "lesson")
            continue
        vis = clean(src[src.find("<body"):]) if "<body" in src else clean(src)
        scripts = " ".join(re.findall(r"<script(?![^>]*src=)[^>]*>(.*?)</script>", src, re.S))
        vis = re.sub(r"Press play to start\..*?Accessibility settings\.?|◀|▶▶|▶ Play|Speed 0\.9× 1× 1\.15× 1\.3×|Voice Captions only", " ", vis)
        x = vis + " · " + js_strings(scripts)
        add(url, t, c, x, kind)

# SCA clinic cases
sca = node(r"""const fs=require('fs');global.window={};let s=['sca/cases.js','sca/template-cases.js','sca/build.js'].concat(fs.readdirSync('sca').filter(f=>/^cases-g\d+\.js$/.test(f)).map(f=>'sca/'+f)).map(f=>fs.readFileSync(f,'utf8')).join('\n');
s+='\n;global.OUT=Object.entries(SCA_CASES).map(([id,c])=>({id,g:c.g,title:c.title,who:c.who,grp:(SCA_GROUPS[c.g]||{}).name,txt:JSON.stringify([c.why,c.twist,c.src,c.manage,c.pit,(SCA_TPL[id]||{}),c.model])}))';eval(s);console.log(JSON.stringify(OUT))""")
for c in sca:
    txt = re.sub(r'[\[\]{}"]|\\n|\b[a-z]{1,8}:', " ", c["txt"])
    add(f"/sca/clinic.html?g={c['g']}#{c['id']}", c["title"], "SCA clinic · " + (c["grp"] or ""), (c["who"] or "") + " " + txt, "sca")

# AKT cases
try:
    ak = node(r"""global.window={};eval(require('fs').readFileSync('akt/cases.js','utf8')+';global.X=typeof CASES!=="undefined"?CASES:{}');console.log(JSON.stringify(Object.entries(X).map(([id,c])=>({id,title:c.title,topic:c.topic,who:c.who,txt:JSON.stringify(c)}))))""")
    for c in ak:
        add(f"/akt/case.html#{c['id']}", c["title"] or c["topic"], "AKT case · " + (c["topic"] or ""), (c["who"] or "") + " " + clean(re.sub(r'[\[\]{}"]|\\n', " ", c["txt"])), "case")
except Exception as e: print("AKT cases skipped:", e, file=sys.stderr)

# symptom library
try:
    sy = node(r"""eval(require('fs').readFileSync('cases/symptoms.js','utf8')+';global.S=SYMPTOMS');console.log(JSON.stringify(S.map(s=>({id:s.id,name:s.name||s.s||s.id,txt:JSON.stringify(s)}))))""")
    for s in sy:
        add("/cases/#library", "Symptom: " + str(s["name"]), "Symptom library", clean(re.sub(r'[\[\]{}"]|\\n|\b[a-z]{1,6}:', " ", s["txt"])), "symptom")
except Exception as e: print("symptoms skipped:", e, file=sys.stderr)

# presentation library
try:
    pl = node(r"""global.window={};const fs=require('fs');let s=['core','a1','a2','a3','a4','a5','c1'].map(f=>fs.readFileSync('presentations/'+f+'.js','utf8')).join('\n');eval(s+';global.P=PL;global.A=Object.fromEntries(PL_AREAS)');console.log(JSON.stringify(P.map(p=>({id:p[0],n:p[1],a:A[p[2]],x:p[3].join('. ')+'. '+p[4].map(d=>[d[0],d[2],d[3],d[4],d[5],d[6]].join('. ')).join(' · ')}))))""")
    for p in pl:
        add("/presentations/#" + p["id"], p["n"], "Presentation library · " + p["a"], p["x"], "pres")
except Exception as e: print("presentations skipped:", e, file=sys.stderr)

# PDF guides, page by page
try:
    import pymupdf
    for f, name in [("guides/Core_Statistics_for_the_GP_AKT.pdf", "Core Statistics guide"), ("guides/Core_Admin_and_Management_for_the_GP_AKT.pdf", "Core Admin and Management guide")]:
        d = pymupdf.open(f)
        toc = d.get_toc()
        for i in range(d.page_count):
            tx = d[i].get_text()
            tx = re.sub(r"Core [A-Za-z ]+for the GP AKT · Pereotukebina Tarebi|\d+ / \d+|Back to contents", " ", tx)
            head = ""
            for lv, tt, pg in toc:
                if pg <= i + 1: head = tt
            add(f"/{f}#page={i+1}", f"{name} · page {i+1}", "PDF guide", tx, "pdf", head)
except Exception as e: print("PDFs skipped:", e, file=sys.stderr)

json.dump({"v": 1, "e": entries}, open("search-index.json", "w"), ensure_ascii=False, separators=(",", ":"))
print(len(entries), "entries,", round(os.path.getsize("search-index.json") / 1e6, 2), "MB")
