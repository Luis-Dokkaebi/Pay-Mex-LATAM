import { describe, expect, test } from "vitest";
import { DEFAULT_BATTERY, DEMO_PRICES, baselineCost, dispatchCost, pue, simulateDispatch, validatePowerLadder } from "./energy";

describe("PUE", () => {
  test("is total facility energy divided by IT energy", () => {
    expect(pue({ it: 1000, cooling: 300, auxiliary: 50, losses: 50 })).toBeCloseTo(1.4);
  });

  test("throws when IT energy is zero", () => {
    expect(() => pue({ it: 0, cooling: 1, auxiliary: 0, losses: 0 })).toThrow();
  });
});

describe("power ladder", () => {
  const ok = { requested: 5, allocated: 3, contracted: 3, physicallyConnected: 0, energizedTested: 0, availableOperational: 0, reservedForClients: 0, consumed: 0 };

  test("accepts a ladder where each stage is at most the previous one", () => {
    expect(validatePowerLadder(ok)).toEqual([]);
  });

  test("rejects announced power presented as connected", () => {
    expect(validatePowerLadder({ ...ok, physicallyConnected: 4 }).length).toBeGreaterThan(0);
  });

  test("rejects reserved capacity above available capacity", () => {
    expect(validatePowerLadder({ ...ok, reservedForClients: 1 })).toContain("reservedForClients exceeds available operational power");
  });
});

describe("dispatch simulation", () => {
  const hours = simulateDispatch(DEMO_PRICES, 1.2, 0.3, DEFAULT_BATTERY);

  test("keeps state of charge inside its limits (MWh)", () => {
    const min = DEFAULT_BATTERY.energyMWh * DEFAULT_BATTERY.minSoC - 1e-9;
    const max = DEFAULT_BATTERY.energyMWh * DEFAULT_BATTERY.maxSoC + 1e-9;
    hours.forEach((h) => {
      expect(h.socMWh).toBeGreaterThanOrEqual(min);
      expect(h.socMWh).toBeLessThanOrEqual(max);
    });
  });

  test("never exceeds battery power rating (MW)", () => {
    hours.forEach((h) => expect(Math.abs(h.batteryMW)).toBeLessThanOrEqual(DEFAULT_BATTERY.powerMW + 1e-9));
  });

  test("serves critical load every hour and conserves flexible energy", () => {
    hours.forEach((h) => expect(h.gridMW + h.batteryMW).toBeGreaterThanOrEqual(h.criticalMW - 1e-9));
    const served = hours.reduce((a, h) => a + h.flexibleServedMW, 0);
    expect(served).toBeCloseTo(0.3 * DEMO_PRICES.length);
  });

  test("lowers energy cost against an unmanaged baseline", () => {
    expect(dispatchCost(hours)).toBeLessThan(baselineCost(DEMO_PRICES, 1.2, 0.3));
  });
});
