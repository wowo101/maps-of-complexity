"""OpenAlex's abstract coverage per field and year (drift review, 2026-10-21): for each field of
composite/fields.json, the works with and without an abstract per publication year (two group-by requests a field, one
credit each, through the pipeline's cached client; no personal data in any request). Run from the repository root:
    python3 -I WORK/importance/drift/coverage.py
Writes WORK/importance/drift/coverage.json: {"fields": {field: {"with": {year: n}, "without": {year: n}}}}."""
import json, pathlib, sys

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "biblio/scripts"))
import net  # noqa: E402

fields = json.loads((HERE.parent / "composite/fields.json").read_text())["size"]
by_year = lambda body: {str(g["key"]): g["count"] for g in body["group_by"] if str(g["key"]).isdigit()}
out = {}
for f in sorted(fields, key=int):
    out[f] = {k: by_year(net.openalex("/works", {"filter": f"primary_topic.field.id:{f},has_abstract:{v}", "group_by": "publication_year"},
                                      label=f"coverage {f} {k}"))
              for k, v in (("with", "true"), ("without", "false"))}
(HERE / "coverage.json").write_text(json.dumps({"fields": out}))
print(len(out), "fields;", net.state())
