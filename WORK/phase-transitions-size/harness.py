"""Run composite.py in-process with chosen inputs replaced, writing nothing: every write it attempts is captured.

    from harness import run
    g, idx = run({"WORK/importance/biblio/series.json": edit}, argv=[...])

`patches` maps a repository-relative path to a function that takes the parsed JSON and returns it changed;
`g` is composite.py's module globals (raw, index, scale, ...), `idx` the index.json it would have written.
"""
import json, pathlib, runpy, sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
COMPOSITE = ROOT / "WORK/importance/composite/composite.py"
sys.path.insert(0, str(COMPOSITE.parent))


def run(patches=None, argv=(), edits=()):
    """`edits`: (old, new) replacements in composite.py's source, each of which must occur exactly once."""
    patches = {str((ROOT / k).resolve()): f for k, f in (patches or {}).items()}
    src = COMPOSITE.read_text()
    for old, new in edits:
        assert src.count(old) == 1, f"edit target not unique in composite.py: {old!r}"
        src = src.replace(old, new)
    captured = {}
    orig_write, orig_read = pathlib.Path.write_text, pathlib.Path.read_text

    def no_write(self, data, *a, **k):
        captured[str(pathlib.Path(self).resolve())] = data
        return len(data)

    def read(self, *a, **k):
        text = orig_read(self, *a, **k)
        f = patches.get(str(pathlib.Path(self).resolve()))
        return json.dumps(f(json.loads(text))) if f else text

    pathlib.Path.write_text, pathlib.Path.read_text = no_write, read
    saved = sys.argv
    try:
        sys.argv = [str(COMPOSITE), *argv]
        if edits:
            g = {"__name__": "__main__", "__file__": str(COMPOSITE)}
            exec(compile(src, str(COMPOSITE), "exec"), g)
        else:
            g = runpy.run_path(str(COMPOSITE), run_name="__main__")
    finally:
        pathlib.Path.write_text, pathlib.Path.read_text = orig_write, orig_read
        sys.argv = saved
    return g, json.loads(captured[str(ROOT / "WORK/importance/composite/index.json")])


if __name__ == "__main__":
    # the baseline must reproduce the committed index.json
    g, idx = run()
    ref = json.loads((ROOT / "WORK/importance/composite/index.json").read_text())
    same = all(idx["programmes"][k]["I"] == ref["programmes"][k]["I"] and idx["programmes"][k]["G"] == ref["programmes"][k]["G"] for k in ref["programmes"])
    print("baseline reproduces index.json I and G:", same)
    sys.exit(0 if same else 1)
