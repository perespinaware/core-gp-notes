#!/usr/bin/env python3
"""Road to GP · turns one topic of a Core guide PDF (the newer layout: dark title card, STEP badges,
cards, tables, readiness page) into a full lesson page, keeping the PDF's layout and every fact.

  python3 tools/pdf2lesson.py <guide.pdf> <first page (1-based)> <last page> <category id> <lesson file> [walkthrough file]

Questions come from the lesson's narrated walkthrough (the same 10 questions as the PDF).
The exam radar comes from the topic's readiness page: each theme, the questions that test it, and the step to go back to."""
import sys, re, json, html, subprocess, os
import pymupdf

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# ---------------------------------------------------------------- helpers
def col(c):
    if c is None: return None
    if isinstance(c, int): return ((c >> 16) & 255, (c >> 8) & 255, c & 255)
    return tuple(int(round(x * 255)) for x in c[:3])
def lum(c): return (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) / 255
def hexc(c): return "#%02x%02x%02x" % c
E = lambda s: html.escape(s, quote=False)

def inside(b, r, pad=1.5):  # b inside rect r
    return b[0] >= r[0] - pad and b[1] >= r[1] - pad and b[2] <= r[2] + pad and b[3] <= r[3] + pad
def centre_in(b, r):
    x, y = (b[0] + b[2]) / 2, (b[1] + b[3]) / 2
    return r[0] - 1 <= x <= r[2] + 1 and r[1] - 1 <= y <= r[3] + 1
def area(r): return (r[2] - r[0]) * (r[3] - r[1])

TEXTCOL = {}  # strong text colours -> css variable
def tcolor(c):
    if c is None: return None
    r, g, b = c
    if max(c) - min(c) < 40: return None           # greys/black/white: default ink
    if r > 150 and g < 110 and b < 120: return "var(--red)"
    if b > 150 and r < 120: return "var(--blue)"
    if g > 100 and b > 100 and r < 80: return "var(--teal)"
    if r > 150 and g > 90 and b < 80: return "var(--s3)"
    if r > 90 and b > 120 and g < 100: return "var(--s4)"
    if g > 110 and r < 100 and b < 110: return "var(--green)"
    return None

WORDS = "AKT PEARL TRAP RED FLAG STEP STOP AND THINK EXAM TIP KEY POINT POINTS NOTE REMEMBER WATCH OUT SAFETY NET NETTING RULE RULES OF THUMB WORKED EXAMPLE ANSWERS READINESS MEMORY HOOK CLINICAL PRACTICE LAW GMC NICE QUICK CHECK CASE SCA IN THE A AT WHY IT MATTERS COMMON MISTAKE MISTAKES TOP BOTTOM LINE DEFINITION FORMULA PACE YOUR SCORE DATE RE TEST GOOD BAD PHRASE PHRASES SAY DON'T DO TRY THIS LEGAL DUTY ETHICS".split()
def unspace(t):
    if not re.fullmatch(r"(?:\S ){2,}\S", t.strip()): return t
    s_ = t.replace(" ", ""); n = len(s_); best = [None] * (n + 1); best[0] = []
    for i in range(n):
        if best[i] is None: continue
        for w in WORDS:
            if s_.startswith(w, i) and (best[i + len(w)] is None or len(best[i + len(w)]) > len(best[i]) + 1): best[i + len(w)] = best[i] + [w]
    return " ".join(best[n]) if best[n] else s_

# ---------------------------------------------------------------- page model
class Span:
    __slots__ = ("t", "font", "size", "bold", "ital", "color", "bbox")
class Line:
    def __init__(self, l):
        self.bbox = list(l["bbox"]); self.spans = []
        for s in l["spans"]:
            if not s["text"]: continue
            sp = Span(); sp.t = s["text"]; sp.font = s["font"]; sp.size = s["size"]
            sp.bold = bool(s["flags"] & 16) or "Bold" in s["font"] or "SemiBo" in s["font"]
            sp.ital = bool(s["flags"] & 2) or "Italic" in s["font"]; sp.color = col(s["color"]); sp.bbox = s["bbox"]
            self.spans.append(sp)
    @property
    def text(self): return "".join(s.t for s in self.spans)
    @property
    def size(self): return max((s.size for s in self.spans if s.t.strip()), default=9)
    @property
    def allbold(self): return all(s.bold for s in self.spans if s.t.strip())
    @property
    def font(self): return next((s.font for s in self.spans if s.t.strip()), "")

class Box:
    def __init__(self, r, fill=None, stroke=None, kind="box"):
        self.r = list(r); self.fill = fill; self.stroke = stroke; self.kind = kind
        self.kids = []  # Box | Table | TextBlock

class Table:
    def __init__(self, r): self.r = list(r); self.rows = []; self.head = None; self.headfill = None

class Art:
    def __init__(self, r, alt): self.r = list(r); self.alt = alt; self.src = None

def perimeter_only(g):
    r = g["rect"]; pts = []
    for it in g["items"]:
        k = it[0]
        if k == "re": return True
        if k == "qu": pts += [(q.x, q.y, 2.5) for q in (it[1].ul, it[1].ur, it[1].ll, it[1].lr)]
        elif k == "l": pts += [(it[1].x, it[1].y, 2.5), (it[2].x, it[2].y, 2.5)]
        elif k == "c": pts += [(q.x, q.y, 10) for q in it[1:5]]
    if not pts: return True
    near = sum(1 for (x, y, tol) in pts if min(abs(x - r.x0), abs(x - r.x1), abs(y - r.y0), abs(y - r.y1)) <= tol)
    return near >= len(pts) * 0.9

class TextBlock:
    def __init__(self, lines):
        self.lines = lines
        self.r = [min(l.bbox[0] for l in lines), min(l.bbox[1] for l in lines), max(l.bbox[2] for l in lines), max(l.bbox[3] for l in lines)]

