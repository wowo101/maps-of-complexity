"""The full subfield mix of Phase Transitions' v3 matches (openalex-subfields.json, the one approved request of
2026-11-02) against the judged samples' (samples.py), with each subfield's verdicts in the samples.

    python3 -I WORK/phase-transitions-size/subfields.py"""
import collections, json, pathlib, sys
HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from samples import load_samples  # noqa: E402

body = json.loads((HERE / "openalex-subfields.json").read_text())
total = body["meta"]["count"]
full = {g["key_display_name"]: g["count"] for g in body["group_by"]}
assert body["meta"]["groups_count"] == len(body["group_by"]), "a group page is missing"
rows = load_samples()
print(f"all matches {total}, in a subfield {sum(full.values())}; samples: precision 75, top-decile 150")
print(f"{'subfield':45} {'full':>6} {'prec':>5} {'top':>5}  verdicts (precision y/n/u; top c/a/o/u)")
for name, n in sorted(full.items(), key=lambda t: -t[1])[:12]:
    p = [r for r in rows if r["sample"] == "precision" and r["subfield"] == name]
    t = [r for r in rows if r["sample"] == "top" and r["subfield"] == name]
    print(f"{name:45} {n / total:6.1%} {len(p) / 75:5.0%} {len(t) / 150:5.0%}  "
          f"{dict(collections.Counter(r['verdict'] for r in p))} {dict(collections.Counter(r['verdict'] for r in t))}")
