/**
 * Energy model primitives. Power is in MW, energy in MWh. Never mix them.
 * SIMULATION ONLY: the dispatch heuristic is illustrative, not a control policy.
 */

export type PowerStage =
  | "requested"
  | "allocated"
  | "contracted"
  | "physicallyConnected"
  | "energizedTested"
  | "availableOperational"
  | "reservedForClients"
  | "consumed";

export interface PowerStageInfo {
  key: PowerStage;
  label: string;
  meaning: string;
  evidence: string;
}

/** Ordered from weakest claim to strongest. Each stage needs its own evidence. */
export const POWER_STAGES: readonly PowerStageInfo[] = [
  { key: "requested", label: "Requested", meaning: "Capacity applied for with the utility or grid operator.", evidence: "Filed application and receipt" },
  { key: "allocated", label: "Allocated / authorized", meaning: "Capacity the grid operator has approved in principle.", evidence: "Feasibility study and written authorization" },
  { key: "contracted", label: "Contracted", meaning: "Capacity under a signed supply or interconnection agreement.", evidence: "Executed contract" },
  { key: "physicallyConnected", label: "Physically connected", meaning: "Substation and feeders built and tied in.", evidence: "As-built drawings and utility sign-off" },
  { key: "energizedTested", label: "Energized & tested", meaning: "Power flowing and tested under load.", evidence: "Commissioning and load-bank test reports" },
  { key: "availableOperational", label: "Available (operational)", meaning: "Usable under real operating constraints and redundancy.", evidence: "Operations acceptance with redundancy design" },
  { key: "reservedForClients", label: "Reserved for clients", meaning: "Committed to customers by contract.", evidence: "Signed capacity agreements" },
  { key: "consumed", label: "Actually consumed", meaning: "Metered IT and facility load.", evidence: "Revenue-grade metering data" },
];

/**
 * A stage can never exceed the stage before it in the physical chain
 * (requested ≥ allocated ≥ contracted ≥ connected ≥ energized ≥ available).
 * Reserved and consumed must not exceed available.
 */
export function validatePowerLadder(values: Readonly<Record<PowerStage, number>>): string[] {
  const chain: PowerStage[] = ["requested", "allocated", "contracted", "physicallyConnected", "energizedTested", "availableOperational"];
  const errors: string[] = [];
  for (let i = 1; i < chain.length; i += 1) {
    if (values[chain[i]] > values[chain[i - 1]]) {
      errors.push(`${chain[i]} (${values[chain[i]]} MW) exceeds ${chain[i - 1]} (${values[chain[i - 1]]} MW)`);
    }
  }
  (["reservedForClients", "consumed"] as const).forEach((k) => {
    if (values[k] > values.availableOperational) errors.push(`${k} exceeds available operational power`);
  });
  Object.entries(values).forEach(([k, v]) => {
    if (v < 0) errors.push(`${k} is negative`);
  });
  return errors;
}

export interface FacilityEnergy {
  /** IT equipment energy, MWh. */
  it: number;
  /** Cooling energy, MWh. */
  cooling: number;
  /** Auxiliary loads (lighting, security, offices), MWh. */
  auxiliary: number;
  /** Electrical losses (transformers, UPS, distribution), MWh. */
  losses: number;
}

/** PUE = total facility energy / IT energy, over the same period. Not a fixed multiplier. */
export function pue(e: FacilityEnergy): number {
  if (!(e.it > 0)) throw new Error("IT energy must be > 0 to compute PUE");
  return (e.it + e.cooling + e.auxiliary + e.losses) / e.it;
}

export interface BatterySpec {
  /** Max charge/discharge power, MW. */
  powerMW: number;
  /** Usable energy capacity, MWh (already derated for degradation). */
  energyMWh: number;
  /** Round-trip efficiency, 0–1. Applied half on charge, half on discharge. */
  roundTripEfficiency: number;
  minSoC: number;
  maxSoC: number;
  initialSoC: number;
}

export interface DispatchHour {
  hour: number;
  price: number;
  criticalMW: number;
  flexibleMW: number;
  /** Flexible load actually served this hour (may be shifted). */
  flexibleServedMW: number;
  /** Battery power: + discharge to site, - charge from grid. */
  batteryMW: number;
  gridMW: number;
  socMWh: number;
}

export const DEFAULT_BATTERY: BatterySpec = {
  powerMW: 0.5,
  energyMWh: 1,
  roundTripEfficiency: 0.9,
  minSoC: 0.1,
  maxSoC: 0.9,
  initialSoC: 0.5,
};

/** Synthetic 24 h price curve, USD/MWh. */
export const DEMO_PRICES: readonly number[] = [
  62, 58, 55, 54, 55, 60, 72, 88, 96, 92, 86, 82, 80, 82, 88, 98, 118, 132, 128, 112, 96, 84, 74, 66,
];

/**
 * Greedy peak-shaving heuristic over 24 hours.
 * Critical load is always served. Flexible load and battery shift toward cheap hours.
 * Returns hourly results; grid draw is never negative (no export assumed).
 */
export function simulateDispatch(
  prices: readonly number[],
  criticalMW: number,
  flexibleMW: number,
  battery: BatterySpec,
): DispatchHour[] {
  const sorted = [...prices].sort((a, b) => a - b);
  const cheap = sorted[Math.floor(sorted.length * 0.33)];
  const expensive = sorted[Math.floor(sorted.length * 0.75)];
  const etaHalf = Math.sqrt(battery.roundTripEfficiency);
  const minE = battery.energyMWh * battery.minSoC;
  const maxE = battery.energyMWh * battery.maxSoC;
  let soc = battery.energyMWh * battery.initialSoC;
  const deferredTotal = flexibleMW * prices.filter((p) => p >= expensive).length;
  const cheapHours = prices.filter((p) => p <= cheap).length || 1;

  return prices.map((price, hour) => {
    let flexibleServed = flexibleMW;
    if (price >= expensive) flexibleServed = 0;
    else if (price <= cheap) flexibleServed = flexibleMW + deferredTotal / cheapHours;

    let batteryMW = 0;
    if (price >= expensive && soc > minE) {
      const deliverable = (soc - minE) * etaHalf;
      batteryMW = Math.min(battery.powerMW, deliverable, criticalMW + flexibleServed);
      soc -= batteryMW / etaHalf;
    } else if (price <= cheap && soc < maxE) {
      const room = (maxE - soc) / etaHalf;
      const charge = Math.min(battery.powerMW, room);
      batteryMW = -charge;
      soc += charge * etaHalf;
    }
    const gridMW = Math.max(0, criticalMW + flexibleServed - batteryMW);
    return { hour, price, criticalMW, flexibleMW, flexibleServedMW: flexibleServed, batteryMW, gridMW, socMWh: soc };
  });
}

export function dispatchCost(hours: readonly DispatchHour[]): number {
  return hours.reduce((acc, h) => acc + h.gridMW * h.price, 0);
}

export function baselineCost(prices: readonly number[], criticalMW: number, flexibleMW: number): number {
  return prices.reduce((acc, p) => acc + (criticalMW + flexibleMW) * p, 0);
}