def page_model(page, styleA=False):
    H = page.rect.height
    drawings = page.get_drawings()
    boxes, dots, seps, fills, art = [], [], [], [], []
    for g in drawings:
        r = g["rect"]
        if r.y1 < 0 or r.y0 > H - 40: continue
        f, s = col(g.get("fill")), col(g.get("color"))
        if r.width <= 5.6 and r.height <= 5.6 and f: dots.append(((r.x0 + r.x1) / 2, (r.y0 + r.y1) / 2)); continue
        if r.height <= 1.6 and r.width > 15 and len(g["items"]) <= 2: seps.append(r); continue
        if not perimeter_only(g):
            if r.width * r.height > 30 or len(g["items"]) > 2: art.append((r, len(g["items"])))
            continue
        if len(g["items"]) > 100 and sum(it[0] == "l" for it in g["items"]) > 80 and r.width > 30 and r.height > 12:
            boxes.append(Box(r, None, f or s)); boxes[-1].dash = True; continue
        if len(g["items"]) >= 6 and r.width > 30 and r.height > 12 and (f or s):
            if f and lum(f) > 0.995 and (not s or lum(s) > 0.97): continue
            boxes.append(Box(r, f, s if g["type"] in ("s", "fs") else None))
        elif len(g["items"]) <= 2 and f and r.width > 15 and r.height > 6:
            fills.append((r, f))
    lines = []
    for b in page.get_text("dict")["blocks"]:
        if b["type"] != 0: continue
        for l in b["lines"]:
            L = Line(l)
            if not L.spans or not L.text.strip(): continue
            if L.size < 2 or L.bbox[1] > H - 38: continue          # markers, footer
            if "AKT RELEVANCE" in L.text or (L.bbox[1] < 36 and "★" in L.text): continue
            if L.text.strip() == "Back to contents": continue
            if L.bbox[1] < 46 and ("Revision Guide" in L.text or re.fullmatch(r"Page \d+", L.text.strip())): continue
            lines.append(L)
    # numbered steps drawn as a separate number: attach the number to the text beside it
    for L_ in [l for l in lines if re.fullmatch(r"\d{1,2}\.?", l.text.strip()) and (l.bbox[2] - l.bbox[0]) < 22]:
        m_ = [l for l in lines if l is not L_ and abs(l.bbox[1] - L_.bbox[1]) < 5 and 0 <= l.bbox[0] - L_.bbox[2] < 45]
        if m_:
            tgt = min(m_, key=lambda l: l.bbox[0]); tgt.num = L_.text.strip().rstrip(".") + "."
            lines.remove(L_)
    # diagrams: cluster the drawing pieces, take in the labels that sit on them
    arts = []
    for r, ni in sorted(art, key=lambda x: (x[0].y0, x[0].x0)):
        rr = [r.x0, r.y0, r.x1, r.y1]
        for a in arts:
            if rr[0] <= a[2] + 8 and rr[2] >= a[0] - 8 and rr[1] <= a[3] + 8 and rr[3] >= a[1] - 8:
                a[0], a[1], a[2], a[3] = min(a[0], rr[0]), min(a[1], rr[1]), max(a[2], rr[2]), max(a[3], rr[3]); a[4] += ni; break
        else: arts.append(rr + [ni])
    merged = True
    while merged:
        merged = False
        for i in range(len(arts)):
            for j in range(i + 1, len(arts)):
                a, b_ = arts[i], arts[j]
                if a[0] <= b_[2] + 8 and a[2] >= b_[0] - 8 and a[1] <= b_[3] + 8 and a[3] >= b_[1] - 8:
                    arts[i] = [min(a[0], b_[0]), min(a[1], b_[1]), max(a[2], b_[2]), max(a[3], b_[3]), a[4] + b_[4]]; del arts[j]; merged = True; break
            if merged: break
    artnodes = []
    for a in arts:
        if (a[2] - a[0]) * (a[3] - a[1]) < 1800 or a[4] < 3 or (a[3] - a[1]) < 18: continue
        rr = a[:4]
        lab = [l for l in lines if centre_in(l.bbox, [rr[0] - 2, rr[1] - 2, rr[2] + 2, rr[3] + 2])]
        for l in lab: rr = [min(rr[0], l.bbox[0]), min(rr[1], l.bbox[1]), max(rr[2], l.bbox[2]), max(rr[3], l.bbox[3])]
        lab = [l for l in lines if centre_in(l.bbox, rr)]
        artnodes.append(Art([rr[0] - 3, rr[1] - 3, rr[2] + 3, rr[3] + 3], " ".join(l.text.strip() for l in lab)))
        lines = [l for l in lines if l not in lab]
    # tables
    tables = []
    try: found = page.find_tables().tables
    except Exception: found = []
    def make_table(tr, xs, headfill=None, head=None):
        T = Table(tr); T.headfill = headfill; T.head = head
        ys = {tr[1], tr[3]}
        for sp_ in seps:
            if sp_.x0 < tr[2] and sp_.x1 > tr[0] and tr[1] - 1 <= sp_.y0 <= tr[3] + 1: ys.add(round(sp_.y0, 1))
        for (r, f) in fills:
            if r.x0 < tr[2] and r.x1 > tr[0] and tr[1] - 10 <= r.y0 <= tr[3]:
                ys.add(round(r.y0, 1)); ys.add(round(r.y1, 1))
                if T.headfill is None and r.y0 <= tr[1] + 3 and lum(f) < 0.6: T.headfill = f; T.head = (r.y0, r.y1)
        ys = sorted(ys); bands = [[a_, b_] for a_, b_ in zip(ys, ys[1:]) if b_ - a_ >= 4]
        cols = xs + [tr[2]]
        tl = [l for l in lines if centre_in(l.bbox, tr)]
        if not tl: return None
        for a_, b_ in bands:
            cells = [[] for _ in xs]
            for l in tl:
                cy = (l.bbox[1] + l.bbox[3]) / 2
                if not (a_ - 0.5 <= cy <= b_ + 0.5): continue
                for sp in l.spans:
                    cx = (sp.bbox[0] + sp.bbox[2]) / 2
                    ci = max(i for i in range(len(xs)) if cx >= cols[i] - 2) if cx >= cols[0] - 2 else 0
                    cells[ci].append((l, sp))
            if any(cells): T.rows.append({"y": (a_, b_), "cells": cells, "head": bool(T.head and a_ < T.head[1] - 1)})
        if not T.rows: return None
        keep = [i for i in range(len(xs)) if any(r["cells"][i] for r in T.rows)]
        if len(keep) < len(xs):
            for r in T.rows: r["cells"] = [r["cells"][i] for i in keep]
        if len(keep) < 2: return None
        if T.head is None and all(sp.bold for c in T.rows[0]["cells"] for (_, sp) in c if sp.t.strip()): T.rows[0]["head"] = True
        return T
    def callout(f): return f and lum(f) > 0.75 and lum(f) < 0.995 and (max(f) - min(f)) > 12 and not (abs(f[0]-f[1]) < 14 and f[2] > f[0])
    for t in found:
        tr = list(t.bbox)
        cut = [r.y0 for (r, f) in fills if callout(f) and r.y0 > tr[1] + 8 and r.y0 < tr[3] and r.x0 <= tr[0] + 3 and r.x1 >= tr[2] - 3]
        if cut: tr[3] = min(cut)
        first = t.rows[0].cells[0] if t.rows and t.rows[0].cells and t.rows[0].cells[0] else tr
        holders = [bx for bx in boxes if inside(first, bx.r, 3) and area(bx.r) < area(tr) * 3]
        if holders:
            hb = min(holders, key=lambda b: area(b.r)); tr = [max(tr[0], hb.r[0]), max(tr[1], hb.r[1]), min(tr[2], hb.r[2]), min(tr[3], hb.r[3])]
        xs = sorted({round(c[0], 1) for row in t.rows for c in row.cells if c and c[0] >= tr[0] - 2 and c[0] < tr[2] - 10})
        if len(xs) < 2: continue
        T = make_table(tr, xs)
        if not T: continue
        tables.append(T); lines = [l for l in lines if not centre_in(l.bbox, tr)]
    # tables find_tables misses: a row of dark header cells, then rows of text beneath
    heads = sorted([(r, f) for (r, f) in fills if lum(f) < 0.6 and 10 < r.height < 32 and not any(centre_in(r, T.r) for T in tables)], key=lambda x: (round(x[0].y0), x[0].x0))
    used = set()
    for i, (r, f) in enumerate(heads):
        if i in used: continue
        rowc = [(r, f)]
        for j in range(i + 1, len(heads)):
            r2 = heads[j][0]
            if abs(r2.y0 - r.y0) < 1.5 and abs(r2.x0 - rowc[-1][0].x1) < 2: rowc.append(heads[j]); used.add(j)
        if len(rowc) < 2: continue
        x0, x1, hy0, hy1 = rowc[0][0].x0, rowc[-1][0].x1, r.y0, r.y1
        end = hy1
        for l in sorted([l for l in lines if l.bbox[1] >= hy1 - 1 and l.bbox[0] >= x0 - 3 and l.bbox[2] <= x1 + 3], key=lambda l: l.bbox[1]):
            if l.bbox[1] - end > 22: break
            if any(hy1 < bx.r[1] < l.bbox[1] and bx.r[0] < x1 and bx.r[2] > x0 for bx in boxes): break
            end = max(end, l.bbox[3])
        tr = [x0, hy0, x1, end + 2]
        T = make_table(tr, [c[0].x0 for c in rowc], f, (hy0, hy1))
        if not T: continue
        tables.append(T); lines = [l for l in lines if not centre_in(l.bbox, tr)]
    # style A: plain filled rectangles (callouts, banners, step bars) that are not table rows
    if styleA:
        for (r, f) in fills:
            if r.width > 60 and r.height > 14 and not any(centre_in(r, T.r) for T in tables) and lum(f) < 0.995:
                boxes.append(Box(r, f, None))
    # nest boxes: smallest container first
    boxes.sort(key=lambda b: area(b.r))
    root = Box([0, 0, page.rect.width, H], kind="page")
    def holder(r, exclude=None):
        best = root
        for bx in boxes:
            if bx is exclude: continue
            if inside(r, bx.r, 2) and area(bx.r) < area(best.r) and area(bx.r) > area(r) * 1.01: best = bx
        return best
    for bx in boxes: holder(bx.r, bx).kids.append(bx)
    for T in tables: holder(T.r).kids.append(T)
    for A in artnodes:
        hs_ = [bx for bx in boxes if centre_in(A.r, bx.r) and area(bx.r) > area(A.r) * 0.6]
        h_ = min(hs_, key=lambda b: area(b.r)) if hs_ else holder(A.r)
        if hs_: A.r = [max(A.r[0], h_.r[0]), max(A.r[1], h_.r[1]), min(A.r[2], h_.r[2]), min(A.r[3], h_.r[3])]
        h_.kids.append(A)
    groups = {}
    for l in lines:
        h = holder(l.bbox); groups.setdefault(id(h), (h, []))[1].append(l)
    for h, ls in groups.values():
        for blk in split_blocks(ls): h.kids.append(blk)
    root.page = page
    return root, dots

