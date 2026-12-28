"""
書体づくりの手順2：Noto Sans JP を、このサイトの使い方に合わせて小さく分けた書体を作る。

  python scripts/fonts/make.py <手順1の出力.json> <NotoSansJP[wght].ttf>

できるもの：public/fonts/*.woff2（書体）、app/fonts.css（読み込みの指定）、lib/site-font.json（最初に読む書体の場所）

・元の書体は https://github.com/google/fonts/tree/main/ofl/notosansjp （SIL Open Font License。public/fonts/OFL.txt）。
・必要なもの：pip install fonttools brotli numpy
・ページや記事を足しただけなら、作り直さなくてよい。まだ使っていない漢字も「予備」（x から始まるファイル）に入っていて、
  必要なときだけ自動で読まれる。ときどき作り直すと、また軽くなる。

しくみ：いつも一緒に使われる文字を同じファイルにまとめ、1ページで読む量とファイルの数が少なくなるようにする。
"""
import hashlib, json, os, sys
import numpy as np
from fontTools import subset
from fontTools.ttLib import TTFont

FILE_COST_KB = 5.0  # ファイルが1つ増える手間を、何KBぶんと見るか
MAX_GROUPS = 12
KB_PER_CHAR = 0.25
FEATURES = ["ccmp", "locl", "liga", "kern", "palt", "halt", "mark", "mkmk"]
FAMILY = "Site Sans JP"

data = json.load(open(sys.argv[1], encoding="utf-8"))
SRC = sys.argv[2]
OUT = "public/fonts"
have = set(TTFont(SRC).getBestCmap())
ok = lambda c: ord(c) >= 32 and ord(c) in have

pages = list(data["pages"])


def weight(p):
    """よく見られるページほど重く見る"""
    if p == "/":
        return 12
    if p.startswith("/sign-types") or p in ("/price", "/contact", "/diagnosis"):
        return 4
    if p.startswith(("/service", "/industries")):
        return 2.5
    if p.startswith("/guide"):
        return 2
    return 0.35 if p.startswith("/area/") else 1


W = np.array([weight(p) for p in pages], float)
W /= W.sum()

# 英数字・かな・基本の記号は、字の詰め方がそろうように必ず同じファイルに入れる
BASIC = {chr(c) for r in ((0x20, 0x7F), (0x3000, 0x3004), (0x300C, 0x3010), (0x3041, 0x3097), (0x30A1, 0x30FF), (0xFF01, 0xFF02), (0xFF08, 0xFF0A), (0xFF1A, 0xFF1B), (0xFF1F, 0xFF20)) for c in range(*r)}
BASIC = {c for c in BASIC if ok(c)}

use = {}
for i, p in enumerate(pages):
    for c in data["pages"][p]:
        if ok(c):
            use.setdefault(c, np.zeros(len(pages), bool))[i] = True
for c in BASIC:
    use[c] = np.ones(len(pages), bool)

same = {}
for c, u in use.items():
    same.setdefault(u.tobytes(), [u, []])[1].append(c)
G = list(same.values())
U = np.array([g[0] for g in G])
S = np.array([len(g[1]) * KB_PER_CHAR for g in G])
C = [list(g[1]) for g in G]
n = len(G)
alive = np.ones(n, bool)
f = U @ W
X = U * np.sqrt(W)


def loss(a):
    """a と、ほかの各組をまとめたときに増える（減る）量"""
    union = f + f[a] - X @ X[a]
    r = (S + S[a] + FILE_COST_KB) * union - S * f - S[a] * f[a] - FILE_COST_KB * (f + f[a])
    r[~alive] = 1e9
    r[a] = 1e9
    return r


D = np.array([loss(a) for a in range(n)])
while alive.sum() > 1:
    a, b = divmod(int(D.argmin()), n)
    if D[a, b] > 0 and alive.sum() <= MAX_GROUPS:
        break
    U[a] |= U[b]
    S[a] += S[b]
    C[a] += C[b]
    alive[b] = False
    f[a] = U[a] @ W
    X[a] = U[a] * np.sqrt(W)
    D[a, :] = D[:, a] = loss(a)
    D[b, :] = D[:, b] = 1e9

