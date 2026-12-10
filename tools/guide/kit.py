#!/usr/bin/env python3
"""Road to GP · authoring kit for new Core clinical guides.

A guide is a Python file (tools/guide/guides/<id>.py) that builds topics from the blocks below.
Each block renders twice: as guide HTML (WeasyPrint → PDF, Cardiology layout) and as full-lesson HTML
(/lesson/full.js engine, same layout and the same content), so the PDF and the lesson never drift apart.

Inline shorthand in any text: **bold**, ==red key phrase==, ->  becomes →, >= <= become ≥ ≤."""
import re, html

COL = {1: "#2f66d0", 2: "#0b8577", 3: "#b86e00", 4: "#7b46c7", 5: "#b3263a", 0: "#16212a", 6: "#0e7490", 7: "#4a5568"}
DSTEP = {1: ("Recognise", "How does it present?"), 2: ("Diagnose", "Criteria and investigations"),
         3: ("Manage", "Next best step"), 4: ("Prescribe / Refer", "Treatment, dose, monitoring, referral"),
         0: ("The basics", "What it is, and why it happens"), 6: ("Worked example", "One exam case, step by step"),
         7: ("One-page summary", "What to remember")}
BADGE = {0: "START HERE", 6: "WORKED EXAMPLE", 7: "SUMMARY"}

def ink(s):
    s = html.escape(str(s), quote=False)
    s = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", s)
    s = re.sub(r"==(.+?)==", r'<em class="r">\1</em>', s)
    s = s.replace("-&gt;", "→").replace("&gt;=", "≥").replace("&lt;=", "≤")
    return s

def lk(s):  # lesson version of inline text
    return ink(s).replace('<em class="r">', '<b style="color:var(--red)">').replace("</em>", "</b>")

def plain(s): return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", ink(s))).replace("&amp;", "&").strip()

def items_pdf(items):
    out, bl = [], []
    for it in items:
        if isinstance(it, str) and it.startswith("~"):
            if bl: out.append('<ul class="bl">' + "".join(bl) + "</ul>"); bl = []
            out.append(f'<p>{ink(it[1:])}</p>')
        else: bl.append(f"<li>{ink(it)}</li>")
    if bl: out.append('<ul class="bl">' + "".join(bl) + "</ul>")
    return "".join(out)

def items_les(items):
    out, bl = [], []
    for it in items:
        if isinstance(it, str) and it.startswith("~"):
            if bl: out.append('<ul class="b">' + "".join(bl) + "</ul>"); bl = []
            out.append(f'<p>{lk(it[1:])}</p>')
        else: bl.append(f"<li>{lk(it)}</li>")
    if bl: out.append('<ul class="b">' + "".join(bl) + "</ul>")
    return "".join(out)

class Block:
    def pdf(self, k): return ""
    def les(self, k): return ""
    def text(self): return ""

class card(Block):
    """card(heading, [items], note=, kind='' | 'soft' | 'tint' | 'solid')  · items starting with ~ are paragraphs"""
    def __init__(self, h, items, note=None, kind=""):
        self.h, self.items, self.note, self.kind = h, items, note, kind
    def pdf(self, k):
        return (f'<div class="cd {self.kind}">{f"<h4>{ink(self.h)}</h4>" if self.h else ""}{items_pdf(self.items)}'
                f'{f"<p class=note>{ink(self.note)}</p>" if self.note else ""}</div>')
    def les(self, k):
        c = COL[k]
        if self.kind == "solid":
            st, cl = f"--bf:{c}", "bx dk"
        elif self.kind == "soft": st, cl = "--bf:#f4f6f6", "bx"
        elif self.kind == "tint": st, cl = f"--bf:{c}1a;--bs:{c}", "bx"
        else: st, cl = "", "bx"
        return (f'<div class="{cl}" style="{st}">{f"<h4>{lk(self.h)}</h4>" if self.h else ""}{items_les(self.items)}'
                f'{f"<p class=small>{lk(self.note)}</p>" if self.note else ""}</div>')
    def text(self): return " ".join([self.h or ""] + [plain(i.lstrip("~")) for i in self.items] + [self.note or ""])

class row(Block):
    def __init__(self, *cards, w=None): self.cards, self.w = cards, w
    def pdf(self, k):
        ws = self.w or [1] * len(self.cards)
        return '<div class="row">' + "".join(f'<div style="width:{100*w/sum(ws):.1f}%" class="rc">{c.pdf(k)}</div>' for c, w in zip(self.cards, ws)) + "</div>"
    def les(self, k):
        ws = self.w or [1] * len(self.cards)
        return f'<div class="gr" style="--gc:{" ".join(f"minmax(0,{w}fr)" for w in ws)}">' + "".join(f"<div>{c.les(k)}</div>" for c in self.cards) + "</div>"
    def text(self): return " ".join(c.text() for c in self.cards)

