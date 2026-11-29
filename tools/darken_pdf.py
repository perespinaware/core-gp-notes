"""Make a dark-theme copy of a guide PDF (vector, text stays selectable).
Every fill and stroke colour is mapped to its dark-theme partner: lightness is flipped
(white paper -> deep slate, dark ink -> near white) while hue and saturation are kept,
and a dark background is laid under each page. The cover (page 1) is already dark and is left as is.
Usage: python3 darken.py in.pdf [out.pdf]"""
import sys, colorsys, pikepdf
from pikepdf import Operator, Name

BG = (0.071, 0.098, 0.122)   # #12191f page background

def dk(r, g, b):
    h, l, s = colorsys.rgb_to_hls(r, g, b)
    l2 = 0.94 - 0.84 * l
    if s > 0.25 and 0.25 < l < 0.75: l2 = min(max(l2, 0.55), 0.72)   # keep accent colours bright enough on dark
    return colorsys.hls_to_rgb(h, l2, s)

def num(x): return float(x)

def lum(rgb): return colorsys.rgb_to_hls(*rgb)
def fill_map(rgb):
    h, l, s = lum(rgb)
    if s > 0.3 and 0.2 < l < 0.8: return rgb                      # accent fills (headers, badges) keep their colour; white text stays readable
    if l < 0.3: return colorsys.hls_to_rgb(h, 0.17 + 0.1 * l, min(s, 0.3))   # dark panels (banners) become raised dark surfaces
    return dk(*rgb)
def text_map(rgb):
    h, l, s = lum(rgb)
    if l > 0.7: return colorsys.hls_to_rgb(h, min(l, 0.95), s)      # light text sits on coloured or dark fills: keep it light
    return dk(*rgb)

PAINT_FILL = {"f", "F", "f*", "B", "B*", "b", "b*"}
PAINT_TEXT = {"Tj", "TJ", "'", '"'}
def to_rgb(o, operands):
    if o in ("rg", "RG", "sc", "scn", "SC", "SCN") and len(operands) == 3 and not any(isinstance(x, Name) for x in operands): return tuple(map(num, operands))
    if o in ("g", "G") or (o in ("sc", "scn", "SC", "SCN") and len(operands) == 1 and not isinstance(operands[0], Name)): return (num(operands[0]),) * 3
    if o in ("k", "K") and len(operands) == 4:
        c, m, y, k = map(num, operands); return ((1 - c) * (1 - k), (1 - m) * (1 - k), (1 - y) * (1 - k))
    return None
def rgbop(rgb, stroke=False): return ([round(v, 4) for v in rgb], Operator("RG" if stroke else "rg"))

def rewrite(ops):
    out = []; fill = (0.0, 0.0, 0.0); stack = []; last = None
    for operands, op in ops:
        o = str(op)
        if o in ("rg", "g", "k", "sc", "scn") or o in ("RG", "G", "K", "SC", "SCN"):
            rgb = to_rgb(o, operands)
            if rgb is not None:
                if o.isupper(): out.append(rgbop(dk(*rgb), True))
                else: fill = rgb; last = None
                continue
        if o in ("cs", "CS"):        # keep colour spaces DeviceRGB so our rg/RG apply
            continue
        if o == "q": stack.append((fill, last))
        elif o == "Q":
            out.append((operands, op))
            if stack: fill, last = stack.pop()
            continue
        if o in PAINT_FILL or o in PAINT_TEXT or o == "BT":
            want = "t" if (o in PAINT_TEXT or o == "BT") else "f"
            if last != want:
                out.append(rgbop(text_map(fill) if want == "t" else fill_map(fill))); last = want
        out.append((operands, op))
    return out

def do_xobjects(res, seen, pdf):
    xo = res.get("/XObject") if res is not None else None
    if not xo: return
    for k in list(xo.keys()):
        x = xo[k]
        if x.get("/Subtype") != "/Form" or x.objgen in seen: continue
        seen.add(x.objgen)
        ops = pikepdf.parse_content_stream(x)
        x.write(pikepdf.unparse_content_stream(rewrite(ops)))
        do_xobjects(x.get("/Resources"), seen, pdf)

def darken(src, dst):
    pdf = pikepdf.open(src); seen = set()
    for i, page in enumerate(pdf.pages):
        if i == 0: continue
        page.contents_coalesce()
        ops = rewrite(pikepdf.parse_content_stream(page))
        mb = [float(v) for v in page.mediabox]
        bg = [([], Operator("q")), (list(BG), Operator("rg")), ([mb[0], mb[1], mb[2] - mb[0], mb[3] - mb[1]], Operator("re")), ([], Operator("f")), ([], Operator("Q"))]
        page.Contents = pdf.make_stream(pikepdf.unparse_content_stream(bg + ops))
        do_xobjects(page.get("/Resources"), seen, pdf)
    pdf.save(dst, compress_streams=True, object_stream_mode=pikepdf.ObjectStreamMode.generate)

if __name__ == "__main__":
    src = sys.argv[1]; dst = sys.argv[2] if len(sys.argv) > 2 else src.replace(".pdf", "_Dark.pdf")
    darken(src, dst); print(dst)
