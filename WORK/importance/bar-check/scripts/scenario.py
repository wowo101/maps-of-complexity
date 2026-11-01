"""Run the measurement on a scratch worktree with altered bars and list the records the rules would change.
Usage (from the repository root): python3 -I scenario.py <worktree> <name> early <factor>
  early: every judged work before 1990 whose bar is estimated (source not 'subfield' or 'type') reads bar x factor.
  step1: only the bars read wholly from step 1 (source 'field') before 1990, bar x factor.
  books: every judged book in English reads a books' bar (../books.json): its subfield's books with references where
         they are 100 or more, else its field's times the subfield's ratio where 400 or more, else the articles' bar
         times factor.
Prints, against the records in src/data/paradigms.json, every end, start and peak the rules would set otherwise."""
import json, pathlib, subprocess, sys

wt, name, kind, f = pathlib.Path(sys.argv[1]), sys.argv[2], sys.argv[3], float(sys.argv[4])
B = wt / "WORK/importance/biblio"
p = B / "top_bar.json"
tb = json.loads(p.read_text())
n = 0
books = json.loads((pathlib.Path(__file__).resolve().parents[1] / "books.json").read_text()) if kind == "books" else {}
for i, w in tb["works"].items():
    if kind == "books" and i in books and not w.get("lang"):
        x = books[i]
        b = x["own"][1] if x["own"][0] >= 100 else x["field_scaled"] if x["field_books"][0] >= 400 else w["bar"] * f
        w["bar"] = round(b, 2)
        w["pass"] = round(min(1.0, max(0.0, w["cites"] + 1 - w["bar"])), 3)
        n += 1
    if (kind == "early" and w["bar"] is not None and w["year"] and w["year"] < 1990 and w["source"] not in ("subfield", "type")) or \
            (kind == "step1" and w["bar"] is not None and w["year"] and w["year"] < 1990 and w["source"] == "field"):
        w["bar"] = round(w["bar"] * f, 2)
        w["pass"] = round(min(1.0, max(0.0, w["cites"] + 1 - w["bar"])), 3)
        n += 1
p.write_text(json.dumps(tb, ensure_ascii=False))
run = lambda *a, cwd=wt: subprocess.run(["python3", "-I", *a], cwd=cwd, capture_output=True, text=True)
r = run("scripts/top_bar.py", "--apply", cwd=B); assert r.returncode == 0, r.stderr[-500:]
r = run("WORK/importance/composite/composite.py"); assert r.returncode == 0, r.stderr[-500:]
chk = json.loads(run("WORK/importance/composite/composite.py", "--check").stdout)
ends = json.loads(run("WORK/importance/composite/ends.py", "--json").stdout)["programmes"]
moves = [f"end {e['name']}: {e['end_year'] or 'ongoing'} -> {e['rule'] or 'ongoing'}{' (noted)' if e['end_note'] else ''}"
         for e in ends if e["measured"] and e["rule"] != e["end_year"]]
d = run("WORK/importance/composite/dates.py")
moves += [l for l in d.stdout.splitlines() if "->" in l]
print(f"{name}: {n} bars x {f}; tripwire ok {chk['ok']} (max {max(abs(v) for v in chk['departures'].values()):.3f})")
for m in moves: print("  ", m)
