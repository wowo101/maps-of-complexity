import { beforeAll, describe, expect, test, vi } from "vitest";
import { buildModel, loadModel } from "../../src/lib/model";
import { PINNED_RIVER } from "../../src/lib/river/pinned";
import { planRiver, type SolveSteps } from "../../scripts/river/solve";
import paradigmsJson from "../../src/data/paradigms.json";
import relationshipsJson from "../../src/data/relationships.json";
import peopleJson from "../../src/data/people.json";
import worksJson from "../../src/data/works.json";

// The braid and the lane search on the real data with short anneals; the QP is not run
const steps: SolveSteps = { braid: 3000, lanes: 3000 };
const splits = (plan: ReturnType<typeof planRiver>) => plan.prepared.built.strands.map((s) => [s.r.id, s.split]);

beforeAll(() => { vi.spyOn(console, "log").mockImplementation(() => {}); });

describe("the river's solve before the QP", () => {
  test("after a fresh order, a re-solve of unchanged data keeps the order and every split", () => {
    // Complexity Sociology turned discipline: a programme removed, so the order is searched afresh
    const gone = 49;
    const model = buildModel({ paradigms: paradigmsJson.map((p) => (p.id === gone ? { ...p, kind: "discipline" } : p)), relationships: relationshipsJson, works: worksJson, people: peopleJson });
    const fresh = planRiver(model, { steps });
    expect(fresh.perm).toHaveLength(PINNED_RIVER.perm.length - 1);
    expect(fresh.perm).not.toContain(gone);
    expect(fresh.perm).not.toEqual(PINNED_RIVER.perm.filter((id) => id !== gone));
    const again = planRiver(model, { pinned: fresh.perm, steps });
    expect(again.perm).toEqual(fresh.perm);
    expect(splits(again)).toEqual(splits(fresh));
  }, 60_000);

  test("a given order's splits do not depend on the pinned order", () => {
    const model = loadModel();
    const given = [...PINNED_RIVER.perm].reverse();
    const a = planRiver(model, { perm: given, steps });
    const b = planRiver(model, { perm: given, pinned: [...PINNED_RIVER.perm.slice(20), ...PINNED_RIVER.perm.slice(0, 20)], steps });
    expect(a.perm).toEqual(given);
    expect(splits(b)).toEqual(splits(a));
  }, 60_000);
});