class table(Block):
    """table([head...], [[cells]...], title=, w=[relative widths], note=)"""
    def __init__(self, head, rows, title=None, w=None, note=None, k=None):
        self.head, self.rows, self.title, self.w, self.note, self.k = head, rows, title, w, note, k
    def pdf(self, k):
        k = self.k or k
        cg = "".join(f'<col style="width:{x}%">' for x in self._pct()) if self.w else ""
        return (f'{f"<h3 class=tt style=color:var(--k)>{ink(self.title)}</h3>" if self.title else ""}<table class="t k{k}">{cg}<thead><tr>'
                + "".join(f"<th>{ink(h)}</th>" for h in self.head) + "</tr></thead><tbody>"
                + "".join("<tr>" + "".join(f"<td>{ink(c)}</td>" for c in r) + "</tr>" for r in self.rows) + "</tbody></table>"
                + (f'<p class="note" style="margin:-6pt 0 12pt">{ink(self.note)}</p>' if self.note else ""))
    def _pct(self):
        t = sum(self.w); return [round(100 * x / t, 1) for x in self.w]
    def les(self, k):
        c = COL[self.k or k]
        return (f'{f"<h3>{lk(self.title)}</h3>" if self.title else ""}<div class="tw"><table class="cv"><thead><tr>'
                + "".join(f'<th style="background:{c}">{lk(h)}</th>' for h in self.head) + "</tr></thead><tbody>"
                + "".join("<tr>" + "".join(f'<td{" class=k" if j == 0 else ""}>{lk(x) if j else "<b>" + lk(x) + "</b>"}</td>' for j, x in enumerate(r)) + "</tr>" for r in self.rows)
                + "</tbody></table></div>" + (f'<p class="small">{lk(self.note)}</p>' if self.note else ""))
    def text(self): return " ".join(plain(x) for r in [self.head] + self.rows for x in r) + " " + (self.title or "") + " " + (self.note or "")

class flow(Block):
    """flow((title, text), (title, text), ...) – boxes joined by arrows"""
    def __init__(self, *boxes, title=None): self.boxes, self.title = boxes, title
    def pdf(self, k):
        parts = []
        for i, (t, x) in enumerate(self.boxes):
            if i: parts.append('<div class="ar">→</div>')
            parts.append(f'<div class="fb"><b>{ink(t)}</b>{ink(x)}</div>')
        return (f'<h3 class=tt style=color:var(--k)>{ink(self.title)}</h3>' if self.title else "") + '<div class="flow">' + "".join(parts) + "</div>"
    def les(self, k):
        c = COL[k]; cols = []; parts = []
        for i, (t, x) in enumerate(self.boxes):
            if i: cols.append("minmax(0,10fr)"); parts.append(f'<div style="display:flex;align-items:center;justify-content:center;color:{c};font-size:22px">→</div>')
            cols.append("minmax(0,114fr)")
            parts.append(f'<div><div class="bx st" style="--bf:#ffffff;--bs:{c}"><p><b style="color:{c}">{lk(t)}</b></p><p>{lk(x)}</p></div></div>')
        return (f"<h3>{lk(self.title)}</h3>" if self.title else "") + f'<div class="gr" style="--gc:{" ".join(cols)}">' + "".join(parts) + "</div>"
    def text(self): return " ".join(plain(t) + " " + plain(x) for t, x in self.boxes) + " " + (self.title or "")

class pearl(Block):
    def __init__(self, text, label="AKT PEARL"): self.t, self.label = text, label
    def pdf(self, k): return f'<div class="pearl"><span class="lb">{ink(self.label)}</span><p>{ink(self.t)}</p></div>'
    def les(self, k): return f'<div class="pearl2"><span class="lb">{lk(self.label)}</span>{lk(self.t)}</div>'
    def text(self): return plain(self.t)

class trap(Block):
    def __init__(self, h, items): self.h, self.items = h, items if isinstance(items, list) else ["~" + items]
    def pdf(self, k): return f'<div class="trap"><h4>{ink(self.h)}</h4>{items_pdf(self.items)}</div>'
    def les(self, k): return f'<div class="trap"><h4>{lk(self.h)}</h4>{items_les(self.items)}</div>'
    def text(self): return self.h + " " + " ".join(plain(i.lstrip("~")) for i in self.items)

class head(Block):
    def __init__(self, t): self.t = t
    def pdf(self, k): return f'<h3 class="tt" style="color:var(--k)">{ink(self.t)}</h3>'
    def les(self, k): return f"<h3>{lk(self.t)}</h3>"
    def text(self): return plain(self.t)

class para(Block):
    def __init__(self, t): self.t = t
    def pdf(self, k): return f"<p>{ink(self.t)}</p>"
    def les(self, k): return f"<p>{lk(self.t)}</p>"
    def text(self): return plain(self.t)

class step:
    def __init__(self, n, *blocks, t=None, sub=None, badge=None):
        self.n, self.blocks = n, blocks
        self.t = t or DSTEP[n][0]; self.sub = sub or DSTEP[n][1]
        self.badge = badge or BADGE.get(n) or f"STEP {n}"

