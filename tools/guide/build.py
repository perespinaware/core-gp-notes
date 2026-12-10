#!/usr/bin/env python3
"""Road to GP · builds a new Core clinical guide from tools/guide/guides/<id>.py

  python3 tools/guide/build.py <id> [--pdf-only | --lessons-only] [--topics 1,2]

Writes  /tmp/guides/<File_Name>.pdf and _Dark.pdf  (cover, five-step format page, clickable contents, topics)
and     <category>/<slug>.html                      (full interactive lessons, same content and layout)."""
import sys, os, re, json, html, importlib.util
import pymupdf
from weasyprint import HTML
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, HERE); sys.path.insert(0, os.path.join(ROOT, "tools"))
import front, kit
from kit import ink, plain, COL
E = lambda s: html.escape(str(s), quote=False)

def load(gid):
    spec = importlib.util.spec_from_file_location("g_" + gid, os.path.join(HERE, "guides", gid + ".py"))
    m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); return m

# ---------------------------------------------------------------- PDF
def topic_html(no, T):
    stars = "★" * T.stars + "☆" * (5 - T.stars)
    out = [f'<section class="tp"><div class="rel">AKT RELEVANCE <b>{stars}</b></div>'
           f'<div class="tcard"><span class="mark">TOPIC-{no:02d}-START</span><div class="no">{no:02d}</div><h1>{ink(T.title)}</h1><div class="src">{ink(T.sources)}</div></div>'
           f'<div class="angle"><span class="k">The AKT angle:</span> {ink(T.angle)}</div>']
    for s in T.steps:
        out.append(f'<div class="k{s.n}"><div class="sh"><span class="bd">{s.badge}</span><h2>{ink(s.t)}</h2><span class="rt">{ink(s.sub)}</span></div>'
                   + "".join(b.pdf(s.n) for b in s.blocks) + "</div>")
    qs = "".join(f'<div class="q"><div class="qn">Q{i+1}</div><div class="stem">{ink(q.stem)}</div><div class="opts">'
                 + "".join(f'<div><i>{"ABCDE"[j]}</i>{ink(o)}</div>' for j, o in enumerate(q.opts)) + "</div></div>" for i, q in enumerate(T.qs))
    out.append(f'<div class="k5 qpage"><div class="sh"><span class="bd">STEP 5</span><h2>AKT Questions</h2><span class="rt">Choose the single best answer</span></div>'
               f'<p class="qhint">Allow about one minute per question. Answers and explanations are on the next page.</p>{qs}</div>')
    def ans_html(i, q):
        if not q.lp:
            return f'<div class="an"><div class="l">{"ABCDE"[q.ans]}<small>Q{i+1}</small></div><p><b>{ink(q.lead or q.opts[q.ans])}.</b> {ink(q.why)}</p></div>'
        wr = "".join(f'<li><i>{"ABCDE"[k]}</i>{ink(t)}</li>' for k, t in enumerate(q.wrong) if t)
        return (f'<div class="an x"><div class="l">{"ABCDE"[q.ans]}<small>Q{i+1}</small></div><div class="ab"><div class="lp"><b>Learning point</b>{ink(q.lp)}</div>'
                f'<p><b>{ink(q.lead or q.opts[q.ans])}.</b> {ink(q.why)}</p><div class="wh">Why the others are wrong</div><ul class="wr">{wr}</ul>'
                + (f'<p class="tr"><b>The trap:</b> {ink(q.trap)}</p>' if q.trap else "") + '</div></div>')
    an = "".join(ans_html(i, q) for i, q in enumerate(T.qs))
    out.append(f'<div class="k5 qpage"><div class="ph"><span class="bd">ANSWERS</span><h2>Answers and explanations</h2><span class="rt">Read every one, including those you got right</span></div>{an}'
               f'<p class="srcs"><b>Sources:</b> {ink(T.srcnote)}</p></div>')
    bc = ["#2f855a", "#2f66d0", "#b86e00", "#b3263a"]
    bands = "".join(f'<div class="bn" style="--bc:{bc[i]}"><div class="rg">{a}–{b}</div><div><h4>{E(l)}</h4><p>{ink(t)}</p></div></div>' for i, (a, b, l, t, d) in enumerate(T.bands))
    th = "".join(f"<tr><td>{ink(t)}</td><td>{', '.join('Q' + str(x) for x in q)}</td><td>{ink(go)}</td><td>{ink(gap)}</td></tr>" for t, q, go, gap in T.themes)
    tk = "".join(f'<div><span class="bx"></span><span>{ink(x)}</span></div>' for x in T.ticks)
    out.append(f'''<div class="k0 qpage"><div class="ph"><span class="bd">READINESS</span><h2>Your AKT readiness</h2><span class="rt">Score yourself, then act on the band</span></div>
<div class="sc"><div class="s1">YOUR SCORE <b>/ 10</b></div><div class="s2">DATE</div><div class="s3">RE-TEST DATE</div></div><div class="bands">{bands}</div>
<h3>Which questions you missed tells you what to revisit</h3><table class="t k0" style="margin-bottom:16pt"><col style="width:24%"><col style="width:13%"><col style="width:17%"><col style="width:46%"><thead><tr><th>Theme</th><th>Questions</th><th>Go back to</th><th>If you missed these, the gap is…</th></tr></thead><tbody>{th}</tbody></table>
<h3>Before you move on: can you state these from memory?</h3><div class="ticks">{tk}</div><p class="pace"><b>Exam pace:</b> {ink(T.pace)}</p></div></section>''')
    return "".join(out)

