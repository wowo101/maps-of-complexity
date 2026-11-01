"""A keyless JSON GET through the biblio cache (Crossref, PubMed, Wikipedia; no personal data): get.py SOURCE URL [jq-like dotted path]"""
import json
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2] / "importance/biblio/scripts"))
import net  # noqa: E402

b = net.plain(sys.argv[1], sys.argv[2], label="phase4 " + sys.argv[1], delay=0.5)
if len(sys.argv) > 3:
    for k in sys.argv[3].split("."):
        b = b[int(k)] if isinstance(b, list) else b[k]
print(json.dumps(b, ensure_ascii=False, indent=1)[:12000])
