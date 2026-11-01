"""Band centrelines as one quadratic programme. Input (JSON, from scripts/river/solve.ts): years, bands with
their live span and thickness per year (px), the order of bands per year, the links between bands,
the flows (a new band and its neighbours) and the weights. Variables: each band's centre height per
live year. Objective: curvature (second differences) and slope (first differences), both weighted
by the band's thickness that year, so thick bands are stiff; each gap between neighbours pulled
towards the minimum gap (compaction); a slack for gaps narrower than the preferred gap (a soft
repulsion); linked bands pulled together around their influence; a new band's first years sloped
like its neighbours (flow); a faint anchor to the centre (the problem is otherwise free to drift).
Constraints: neighbours keep at least the minimum gap between their edges in every year.
The solver runs a fixed budget of 40 000 ADMM iterations; on the agreed run it stops there with a
primal residual near 0.04 px, which is the tolerance accepted.
Run: python3 -I layout.py problem.json result.json"""
import json, sys, time
import numpy as np
import scipy.sparse as sp
sys.path.insert(0, __import__("os").path.dirname(__file__))
from admm import solve

prob = json.load(open(sys.argv[1]))
Y = prob["years"]; T = len(Y); w = prob["weights"]
idx = {}  # (band, year index) -> variable
for b in prob["bands"]:
    for t in range(b["a"], b["b"] + 1):
        idx[(b["id"], t)] = len(idx)
nb = len(idx)
H = {b["id"]: b["h"] for b in prob["bands"]}  # thickness per year index (list over the live span)
A0 = {b["id"]: b["a"] for b in prob["bands"]}
h = lambda bid, t: H[bid][t - A0[bid]]

# neighbour pairs per year: the hard gap, the preferred gap with a slack, the compaction pull
pairs = [(t, a, c) for t, order in enumerate(prob["order"]) for a, c in zip(order, order[1:])]
ns = len(pairs)
n = nb + ns
rows, cols, vals = [], [], []  # objective as a sum of squared linear forms: P = sum c * v v'
q = np.zeros(n)
def square(terms, c, target=0.0):
    """add c * (sum coef * x_var - target)^2 to the objective"""
    for i, a in terms:
        for j, b2 in terms:
            rows.append(i); cols.append(j); vals.append(2 * c * a * b2)
        q[i] += -2 * c * a * target
# stiffness: by the band's thickness in each year against the mean thickness of the first pass
# (weights.meanH, so later passes, whose thicknesses include the slope, do not drift), so a band
# that has thinned out can move in towards its neighbours
meanH = w["meanH"]
for b in prob["bands"]:
    bid = b["id"]
    st = lambda t: 1 + h(bid, t) / meanH
    for t in range(b["a"] + 1, b["b"] + 1):
        square([(idx[(bid, t)], 1), (idx[(bid, t - 1)], -1)], w["slope"] * (st(t) + st(t - 1)) / 2)
    for t in range(b["a"] + 1, b["b"]):
        square([(idx[(bid, t - 1)], 1), (idx[(bid, t)], -2), (idx[(bid, t + 1)], 1)], w["curve"] * st(t))
    for t in range(b["a"], b["b"] + 1):
        square([(idx[(bid, t)], 1)], w["anchor"], prob["centre"])
for fl in prob.get("flows", []):
    for t in range(fl["t0"], fl["t1"]):
        keys = [(fl["a"], t + 1), (fl["a"], t), (fl["n"], t + 1), (fl["n"], t)]
        if all(kk in idx for kk in keys):
            square(list(zip([idx[kk] for kk in keys], [1, -1, -1, 1])), w.get("flow", 0))
for lk in prob["links"]:
    for t in range(lk["t0"], lk["t1"] + 1):
        if (lk["a"], t) in idx and (lk["b"], t) in idx:
            square([(idx[(lk["a"], t)], 1), (idx[(lk["b"], t)], -1)], w["link"] * lk["w"])
def prefgap(t, a, c):
    """the preferred gap, shrinking with the thinner neighbour (the minimum gap plus a share of its
    thickness); against gap compaction at its default weight it has little effect"""
    return min(w["prefgap"], w["gap"] + w["prefgapThin"] * min(h(a, t), h(c, t)))
for k, (t, a, c) in enumerate(pairs):
    # compaction pulls each gap towards the minimum gap, so wide gaps pull hardest whatever the
    # thickness. Against the soft repulsion towards the preferred gap, a gap settles near
    # (compact * gap + repel * prefgap) / (compact + repel): 4.5 px at the defaults (compact 10,
    # repel 1)
    target = (h(a, t) + h(c, t)) / 2 + w["gap"]
    square([(idx[(c, t)], 1), (idx[(a, t)], -1)], w["compact"], target)
    square([(nb + k, 1)], w["repel"])
P = sp.csc_matrix((vals, (rows, cols)), shape=(n, n))
# constraints: hard gap; preferred gap with slack; slack >= 0
Ar, Ac, Av, lo, hi = [], [], [], [], []
r = 0
for k, (t, a, c) in enumerate(pairs):
    need = (h(a, t) + h(c, t)) / 2
    Ar += [r, r]; Ac += [idx[(c, t)], idx[(a, t)]]; Av += [1, -1]; lo.append(need + w["gap"]); hi.append(np.inf); r += 1
    pref = prefgap(t, a, c)
    Ar += [r, r, r]; Ac += [idx[(c, t)], idx[(a, t)], nb + k]; Av += [1, -1, 1]; lo.append(need + pref); hi.append(np.inf); r += 1
    Ar += [r]; Ac += [nb + k]; Av += [1]; lo.append(0); hi.append(np.inf); r += 1
A = sp.csc_matrix((Av, (Ar, Ac)), shape=(r, n))
# start: every year packed in order about the centre
x0 = np.zeros(n)
init = prob.get("init")  # a previous solution to start from, by band and year
for t, order in enumerate(prob["order"]):
    tot = sum(h(b, t) for b in order) + w["prefgap"] * max(0, len(order) - 1); y = prob["centre"] - tot / 2
    for b in order:
        v = init.get(str(b), [None] * T)[t] if init else None
        x0[idx[(b, t)]] = v if v is not None else y + h(b, t) / 2; y += h(b, t) + w["prefgap"]
t0 = time.time()
x, info = solve(P, q, A, np.array(lo), np.array(hi), x0=x0, eps=1e-4, max_iter=40000, rho=float(w.get("rho", 0.1)))
info["seconds"] = round(time.time() - t0, 1); info["variables"] = n; info["constraints"] = r
hard = np.arange(0, r, 3)  # every pair adds three rows, the hard gap first
viol = float(np.max(np.array(lo)[hard] - (A @ x)[hard])) if r else 0.0
info["max_gap_violation_px"] = round(viol, 3)
out = {str(b["id"]): [None] * T for b in prob["bands"]}
for (bid, t), i in idx.items():
    out[str(bid)][t] = float(x[i])
json.dump({"y": out, "info": info}, open(sys.argv[2], "w"))
print(json.dumps(info))