APPLIED = re.compile(r"\b(\d+[- ](year|month|week|day)s?[- ]old|aged \d|\d+ (years|months|weeks|days) old|newborn|baby|boy|girl|man|woman|mother|father|parent|teenager|toddler|student|nurse|practice|surgery|GP|registrar|health visitor|midwife|clinic|patient)\b", re.I)

class Q:
    """A single-best-answer question. New format (agreed 8 Dec 2026): every question carries
    lp = the learning point (the one thing to remember, plain English), why = why the answer is right,
    wrong = {letter: why that option is wrong} for all four wrong options, trap = what makes people pick wrong,
    go = the step number (0-4) where the point is taught."""
    def __init__(self, stem, opts, ans, why, lead=None, lp=None, wrong=None, trap=None, go=None, fixed=False):
        assert len(opts) == 5, stem
        self.stem, self.opts, self.ans, self.why = stem, opts, "ABCDE".index(ans), why
        self.lead = lead  # bold lead of the explanation (defaults to the correct option)
        self.lp, self.trap, self.go, self.fixed = lp, trap, go, fixed
        self.wrong = ["" if k == self.ans else (wrong or {}).get("ABCDE"[k], "") for k in range(5)]
        if lp: assert all(self.wrong[k] for k in range(5) if k != self.ans), ("every wrong option needs a reason", stem)
        # applied-question check (agreed 10 Dec 2026): new-format questions must be built on a patient or a real practice situation
        if lp: assert APPLIED.search(stem), ("recall question: the stem needs a patient or practice situation", stem[:80])

DEFAULT_BANDS = [
    (9, 10, "Exam-ready", "You can apply this topic under exam conditions. Move on, and re-test once in 2 weeks to lock it in.", 14),
    (7, 8, "Nearly there", "The knowledge is in place but one area is leaking marks. Revisit only the themes you missed (table below), then re-test within a week.", 7),
    (5, 6, "Shaky", "You recognise the topic but the decisions aren’t automatic yet. Re-read Steps 3 and 4 actively, then repeat the questions in 48 hours.", 2),
    (0, 4, "Not yet", "Work through all four steps again before reattempting. {focus}", 0)]

class topic:
    def __init__(self, slug, title, meta, stars, sources, angle, steps, qs, themes, ticks, pace, srcnote, focus="Focus on the red-flag and referral rules first: they carry the most marks.", bands=None, walk=None):
        self.slug, self.title, self.meta, self.stars, self.sources, self.angle = slug, title, meta, stars, sources, angle
        self.steps, self.qs, self.themes, self.ticks, self.pace, self.srcnote = steps, qs, themes, ticks, pace, srcnote
        self.bands = bands or [(a, b, c, d.format(focus=focus), e) for a, b, c, d, e in DEFAULT_BANDS]
        assert len(qs) == 10, (slug, len(qs))
        # spread the answer letters (agreed 8 Dec 2026): new-format questions have their answer moved to a balanced,
        # repeatable position by swapping two options; questions whose options are in a meaningful order are marked fixed
        import random
        targets = [0, 1, 2, 3, 4] * 2; random.Random(slug).shuffle(targets)
        for q, t in zip(qs, targets):
            if not q.lp or q.fixed or q.ans == t: continue
            a = q.ans
            q.opts = list(q.opts); q.opts[a], q.opts[t] = q.opts[t], q.opts[a]
            q.wrong[a], q.wrong[t] = q.wrong[t], q.wrong[a]
            q.ans = t
        for t in themes:
            for q in t[1]: assert 1 <= q <= 10

def load_topics(guide_file):
    """topics live in guides/<id>/NN-slug.py, each defining T = topic(...)"""
    import glob, os
    d = os.path.splitext(guide_file)[0]
    out = []
    for f in sorted(glob.glob(os.path.join(d, "[0-9]*-*.py")), key=lambda p: int(os.path.basename(p).split("-")[0])):
        ns = {"__file__": f}
        exec(compile(open(f).read(), f, "exec"), ns)
        ns["T"].no = int(os.path.basename(f).split("-")[0]); out.append(ns["T"])
    return out

def enrich(T, basics, pre=None, post=None, example=None, summary=None, pace=None):
    """Upgrade an existing topic to the richer format (FORMAT.md) without retyping its verified steps:
    basics = blocks for step 0; pre/post = {n: [blocks]} added before/after step n's blocks;
    example = blocks for step 6; summary = blocks for step 7."""
    pre, post = pre or {}, post or {}
    for s in T.steps:
        s.blocks = tuple(pre.get(s.n, [])) + tuple(s.blocks) + tuple(post.get(s.n, []))
    T.steps = [step(0, *basics)] + [s for s in T.steps if 1 <= s.n <= 4] + \
              ([step(6, *example)] if example else []) + ([step(7, *summary)] if summary else [])
    if pace: T.pace = pace
    return T
