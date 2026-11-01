"""Throwaway: a probe's sample (languages.json) with each work's abstract around the probe's terms (free lookups).
    python3 -I probe_view.py <programme> <language> [index ...]"""
import json, pathlib, sys
B = pathlib.Path(__file__).resolve().parents[2] / "biblio"
sys.path.insert(0, str(B / "scripts"))
from common import abstract, terms_regex  # noqa: E402
pid, L = sys.argv[1:3]
only = {int(i) for i in sys.argv[3:]}
p = json.loads((B / "languages.json").read_text())["programmes"][pid]["probes"][L]
rx = terms_regex(p["terms"])
for i, w in enumerate(p["sample"]):
    if only and i not in only:
        continue
    t = abstract(w["id"])
    m = rx.search(t)
    snip = t[max(0, m.start() - 200):m.end() + 200] if m else (t[:300] + " [no term]" if t else "[no abstract]")
    print(i, w["year"], w["id"], (w["title"] or "")[:120], "\n    »", snip.replace("\n", " "))
