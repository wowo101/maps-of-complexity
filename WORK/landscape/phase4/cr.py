"""Print a Crossref record and its reference list, through the biblio cache: cr.py DOI [regex]"""
import json
import pathlib
import re
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2] / "importance/biblio/scripts"))
import net  # noqa: E402

doi = sys.argv[1]
pat = re.compile(sys.argv[2], re.I) if len(sys.argv) > 2 else None
b = net.plain("crossref", "https://api.crossref.org/works/" + doi, label="phase4 crossref")["message"]
au = "; ".join((a.get("given", "") + " " + a.get("family", "")).strip() for a in b.get("author", []))
yr = (b.get("issued", {}).get("date-parts") or [[None]])[0][0]
ct = b.get("container-title") or [""]
print(f"{au} ({yr}). {(b.get('title') or [''])[0]}. {ct[0]} {b.get('volume', '')}:{b.get('page', '')}"
      f"  refs={len(b.get('reference', []))} cited={b.get('is-referenced-by-count')}")
for r in b.get("reference", []):
    s = " | ".join(str(r.get(k)) for k in ("author", "year", "article-title", "journal-title", "volume-title", "DOI", "unstructured") if r.get(k))
    if not pat or pat.search(s):
        print("  -", s[:300])
