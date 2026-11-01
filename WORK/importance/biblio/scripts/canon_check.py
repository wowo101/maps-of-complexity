"""Checks that the measurement takes its canon from its own lists and never from the site's src/data/works.json.

Run from the repository root, writing nothing and sending no request:
    python3 -I WORK/importance/biblio/scripts/canon_check.py [--control]
Under an audit hook that records every file opened, it
1. builds canon_resolve.py's inputs from canon_research/ and compares them with the inputs canon_candidates.json was
   resolved from (title, authors, year, type, source, works_id and the histories' fields), programme by programme;
2. rebuilds canon.json with canon.py from canon_candidates.json and canon_overrides.json and compares the bytes;
3. runs composite.py in full (its end rule included) with its writes captured, and compares the index.json it would
   write with the committed file's bytes;
and fails if any of them opened src/data/works.json, or if any script under WORK/importance names that file in a read
(the scripts that fetch cannot be run offline). --control opens works.json inside the hook, so the check must fail.
Prints a JSON report; exits 1 on any failure.
"""
import io, json, pathlib, re, runpy, sys, contextlib

HERE = pathlib.Path(__file__).resolve().parent
BIBLIO = HERE.parent
W = BIBLIO.parent
REPO = W.parents[1]
WORKS = (REPO / "src/data/works.json").resolve()
INPUT_KEYS = ("source", "works_id", "title", "authors", "year", "type", "venue", "doi", "source_url", "source_says")

opened = set()


def hook(event, args):
    if event == "open" and args and isinstance(args[0], (str, bytes, pathlib.PurePath)):
        try:
            opened.add(pathlib.Path(args[0] if not isinstance(args[0], bytes) else args[0].decode()).resolve())
        except (OSError, ValueError):
            pass


sys.addaudithook(hook)
sys.path.insert(0, str(HERE))
import canon_resolve, canon  # noqa: E402
from common import load  # noqa: E402

report = {}

# 1. the resolver's inputs, from canon_research/ alone, against what canon_candidates.json was resolved from
cands = load("canon_candidates.json")
site, extra = canon_resolve.lists()
mismatch = []
for pid, rows in cands.items():
    want = [{k: r[k] for k in INPUT_KEYS if k in r} for r in rows]
    got = canon_resolve.works_for(pid, site, extra)
    if got != want:
        mismatch.append({"programme": pid, "lists": [f"{w['title']} ({w['year']})" for w in got],
                         "resolved": [f"{w['title']} ({w['year']})" for w in want]})
listed = sorted(set(site) | set(extra))
report["inputs"] = {"programmes": len(cands), "works": sum(len(r) for r in cands.values()), "mismatch": mismatch,
                    "listed_but_unresolved": [p for p in listed if p not in cands and (site.get(p) or extra.get(p))]}

# 2. canon.json is what canon.py makes of its inputs
built = canon.text(canon.build(cands, load("canon_overrides.json"), load("canon.json")))
report["canon_json_reproduced"] = built == (BIBLIO / "canon.json").read_text()

# 3. the composite, in full, with its writes captured
captured = {}
real_write = pathlib.Path.write_text


def capture(self, data, *a, **k):
    captured[str(pathlib.Path(self).resolve())] = data
    return len(data)


SCRIPT = W / "composite/composite.py"
argv, pathlib.Path.write_text = sys.argv, capture
sys.argv = [str(SCRIPT)]
try:
    with contextlib.redirect_stdout(io.StringIO()), contextlib.redirect_stderr(io.StringIO()):
        runpy.run_path(str(SCRIPT), run_name="__main__")
    report["composite_exit"] = None
except SystemExit as e:
    report["composite_exit"] = str(e.code)
finally:
    pathlib.Path.write_text, sys.argv = real_write, argv
index = captured.get(str((W / "composite/index.json").resolve()))
report["index_json_written"] = index is not None
report["index_json_reproduced"] = index is not None and index == (W / "composite/index.json").read_text()

if "--control" in sys.argv:
    WORKS.read_text()

report["opened_files"] = len(opened)
report["opened_works_json"] = WORKS in opened

# the scripts that cannot be run offline: none may name src/data/works.json in a read
READ = re.compile(r"""data\(\s*["']works\.json["']|src/data/works\.json["']?\s*\)?\.read|["']src/data["']\s*/\s*["']works\.json""")
report["scripts_reading_works_json"] = sorted(str(p.relative_to(REPO)) for p in W.rglob("*.py") if READ.search(p.read_text()))

ok = (not mismatch and not report["inputs"]["listed_but_unresolved"] and report["canon_json_reproduced"]
      and report["composite_exit"] is None and report["index_json_reproduced"]
      and not report["opened_works_json"] and not report["scripts_reading_works_json"] and len(opened) > 10)
report["ok"] = ok
print(json.dumps(report, indent=1))
sys.exit(0 if ok else 1)
