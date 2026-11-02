"""The harness's own check, run against known-good and known-bad states: the baseline and the exec path (a no-op
source edit) must reproduce index.json's I and G for every programme; a patched input and an edited source must not.

    python3 -I WORK/phase-transitions-size/check_harness.py   (exit 0 when all four behave)"""
import json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from harness import run, ROOT  # noqa: E402
import variants  # noqa: E402

ref = json.loads((ROOT / "WORK/importance/composite/index.json").read_text())["programmes"]


def same(idx):
    diff = [k for k in ref if idx["programmes"][k]["I"] != ref[k]["I"] or idx["programmes"][k]["G"] != ref[k]["G"]]
    return not diff, diff


cases = {
    "baseline (must match)": (True, {}),
    "exec path, no-op edit (must match)": (True, {"edits": [("TRIPWIRE = 0.10", "TRIPWIRE = 0.1")]}),
    "pt_core patch (must differ)": (False, variants.VARIANTS["pt_core"]),
    "all_works edit (must differ)": (False, variants.VARIANTS["all_works"]),
}
ok = True
for label, (want, kw) in cases.items():
    got, diff = same(run(**kw)[1])
    print(f"{label}: matches={got}, programmes differing: {len(diff)} {diff[:6]}", file=sys.stderr)
    ok &= got == want
print("harness check", "PASSED" if ok else "FAILED", file=sys.stderr)
sys.exit(0 if ok else 1)
