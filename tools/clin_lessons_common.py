"""Shared helpers for clinical-format lesson generators (pd_lessons.py, lc_lessons.py)."""
import sys, re, importlib, json
sys.path.insert(0, "tools"); sys.path.insert(0, "/home/claude/af")
from make_lesson import build

TAG = {1: "STEP 1 · RECOGNISE", 2: "STEP 2 · DIAGNOSE", 3: "STEP 3 · MANAGE", 4: "STEP 4 · PRESCRIBE / REFER"}
TRAP = ["True", "Trap"]
CH = 'const CH=["Intro","1 Recognise","2 Diagnose","3 Manage","4 Prescribe","5 Quiz","Recap"];'
# non-clinical topics in a mixed guide (set Gen.nonclin = {topic numbers})
TAG2 = {1: "STEP 1 · THE IDEA", 2: "STEP 2 · THE DETAIL", 3: "STEP 3 · IN PRACTICE", 4: "STEP 4 · TRAPS"}
CH2 = 'const CH=["Intro","1 The idea","2 The detail","3 In practice","4 Traps","5 Quiz","Recap"];'
plain = lambda s: re.sub(r"<[^>]+>", "", s).replace("&amp;", "and").replace("&lt;", "under ").replace("&gt;", "over ")

class Gen:
    def __init__(self, prefix, folder, cat_id, cat_name, short, guide, pdf, tagword):
        self.prefix, self.folder, self.cat_id, self.short, self.tagword = prefix, folder, cat_id, short, tagword
        self.common = dict(cat_name=cat_name, guide=guide, pdf=pdf)
        self.SPEC = {}
        self.nonclin = set()
    def qs(self, n):
        T = importlib.import_module(f"{self.prefix}{n:02d}")
        return [{"s": q[0], "o": q[1], "a": "ABCDE".index(a[0]), "e": a[1].rstrip(".") + ". " + a[2]} for q, a in zip(T.Q, T.A)]
    def recap(self, n):
        T = importlib.import_module(f"{self.prefix}{n:02d}")
        items = re.findall(r'<div style="background:[^"]+"><b>(.*?)</b>(.*?)</div>', T.PAGES[3])
        out = [(plain(a), plain(b), f"{plain(a)}: {plain(b)}.") for a, b in items]
        a, b, s = out[-1]; out[-1] = (a, b, s + f" That's {self.short} topic {n}.")
        return dict(kind="recap", items=out)
    def intro(self, n, title, items):
        return dict(kind="intro", h="What the AKT tests", items=items,
                    say=[f"{self.short.capitalize()} topic {n}: {title.lower()}."] + [plain(i).rstrip(".") + "." for i in items])
    def topic(self, n, file, title, sources, items, scenes):
        scenes = [self.intro(n, title, items)] + scenes
        for sc in scenes:
            tg = TAG2 if n in self.nonclin else TAG
            if sc.get("ch") in tg: sc["tag"] = tg[sc["ch"]]
        self.SPEC[n] = dict(self.common, file=f"{self.folder}/{file}", num=n, title=title, sources=sources, qs=self.qs(n),
                            scenes=scenes + [dict(kind="quiz"), self.recap(n)])
    def run(self, argv):
        want = set(argv)
        for n, spec in self.SPEC.items():
            if want and str(n) not in want: continue
            order = {"intro": 0, "quiz": 5, "recap": 6}
            spec["scenes"].sort(key=lambda x: order.get(x["kind"], x.get("ch", 0)))
            out = build(spec, spec["file"])
            h = open(out).read()
            h = re.sub(r'const CH=\[[^\]]*\];', (CH2 if n in self.nonclin else CH), h, count=1)
            h = h.replace(f'tag:"TOPIC {spec["num"]}"', f'tag:"{self.tagword} {spec["num"]:02d}"')
            open(out, "w").write(h)
            print("built", out)
        Y = json.load(open("tools/yield.json"))[self.cat_id]
        rows = ",".join(json.dumps([s["title"], s["sources"], s["file"].split("/")[1], Y[str(n)]], ensure_ascii=False) for n, s in sorted(self.SPEC.items()))
        js = open("lessons.js").read()
        js2 = re.sub(r'(\{id:"%s",[^\n]*lessons:\[)\n[^\n]*\]\}' % self.cat_id, lambda m: m.group(1) + "\n  " + rows + "]}", js, count=1)
        assert js2 != js or rows in js, "lessons.js row not updated"
        open("lessons.js", "w").write(js2)

def cards(ch, h, cs, grid="g2"):
    return dict(kind="cards", ch=ch, h=h, grid=grid, cards=cs, say=[f"{c[0]}. " + ". ".join(plain(x).rstrip(".") for x in c[1]) + "." for c in cs])
def sorter(ch, h, opts, data, say="Sort each one, then press next."):
    return dict(kind="sorter", ch=ch, h=h, opts=opts, data=data, say=say)
def trap(data):
    return sorter(4, "True, or exam trap?", TRAP, data, "True, or a trap? Then press next.")