def split_blocks(ls):
    """lines -> text blocks: same column, close together."""
    ls = sorted(ls, key=lambda l: (round(l.bbox[1]), l.bbox[0]))
    cols = []
    for l in ls:
        placed = False
        for c in cols:
            last = c[-1]
            same_col = abs(l.bbox[0] - c[0].bbox[0]) < 28 or (c[0].bbox[0] - 4 <= l.bbox[0] <= max(x.bbox[2] for x in c))
            if same_col and -4 <= l.bbox[1] - last.bbox[3] < max(10, last.size * 1.6) and not (l.bbox[0] > max(x.bbox[2] for x in c) - 2):
                c.append(l); placed = True; break
        if not placed: cols.append([l])
    return [TextBlock(c) for c in cols]

# ---------------------------------------------------------------- render
def span_html(sp, line_bold=False):
    t = E(sp.t)
    tc = tcolor(sp.color)
    if sp.ital and not sp.bold: t = f"<i>{t}</i>"
    if sp.bold and not line_bold: t = f"<b>{t}</b>" if not tc else f'<b style="color:{tc}">{t}</b>'
    elif tc and not line_bold: t = f'<span style="color:{tc}">{t}</span>'
    return t
def line_html(l, bold_ok=True):
    lb = l.allbold and bold_ok
    out = "".join(span_html(s, False) for s in l.spans) if not lb else "".join(span_html(s, True) for s in l.spans)
    return re.sub(r"</b><b>", "", out)
