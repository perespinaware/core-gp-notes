#!/usr/bin/env python3
"""Road to GP · Core guide front matter (cover, five-step format page, contents) and guide assembly.

Renders the front pages from guide.css with WeasyPrint (the same tool and fonts as the original guides),
then assembles a guide from topic pages: renumbers each topic's title card, restamps the footer
('<guide title> · Pereotukebina Tarebi' and 'n / N'), makes the contents clickable, and copies cover icons.
Used for the Older Adults / People at the End of Life split, and as the front matter for new guides."""
import html, os, re, io
import pymupdf
from weasyprint import HTML

HERE = os.path.dirname(os.path.abspath(__file__))
E = lambda s: html.escape(str(s), quote=False)

STEPS = [
    ("1", "Recognise", "How the condition presents", "var(--blue)", "Typical history and examination, the features that separate it from look-alikes, and the clues a question stem will plant. If you can't name the condition from the stem, nothing else follows."),
    ("2", "Diagnose", "Criteria and investigations", "var(--teal)", "Diagnostic thresholds and the tests NICE expects in primary care, including what each abnormal result means."),
    ("3", "Manage", "The next best step", "var(--amber)", "What to do now: same-day action, treatment decisions, targets and lifestyle advice. Most AKT questions are written as “what is the most appropriate next step?”"),
    ("4", "Prescribe / Refer", "Treatment, dose, monitoring, referral", "var(--purple)", "First-line and stepped treatment, typical doses, side effects, monitoring rules, and referral criteria and urgency."),
    ("5", "AKT Questions", "Ten scenarios, then your readiness", "var(--red)", "Ten single-best-answer questions applying the guideline. Answers and explanations follow on a separate page, then a readiness guide tells you what to revisit based on your score."),
]

