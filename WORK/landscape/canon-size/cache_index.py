"""Index the OpenAlex cache's `cites:` group-by-year responses: every cached citation count by publication year,
keyed by the frozenset of cited IDs. Writes cache_cites.json beside this script (scratch). Reads the cache only."""
import json, pathlib, urllib.parse, sys
ROOT = pathlib.Path(__file__).resolve().parents[3]
CACHE = ROOT / "WORK/importance/biblio/cache/openalex"
out = []
for f in CACHE.rglob("*.json"):
    try:
        d = json.loads(f.read_text())
    except Exception:
        continue
    url = d.get("url", "")
    q = urllib.parse.urlparse(url)
    params = urllib.parse.parse_qs(q.query)
    filt = params.get("filter", [""])[0]
    if "cites:" not in filt:
        continue
    body = d.get("body") or d.get("response") or d.get("data")
    if body is None:
        body = {k: v for k, v in d.items() if k != "url"}
    gb = params.get("group_by", [None])[0]
    parts = filt.split(",")
    cites = [p for p in parts if p.startswith("cites:")]
    other = [p for p in parts if not p.startswith("cites:")]
    ids = sorted(cites[0][len("cites:"):].split("|"))
    rec = {"ids": ids, "other_filters": other, "group_by": gb, "file": str(f.relative_to(ROOT)), "keys": list(body.keys()) if isinstance(body, dict) else None}
    if isinstance(body, dict):
        rec["count"] = (body.get("meta") or {}).get("count")
        if gb == "publication_year":
            rec["by_year"] = {g["key"]: g["count"] for g in body.get("group_by", []) if str(g["key"]).isdigit()}
    out.append(rec)
(pathlib.Path(__file__).parent / "cache_cites.json").write_text(json.dumps(out))
from collections import Counter
print(len(out), "cites responses;", Counter((r["group_by"], bool(r["other_filters"])) for r in out))
