/**
 * Project and SPV cash-flow model for a modular data center.
 *
 * SIMULATION ONLY. Every default is synthetic. The model is pre-tax, monthly,
 * and deliberately simple so an investor can audit each line. It is not
 * investment advice and not a valuation of any real asset.
 */

export interface ProjectInputs {
  /** Target IT capacity in MW (design target, not connected power). */
  targetMW: number;
  /** All-in CAPEX in USD millions per MW of IT capacity. */
  capexPerMW: number;
  /** Months waiting for grid interconnection before construction starts. */
  interconnectionDelayMonths: number;
  /** Energy price in USD per MWh (not passed through to customers in this model). */
  energyPriceUSDperMWh: number;
  /** Stabilized contracted utilization of IT capacity, 0–1. */
  occupancy: number;
  /** All-in capacity price in USD per kW-month of contracted IT load. */
  capacityPriceUSDperKWMonth: number;
  /** Non-power OPEX (staffing, maintenance, insurance) in USD per installed kW-month. */
  opexUSDperKWMonth: number;
  /** Annual discount rate, 0–1. */
  discountRate: number;
  /** Design PUE (total facility energy / IT energy). Must be >= 1. */
  pue: number;
  /** Debt share of CAPEX, 0–1. */
  gearing: number;
  /** Annual interest rate on debt, 0–1. */
  debtRate: number;
  /** Exit multiple on stabilized annual EBITDA at the end of the horizon. */
  exitMultiple: number;
}

export const MODEL_CONSTANTS = {
  constructionMonths: 12,
  operatingYears: 15,
  rampMonths: 12,
  debtTenorYears: 12,
  hoursPerMonth: 730,
  /** Development spend before the wait, as share of CAPEX. */
  developmentShare: 0.05,
  /** Holding cost while waiting for interconnection, share of CAPEX per month. */
  holdingCostShareMonthly: 0.004,
  /** CAPEX escalation per month of delay (equipment and labor drift). */
  capexEscalationMonthly: 0.004,
} as const;

export const DEFAULT_INPUTS: ProjectInputs = {
  targetMW: 2,
  capexPerMW: 8,
  interconnectionDelayMonths: 12,
  energyPriceUSDperMWh: 90,
  occupancy: 0.85,
  capacityPriceUSDperKWMonth: 250,
  opexUSDperKWMonth: 25,
  discountRate: 0.11,
  pue: 1.4,
  gearing: 0.55,
  debtRate: 0.09,
  exitMultiple: 7,
};

export interface ProjectResult {
  projectFlows: number[];
  equityFlows: number[];
  npv: number;
  projectIRR: number | null;
  equityIRR: number | null;
  moic: number | null;
  minDSCR: number | null;
  capexTotal: number;
  capexPerMWEffective: number;
  costPerKW: number;
  stabilizedRevenue: number;
  stabilizedEBITDA: number;
  ebitdaMargin: number;
  revenuePerKWMonth: number;
  codMonth: number;
  debtYield: number | null;
}

const monthlyRate = (annual: number): number => Math.pow(1 + annual, 1 / 12) - 1;

export function npv(annualRate: number, monthlyFlows: readonly number[]): number {
  const r = monthlyRate(annualRate);
  return monthlyFlows.reduce((acc, cf, t) => acc + cf / Math.pow(1 + r, t), 0);
}

/** Annualized IRR of monthly flows by bisection. Returns null when no sign change exists. */
export function irr(monthlyFlows: readonly number[]): number | null {
  const hasNeg = monthlyFlows.some((f) => f < 0);
  const hasPos = monthlyFlows.some((f) => f > 0);
  if (!hasNeg || !hasPos) return null;
  const f = (annual: number) => npv(annual, monthlyFlows);
  let lo = -0.99;
  let hi = 5;
  if (f(lo) * f(hi) > 0) return null;
  for (let i = 0; i < 200; i += 1) {
    const mid = (lo + hi) / 2;
    if (f(lo) * f(mid) <= 0) hi = mid;
    else lo = mid;
    if (hi - lo < 1e-7) break;
  }
  return (lo + hi) / 2;
}

