"""A quadratic programme by the OSQP iteration (ADMM): minimise 1/2 x'Px + q'x subject to
l <= Ax <= u, P positive semidefinite. One sparse LU factorisation, then cheap iterations.
Stops when primal and dual residuals fall below eps (absolute plus relative)."""
import numpy as np
import scipy.sparse as sp
import scipy.sparse.linalg as spla

def solve(P, q, A, l, u, rho=0.1, sigma=1e-6, alpha=1.6, eps=1e-4, max_iter=20000, x0=None):
    n, m = P.shape[0], A.shape[0]
    P = sp.csc_matrix(P); A = sp.csc_matrix(A)
    K = (P + sigma * sp.identity(n) + rho * (A.T @ A)).tocsc()
    lu = spla.splu(K)
    x = np.zeros(n) if x0 is None else x0.copy()
    z = A @ x; y = np.zeros(m)
    r_p = r_d = float("inf")
    for k in range(max_iter):
        xt = lu.solve(sigma * x - q + A.T @ (rho * z - y))
        zt = A @ xt
        xn = alpha * xt + (1 - alpha) * x
        zr = alpha * zt + (1 - alpha) * z
        zn = np.clip(zr + y / rho, l, u)
        y = y + rho * (zr - zn)
        x, z = xn, zn
        if k % 25 == 0:
            Ax = A @ x
            r_p = np.max(np.abs(Ax - z)) if m else 0.0
            r_d = np.max(np.abs(P @ x + q + A.T @ y))
            ep = eps + eps * max(np.max(np.abs(Ax)) if m else 0, np.max(np.abs(z)) if m else 0)
            ed = eps + eps * max(np.max(np.abs(P @ x)), np.max(np.abs(A.T @ y)), np.max(np.abs(q)))
            if r_p < ep and r_d < ed:
                return x, {"iterations": k, "primal": float(r_p), "dual": float(r_d), "converged": True}
    return x, {"iterations": max_iter, "primal": float(r_p), "dual": float(r_d), "converged": False}

if __name__ == "__main__":
    # check against scipy on a small random problem with active constraints
    from scipy.optimize import minimize
    rng = np.random.default_rng(1)
    n, m = 30, 40
    M = rng.normal(size=(n, n)); P = M @ M.T + 0.1 * np.eye(n); q = rng.normal(size=n)
    A = rng.normal(size=(m, n)); l = -np.inf * np.ones(m); u = rng.uniform(0.1, 1, size=m)
    x, info = solve(sp.csc_matrix(P), q, sp.csc_matrix(A), l, u, eps=1e-7)
    ref = minimize(lambda v: 0.5 * v @ P @ v + q @ v, np.zeros(n), jac=lambda v: P @ v + q,
                   constraints=[{"type": "ineq", "fun": lambda v: u - A @ v, "jac": lambda v: -A}], method="SLSQP", options={"ftol": 1e-12, "maxiter": 500})
    f = lambda v: 0.5 * v @ P @ v + q @ v
    print(info, "objective admm", round(f(x), 6), "scipy", round(f(ref.x), 6), "max violation", float(np.max(A @ x - u)), "max |x - ref|", float(np.max(np.abs(x - ref.x))))
