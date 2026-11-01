"""Throwaway: run composite.py in-process with ends.measure replaced by a variant (variants.py), writing nothing
under the repository but WORK/importance/ends-variant/out-<variant>.json. Every write composite.py attempts is
captured instead (index.json's text is kept in memory and its programmes' lifecycle stored in the output).

    python3 -I WORK/importance/ends-variant/harness.py <variant> [level]
"""
import json, pathlib, runpy, sys, time

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import variants  # noqa: E402
import ends  # noqa: E402  (the same module object composite.py imports)

variant = sys.argv[1]
level = float(sys.argv[2]) if len(sys.argv) > 2 else variants.LEVEL
ROOT = variants.ROOT
captured = {}
diags = {}
mismatch = []
_orig_write = pathlib.Path.write_text


def no_write(self, data, *a, **k):
    p = pathlib.Path(self).resolve()
    if HERE in p.parents:
        return _orig_write(self, data, *a, **k)
    captured[str(p)] = data
    return len(data)


pathlib.Path.write_text = no_write


def patched(pid, Y, LAST, start, top, era_core, drift, ex):
    mine = variants.era_core_of(pid, Y)
    if any(abs(a - b) > 1e-12 for a, b in zip(mine, era_core)):
        mismatch.append(pid)
    res, diag = variants.measure(variant, pid, Y, LAST, start, top, era_core, drift, ex, level)
    diags[pid] = diag
    return res


ends.measure = patched
t0 = time.time()
sys.argv = [str(ROOT / "WORK/importance/composite/composite.py")]
runpy.run_path(str(ROOT / "WORK/importance/composite/composite.py"), run_name="__main__")
pathlib.Path.write_text = _orig_write
idx = json.loads(captured[str(ROOT / "WORK/importance/composite/index.json")])
recs = {str(p["id"]): p for p in json.loads((ROOT / "src/data/paradigms.json").read_text()) if p.get("kind", "programme") == "programme"}
out = {"nil_resamples": {k: variants.NIL.count(k) for k in set(variants.NIL)}, "variant": variant, "level": level, "era_core_mismatch": mismatch, "seconds": round(time.time() - t0, 1), "programmes": {}}
for pid, v in idx["programmes"].items():
    lc = v["derived"]["lifecycle"]
    p = recs[pid]
    out["programmes"][pid] = {"name": p["name"], "end_year": p["end_year"], "end_note": "end_note" in p,
                              "end": lc["end"], "rule": ends.choose(lc["end"], p["end_year"]), "decline": lc["decline"],
                              "dating": lc["dating"], "ranges": lc["ranges"], "diag": diags[pid]}
(HERE / f"out-{variant}{'' if level == variants.LEVEL else '-' + str(level)}.json").write_text(json.dumps(out))
print(variant, level, "seconds", out["seconds"], "era_core mismatch", mismatch, "writes captured", sorted(captured), "nil", out["nil_resamples"])