def join(parts):
    s = ""
    for p in parts:
        if s and not s.endswith(("-", "–", "—", "/", " ")) and not p.startswith(" "): s += " "
        elif s.endswith("-") and re.search(r"[a-z]-$", re.sub(r"<[^>]+>", "", s)) and p[:1].islower(): s = s  # keep compound hyphen
        s += p
    return s

def is_heading(l, nxt):
    t = l.text.strip()
    if len(t) > 90 or not l.allbold: return False
    if "Bricolage" in l.font: return True
    return l.size >= 9.9 and len(t) < 60 and not t.endswith((".", ",", ";"))

def block_html(blk, dots, depth):
    out, cur = [], None   # cur = ("p"|"li", [parts], x0)
    def flush():
        nonlocal cur
        if cur:
            kind, parts, _ = cur
            txt = join(parts)
            out.append((kind, txt))
        cur = None
    lines = blk.lines
    pitches = [b_.bbox[1] - a_.bbox[1] for a_, b_ in zip(lines, lines[1:]) if b_.bbox[1] - a_.bbox[1] > 4]
    minpitch = min(pitches) if pitches else 0
    for i, l in enumerate(lines):
        t = l.text.strip()
        if t.startswith("•"):
            flush(); h_ = re.sub(r"^\s*•\s*", "", line_html(l))
            cur = ("li", [h_], l.bbox[0] + 8); continue
        hasdot = any(l.bbox[0] - 16 <= dx <= l.bbox[0] - 1 and l.bbox[1] - 1 <= dy <= l.bbox[3] + 1 for dx, dy in dots)
        mono = "Plex" in l.font or "Mono" in l.font
        if getattr(l, "num", None):
            flush(); cur = ("li", [f'<b class="nm">{E(l.num)}</b> ' + line_html(l)], l.bbox[0]); continue
        if mono and len(t) < 40:
            flush(); out.append(("lb", E(unspace(t)))); continue
        if i < len(lines) and is_heading(l, lines[i + 1] if i + 1 < len(lines) else None) and not hasdot and (cur is None or cur[0] != "h" ):
            # heading only if the next line isn't a bold continuation of a sentence
            if cur and cur[0] == "p" and not re.sub(r"<[^>]+>", "", join(cur[1])).rstrip().endswith((".", ":", "?", "!")) and abs(l.bbox[0] - cur[2]) < 3 and l.size < 10:
                cur[1].append(line_html(l)); continue
            flush(); out.append(("h", E(t), tcolor(l.spans[0].color))); continue
        grey = all(s_.color and 0.28 < lum(s_.color) < 0.8 and max(s_.color) - min(s_.color) < 40 for s_ in l.spans if s_.t.strip())
        small = (l.size < 9.0 and grey) or all(s.ital for s in l.spans if s.t.strip())
        if hasdot:
            flush(); cur = ("li", [line_html(l)], l.bbox[0]); continue
        if cur and cur[0] == "li" and abs(l.bbox[0] - cur[2]) < 4:
            cur[1].append(line_html(l)); continue
        num = re.match(r"^\d{1,2}[.)]\s", t)
        maxx = max(x.bbox[2] for x in lines)
        short = i > 0 and ((lines[i - 1].bbox[2] < maxx - 45 and not lines[i - 1].text.rstrip().endswith((",", "and", "or", "the", "of", "to", "a", "–", "-"))) or (l.bbox[1] - lines[i - 1].bbox[1]) > max(1.75 * l.size, 1.2 * minpitch))
        if cur and cur[0] in ("p", "small") and abs(l.bbox[0] - cur[2]) < 6 and not num and (("small" == cur[0]) == small) and not short:
            cur[1].append(line_html(l)); continue
        flush(); cur = ("small" if small else "p", [line_html(l)], l.bbox[0])
    flush()
    # assemble with lists
    html_out, inlist = [], False
    for item in out:
        k = item[0]
        if k == "li":
            if not inlist: html_out.append('<ul class="b">'); inlist = True
            html_out.append(f"<li>{item[1]}</li>"); continue
        if inlist: html_out.append("</ul>"); inlist = False
        if k == "h":
            tag = "h3" if depth == 0 else "h4"
            st = f' style="color:{item[2]}"' if item[2] else ""
            html_out.append(f"<{tag}{st}>{item[1]}</{tag}>")
        elif k == "lb": html_out.append(f'<span class="lb">{item[1]}</span>')
        elif k == "small": html_out.append(f'<p class="small">{item[1]}</p>')
        else: html_out.append(f"<p>{item[1]}</p>")
    if inlist: html_out.append("</ul>")
    return "".join(html_out)

def table_html(T):
    heads = [r for r in T.rows if r["head"]]; body = [r for r in T.rows if not r["head"]]
    def cell(c):
        if not c: return ""
        # rebuild lines inside the cell
        by = {}
        for (l, sp) in c: by.setdefault(id(l), (l, []))[1].append(sp)
        parts = []
        for l, sps in sorted(by.values(), key=lambda v: v[0].bbox[1]):
            lb = all(s.bold for s in sps if s.t.strip())
            parts.append("".join(span_html(s, False) for s in sps))
        return re.sub(r"</b><b>", "", join(parts))
    hs = f' style="background:{hexc(T.headfill)}"' if T.headfill else ""
    out = ['<div class="tw"><table class="cv">']
    if heads:
        out.append("<thead>")
        for r in heads: out.append("<tr>" + "".join(f"<th{hs}>{re.sub(r'</?b>', '', cell(c))}</th>" for c in r["cells"]) + "</tr>")
        out.append("</thead>")
    out.append("<tbody>")
    for r in body:
        cs = r["cells"]
        out.append("<tr>" + "".join(f'<td{" class=\"k\"" if i == 0 and cs[0] and all(sp.bold for (_, sp) in cs[0] if sp.t.strip()) else ""}>{cell(c)}</td>' for i, c in enumerate(cs)) + "</tr>")
    out.append("</tbody></table></div>")
    if not heads: out[0] = out[0].replace('class="cv"', '')
    return "".join(out)

