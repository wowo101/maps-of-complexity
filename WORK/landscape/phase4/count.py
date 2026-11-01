"""Matches of a draft query by publication year (one keyed OpenAlex request, 10 credits): count.py LABEL 'QUERY'"""
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2] / "importance/biblio/scripts"))
import net  # noqa: E402

label, q = sys.argv[1], sys.argv[2]
assert "," not in q
b = net.openalex("/works", {"filter": f"title_and_abstract.search:{q}", "group_by": "publication_year"}, label=f"p4 draft {label}")
ys = {int(g["key"]): g["count"] for g in b["group_by"] if str(g["key"]).isdigit()}
tot = sum(ys.values())
print(label, "total", tot, "remaining", net.state()["remaining"])
dec = {}
for y, c in ys.items():
    dec[y // 5 * 5] = dec.get(y // 5 * 5, 0) + c
print(" ".join(f"{d}:{c}" for d, c in sorted(dec.items())))