def front_html(g, theme, toc_pages):
    """g: guide spec dict. toc_pages: list of start page numbers for each topic."""
    stars = lambda n: "★" * n + "☆" * (5 - n)
    half = (len(g["topics"]) + 1) // 2
    def entry(i, t):
        return (f'<a class="te" href="https://toc/p{toc_pages[i]}"><span class="no">{t.get("no", i+1):02d}</span><span class="tt">{E(t["title"])}'
                f'<span class="m">{E(t["meta"])} <span class="st">{stars(t["stars"])}</span></span></span><span class="pg">{toc_pages[i]}</span></a>')
    t1, t2, t3 = g["cover_title"]
    cover = f'''<section class="page cover" style="--acc:{g["accent"]};--subtop:{g.get("subtop","280pt")}"><div class="lbl">MRCGP · AKT and SCA</div>
<h1>{E(t1)}<br><span>{E(t2)}</span><br>{E(t3)}</h1><div class="sub">{E(g["subtitle"])}</div><div class="rule"></div>
{g.get("art","")}<div class="by">by Pereotukebina Tarebi, Specialty Registrar in General Practice</div><div class="note">{E(g["cover_note"])}</div></section>'''
    steps = "".join(f'<div class="step" style="--k:{k}"><div class="n">{n}</div><h3>{E(h)}</h3><div class="s">{E(s)}</div><p>{E(p)}</p></div>' for n, h, s, k, p in STEPS)
    fmt = f'''<section class="page fmt"><div class="lbl">How to use this guide</div><h2>The five-step format</h2>
<p class="intro">Every topic is built the same way, so you always know where to find the answer. The order follows how an AKT question is solved: spot what it is, confirm it, decide what to do next, then choose the drug or referral.</p>
{steps}{f'<p class="alt">{g["alt_html"]}</p>' if g.get("alt_html") else ""}
<div class="how"><h3>Suggested way to work through a topic</h3><ol><li>Read Steps 1–4 once, actively: cover the right-hand columns and test yourself.</li>
<li>Attempt the ten questions under time pressure, about one minute each.</li><li>Mark them, read every explanation (including the ones you got right), and record your score.</li>
<li>Use the readiness guide to decide whether to move on or revisit, and re-test in one to two weeks.</li></ol></div></section>'''
    def pages(items, per_col, head, note=""):
        """split contents entries over as many pages as needed (two columns each), so nothing is clipped"""
        out, per = [], per_col * 2
        for p0 in range(0, len(items), per):
            chunk = items[p0:p0 + per]; h = (len(chunk) + 1) // 2 if len(chunk) <= per_col else per_col
            out.append(f'<section class="page toc{" cat" if per_col > 12 else ""}"><div class="lbl">Contents{" (continued)" if p0 else ""}</div><h2>{head}</h2>'
                       + (note if not p0 else "") + f'<div class="cols"><div class="col">{"".join(chunk[:h])}</div><div class="col">{"".join(chunk[h:])}</div></div></section>')
        return "".join(out)
    tnote = f'<p class="tocnote" style="margin:-10pt 0 14pt">{E(g["toc_note"])}</p>' if g.get("toc_note") else ""
    toc = pages([entry(i, t) for i, t in enumerate(g["topics"])], 6, "Topics", tnote)
    cat = ""
    if g.get("catalogue"):
        # every topic of the whole guide, across volumes (agreed 8 Dec 2026): topics in this volume link to their page
        here = {t.get("no"): toc_pages[i] for i, t in enumerate(g["topics"])}
        rows, sec = [], None
        for no, title, st, vol, secname in g["catalogue"]:
            if secname != sec:
                sec = secname; rows.append(f'<div class="cs">{E(secname)}</div>')
            tail = (f'<span class="pg">{here[no]}</span>' if no in here else f'<span class="vo">Vol {vol}</span>')
            inner = f'<span class="no">{no:02d}</span><span class="tt">{E(title)} <span class="st">{"★" * st}</span></span>{tail}'
            rows.append(f'<a class="ce here" href="https://toc/p{here[no]}">{inner}</a>' if no in here else f'<div class="ce">{inner}</div>')
        cat = pages(rows, 26, f'All {len(g["catalogue"])} topics', '<p class="tocnote" style="margin:-12pt 0 10pt">Topics in this volume link to their page; the others show which volume holds them. Stars show AKT relevance.</p>')
    return f'<!DOCTYPE html><html><head><meta charset="utf-8"><link rel="stylesheet" href="{HERE}/guide.css"></head><body class="{theme}">{cover}{fmt}{toc}{cat}</body></html>'

def render_front(g, theme, toc_pages):
    return pymupdf.open("pdf", HTML(string=front_html(g, theme, toc_pages), base_url=HERE).write_pdf())

def render_number(txt, size, color):
    """the title-card number in Bricolage Grotesque ExtraBold, rendered by WeasyPrint for an exact match"""
    w, h = size * 1.35, size * 1.32
    doc_html = f'<html><head><style>@page{{size:{w}pt {h}pt;margin:0}}body{{margin:0}}div{{font:800 {size}pt/1.2 "Bricolage Grotesque";color:{color};white-space:nowrap}}</style></head><body><div>{txt}</div></body></html>'
    return pymupdf.open("pdf", HTML(string=doc_html).write_pdf())

def embedded_font(doc, name_part):
    for p in doc:
        for f in p.get_fonts(full=True):
            if name_part in f[3]:
                ext = doc.extract_font(f[0])
                if ext and ext[3]: return ext[3]
    return None

