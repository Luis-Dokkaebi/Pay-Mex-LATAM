/**
 * LATAM DATA CENTER 01 — DEMONSTRATION PROJECT.
 * Fictional project. Every number in this file is DEMO / SIMULATION.
 */
import type { PowerStage } from "../energy";

export const DEMO_PROJECT_NAME = "LATAM DATA CENTER 01 — DEMONSTRATION PROJECT";

/** MW at each stage. Pre-construction: nothing is connected or energized. */
export const DEMO_POWER_LADDER: Readonly<Record<PowerStage, number>> = {
  requested: 5,
  allocated: 2,
  contracted: 0,
  physicallyConnected: 0,
  energizedTested: 0,
  availableOperational: 0,
  reservedForClients: 0,
  consumed: 0,
};

export interface BudgetLine {
  pkg: string;
  approved: number;
  committed: number;
  contracted: number;
  paid: number;
  eac: number;
  physical: number;
}

/** USD. Package-level budget for the demo project (Phase 1, 2 MW target). */
export const DEMO_BUDGET: readonly BudgetLine[] = [
  { pkg: "Development & permitting", approved: 800_000, committed: 610_000, contracted: 540_000, paid: 410_000, eac: 860_000, physical: 0.55 },
  { pkg: "Engineering (concept + detailed)", approved: 650_000, committed: 420_000, contracted: 420_000, paid: 180_000, eac: 680_000, physical: 0.35 },
  { pkg: "Site preparation & earthworks", approved: 900_000, committed: 0, contracted: 0, paid: 0, eac: 900_000, physical: 0 },
  { pkg: "Civil & structural", approved: 2_300_000, committed: 0, contracted: 0, paid: 0, eac: 2_380_000, physical: 0 },
  { pkg: "Substation & grid interconnection", approved: 2_100_000, committed: 350_000, contracted: 0, paid: 0, eac: 2_450_000, physical: 0 },
  { pkg: "Electrical (switchgear, UPS, generators)", approved: 4_200_000, committed: 1_100_000, contracted: 0, paid: 0, eac: 4_350_000, physical: 0 },
  { pkg: "Mechanical & cooling", approved: 2_600_000, committed: 0, contracted: 0, paid: 0, eac: 2_600_000, physical: 0 },
  { pkg: "Fire, security & network pathways", approved: 850_000, committed: 0, contracted: 0, paid: 0, eac: 850_000, physical: 0 },
  { pkg: "Commissioning & testing", approved: 400_000, committed: 0, contracted: 0, paid: 0, eac: 400_000, physical: 0 },
  { pkg: "Contingency", approved: 1_200_000, committed: 0, contracted: 0, paid: 0, eac: 1_000_000, physical: 0 },
];

export interface ChangeOrder {
  id: string;
  title: string;
  amount: number;
  status: "Proposed" | "Under review" | "Approved" | "Rejected";
  approver: string;
}

export const DEMO_CHANGE_ORDERS: readonly ChangeOrder[] = [
  { id: "CO-001", title: "Second utility feeder study for redundancy", amount: 120_000, status: "Under review", approver: "Project director + investment committee" },
  { id: "CO-002", title: "Transformer spec upgrade after load study", amount: 230_000, status: "Proposed", approver: "Engineering lead + CFO" },
  { id: "CO-003", title: "Geotechnical re-survey", amount: 45_000, status: "Approved", approver: "Project director" },
];

export interface Approval {
  item: string;
  requiredBy: string;
  status: "Pending" | "Approved" | "Rejected";
}

export const DEMO_APPROVALS: readonly Approval[] = [
  { item: "Release of long-lead deposit: transformers", requiredBy: "CFO + investment committee", status: "Pending" },
  { item: "Detailed engineering package 60%", requiredBy: "Engineering lead", status: "Pending" },
  { item: "Land option extension", requiredBy: "Legal + CEO", status: "Approved" },
  { item: "Construction notice to proceed", requiredBy: "Investment committee (gated on V_NPV(W) > 0)", status: "Pending" },
];

export interface EvidenceDoc {
  name: string;
  status: "On file (demo)" | "Missing" | "In preparation";
}

export const DEMO_EVIDENCE: readonly EvidenceDoc[] = [
  { name: "Land option agreement", status: "On file (demo)" },
  { name: "Interconnection application receipt", status: "On file (demo)" },
  { name: "Utility feasibility study", status: "In preparation" },
  { name: "Signed power supply contract", status: "Missing" },
  { name: "Environmental & land-use permit", status: "Missing" },
  { name: "Anchor client LOI", status: "Missing" },
];

export interface Blocker {
  title: string;
  owner: string;
  severity: "Critical" | "High" | "Medium";
}

export const DEMO_BLOCKERS: readonly Blocker[] = [
  { title: "No contracted power: interconnection study pending", owner: "PAY MEX Energy", severity: "Critical" },
  { title: "Transformer lead time exceeds construction window", owner: "Procurement", severity: "High" },
  { title: "No anchor client LOI; phase sizing unconfirmed", owner: "Commercial", severity: "High" },
  { title: "Water use permit scope unclear for cooling option", owner: "Permitting", severity: "Medium" },
];

export const DEMO_STATUS = {
  targetCapacityMW: 2,
  contractedCapacityMW: 0,
  interconnectionStatus: "Application filed · feasibility study pending",
  coolingStatus: "Concept stage: air-cooled baseline, liquid-ready option under study",
  commissioningReadiness: 0,
  contractedUtilization: 0,
  pipelineScenarioMW: 1.2,
} as const;

export interface RiskFactor {
  factor: string;
  weight: number;
  /** 0 (no risk) to 5 (max risk). */
  level: number;
  rationale: string;
}

/** Risk score = Σ(weight × level) / Σ(weight × 5) × 100. Higher means riskier. */
export const DEMO_RISK_FACTORS: readonly RiskFactor[] = [
  { factor: "Power not contracted or connected", weight: 30, level: 5, rationale: "0 MW contracted; 0 MW connected" },
  { factor: "Demand not contracted", weight: 20, level: 4, rationale: "No LOI, no capacity agreement" },
  { factor: "Permits outstanding", weight: 15, level: 4, rationale: "Land-use and environmental permits missing" },
  { factor: "Supply chain lead time", weight: 15, level: 3, rationale: "Transformers and switchgear are long-lead" },
  { factor: "Capital not committed", weight: 15, level: 4, rationale: "No capital committed to the SPV" },
  { factor: "FX exposure", weight: 5, level: 3, rationale: "USD equipment vs MXN costs" },
];

export function riskScore(factors: readonly RiskFactor[]): number {
  const max = factors.reduce((a, f) => a + f.weight * 5, 0);
  if (max === 0) return 0;
  return (factors.reduce((a, f) => a + f.weight * f.level, 0) / max) * 100;
}

export function budgetTotals(lines: readonly BudgetLine[]): Omit<BudgetLine, "pkg" | "physical"> & { physical: number; financial: number } {
  const sum = (k: "approved" | "committed" | "contracted" | "paid" | "eac") => lines.reduce((a, l) => a + l[k], 0);
  const approved = sum("approved");
  const physical = approved > 0 ? lines.reduce((a, l) => a + l.physical * l.approved, 0) / approved : 0;
  const eac = sum("eac");
  return { approved, committed: sum("committed"), contracted: sum("contracted"), paid: sum("paid"), eac, physical, financial: eac > 0 ? sum("paid") / eac : 0 };
}