function annuityPayment(principal: number, annualRate: number, years: number): number {
  const r = monthlyRate(annualRate);
  const n = years * 12;
  if (r === 0) return principal / n;
  return (principal * r) / (1 - Math.pow(1 + r, -n));
}

export function validateInputs(i: ProjectInputs): string[] {
  const errors: string[] = [];
  if (!(i.targetMW > 0)) errors.push("targetMW must be > 0");
  if (!(i.capexPerMW > 0)) errors.push("capexPerMW must be > 0");
  if (i.interconnectionDelayMonths < 0) errors.push("interconnectionDelayMonths must be >= 0");
  if (i.occupancy < 0 || i.occupancy > 1) errors.push("occupancy must be within 0–1");
  if (i.pue < 1) errors.push("pue must be >= 1 by definition");
  if (i.gearing < 0 || i.gearing > 0.9) errors.push("gearing must be within 0–0.9");
  if (i.discountRate <= -1) errors.push("discountRate must be > -100%");
  return errors;
}

export function runProject(inputs: ProjectInputs): ProjectResult {
  const errors = validateInputs(inputs);
  if (errors.length > 0) throw new Error(`Invalid inputs: ${errors.join("; ")}`);

  const C = MODEL_CONSTANTS;
  const W = Math.round(inputs.interconnectionDelayMonths);
  const installedKW = inputs.targetMW * 1000;
  const baseCapex = inputs.targetMW * inputs.capexPerMW * 1e6;
  const capexTotal = baseCapex * (1 + C.capexEscalationMonthly * W);
  const devCost = baseCapex * C.developmentShare;
  const holding = baseCapex * C.holdingCostShareMonthly;
  const buildStart = W + 1;
  const codMonth = buildStart + C.constructionMonths;
  const opsMonths = C.operatingYears * 12;
  const horizon = codMonth + opsMonths;

  const debtTotal = capexTotal * inputs.gearing;
  const debtService = debtTotal > 0 ? annuityPayment(debtTotal, inputs.debtRate, C.debtTenorYears) : 0;

  const project: number[] = new Array(horizon).fill(0);
  const equity: number[] = new Array(horizon).fill(0);
  const ebitdaByYear: number[] = new Array(C.operatingYears).fill(0);
  const debtByYear: number[] = new Array(C.operatingYears).fill(0);

  project[0] = -devCost;
  for (let m = 1; m <= W; m += 1) project[m] = -holding;
  for (let m = buildStart; m < codMonth; m += 1) project[m] = -capexTotal / C.constructionMonths;
  for (let m = 0; m < codMonth; m += 1) {
    const isBuild = m >= buildStart;
    const draw = isBuild ? (capexTotal / C.constructionMonths) * inputs.gearing : 0;
    equity[m] = project[m] + draw;
  }

  let stabilizedRevenue = 0;
  let stabilizedEBITDA = 0;
  for (let k = 0; k < opsMonths; k += 1) {
    const m = codMonth + k;
    const ramp = Math.min(1, (k + 1) / C.rampMonths);
    const usedKW = installedKW * inputs.occupancy * ramp;
    const revenue = usedKW * inputs.capacityPriceUSDperKWMonth;
    const powerCost = (usedKW * C.hoursPerMonth * inputs.pue * inputs.energyPriceUSDperMWh) / 1000;
    const opex = installedKW * inputs.opexUSDperKWMonth;
    const ebitda = revenue - powerCost - opex;
    project[m] = ebitda;
    const ds = k < C.debtTenorYears * 12 ? debtService : 0;
    equity[m] = ebitda - ds;
    const y = Math.floor(k / 12);
    ebitdaByYear[y] += ebitda;
    debtByYear[y] += ds;
    if (k === opsMonths - 1) {
      stabilizedRevenue = revenue * 12;
      stabilizedEBITDA = ebitda * 12;
    }
  }
  const exitValue = Math.max(0, stabilizedEBITDA) * inputs.exitMultiple;
  project[horizon - 1] += exitValue;
  equity[horizon - 1] += exitValue;

  const dscrs = ebitdaByYear.map((e, y) => (debtByYear[y] > 0 ? e / debtByYear[y] : Infinity)).filter(Number.isFinite);
  const paidIn = equity.filter((f) => f < 0).reduce((a, b) => a - b, 0);
  const returned = equity.filter((f) => f > 0).reduce((a, b) => a + b, 0);

  return {
    projectFlows: project,
    equityFlows: equity,
    npv: npv(inputs.discountRate, project),
    projectIRR: irr(project),
    equityIRR: irr(equity),
    moic: paidIn > 0 ? returned / paidIn : null,
    minDSCR: dscrs.length ? Math.min(...dscrs) : null,
    capexTotal,
    capexPerMWEffective: capexTotal / inputs.targetMW,
    costPerKW: capexTotal / installedKW,
    stabilizedRevenue,
    stabilizedEBITDA,
    ebitdaMargin: stabilizedRevenue > 0 ? stabilizedEBITDA / stabilizedRevenue : 0,
    revenuePerKWMonth: stabilizedRevenue / 12 / installedKW,
    codMonth,
    debtYield: debtTotal > 0 ? stabilizedEBITDA / debtTotal : null,
  };
}

