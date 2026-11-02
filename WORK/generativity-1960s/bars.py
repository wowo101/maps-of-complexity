"""The top-decile bar around the 1960s (biblio/top_bar.json): per period, the judged works' mean pass weight and the
share whose bar is estimated (step 1, step 2 or fallback) rather than measured on the subfield's own articles; and
OpenAlex's reference-list coverage, articles with a reference list over all articles, summed over the subfields
measured both ways, every five years."""
import json, pathlib, collections
ROOT = pathlib.Path(__file__).resolve().parents[2]
t = json.loads((ROOT / "WORK/importance/biblio/top_bar.json").read_text())
P = [(1940, 1949), (1950, 1957), (1958, 1966), (1967, 1975), (1976, 1985), (1986, 1999), (2000, 2024)]
acc = collections.defaultdict(lambda: [0, 0.0, 0, collections.Counter()])
for wid, w in t["works"].items():
    for a, b in P:
        if a <= w["year"] <= b:
            r = acc[(a, b)]; r[0] += 1; r[1] += w["pass"]; r[2] += w["source"] != "subfield"; r[3][w["source"]] += 1
print("period     works  mean pass  bar estimated  sources")
for k in P:
    n, s, e, c = acc[k]
    if n: print(f"{k[0]}-{k[1]} {n:6} {s / n:9.3f} {e / n:13.2f}  {dict(c.most_common(4))}")
print("\nyear  articles with refs / all articles (subfields measured both ways)  subfields")
for y in ("1950", "1955", "1960", "1965", "1970", "1975", "1980", "1985", "1990", "2000", "2010"):
    ref = al = k = 0
    for sf, by in t["bars"].items():
        b = by.get(y)
        if b and b.get("ref") and b.get("all") and b["ref"][0] is not None and b["all"][0]:
            ref += b["ref"][0]; al += b["all"][0]; k += 1
    if al: print(y, f"{ref:>9} / {al:>9} = {ref / al:.3f}", k)
