"""Apply the judged strengths (part-1..3.json) to src/data/relationships.json and to the
relationship table of docs/data-review.md (section 5), whose strength column changes and whose
justification gains the review's reason. Run from the repository root:
python3 -I WORK/importance/strength/judgements/apply.py

155, kept at Wolfgang's 7 when this ran, is 6 since 2026-10-15 by his call. No influence is added or
reversed (see README.md beside this file)."""
import json, pathlib, re
ROOT = pathlib.Path(__file__).resolve().parents[4]
J = []
for n in (1, 2, 3):
    J += json.loads((ROOT / f"WORK/importance/strength/judgements/part-{n}.json").read_text())
KEEP = {155}
judged = {j["id"]: j for j in J if j.get("id") is not None}

# the file keeps one object per line; only each changed line's strength is rewritten
rpath = ROOT / "src/data/relationships.json"
text = rpath.read_text().split("\n")
changed = []
for k, line in enumerate(text):
    m = re.match(r'\s*\{"id": (\d+),', line)
    if not m:
        continue
    i = int(m.group(1))
    old = json.loads(line.strip().rstrip(","))["strength"]
    new = judged[i]["decision"]["strength"]
    if i in KEEP or new == old:
        continue
    changed.append((i, old, new))
    text[k] = line.replace(f'"strength": {old},', f'"strength": {new},', 1)
rpath.write_text("\n".join(text))

dpath = ROOT / "docs/data-review.md"
doc = dpath.read_text().split("\n")
by_id = {i: (old, new) for i, old, new in changed}
for k, line in enumerate(doc):
    m = re.match(r"\| (\d+) \| (.+?) \| (\w+) \| (\d+) \| (.*)$", line)
    if not m or int(m.group(1)) not in by_id:
        continue
    i = int(m.group(1))
    old, new = by_id[i]
    if int(m.group(4)) != old:
        raise SystemExit(f"data-review row {i} says {m.group(4)}, the data {old}")
    j = judged[i]
    refs = "; ".join(r["cite"] for r in j.get("references", []) if r.get("cite"))
    note = f" Strength {old} → {new} (2026-10-14 review, measured {j.get('measured')}): {j['reasoning'].strip()}" + (f" ({refs})" if refs else "")
    rest = m.group(5)
    rest = rest[:-1].rstrip() + ";" + note.replace("|", "/") + " |" if rest.endswith("|") else rest + note
    doc[k] = f"| {i} | {m.group(2)} | {m.group(3)} | {new} | {rest}"
dpath.write_text("\n".join(doc))
print(f"{len(changed)} strengths changed")