def rows_of(kids):
    """group children into horizontal rows (side-by-side items share a row)."""
    kids = sorted(kids, key=lambda k: (k.r[1], k.r[0]))
    rows = []
    for k in kids:
        for row in rows:
            top, bot = min(x.r[1] for x in row), max(x.r[3] for x in row)
            ov = min(bot, k.r[3]) - max(top, k.r[1])
            if ov > min(k.r[3] - k.r[1], bot - top) * 0.45 and all(k.r[0] >= x.r[2] - 4 or k.r[2] <= x.r[0] + 4 for x in row):
                row.append(k); break
        else: rows.append([k])
    for row in rows: row.sort(key=lambda k: k.r[0])
    rows.sort(key=lambda row: min(x.r[1] for x in row))
    return rows

ART = {"dir": None, "prefix": "", "n": 0, "page": None}
def node_html(n, dots, depth):
    if isinstance(n, Art):
        if not ART["dir"]: return ""
        ART["n"] += 1; name = f'{ART["prefix"]}-{ART["n"]}.png'
        pix = ART["page"].get_pixmap(clip=pymupdf.Rect(n.r), dpi=200)
        os.makedirs(ART["dir"], exist_ok=True); pix.save(os.path.join(ART["dir"], name))
        w = round(n.r[2] - n.r[0])
        return f'<figure class="art"><img src="img/{name}" alt="{html.escape(n.alt or "Diagram from the guide")}" style="max-width:min(100%,{round(w*1.6)}px)" loading="lazy"></figure>'
    if isinstance(n, TextBlock): return block_html(n, dots, depth)
    if isinstance(n, Table): return table_html(n)
    inner = render_kids(n.kids, dots, depth + 1)
    if not inner.strip(): return ""
    st, cls = [], "bx"
    if n.fill:
        if lum(n.fill) < 0.6: cls += " dk"; st.append(f"--bf:{hexc(n.fill)}")
        else: st.append(f"--bf:{hexc(n.fill)}")
    if n.stroke and lum(n.stroke) < 0.85: st.append(f"--bs:{hexc(n.stroke)}"); cls += " st"
    if getattr(n, "dash", False): cls += " dash"
    if (n.r[3] - n.r[1]) < 24 and len(re.sub(r"<[^>]+>", "", inner)) < 40: cls += " chip"
    return f'<div class="{cls}" style="{";".join(st)}">{inner}</div>'

def render_kids(kids, dots, depth):
    out = []
    for row in rows_of(kids):
        if len(row) == 1: out.append(node_html(row[0], dots, depth)); continue
        ws = [max(1, round(x.r[2] - x.r[0])) for x in row]
        cells = [node_html(x, dots, depth) for x in row]
        tmpl = " ".join(f"minmax(0,{w}fr)" for w in ws)
        out.append(f'<div class="gr" style="--gc:{tmpl}">' + "".join(f"<div>{c}</div>" for c in cells) + "</div>")
    return "".join(out)

# ---------------------------------------------------------------- topic
def plain(s): return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", s)).strip()

