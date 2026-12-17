import { describe, expect, test } from "vitest";
import { DEFAULT_INPUTS, irr, maxViableDelay, npv, npvByDelay, runProject, sensitivity, validateInputs } from "./finance";

describe("npv and irr", () => {
  test("npv of a single flow at t0 equals the flow", () => {
    expect(npv(0.1, [100])).toBeCloseTo(100);
  });

  test("irr returns null when flows never change sign", () => {
    expect(irr([1, 2, 3])).toBeNull();
    expect(irr([-1, -2])).toBeNull();
  });

  test("npv at the irr is approximately zero", () => {
    const flows = [-1000, ...new Array(24).fill(60)];
    const r = irr(flows);
    expect(r).not.toBeNull();
    expect(Math.abs(npv(r as number, flows))).toBeLessThan(0.01);
  });
});

describe("runProject", () => {
  test("rejects a PUE below 1 because PUE is total / IT energy", () => {
    expect(validateInputs({ ...DEFAULT_INPUTS, pue: 0.9 })).toContain("pue must be >= 1 by definition");
    expect(() => runProject({ ...DEFAULT_INPUTS, pue: 0.9 })).toThrow();
  });

  test("commercial operation starts after the wait plus construction", () => {
    const r = runProject({ ...DEFAULT_INPUTS, interconnectionDelayMonths: 6 });
    expect(r.codMonth).toBe(6 + 1 + 12);
  });

  test("longer interconnection wait lowers NPV monotonically", () => {
    const curve = npvByDelay(DEFAULT_INPUTS, 24, 3);
    for (let i = 1; i < curve.length; i += 1) expect(curve[i].npv).toBeLessThan(curve[i - 1].npv);
  });

  test("higher energy price lowers NPV and higher occupancy raises it", () => {
    const base = runProject(DEFAULT_INPUTS).npv;
    expect(runProject({ ...DEFAULT_INPUTS, energyPriceUSDperMWh: 140 }).npv).toBeLessThan(base);
    expect(runProject({ ...DEFAULT_INPUTS, occupancy: 0.95 }).npv).toBeGreaterThan(base);
  });

  test("default synthetic case is viable at 12 months but not beyond the viable delay", () => {
    const limit = maxViableDelay(DEFAULT_INPUTS);
    expect(limit).not.toBeNull();
    expect(limit as number).toBeGreaterThanOrEqual(12);
    expect(runProject({ ...DEFAULT_INPUTS, interconnectionDelayMonths: (limit as number) + 1 }).npv).toBeLessThanOrEqual(0);
  });

  test("zero gearing gives no DSCR and equal project and equity IRR", () => {
    const r = runProject({ ...DEFAULT_INPUTS, gearing: 0 });
    expect(r.minDSCR).toBeNull();
    expect(r.equityIRR).toBeCloseTo(r.projectIRR as number, 6);
  });

  test("sensitivity rows are sorted by NPV swing", () => {
    const rows = sensitivity(DEFAULT_INPUTS);
    const swings = rows.map((r) => Math.abs(r.high - r.low));
    expect(swings).toEqual([...swings].sort((a, b) => b - a));
  });
});
