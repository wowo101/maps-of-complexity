"""Field normalisation data: each programme's field mix per era (from its matched works) and
each OpenAlex field's works per year. Uses the bibliometrics pipeline's cached, key-aware client.
Run from the repository root: python3 -I WORK/importance/composite/fields.py
Writes WORK/importance/composite/fields.json."""
import json, sys, pathlib
HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "biblio/scripts"))
from common import load, query_filter  # noqa: E402
import net  # noqa: E402

ERAS = {"to1979": (1900, 1979), "1980-1999": (1980, 1999), "2000-2026": (2000, 2026)}
queries = load("queries.json")
mix = {}
fields = set()
for pid, e in queries.items():
    mix[pid] = {}
    for era, (a, b) in ERAS.items():
        body = net.openalex("/works", {"filter": f"{query_filter(e)},publication_year:{a}-{b}", "group_by": "primary_topic.field.id"}, label=f"fieldmix {pid} {era}")
        g = {str(x["key"]).rsplit("/", 1)[-1]: x["count"] for x in body["group_by"] if str(x["key"]) not in ("unknown", "")}
        tot = sum(g.values())
        mix[pid][era] = {f: c / tot for f, c in g.items()} if tot else {}
        fields |= set(g)
size = {}
for f in sorted(fields, key=lambda s: int(s) if s.isdigit() else 0):
    body = net.openalex("/works", {"filter": f"primary_topic.field.id:{f}", "group_by": "publication_year"}, label=f"fieldsize {f}")
    size[f] = {str(x["key"]): x["count"] for x in body["group_by"] if str(x["key"]).isdigit()}
(HERE / "fields.json").write_text(json.dumps({"mix": mix, "size": size}))
print(f"{len(mix)} programmes, {len(fields)} fields;", net.state())
