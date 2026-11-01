"""Review check: abstract coverage of journal articles alone (type:article) in four home fields (31, 28, 33, 23), two
requests a field via net.py with cache and ledger in review-check/cache. Writes review-check/artcov.json and prints the
shares beside all works' (coverage.json)."""
import json, pathlib, sys
HERE = pathlib.Path(__file__).resolve().parent; W = HERE.parents[1]
sys.path.insert(0, str(W / "biblio/scripts"))
import net
net.CACHE = HERE / "cache"; net.LEDGER = HERE / "cache/ledger.jsonl"
by_year = lambda body: {str(g["key"]): g["count"] for g in body["group_by"] if str(g["key"]).isdigit()}
out = {}
for f in ("31", "28", "33", "23"):
    out[f] = {k: by_year(net.openalex("/works", {"filter": f"primary_topic.field.id:{f},has_abstract:{v},type:article", "group_by": "publication_year"}, label=f"review artcov {f} {k}"))
              for k, v in (("with", "true"), ("without", "false"))}
    if net.state()["credits"] > 9: print("cap"); break
(HERE / "artcov.json").write_text(json.dumps(out)); print(net.state())
cov = json.loads((W / "drift/coverage.json").read_text())["fields"]
sh = lambda c, y: c["with"].get(str(y), 0) / max(1, c["with"].get(str(y), 0) + c["without"].get(str(y), 0))
for f, c in out.items():
    print(f, "  ".join(f"{y}: art {sh(c, y):.2f} all {sh(cov[f], y):.2f}" for y in (1970, 1990, 2000, 2005, 2010, 2015, 2020, 2022, 2024)))
