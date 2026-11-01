"""Placement of the three new programmes on the evidence graph, as phase 3 did (WORK/landscape/phase3.md, section 3).

Loads WORK/landscape/categories/families.py without its stale
override of programme 62's category, zeroes the Cybernetics / Second-order Cybernetics query overlap as
families-revisited.md does, and prints for each new programme its evidence share and influence-strength share
by family, and the modularity of the categories as they stand against each alternative placement.
Run: python3 -I WORK/landscape/phase4/families_p4.py   (no network)
"""
import pathlib
import types

import numpy as np

HERE = pathlib.Path(__file__).resolve()
ROOT = HERE.parents[3]
src = (ROOT / "WORK/landscape/categories/families.py").read_text()
src = src.replace("    if p['id'] == 62: p['category'] = 'Relational Ontologies'\n", "    pass\n")
src = src.split("\nif __name__")[0]
F = types.ModuleType("families")
F.__file__ = str(ROOT / "WORK/landscape/categories/families.py")
exec(compile(src, "families.py", "exec"), F.__dict__)

sig = F.signals()
ov = sig["overlap"].copy()
for a, b in ((1, 13), (13, 1)):
    ov[F.IX[a], F.IX[b]] = 0.0
sig["overlap"] = ov
A = F.combine(sig)
S = F.influences(curve=False)  # influence strength alone, undirected, critique not binding
cats = sorted(set(F.CAT.values()))
lab = [F.CAT[i] for i in F.IDS]


def shares(M, pid):
    row = M[F.IX[pid]]
    tot = row.sum()
    return {c: round(float(sum(row[F.IX[j]] for j in F.IDS if F.CAT[j] == c and j != pid) / tot), 2) for c in cats} if tot else {}


print("modularity as placed: evidence %.4f, strength %.4f" % (F.modularity(A, lab), F.modularity(S, lab)))
# the record's measures: influence strength alone, undirected, summed over a pair, every type binding
S1 = F.influences(types={t: 1 for t in F.LAYOUT_TYPES})
keep = [F.IX[i] for i in F.IDS if i not in (70, 71, 72)]
lab0 = [F.CAT[i] for i in F.IDS if i not in (70, 71, 72)]
A0, S0 = A[np.ix_(keep, keep)], S1[np.ix_(keep, keep)]
print("the record's measures: strength alone %.3f (without 70-72: %.3f), evidence %.3f (without 70-72: %.3f)"
      % (F.modularity(S1, lab), F.modularity(S0, lab0), F.modularity(A, lab), F.modularity(A0, lab0)))
for pid in (70, 71, 72):
    ev, st = shares(A, pid), shares(S, pid)
    print(f"\n{pid} {F.NAME[pid]} (in {F.CAT[pid]})")
    for c in sorted(cats, key=lambda c: -ev.get(c, 0)):
        print(f"   {c:38s} evidence {ev.get(c, 0):.2f}  strength {st.get(c, 0):.2f}")
    for c in cats:
        if c == F.CAT[pid]:
            continue
        alt = [c if i == pid else F.CAT[i] for i in F.IDS]
        print(f"   moved to {c:30s} modularity evidence {F.modularity(A, alt):.4f}, strength {F.modularity(S, alt):.4f}")
