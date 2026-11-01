"""Programme-level boundary check from OpenAlex alone: reads cocite.json, prints report-programmes.txt.

Three similarities between the 50 programmes:
- cocite: works citing both canons over the geometric mean of each canon's citers (Salton's cosine);
- citer topics: cosine of the OpenAlex topic mixes of each canon's citers;
- query topics: cosine of the topic mixes of each query's matches.
'combined' is the mean of their percentile ranks over all pairs, so each signal weighs the same.
For each programme: its mean similarity to each category's other members, and where its own ranks.
For each similarity: the seven categories' modularity on its 6-nearest-neighbour graph, against 1 000
random partitions of the same sizes and against the best of 180 Louvain runs, and the consensus of those runs,
cut at their commonest number of groups and at seven, compared by the adjusted Rand index.
Also writes similarity.json, the four matrices.
Run: python3 -I WORK/landscape/boundaries-oa/analyse.py > WORK/landscape/boundaries-oa/report-programmes.txt
"""
import collections
import pathlib
import sys

import numpy as np

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import oa  # noqa: E402

F = oa.families()
D = oa.load("cocite.json")
P = oa.PROG
n = len(P)
IX = {p: i for i, p in enumerate(P)}
CATS = oa.CATEGORIES
LAB = np.array([CATS.index(oa.CAT[p]) for p in P])
K = 6


def cocite():
    M = np.zeros((n, n))
    for k, v in D["pairs"].items():
        a, b = map(int, k.split("-"))
        M[IX[a], IX[b]] = M[IX[b], IX[a]] = v / np.sqrt(D["citers"][str(a)] * D["citers"][str(b)])
    return M


def topic_cos(key):
    vocab = {}
    for p in P:
        for t in D[key][str(p)]:
            vocab.setdefault(t, len(vocab))
    X = np.zeros((n, len(vocab)))
    for p in P:
        for t, c in D[key][str(p)].items():
            X[IX[p], vocab[t]] = c
    X /= np.linalg.norm(X, axis=1, keepdims=True)
    M = X @ X.T
    np.fill_diagonal(M, 0)
    return M


def ranked(M):
    """Each pair's percentile rank among all pairs, 0 to 1."""
    iu = np.triu_indices(n, 1)
    r = np.zeros_like(M)
    r[iu] = (np.argsort(np.argsort(M[iu])) + 1) / len(iu[0])
    return r + r.T


def knn(M, k=K):
    A = np.zeros_like(M)
    for i in range(n):
        for j in np.argsort(-M[i])[:k]:
            A[i, j] = M[i, j]
    return np.maximum(A, A.T)


def affinity(M):
    """[programme, category] mean similarity to the category's other members."""
    out = np.zeros((n, len(CATS)))
    for i in range(n):
        for c in range(len(CATS)):
            m = (LAB == c) & (np.arange(n) != i)
            out[i, c] = M[i, m].mean() if m.any() else np.nan
    return out


def null_q(A, rng, reps=1000):
    q = [F.modularity(A, rng.permutation(LAB)) for _ in range(reps)]
    return np.mean(q), np.std(q)


def short(p):
    return f"{oa.NAME[p][:34]} ({oa.SHORT[oa.CAT[p]]})"


S = {"cocite": cocite(), "citer topics": topic_cos("topics_citers"), "query topics": topic_cos("topics_query")}
S["combined"] = sum(ranked(M) for M in S.values()) / 3
rng = np.random.default_rng(20261025)

print("# Programme-level boundary check from OpenAlex\n")
print("## The seven categories on each similarity\n")
print("| similarity | modularity of the seven (6-NN graph) | random partitions, mean ± sd | z | best Louvain | seven / best | consensus k | ARI at k | ARI at 7 | within / between mean |")
print("|---|---|---|---|---|---|---|---|---|---|")
cons = {}
for name, M in S.items():
    A = knn(M)
    q = F.modularity(A, LAB)
    mu, sd = null_q(A, rng)
    parts = [x for r in (0.8, 1.0, 1.2) for x in F.runs(A, [r], seeds=60)[r]]
    ks = collections.Counter(len(set(x.tolist())) for x in parts)
    k = ks.most_common(1)[0][0]
    best = max(F.modularity(A, x) for x in parts)
    C = F.coassign(parts)
    labk, _ = F.consensus(C, k)
    lab7, _ = F.consensus(C, 7)
    cons[name] = {k: labk, 7: lab7}
    same = LAB[:, None] == LAB[None, :]
    off = ~np.eye(n, dtype=bool)
    wb = M[same & off].mean() / M[~same].mean()
    print(f"| {name} | {q:.3f} | {mu:.3f} ± {sd:.3f} | {(q - mu) / sd:.1f} | {best:.3f} | {q / best:.2f} | {k} | "
          f"{F.ari(labk.tolist(), LAB.tolist()):.2f} | {F.ari(lab7.tolist(), LAB.tolist()):.2f} | {wb:.2f} |")

print("\n## Cohesion of each category (mean similarity within, over the mean to the rest; combined)\n")
M = S["combined"]
for c, cat in enumerate(CATS):
    m = LAB == c
    w = M[np.ix_(m, m)][~np.eye(m.sum(), dtype=bool)].mean()
    b = M[np.ix_(m, ~m)].mean()
    print(f"- {cat} ({m.sum()}): {w / b:.2f}")

print("\n## Programmes whose own category is not their nearest\n")
print("Mean similarity to each category's other members; ranks of the own category on each similarity "
      "(cocite, citer topics, query topics, combined); the nearest category on the combined one and its margin.\n")
aff = {k: affinity(v) for k, v in S.items()}
rows = []
for p in P:
    i = IX[p]
    ranks = []
    for k in S:
        a = aff[k][i]
        ranks.append(int((a > a[LAB[i]]).sum()) + 1)
    a = aff["combined"][i]
    best = int(np.nanargmax(a))
    rows.append((p, ranks, best, a[best] / a[LAB[i]]))
print("| programme | category | ranks | nearest (combined) | nearest / own |")
print("|---|---|---|---|---|")
for p, ranks, best, ratio in sorted(rows, key=lambda r: -r[3]):
    if ranks[-1] > 1 or sum(r > 1 for r in ranks) >= 2:
        print(f"| {oa.NAME[p]} | {oa.SHORT[oa.CAT[p]]} | {' '.join(map(str, ranks))} | {oa.SHORT[CATS[best]]} | {ratio:.2f} |")

print("\n## Nearest neighbours of every programme (combined; cocite share in brackets)\n")
for p in P:
    i = IX[p]
    nb = np.argsort(-S["combined"][i])[:4]
    print(f"- {short(p)}: " + "; ".join(f"{short(P[j])} {S['combined'][i, j]:.2f} [{S['cocite'][i, j]:.3f}]" for j in nb))

for name in ("combined", "cocite"):
    for k, lab in sorted(cons[name].items()):
        print(f"\n## Consensus in {k} groups on the {name} similarity\n")
        for c in sorted(set(lab.tolist())):
            m = [P[i] for i in range(n) if lab[i] == c]
            print(f"- group {c} ({len(m)}): " + ", ".join(short(p) for p in m))

oa.save("similarity.json", {"programmes": P, **{k: np.round(v, 5).tolist() for k, v in S.items()}})
