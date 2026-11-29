"""Replace all NICE in 5 Steps entries for one study area (data.js, explain.js, cases.js)."""
import json, re
def E(i, kw, topic, src, url, lesson, steps, ex, cs): return (i, kw, topic, src, url, lesson, steps, ex, cs)
def js(s): return json.dumps(s, ensure_ascii=False)

def replace_area(cat, folder, T):
    data = open("steps/data.js").read(); expl = open("steps/explain.js").read(); cases = open("steps/cases.js").read()
    old = re.findall(r'\{id:"([^"]+)",kw:[^\n]*?cat:"%s"' % cat, data)
    for i in old:
        data = re.sub(r',?\n \{id:"%s",.*?\]\}(?=,?\n \{id:|\n\];)' % re.escape(i), "", data, count=1, flags=re.S)
        expl = re.sub(r',?\n%s:\[.*?\](?=,?\n[a-z0-9]+:\[|\n\};)' % re.escape(i), "", expl, count=1, flags=re.S)
        cases = re.sub(r',?\n%s:\[.*?\}\](?=,?\n[a-z0-9]+:\[|\n\};)' % re.escape(i), "", cases, count=1, flags=re.S)
        assert f'id:"{i}"' not in data and f"\n{i}:[" not in expl and f"\n{i}:[" not in cases, i
    add_d, add_e, add_c = [], [], []
    for (i, kw, topic, src, url, lesson, steps, ex, cs) in T:
        assert len(steps) == len(ex) == len(cs) == 5, i
        for q in cs: assert len(q[1]) == 4, (i, q)
        add_d.append(f' {{id:{js(i)},kw:{js(kw)},cat:{js(cat)},topic:{js(topic)},src:{js(src)},url:{js(url)},lesson:{js(f"../{folder}/" + lesson)},steps:[\n' + ",\n".join("  " + js(s) for s in steps) + "]}")
        add_e.append(f"{i}:{js(ex)}")
        add_c.append(f"{i}:" + js([{"k": k + 1, "s": s, "o": o, "e": f"Step {k + 1}: {e}"} for k, (s, o, e) in enumerate(cs)]))
    data = data.rstrip().rstrip("];").rstrip() + ",\n" + ",\n".join(add_d) + "\n];\n"
    expl = expl.rstrip().rstrip("};").rstrip() + ",\n" + ",\n".join(add_e) + "\n};\n"
    cases = cases.rstrip().rstrip("};").rstrip() + ",\n" + ",\n".join(add_c) + "\n};\n"
    open("steps/data.js", "w").write(data); open("steps/explain.js", "w").write(expl); open("steps/cases.js", "w").write(cases)
    print(cat, "removed", len(old), "added", len(T))
