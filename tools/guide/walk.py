"""Road to GP · builds the narrated walkthrough (<slug>-walkthrough.html) for a kit topic,
using tools/make_lesson.py (the same player as the older guides).
Scenes: intro, up to 2 card scenes per step (tables, cards, pearls), a 'safe or trap' sorter, the ten questions, a recap."""
import os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, os.path.join(ROOT, "tools")); sys.path.insert(0, HERE)
import kit
from kit import plain

TAG = {1: "STEP 1 · ", 2: "STEP 2 · ", 3: "STEP 3 · ", 4: "STEP 4 · ", 0: "START HERE · ", 6: "WORKED EXAMPLE · ", 7: "SUMMARY · "}
CHMAP = {0: 0, 1: 1, 2: 2, 3: 3, 4: 4, 6: 4, 7: 6}
CH = 'const CH=["Intro","1 {0}","2 {1}","3 {2}","4 {3}","5 Quiz","Recap"];'
COL = ["", "teal", "", "red"]

def short(s, n=170):
    s = plain(s)
    return s if len(s) <= n else s[:n].rsplit(" ", 1)[0] + "…"

def html_item(s, n=170):
    s = s.lstrip("~")
    if len(plain(s)) > n: return short(s, n)
    return kit.lk(s)

def cards_from(blocks):
    """Flatten a step's blocks into (title, [items], hot) cards plus pearls and traps."""
    out, pearls, traps = [], [], []
    lasth = None
    for b in blocks:
        if isinstance(b, kit.head): lasth = b.t; continue
        if isinstance(b, kit.para):
            out.append((short(lasth or "Key idea", 70), [html_item(b.t, 260)], "==" in b.t)); continue
        if isinstance(b, kit.table):
            for r in b.rows:
                cells = [c for c in r if plain(c)]
                if not cells: continue
                hot = any("==" in c for c in r)
                out.append((short(cells[0], 70), [html_item(c) for c in cells[1:]] or [html_item(cells[0])], hot))
        elif isinstance(b, kit.card):
            out.append((short(b.h, 70), [html_item(x) for x in b.items[:4]], any("==" in x for x in b.items)))
        elif isinstance(b, kit.row):
            for c in b.cards:
                out.append((short(c.h, 70), [html_item(x) for x in c.items[:4]], any("==" in x for x in c.items)))
        elif isinstance(b, kit.flow):
            out.append(("Pathway", [html_item(f"**{t}**: {x}") for t, x in b.boxes], False))
        elif isinstance(b, kit.pearl):
            pearls.append(b.t)
        elif isinstance(b, kit.trap):
            traps += [x.lstrip("~") for x in b.items]
    return out, pearls, traps

def say_card(t, items):
    return f"{t}. " + " ".join(plain(x).rstrip(".") + "." for x in items)

def spec_for(T, num, g):
    stitles = [s.t for s in sorted([s for s in T.steps if 1 <= s.n <= 4], key=lambda s: s.n)]
    hl = re.findall(r"==(.+?)==", T.angle)
    intro_items = [kit.lk("**" + plain(h) + "**") for h in hl[:5]] or [kit.lk(T.meta)]
    scenes = [dict(kind="intro", h="What the AKT tests", items=intro_items,
                   say=[f"Topic {num}: {plain(T.title)}."] + [plain(h).rstrip(".") + "." for h in hl[:5]])]
    all_traps, all_pearls = [], []
    for s in T.steps:
        if s.n == 7: continue  # the summary is covered by the recap
        cards, pearls, traps = cards_from(s.blocks)
        all_traps += traps; all_pearls += pearls
        chunks = [cards[i:i + 4] for i in range(0, len(cards), 4)][:3]
        for k, ch in enumerate(chunks):
            cs = [(t, it, "red" if hot else COL[(j + k) % 4]) for j, (t, it, hot) in enumerate(ch)]
            sc = dict(kind="cards", ch=CHMAP.get(s.n, 4), tag=TAG[s.n] + s.t.upper(), h=s.t + ("" if k == 0 else " (continued)"),
                      grid="g2", cards=cs, say=[say_card(t, it) for t, it, _ in cs])
            if k == len(chunks) - 1 and pearls:
                sc["pearl"] = kit.lk(pearls[0]); sc["say"].append(plain(pearls[0]))
            scenes.append(sc)
    # safe-or-trap sorter: traps plus true statements from the questions
    trues = [plain((q.lead or q.opts[q.ans])) + ": " + plain(q.why) for q in T.qs[:4]]
    data = [[short(t, 120), "Trap", "An exam trap"] for t in all_traps[:3]] + [[short(t, 120), "Correct", ""] for t in trues[:3]]
    data = [d for pair in zip(data[:3], data[3:]) for d in pair] + data[len(data) // 2 * 2:]
    if data:
        scenes.append(dict(kind="sorter", ch=4, tag=TAG[4] + stitles[3].upper(), h="Correct, or exam trap?", opts=["Correct", "Trap"],
                           data=data, say="Correct, or a trap? Sort each one, then press next."))
    scenes.append(dict(kind="quiz"))
    rec = [(plain(t), plain(gap), f"{plain(t)}: {plain(gap)}.") for t, _q, _go, gap in T.themes][:5]
    if all_pearls and len(rec) < 6:
        rec.append(("Pearl", short(all_pearls[-1], 140), short(all_pearls[-1], 300)))
    scenes.append(dict(kind="recap", items=rec))
    qs = [{"s": plain(q.stem), "o": [plain(o) for o in q.opts], "a": q.ans, "e": plain((q.lead or q.opts[q.ans]) + ". " + q.why)} for q in T.qs]
    return dict(cat_name=g.NAME, guide=g.GUIDE["full_title"], pdf=g.FILE + ".pdf", file=f"{g.ID}/{T.slug}-walkthrough.html",
                num=num, title=plain(T.title), sources=T.meta, qs=qs, scenes=scenes), stitles

def build_walk(g, T, num):
    keep = os.path.join(ROOT, g.ID, T.slug + "-walkthrough.html")
    if getattr(g, "KEEP_WALK", False) and os.path.exists(keep):
        return os.path.relpath(keep, ROOT)  # hand-made walkthrough: leave untouched
    cwd = os.getcwd(); os.chdir(ROOT)
    try:
        import make_lesson
        make_lesson.BASE = 'cardiology/syncope-walkthrough.html'
        spec, st = spec_for(T, num, g)
        out = make_lesson.build(spec, spec["file"])
        h = open(out).read()
        h = re.sub(r'const CH=\[[^\]]*\];', CH.format(*[x.split(" ")[0] if len(x) > 14 else x for x in st]), h, count=1)
        h = h.replace(f'tag:"TOPIC {num}"', f'tag:"TOPIC {num:02d}"')
        open(out, "w").write(h)
        return out
    finally:
        os.chdir(cwd)