def topics_pdf(g, theme):
    bg = "#12191f" if theme == "dark" else "#ffffff"
    body = "".join(topic_html(getattr(T, "no", i + 1), T) for i, T in enumerate(g.TOPICS))
    doc = f'<!DOCTYPE html><html><head><meta charset="utf-8"><link rel="stylesheet" href="{HERE}/guide.css"><style>@page topic{{background:{bg}}}</style></head><body class="{theme}">{body}</body></html>'
    return pymupdf.open("pdf", HTML(string=doc, base_url=HERE).write_pdf())

def build_pdfs(g, out):
    os.makedirs(out, exist_ok=True)
    res = {}
    for theme, suf in (("light", ""), ("dark", "_Dark")):
        tp = topics_pdf(g, theme)
        starts = [next(i for i in range(tp.page_count) if f"TOPIC-{getattr(T, 'no', k + 1):02d}-START" in tp[i].get_text()) for k, T in enumerate(g.TOPICS)]
        ends = starts[1:] + [tp.page_count]
        tmp = f"/tmp/_topics_{g.ID}_{theme}.pdf"; tp.save(tmp)
        spec = dict(g.GUIDE)
        spec["renumber"] = False
        spec["topics"] = [{"no": getattr(T, "no", k + 1), "title": T.title, "meta": T.meta, "stars": T.stars, "pages": (s + 1, e)} for k, (T, s, e) in enumerate(zip(g.TOPICS, starts, ends))]
        if theme == "dark": spec["art"] = spec.get("art_dark", spec.get("art", ""))
        path = os.path.join(out, g.FILE + suf + ".pdf")
        n = front.assemble(spec, tmp, theme, path)
        res[theme] = (path, n, [(T.slug, e - s) for T, s, e in zip(g.TOPICS, starts, ends)])
    return res

# ---------------------------------------------------------------- lessons
def lesson_info(no, T):
    steps = [{"n": s.n, "badge": s.badge, "t": s.t, "sub": s.sub, "html": [b.les(s.n) for b in s.blocks]} for s in T.steps]
    themes = [{"t": plain(t), "d": plain(gap), "q": list(q), "go": plain(go)} for t, q, go, gap in T.themes]
    def qrow(q):
        r = [plain(q.stem), [plain(o) for o in q.opts], q.ans, plain((q.lead or q.opts[q.ans]) + ". " + q.why)]
        if q.lp: r.append({"lp": plain(q.lp), "w": [plain(t) for t in q.wrong], "t": plain(q.trap or ""), "g": q.go})
        return r
    qs = [qrow(q) for q in T.qs]
    return {"steps": steps, "themes": themes, "qs": qs, "bands": [[a, b, l, plain(t), d] for a, b, l, t, d in T.bands],
            "ticks": [plain(x) for x in T.ticks], "pace": plain(T.pace), "angle": "<p>" + kit.lk(T.angle) + "</p>",
            "stars": T.stars, "number": f"{no:02d}", "sources": plain(T.sources), "srcnote": "Sources: " + plain(T.srcnote) + ". Check current guidance before clinical use."}

def build_lessons(g):
    import pdf2lesson as P
    d = os.path.join(ROOT, g.ID); os.makedirs(d, exist_ok=True)
    for i, T in enumerate(g.TOPICS):
        import walk
        wf = walk.build_walk(g, T, i + 1)
        h = P.build(lesson_info(i + 1, T), g.ID, g.NAME, plain(T.title), T.slug + ".html", os.path.join(ROOT, wf), g.GUIDE["full_title"].replace(" for the GP AKT", ""))
        h = h.replace('<html lang="en-GB">', '<html lang="en-GB"><!-- built by tools/guide/build.py -->', 1)
        open(os.path.join(d, T.slug + ".html"), "w").write(h)
    return [[plain(T.title), T.meta, T.slug + ".html", T.stars] for T in g.TOPICS]

if __name__ == "__main__":
    gid = sys.argv[1]; g = load(gid)
    if "--topics" in sys.argv:
        keep = [int(x) for x in sys.argv[sys.argv.index("--topics") + 1].split(",")]
        g.TOPICS = [T for i, T in enumerate(g.TOPICS) if i + 1 in keep]
    if "--lessons-only" not in sys.argv:
        r = build_pdfs(g, "/tmp/guides")
        for th, (p, n, pp) in r.items(): print(th, p, n, "pages", pp)
    if "--pdf-only" not in sys.argv:
        print(json.dumps(build_lessons(g), ensure_ascii=False))