def assemble(g, src_pdf, theme, out):
    src = pymupdf.open(src_pdf)
    big = embedded_font(src, "ExtraBold-ExtraBold") or embedded_font(src, "ExtraBold")
    # page numbers: cover, format, contents (one or more pages), then topics in order
    def page_starts(first):
        st, n = [], first
        for t in g["topics"]:
            st.append(n); n += t["pages"][1] - t["pages"][0] + 1
        return st, n - 1
    F = render_front(g, theme, page_starts(4)[0]).page_count
    starts, total = page_starts(F + 1)
    doc = render_front(g, theme, starts)
    assert doc.page_count == F
    for t in g["topics"]:
        doc.insert_pdf(src, from_page=t["pages"][0] - 1, to_page=t["pages"][1] - 1)
    footcol = (0.56, 0.56, 0.56) if theme == "dark" else (0.45, 0.45, 0.45)
    for i, p in enumerate(doc):
        if i == 0: continue
        H = p.rect.height
        if i >= F:
            # remove the old footer text, keep the page graphics
            p.add_redact_annot(pymupdf.Rect(30, H - 36, p.rect.width - 30, H - 16))
            # renumber the topic title card
            ti = next((k for k, s in enumerate(starts) if s == i + 1), None) if g.get("renumber", True) else None
            nums = []
            if ti is not None:
                for b in p.get_text("dict")["blocks"]:
                    for l in b.get("lines", []):
                        for s in l["spans"]:
                            if s["size"] >= 28 and re.fullmatch(r"\d{1,2}", s["text"].strip()) and s["bbox"][1] < 160:
                                nums.append(s)
                for s in nums: p.add_redact_annot(pymupdf.Rect(s["bbox"]))
            p.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_NONE, graphics=pymupdf.PDF_REDACT_LINE_ART_NONE, text=pymupdf.PDF_REDACT_TEXT_REMOVE)
            for s in nums:
                c = s["color"]
                num = render_number(f"{ti + 1:02d}", s["size"], "#%06x" % c)
                sp = [x for b_ in num[0].get_text("dict")["blocks"] for l_ in b_.get("lines", []) for x in l_["spans"]][0]["bbox"]
                k = min(1.0, (s["bbox"][2] - s["bbox"][0]) / max(1, sp[2] - sp[0]))   # never wider than the original number
                W, Hn = num[0].rect.width, num[0].rect.height
                ox, oy = s["bbox"][0] - sp[0] * k, s["bbox"][1] + ((s["bbox"][3] - s["bbox"][1]) - (sp[3] - sp[1]) * k) / 2 - sp[1] * k
                r = pymupdf.Rect(ox, oy, ox + W * k, oy + Hn * k)
                p.show_pdf_page(r, num, 0)
        else:
            p.add_redact_annot(pymupdf.Rect(30, H - 36, p.rect.width - 30, H - 16))
            p.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_NONE, graphics=pymupdf.PDF_REDACT_LINE_ART_NONE)
        p.insert_text((42, H - 24.5), f'{g["full_title"]} · Pereotukebina Tarebi', fontsize=7.5, fontname="helv", color=footcol)
        lab = f"{i + 1} / {total}"; w = pymupdf.get_text_length(lab, fontname="helv", fontsize=7.5)
        p.insert_text((p.rect.width - 42 - w, H - 24.5), lab, fontsize=7.5, fontname="helv", color=footcol)
    # clickable contents
    for k in range(2, F):
        toc = doc[k]
        for a in [l for l in toc.get_links() if l.get("uri", "").startswith("https://toc/p")]:
            toc.delete_link(a)
            pg = int(a["uri"].rsplit("p", 1)[1]) - 1
            toc.insert_link({"kind": pymupdf.LINK_GOTO, "from": a["from"], "page": pg, "to": pymupdf.Point(0, 0)})
    # cover icons copied from the source guide's cover (vector)
    for (clip, at) in g.get("icons", []):
        doc[0].show_pdf_page(pymupdf.Rect(at), src, 0, clip=pymupdf.Rect(clip))
    doc.set_metadata({"title": g["full_title"], "author": "Pereotukebina Tarebi"})
    doc.set_toc([[1, f"{t.get('no', i+1):02d} {t['title']}", s] for i, (t, s) in enumerate(zip(g["topics"], starts))])
    doc.save(out, garbage=3, deflate=True)
    return total
