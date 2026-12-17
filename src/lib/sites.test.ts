import { describe, expect, test } from "vitest";
import { CANDIDATE_MARKETS } from "./demo/markets";
import { DEFAULT_WEIGHTS, evaluateSite, rankSites, weightedScore, type CandidateMarket } from "./sites";

const attractive: CandidateMarket = {
  ...CANDIDATE_MARKETS[0],
  id: "test",
  scenarioAvailableMW: 1,
  scores: Object.fromEntries(Object.keys(CANDIDATE_MARKETS[0].scores).map((k) => [k, 5])),
};

describe("site intelligence engine", () => {
  test("returns NO-GO for a perfect-score market without enough power", () => {
    const e = evaluateSite(attractive);
    expect(e.score).toBeCloseTo(100);
    expect(e.decision).toBe("NO-GO");
  });

  test("returns NO-GO when delay-adjusted NPV is not positive", () => {
    const e = evaluateSite({ ...attractive, scenarioAvailableMW: 5, interconnectionDelayMonths: 48 });
    expect(e.npv).toBeLessThanOrEqual(0);
    expect(e.decision).toBe("NO-GO");
  });

  test("never returns GO; the best outcome is advance to diligence", () => {
    const decisions = rankSites(CANDIDATE_MARKETS).map((e) => e.decision);
    expect(decisions).not.toContain("GO");
    expect(decisions).toContain("NO-GO");
  });

  test("flags unverified power on every candidate market", () => {
    rankSites(CANDIDATE_MARKETS).forEach((e) => expect(e.reasons).toContain("Power not verified with documentary evidence"));
  });

  test("weighted score is zero when every weight is zero", () => {
    const zero = Object.fromEntries(Object.keys(DEFAULT_WEIGHTS).map((k) => [k, 0])) as typeof DEFAULT_WEIGHTS;
    expect(weightedScore({ energy: 5, fiber: 5, water: 5, permits: 5, operations: 5, demand: 5 }, zero)).toBe(0);
  });
});