def convert(pdf, p0, p1, cat, lesson, walk):
    d = pymupdf.open(pdf)
    styleA = "AKT Revision Guide" in d[p0 - 1].get_text()[:200]
    title, number, sources, stars, angle = "", "", "", 0, ""
    scoreA, hookA = [], ""
    steps, cur = [], None
    readiness_pages, stop, srcnote = [], False, ""
    for pn in range(p0 - 1, p1):
        page = d[pn]; txt = page.get_text()
        head1 = re.sub(r"\s", "", txt.lstrip().split("\n", 1)[0])
        if styleA and re.search(r"\n5\. ANSWER KEY", txt):
            for m in re.finditer(r"(\d+)\s*[-–]\s*(\d+):\s*([^.]+)\.", txt.split("Score yourself", 1)[-1].split("Memory hook", 1)[0]): scoreA.append([int(m.group(1)), int(m.group(2)), m.group(3).strip()])
            m = re.search(r"Under (\d+):\s*(.+?)(?:\n\s*Memory hook|\Z)", txt.split("Score yourself", 1)[-1], re.S)
            if m: scoreA.append([0, int(m.group(1)) - 1, re.sub(r"\s+", " ", m.group(2)).strip().rstrip(".")])
            m = re.search(r"Memory hook:\s*(.*)", txt, re.S)
            if m: hookA = re.sub(r"\s+", " ", m.group(1)).strip()
            continue
        if head1 in ("ANSWERS", "READINESS"):
            if head1 == "READINESS": readiness_pages.append(page)
            m = re.search(r"(Sources?:.*?)(?:\n[^\n]*Pereotukebina Tarebi|\Z)", txt, re.S)
            if m: srcnote = re.sub(r"\s+", " ", m.group(1)).strip(); srcnote = re.sub(r"\s*Core [A-Za-z ,]+ for (the GP AKT|General Practice)\s*·?\s*$", "", srcnote)
            continue
        if stop: continue
        if not stars:
            m = re.search(r"AKT RELEVANCE\s*(★+)", txt)
            if m: stars = len(m.group(1))
        root, dots = page_model(page, styleA); ART["page"] = page
        # title card and AKT angle on the first page
        for bx in list(root.kids):
            if not isinstance(bx, Box): continue
            t = plain(render_kids(bx.kids, dots, 1))
            if styleA and pn == p0 - 1 and bx.fill and lum(bx.fill) < 0.6 and bx.r[1] < 130 and re.search(r"TOPIC \d+", t):
                big = [l for blk in bx.kids if isinstance(blk, TextBlock) for l in blk.lines]
                title = " ".join(l.text.strip() for l in big if l.size >= 15)
                number = re.search(r"TOPIC (\d+)", t).group(1).zfill(2)
                sources = " ".join(l.text.strip() for l in big if l.size < 15 and not re.match(r"TOPIC \d+", l.text.strip()))
                root.kids.remove(bx); continue
            if pn == p0 - 1 and bx.fill and lum(bx.fill) < 0.3 and bx.r[1] < 120:
                big = [l for blk in bx.kids if isinstance(blk, TextBlock) for l in blk.lines]
                title = " ".join(l.text.strip() for l in big if l.size >= 18 and "Bricolage" in l.font and not re.fullmatch(r"\d+", l.text.strip()))
                number = next((l.text.strip() for l in big if re.fullmatch(r"\d{1,2}", l.text.strip())), "")
                sources = " ".join(l.text.strip() for l in big if l.size < 12)
                root.kids.remove(bx); continue
            if t.startswith("The AKT angle"):
                angle = render_kids(bx.kids, dots, 1); root.kids.remove(bx); continue
        # step headers: a row with a STEP badge
        rows = rows_of(root.kids)
        for row in rows:
            rtext = " ".join(plain(node_html(x, dots, 0)) for x in row)
            mA = styleA and len(row) == 1 and isinstance(row[0], Box) and row[0].fill and lum(row[0].fill) < 0.45 and re.match(r"^(\d)\.\s+([A-Z][A-Z /&]+?)(\s*\(continued\))?\s*[-–:]\s*(.+)$", rtext)
            if mA:
                n = int(mA.group(1)); nm = mA.group(2).strip().title().replace(" / ", " / ")
                if n == 5: stop = True; break
                if mA.group(3) and cur and cur["n"] == n:
                    cur["html"].append(f'<h2 class="sh cont">{E(rtext)}</h2>'); continue
                cur = {"n": n, "t": nm, "sub": mA.group(4).strip(), "html": [], "barA": rtext}; steps.append(cur); continue
            m = re.match(r"^(?:S\s?T\s?E\s?P)\s*(\d)\s+(.+)$", rtext)
            if m and len(rtext) < 120 and any(isinstance(x, Box) and (x.r[3] - x.r[1]) < 24 for x in row):
                n = int(m.group(1)); rest = m.group(2).strip()
                ls = [l for x in row if isinstance(x, TextBlock) for l in x.lines]
                big = next((l.text.strip() for l in ls if l.size >= 13), rest.split("  ")[0])
                sub = " ".join(l.text.strip() for l in sorted(ls, key=lambda l: l.bbox[1]) if l.size < 10 and any(s_.ital for s_ in l.spans))
                if n == 5 and re.search(r"Question", big): stop = True; break
                cur = {"n": n, "t": big, "sub": sub, "html": []}; steps.append(cur); continue
            if cur is None:
                cur = {"n": 0, "t": "Intro", "sub": "", "html": []}; steps.append(cur)
            cur["html"].append(render_kids(row, dots, 0) if len(row) > 1 else node_html(row[0], dots, 0))
    # questions from the walkthrough
    qs = []
    if walk and os.path.exists(walk):
        src = open(walk, encoding="utf-8").read()
        m = re.search(r"const QS=(\[.*?\]);\n", src, re.S)
        if m:
            qs = json.loads(subprocess.run(["node", "-e", "console.log(JSON.stringify(" + m.group(1) + "))"], capture_output=True, text=True).stdout)
    # readiness: bands, themes, checklist
    bands, themes, ticks, pace = [], [], [], ""
    for page in readiness_pages:
        t = page.get_text()
        for m in re.finditer(r"(\d+)\s*[–-]\s*(\d+)\n([A-Z][A-Za-z’ -]{2,30})\n((?:.+\n){1,6}?)(?=\d+\s*[–-]\s*\d+\n|Which questions)", t):
            body = re.sub(r"\s+", " ", m.group(4)).strip(); body = re.sub(r"(\w)- (\w)", r"\1\2", body)
            days = 14 if re.search(r"2 weeks", body) else 7 if re.search(r"(a|one) week", body) else 2 if re.search(r"48 hours", body) else 0
            bands.append([int(m.group(1)), int(m.group(2)), m.group(3), body, days])
        rroot, _ = page_model(page)
        def tabs(n):
            for k in n.kids:
                if isinstance(k, Table): yield k
                elif isinstance(k, Box): yield from tabs(k)
        for T in tabs(rroot):
            def ctext(c):
                by = {}
                for (l, sp) in c: by.setdefault(id(l), (l, []))[1].append(sp)
                return plain(join(["".join(x.t for x in sps) for l, sps in sorted(by.values(), key=lambda v: v[0].bbox[1])]))
            hdr = [ctext(c) for r in T.rows if r["head"] for c in r["cells"]]
            if not hdr or not hdr[0].startswith("Theme"): continue
            for r in T.rows:
                if r["head"]: continue
                cells = [ctext(c) for c in r["cells"]]
                qcell = next((x for x in cells if re.search(r"Q\d", x)), "")
                qn = [int(x) for x in re.findall(r"Q(\d+)", qcell)]
                if not qn: break
                theme = re.sub(r"\s+", " ", re.sub(r"Q\d+\s*,?", " ", cells[0])).strip(" ,")
                go = next((x for x in cells if re.search(r"Step \d", x) and x is not qcell), next((x for x in cells if re.search(r"Step \d", x)), ""))
                go = re.sub(r"^.*?(Step \d)", r"\1", go) if go else ""
                themes.append({"t": theme, "q": qn, "go": go, "d": cells[-1] if len(cells) > 2 else ""})
        # memory checklist: each item sits beside a small square tick box
        sq = sorted([g["rect"] for g in page.get_drawings() if 6 < g["rect"].width < 13 and 6 < g["rect"].height < 13 and g["type"] in ("s", "fs")], key=lambda r: (round(r.y0), r.x0))
        if sq:
            tl = [Line(l) for b_ in page.get_text("dict")["blocks"] if b_["type"] == 0 for l in b_["lines"]]
            for r in sq:
                nxt = [q.y0 for q in sq if abs(q.x0 - r.x0) < 5 and q.y0 > r.y0 + 2]
                ylim = min(nxt) - 2 if nxt else r.y0 + 30
                ls = [l for l in tl if r.x1 + 1 < l.bbox[0] < r.x1 + 30 and r.y0 - 5 <= l.bbox[1] < ylim and l.text.strip()]
                if ls: ticks.append(plain(join([l.text.strip() for l in sorted(ls, key=lambda l: l.bbox[1])])))
        mm = re.search(r"Exam pace:\s*(.*?)(?:\n[^\n]*(?:Pereotukebina|for the GP AKT ·|for General Practice ·)|\Z)", t, re.S)
        if mm: pace = re.sub(r"\s+", " ", mm.group(1)).strip()
    if styleA and scoreA:
        bands = [[b[0], b[1], {0: "Not yet"}.get(b[0], "Exam-ready" if b[1] >= 10 else "Nearly there"), b[2][:1].upper() + b[2][1:] + ".", 14 if b[1] >= 10 else 7 if b[0] > 0 else 2] for b in scoreA]
    return dict(styleA=styleA, hookA=hookA, srcnote=srcnote, title=title or lesson, number=number, sources=sources, stars=stars, angle=angle, steps=steps, qs=qs, bands=bands, themes=themes, ticks=ticks, pace=pace)

