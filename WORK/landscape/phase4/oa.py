"""A work's OpenAlex record and reference list by free single-work lookups: oa.py DOI|W-id [regex]"""
import pathlib
import re
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2] / "importance/biblio/scripts"))
import net  # noqa: E402

key = sys.argv[1]
args = [a for a in sys.argv[2:] if not a.startswith("--")]
pat = re.compile(args[0], re.I) if args else None
path = "/works/" + (key if key.startswith("W") else "doi:" + key)
w = net.openalex(path, {"select": "id,display_name,publication_year,authorships,referenced_works,cited_by_count,abstract_inverted_index"}, label="phase4 refs")
au = ", ".join(a["author"]["display_name"] for a in w.get("authorships", []))
print(f"{w['id']} {au} ({w['publication_year']}). {w['display_name']}  refs={len(w.get('referenced_works') or [])} cited={w.get('cited_by_count')}")
if "--abstract" in sys.argv and w.get("abstract_inverted_index"):
    inv = w["abstract_inverted_index"]
    pos = sorted((p, t) for t, ps in inv.items() for p in ps)
    print("ABSTRACT:", " ".join(t for _, t in pos))
for r in ([] if "--norefs" in sys.argv else (w.get("referenced_works") or [])):
    rid = r.rsplit("/", 1)[-1]
    try:
        x = net.openalex("/works/" + rid, {"select": "id,display_name,publication_year,authorships"}, label="phase4 refs")
    except RuntimeError:
        print("  - (missing)", rid)
        continue
    s = f"{x['publication_year']} {', '.join(a['author']['display_name'] for a in x.get('authorships', [])[:4])}: {x['display_name']}"
    if not pat or pat.search(s):
        print("  -", s[:250])
