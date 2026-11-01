"""What keeping Social Systems Theory apart from the Mind programmes costs, and where entries lean.

Run: python3 -I WORK/landscape/families-revisited/constrained.py > WORK/landscape/families-revisited/constrained.txt
On the corrected evidence graph with the proposed ties (recompute.py's '+ ties'): the best seven-family
partition the data find, and the best one in which Social Systems Theory shares no family with
Bayesian Brain, Predictive Processing, Active Inference or Basal Cognition, both by local moves
from many starts; and each focus entry's share of its evidence per family of the recommended scheme.
"""
import collections, pathlib, sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import recompute as RC  # noqa: E402
F = RC.F
import numpy as np  # noqa: E402

E, _ = RC.graph(corrected=True, ties=True)
MIND = [F.IX[i] for i in (16, 18, 12, 39)]
SST = F.IX[14]


def ok(lab):
    return all(lab[SST] != lab[m] for m in MIND)


def polish(A, lab, k, constrained, rng):
    """Single-node moves that raise modularity, keeping k families and (optionally) the constraint."""
    lab = np.array(lab)
    q = F.modularity(A, lab)
    improved = True
    while improved:
        improved = False
        for i in rng.permutation(len(lab)):
            best, bq = lab[i], q
            for c in range(k):
                if c == lab[i]: continue
                old = lab[i]
                if (lab == old).sum() == 1: continue
                lab[i] = c
                if not constrained or ok(lab):
                    nq = F.modularity(A, lab)
                    if nq > bq + 1e-12: best, bq = c, nq
                lab[i] = old
            if best != lab[i]:
                lab[i] = best; q = bq; improved = True
    return lab, q


def best(A, starts, constrained, k=7, seed=0):
    rng = np.random.default_rng(seed)
    top = None
    for s in starts:
        lab = np.array(s)
        if constrained and not ok(lab): continue
        lab, q = polish(A, lab, k, constrained, rng)
        if top is None or q > top[1]: top = (lab.copy(), q)
    return top


def to_lab(scheme):
    fams = sorted(set(scheme.values()))
    return [fams.index(scheme[i]) for i in F.IDS]


def show(lab, q, title):
    print(f'\n### {title}: Q {q:.3f}')
    for c, ms in sorted(F.describe(lab).items(), key=lambda x: -len(x[1])):
        print('- ' + ', '.join(F.NAME[i] + ('*' if F.KIND[i] == 'discipline' else '') for i in ms))


def main():
    starts = [to_lab(s) for s in RC.ALT_SCHEMES.values() if len(set(s.values())) == 7]
    C = RC.consensus_runs(E, seeds=60)
    starts.append(list(F.consensus(C, 7)[0] - 1))
    rng = np.random.default_rng(1)
    starts += [list(rng.integers(0, 7, F.N)) for _ in range(40)]
    u = best(E, starts, False)
    c = best(E, starts, True)
    show(*u, 'best seven, unconstrained')
    show(*c, 'best seven with Social Systems Theory apart from the Mind core')
    print(f'\nprice of the constraint: {u[1] - c[1]:.3f}')
    print('\n## Each focus entry: share of its evidence per family of the recommended scheme (+ ties)\n')
    s = RC.ALT_SCHEMES['recommended']
    for i in RC.FOCUS + [10, 61, 4]:
        a = F.IX[i]
        sh = collections.Counter()
        for b in range(F.N):
            sh[s[F.IDS[b]]] += E[a, b] / E[a].sum()
        print(f'- {F.NAME[i]} (in {s[i]}): ' + ', '.join(f'{k} {v:.2f}' for k, v in sh.most_common() if v >= 0.01))


if __name__ == '__main__':
    main()
