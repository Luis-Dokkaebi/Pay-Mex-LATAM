/**
 * Site Intelligence Engine.
 *
 * Candidate MARKETS only, not land parcels or substations. Every score and
 * economic input below is a SYNTHETIC scenario, not market data. The engine
 * can return NO-GO for an attractive market, and it never returns "GO":
 * the best possible outcome is "ADVANCE TO DILIGENCE".
 */
import { DEFAULT_INPUTS, runProject, type ProjectInputs } from "./finance";

export type CriterionGroup = "energy" | "fiber" | "water" | "permits" | "operations" | "demand";

export const GROUP_LABELS: Readonly<Record<CriterionGroup, string>> = {
  energy: "Energy & interconnection",
  fiber: "Fiber & latency",
  water: "Water, climate & seismic",
  permits: "Land use, permits & regulation",
  operations: "Security, labor & logistics",
  demand: "Demand & concentration",
};

export interface CriterionDef {
  key: string;
  label: string;
  group: CriterionGroup;
}

export const CRITERIA: readonly CriterionDef[] = [
  { key: "power", label: "Verified connected & available power", group: "energy" },
  { key: "interconnection", label: "Interconnection capacity & timeline", group: "energy" },
  { key: "supply", label: "Supply quality & redundancy", group: "energy" },
  { key: "fiber", label: "Fiber proximity & route diversity", group: "fiber" },
  { key: "latency", label: "Latency to target markets", group: "fiber" },
  { key: "water", label: "Water availability & cooling alternatives", group: "water" },
  { key: "hazard", label: "Water, climate & seismic risk (higher = lower risk)", group: "water" },
  { key: "permits", label: "Land use & permitting", group: "permits" },
  { key: "regulation", label: "Taxes & regulation", group: "permits" },
  { key: "security", label: "Physical security", group: "operations" },
  { key: "labor", label: "Labor & contractor availability", group: "operations" },
  { key: "logistics", label: "Logistics & equipment access", group: "operations" },
  { key: "demand", label: "Demand & anchor clients", group: "demand" },
  { key: "concentration", label: "Concentration risk (higher = more diversified)", group: "demand" },
];

export interface CandidateMarket {
  id: string;
  country: string;
  market: string;
  lat: number;
  lon: number;
  /** Scenario assumption of power available for the project, MW. NOT verified. */
  scenarioAvailableMW: number;
  /** Power verified with documentary evidence, MW. Zero for every market today. */
  verifiedPowerMW: number;
  interconnectionDelayMonths: number;
  capexMultiplier: number;
  energyPriceUSDperMWh: number;
  capacityPriceUSDperKWMonth: number;
  /** Synthetic 0–5 scores keyed by CRITERIA.key. */
  scores: Readonly<Record<string, number>>;
  note: string;
}

export type Decision = "NO-GO" | "CONDITIONAL" | "ADVANCE TO DILIGENCE";

export interface SiteEvaluation {
  market: CandidateMarket;
  score: number;
  groupScores: Readonly<Record<CriterionGroup, number>>;
  npv: number;
  decision: Decision;
  reasons: string[];
}

export type GroupWeights = Readonly<Record<CriterionGroup, number>>;

export const DEFAULT_WEIGHTS: GroupWeights = {
  energy: 30,
  fiber: 15,
  water: 15,
  permits: 15,
  operations: 10,
  demand: 15,
};

const CRITICAL_FLOOR = 1.5;

export function groupScores(scores: Readonly<Record<string, number>>): Record<CriterionGroup, number> {
  const out = { energy: 0, fiber: 0, water: 0, permits: 0, operations: 0, demand: 0 } as Record<CriterionGroup, number>;
  (Object.keys(out) as CriterionGroup[]).forEach((g) => {
    const list = CRITERIA.filter((c) => c.group === g).map((c) => scores[c.key] ?? 0);
    out[g] = list.reduce((a, b) => a + b, 0) / list.length;
  });
  return out;
}

/** Weighted score on 0–100. Weights need not sum to 100. */
export function weightedScore(gs: Readonly<Record<CriterionGroup, number>>, weights: GroupWeights): number {
  const total = Object.values(weights).reduce((a, b) => a + b, 0);
  if (total <= 0) return 0;
  const sum = (Object.keys(weights) as CriterionGroup[]).reduce((acc, g) => acc + gs[g] * weights[g], 0);
  return (sum / total / 5) * 100;
}

export function evaluateSite(
  market: CandidateMarket,
  weights: GroupWeights = DEFAULT_WEIGHTS,
  base: ProjectInputs = DEFAULT_INPUTS,
): SiteEvaluation {
  const gs = groupScores(market.scores);
  const score = weightedScore(gs, weights);
  const npv = runProject({
    ...base,
    interconnectionDelayMonths: market.interconnectionDelayMonths,
    capexPerMW: base.capexPerMW * market.capexMultiplier,
    energyPriceUSDperMWh: market.energyPriceUSDperMWh,
    capacityPriceUSDperKWMonth: market.capacityPriceUSDperKWMonth,
  }).npv;

  const hard: string[] = [];
  const soft: string[] = [];
  if (market.scenarioAvailableMW < base.targetMW) {
    hard.push(`Scenario power ${market.scenarioAvailableMW} MW < target ${base.targetMW} MW`);
  }
  if (npv <= 0) hard.push("Delay-adjusted NPV ≤ 0 (V_NPV(W) > 0 fails)");
  CRITERIA.forEach((c) => {
    if ((market.scores[c.key] ?? 0) < CRITICAL_FLOOR) soft.push(`${c.label} below floor`);
  });
  if (market.verifiedPowerMW < base.targetMW) soft.push("Power not verified with documentary evidence");

  const decision: Decision = hard.length > 0 ? "NO-GO" : soft.length > 1 ? "CONDITIONAL" : "ADVANCE TO DILIGENCE";
  return { market, score, groupScores: gs, npv, decision, reasons: [...hard, ...soft] };
}

export function rankSites(
  markets: readonly CandidateMarket[],
  weights: GroupWeights = DEFAULT_WEIGHTS,
  base: ProjectInputs = DEFAULT_INPUTS,
): SiteEvaluation[] {
  const order: Record<Decision, number> = { "ADVANCE TO DILIGENCE": 0, CONDITIONAL: 1, "NO-GO": 2 };
  return markets
    .map((m) => evaluateSite(m, weights, base))
    .sort((a, b) => order[a.decision] - order[b.decision] || b.score - a.score);
}