groups = [sorted(C[i]) for i in sorted(np.where(alive)[0], key=lambda i: -f[i])]
assert BASIC <= set(groups[0]), "基本の文字が最初の組に入っていない"
used = {c for g in groups for c in g}
hidden = sorted(c for c in set(data["source"]) - used if ok(c))  # ソースにだけある文字
groups.append(hidden)
used |= set(hidden)


def in_cp932(c):
    try:
        c.encode("cp932")
        return True
    except UnicodeEncodeError:
        return False


# 予備：日本語のふつうの文書に出てくる残りの文字を、文字番号の順に300字ずつ
spare = sorted(c for c in map(chr, have) if ok(c) and c not in used and in_cp932(c))
spares = [spare[i : i + 300] for i in range(0, len(spare), 300)]

os.makedirs(OUT, exist_ok=True)
for name in os.listdir(OUT):
    if name.endswith(".woff2"):
        os.remove(os.path.join(OUT, name))


def save(prefix, chars):
    o = subset.Options()
    o.flavor = "woff2"
    o.layout_features = FEATURES
    o.hinting = False
    o.name_IDs = [0, 1, 2, 3, 5, 13, 14]
    o.notdef_outline = True
    o.drop_tables += ["vhea", "vmtx", "VVAR", "BASE"]
    font = subset.load_font(SRC, o)
    s = subset.Subsetter(o)
    s.populate(unicodes=[ord(c) for c in chars])
    s.subset(font)
    tmp = os.path.join(OUT, prefix + ".tmp")
    subset.save_font(font, tmp, o)
    body = open(tmp, "rb").read()
    name = f"{prefix}-{hashlib.sha256(body).hexdigest()[:10]}.woff2"
    os.rename(tmp, os.path.join(OUT, name))
    return name, len(body)


def ranges(chars):
    out, cps = [], sorted(map(ord, chars))
    start = prev = cps[0]
    for c in cps[1:] + [None]:
        if c is not None and c == prev + 1:
            prev = c
            continue
        out.append(f"U+{start:X}" if start == prev else f"U+{start:X}-{prev:X}")
        start = prev = c
    return ",".join(out)


def face(name, rng):
    return (
        f'@font-face{{font-family:"{FAMILY}";font-style:normal;font-weight:100 900;font-display:swap;'
        f'src:url("/fonts/{name}") format("woff2");unicode-range:{rng}}}'
    )


css = ["/* scripts/fonts/make.py が作るファイル。手で直さない。あとに書いたものほど優先されるので、予備を先に置く。 */"]
total = 0
for i, chars in enumerate(spares):
    name, size = save(f"x{i:02d}", chars)
    total += size
    css.append(face(name, f"U+{ord(chars[0]):X}-{ord(chars[-1]):X}"))
sizes, first = [], None
for i, chars in enumerate(groups):
    name, size = save(f"s{i:02d}", chars)
    sizes.append(size)
    first = first or name
    css.append(face(name, ranges(chars)))
open("app/fonts.css", "w", encoding="utf-8").write("\n".join(css) + "\n")
json.dump({"family": FAMILY, "first": f"/fonts/{first}"}, open("lib/site-font.json", "w"), ensure_ascii=False, indent=2)
open("lib/site-font.json", "a").write("\n")

sets = [set(g) for g in groups]
rows = []
for p in pages:
    need = {c for c in data["pages"][p] if ok(c)}
    assert need <= used
    hit = [i for i, s in enumerate(sets) if i == 0 or need & s]
    rows.append((p, sum(sizes[i] for i in hit) // 1024, len(hit)))
avg = lambda k: sum(r[k] * w for r, w in zip(rows, W))
print("組", [(len(g), s // 1024) for g, s in zip(groups, sizes)])
print(f"使う文字 {len(used)}（{sum(sizes) // 1024}KB）、予備 {len(spare)}字 {len(spares)}ファイル（{total // 1024}KB）")
print(f"1ページ平均 {avg(1):.0f}KB・{avg(2):.1f}ファイル。最大", max(rows, key=lambda r: r[1]))
for p in ("/", "/sign-types/plate-sign", "/price", "/contact", "/guide/sign-cost", "/area/tokyo"):
    print("  ", *next(r for r in rows if r[0] == p))