STOPW = set("the a an of and or to in on for with is are be by as at it its this that not no if from than then but which who what when how can may questions test four things five three topic plus".split())
def toks(s): return {w for w in re.findall(r"[a-z0-9]+", plain(s).lower()) if w not in STOPW and len(w) > 2}
def radar_from_walk(walk, qs, steps):
    src = open(walk, encoding="utf-8").read()
    m = re.search(r'\{ch:0,.*?b:(\[\[.*?\]\])\}', src)
    if not m: return []
    try: narr = json.loads(m.group(1))
    except Exception: return []
    items = [x[1].strip() for x in narr[1:] if len(x) > 1]
    items = [re.sub(r"^(And|Plus)\s+", "", re.sub(r"[.]$", "", it)).strip() for it in items if it]
    items = [it[:1].upper() + it[1:] for it in items]
    if not items: return []
    it_t = [toks(it) for it in items]
    assign = [[] for _ in items]
    for qi, q in enumerate(qs):
        qt = toks(q[0] + " " + q[1][q[2]] + " " + q[3])
        sc = [len(t & qt) + 0.01 * (len(items) - k) for k, t in enumerate(it_t)]
        k = max(range(len(items)), key=lambda k: sc[k])
        if sc[k] >= 1: assign[k].append(qi + 1)
    out = []
    for k, it in enumerate(items):
        st = max(steps, key=lambda s: len(it_t[k] & toks("".join(s["html"])))) if steps else None
        out.append({"t": it, "d": "", "q": assign[k], "go": f"st{st['n']}" if st else None, "steps": [st["n"]] if st else []})
    return out

def bandsA(T):
    if not T.get("styleA"): return ""
    bc = ["var(--ok)", "var(--blue)", "var(--red)"]
    bh = "".join(f'<div data-min="{b[0]}" data-max="{b[1]}" style="--bc:{bc[min(i,2)]}"><span class="s">{b[0] if b[0] else "Under " + str(b[1]+1)}{"" if not b[0] else "-" + str(b[1])}</span><b>{E(b[2])}</b>{E(b[3])}</div>' for i, b in enumerate(T["bands"]))
    return (f'<h3>Score yourself</h3><div class="bands">{bh}</div>' if bh else "") + (f'<div class="hook"><b>Memory hook:</b> {E(T["hookA"])}</div>' if T.get("hookA") else "")