export interface SensitivityRow {
  driver: string;
  low: number;
  high: number;
  lowLabel: string;
  highLabel: string;
}

type Shock = [string, Partial<ProjectInputs>, Partial<ProjectInputs>, string, string];

/** NPV under one-at-a-time shocks; returns rows sorted by swing (tornado). */
export function sensitivity(base: ProjectInputs): SensitivityRow[] {
  const shocks: Shock[] = [
    ["CAPEX", { capexPerMW: base.capexPerMW * 0.8 }, { capexPerMW: base.capexPerMW * 1.2 }, "-20%", "+20%"],
    ["Interconnection delay", { interconnectionDelayMonths: Math.max(0, base.interconnectionDelayMonths - 6) }, { interconnectionDelayMonths: base.interconnectionDelayMonths + 6 }, "-6 mo", "+6 mo"],
    ["Energy price", { energyPriceUSDperMWh: base.energyPriceUSDperMWh * 0.8 }, { energyPriceUSDperMWh: base.energyPriceUSDperMWh * 1.2 }, "-20%", "+20%"],
    ["Occupancy", { occupancy: Math.max(0, base.occupancy - 0.15) }, { occupancy: Math.min(1, base.occupancy + 0.1) }, "-15 pp", "+10 pp"],
    ["Capacity price", { capacityPriceUSDperKWMonth: base.capacityPriceUSDperKWMonth * 0.85 }, { capacityPriceUSDperKWMonth: base.capacityPriceUSDperKWMonth * 1.15 }, "-15%", "+15%"],
    ["Discount rate", { discountRate: base.discountRate + 0.02 }, { discountRate: Math.max(0, base.discountRate - 0.02) }, "+2 pp", "-2 pp"],
  ];
  return shocks
    .map(([driver, lo, hi, lowLabel, highLabel]) => ({
      driver,
      low: runProject({ ...base, ...lo }).npv,
      high: runProject({ ...base, ...hi }).npv,
      lowLabel,
      highLabel,
    }))
    .sort((a, b) => Math.abs(b.high - b.low) - Math.abs(a.high - a.low));
}

/** NPV as a function of interconnection wait W (0..maxMonths): the V_i^NPV(W_i) curve. */
export function npvByDelay(base: ProjectInputs, maxMonths = 24, step = 3): Array<{ months: number; npv: number }> {
  const out: Array<{ months: number; npv: number }> = [];
  for (let w = 0; w <= maxMonths; w += step) {
    out.push({ months: w, npv: runProject({ ...base, interconnectionDelayMonths: w }).npv });
  }
  return out;
}

/** Largest integer wait (months) that keeps NPV > 0, or null if NPV <= 0 even at zero wait. */
export function maxViableDelay(base: ProjectInputs, limit = 60): number | null {
  if (runProject({ ...base, interconnectionDelayMonths: 0 }).npv <= 0) return null;
  let last = 0;
  for (let w = 1; w <= limit; w += 1) {
    if (runProject({ ...base, interconnectionDelayMonths: w }).npv > 0) last = w;
    else break;
  }
  return last;
}
