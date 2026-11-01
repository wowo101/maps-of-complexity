"""Review check: the calendar curve's total rise under other age binnings (age = year - start within a programme, so
programme constants + age + calendar is the age-period-cohort problem; the linear trend is split by the binning)."""
import math, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "WORK/importance/drift"))
import curve
for bins in ([0, 5, 10, 15, 20, 30, 40], [0, 10, 20, 30, 40], [0, 3, 6, 9, 12, 15, 20, 25, 30, 40], [0, 15, 30], [0, 20], [0], list(range(0, 60, 2))):
    curve.AGES = bins
    f = curve.fit(curve.REF)
    fa = f["factor"]
    print(f"age bins {bins}: factor 1975 {fa[1975]:.2f}, 1990 {fa[1990]:.2f}, 2005 {fa[2005]:.2f}, 2020 {fa[2020]:.2f}, 2024 {fa[2024]:.2f}; rise 1971->2024 {fa[1971]/fa[2024]:.2f}; age steps {[round(math.exp(v),2) for v in f['age'].values()]}")