# ---------------------------------------------------------------- page
COLS = {1: "var(--s1)", 2: "var(--s2)", 3: "var(--s3)", 4: "var(--s4)", 5: "var(--s5)"}
def build(info, cat, catname, lesson_name, lesson_file, walk_file, guide_name):
    T = info
    steps = [s for s in T["steps"] if "".join(s["html"]).strip()]
    radar = []
    if not T["themes"] and walk_file and os.path.exists(walk_file) and T["qs"]:
        radar = radar_from_walk(walk_file, T["qs"], steps)
        ov = json.load(open(os.path.join(ROOT, "tools", "radar-overrides.json"))).get(f"{cat}/{lesson_file}")
        if ov and len(ov) == len(radar):
            for r, q in zip(radar, ov): r["q"] = q
    for i, th in enumerate(T["themes"]):
        sn = [int(x) for x in re.findall(r"Step (\d)", th["go"])]
        radar.append({"t": th["t"], "d": th["d"], "q": th["q"], "go": f"st{sn[0]}" if sn else None, "steps": sn})
    sec = []
    for s in steps:
        n = s["n"]; hs = [str(i + 1) for i, r in enumerate(radar) if n in r["steps"]]
        qn = sorted({q for r in radar if n in r["steps"] for q in r["q"]})
        hsattr = f' data-hs="{",".join(hs)}" data-q="{",".join(map(str, qn))}"' if hs else ""
        head = f'<div class="sh" id="st{n}"{hsattr}><span class="badge">{E(s.get("badge") or "STEP " + str(n))}</span><span class="t">{E(s["t"])}</span><span class="r">{E(s["sub"])}</span></div>' if (n or s.get("badge")) else ""
        if T.get("styleA") and n: head = f'<h2 class="sh" id="st{n}"{hsattr}>{E(s.get("barA") or (str(n) + ". " + s["t"].upper()))}</h2>'
        # case first: a question that tests this step
        cq = next((q for r in radar if n in r["steps"] for q in r["q"]), None)
        think = ""
        if n and cq and T["qs"] and cq <= len(T["qs"]):
            stem = plain(T["qs"][cq - 1][0])
            think = f'<div class="think" data-case="{html.escape(stem)}" data-q="How would you answer this? Open the step and check."></div>'
        elif n and s["sub"]:
            think = f'<div class="think" data-q="{html.escape(s["sub"].rstrip("?") + "?" if s["sub"].endswith("?") else "Before you read: " + s["sub"].lower() + ". What do you already know?")}"></div>'
        label = f'{n} {s["t"]}' if 1 <= n <= 4 else (s["t"] if s.get("badge") else "Intro")
        sec.append(f'<section class="step" data-t="{E(label)}">{head}{think}<div class="body">{"".join(s["html"])}</div></section>')
    nq = len(T["qs"])
    sec.append(f'''<section class="step" data-t="5 Questions"><div class="sh" id="st5"><span class="badge">STEP 5</span><span class="t">AKT Questions</span><span class="r">Choose the single best answer</span></div>
<p>The answer and explanation appear as soon as you answer each question.</p><div id="qz"></div>{bandsA(T)}
<details style="margin-top:14px"><summary style="cursor:pointer;font-weight:700">All answers and explanations</summary><div class="tw" style="margin-top:8px"><table class="akey"><thead><tr><th>Q</th><th>Ans</th><th>Explanation</th></tr></thead><tbody id="akey"></tbody></table></div></details>{f'<p class="small" style="margin-top:12px">{E(T["srcnote"])}</p>' if T.get("srcnote") else ""}</section>''')
    if (T["bands"] or T["themes"]) and not T.get("styleA"):
        bc = ["var(--ok)", "var(--blue)", "var(--s3)", "var(--red)"]
        bh = "".join(f'<div data-min="{b[0]}" data-max="{b[1]}" style="--bc:{bc[min(i,3)]}"><span class="s">{b[0]}-{b[1]}</span><b>{E(b[2])}</b>{E(b[3])}</div>' for i, b in enumerate(T["bands"]))
        th = "".join(f'<tr data-q="{",".join(map(str, t["q"]))}"><td class="k">{E(t["t"])}</td><td>{", ".join("Q"+str(q) for q in t["q"])}</td><td>{E(t["go"])}</td><td>{E(t["d"])}</td></tr>' for t in T["themes"])
        tk = "".join(f"<li>{E(x)}</li>" for x in T["ticks"])
        sec.append(f'''<section class="step" data-t="Readiness" data-c="var(--ok)"><div class="sh"><span class="badge">READINESS</span><span class="t">Your AKT readiness</span><span class="r">Score yourself, then act on the band</span></div>
<p class="small">Your band and the themes you missed light up once you finish the questions in Step 5.</p><div class="bands">{bh}</div>
{f'<h3>Which questions you missed tells you what to revisit</h3><div class="tw"><table><thead><tr><th>Theme</th><th>Questions</th><th>Go back to</th><th>If you missed these, the gap is…</th></tr></thead><tbody>{th}</tbody></table></div>' if th else ""}
{f'<h3>Before you move on: can you state these from memory?</h3><p class="small">Tick each one you can say without looking.</p><ul class="tick" id="tick">{tk}</ul>' if tk else ""}
{f'<div class="pearl2"><span class="lb">EXAM PACE</span>{E(T["pace"])}</div>' if T["pace"] else ""}</section>''')
    bandsjs = [[b[0], b[2], b[3], ["var(--ok)", "var(--blue)", "var(--s3)", "var(--red)"][min(i, 3)], b[4]] for i, b in enumerate(T["bands"])] or [[9, "Exam-ready", "Move on, and re-test once in 2 weeks.", "var(--ok)", 14], [7, "Nearly there", "Revisit the steps behind the questions you missed.", "var(--blue)", 7], [0, "Not yet", "Work through the steps again, then retry.", "var(--red)", 2]]
    L = {"name": lesson_name, "walk": os.path.basename(walk_file) if walk_file else None, "qs": T["qs"], "bands": bandsjs}
    if radar and any(r["q"] for r in radar):
        L["radarHead"] = f"{lesson_name} questions test {len(radar)} things" if T.get("styleA") else "What the AKT asks about this topic"
        L["angle"] = re.sub(r"^\s*<p>\s*<b[^>]*>The AKT angle:</b>\s*", "<p>", T["angle"])
        L["radar"] = [{"t": r["t"], "d": r["d"], "q": r["q"], "go": r["go"] or "st1"} for r in radar]
    stars = "★" * (T["stars"] or 0)
    num = T["number"] or ""
    return f'''<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<script src="/theme.js"></script>
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{E(lesson_name)} · {E(catname)} · Road to GP</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=IBM+Plex+Mono:wght@600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/lesson/full.css">
<script src="/sync.js"></script>
</head>
<body class="{"clin" if T.get("styleA") else "stat"}">
<div class="wrap">
<nav class="crumbs" aria-label="Breadcrumb"><a href="../">← Home</a> › <a href="./">{E(catname)}</a></nav>
{f'<header class="banner"><div class="k">TOPIC {int(num or 0)}</div><h1>{E(lesson_name)}</h1><div class="m">{E(T["sources"])}{f" <span class=\"yld\" style=\"color:#ffd36b\">AKT relevance {stars}</span>" if stars else ""}</div></header>' if T.get("styleA") else f'<header class="banner"><div class="no">{E(num)}</div><div><h1>{E(lesson_name)}</h1><div class="m">{E(T["sources"])}{f" <span class=\"yld\" style=\"color:#ffd36b\">AKT relevance {stars}</span>" if stars else ""}</div></div></header>'}
<p class="sub">Everything in this topic of {E(guide_name)}, in the guide's own steps. Start with the exam radar, read each step, then test yourself.</p>
<div class="modes"><span class="on">Full lesson</span>{f'<a href="{os.path.basename(walk_file)}">Narrated walkthrough</a>' if walk_file else ""}</div>
<nav id="rail" aria-label="Steps"></nav>
<div class="bar"><span id="bar"></span></div>
<main id="stage">
{"".join(sec)}
</main>
<div class="pager"><button class="btn g" id="pprev">← Back</button><button class="btn" id="pnext">Next</button></div>
</div>
<script>
window.LESSON={json.dumps(L, ensure_ascii=False)};
document.getElementById("akey").innerHTML=LESSON.qs.map((q,i)=>`<tr><td>Q${{i+1}}</td><td>${{"ABCDE"[q[2]]}}</td><td><b>${{q[1][q[2]]}}.</b> ${{q[3]}}</td></tr>`).join("");
(function(){{const k="rtg-tick:"+location.pathname,s=JSON.parse(localStorage.getItem(k)||"[]");document.querySelectorAll("#tick li").forEach((l,i)=>{{l.classList.toggle("y",s.includes(i));l.onclick=()=>{{const j=s.indexOf(i);j<0?s.push(i):s.splice(j,1);l.classList.toggle("y");localStorage.setItem(k,JSON.stringify(s))}}}})}})();
</script>
<script src="/lesson/full.js"></script>
<script src="/time.js" defer></script>
<script src="/studied.js"></script>
</body>
</html>
'''

if __name__ == "__main__":
    pdf, p0, p1, cat, lesson = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4], sys.argv[5]
    walk = sys.argv[6] if len(sys.argv) > 6 else None
    info = convert(pdf, p0, p1, cat, lesson, walk)
    print(json.dumps({k: (v if k not in ("steps",) else [(s["n"], s["t"], len("".join(s["html"]))) for s in v]) for k, v in info.items() if k not in ("qs", "angle")}, ensure_ascii=False, indent=1)[:3000])
