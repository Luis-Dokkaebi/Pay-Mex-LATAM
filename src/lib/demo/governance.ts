/**
 * Governance, risk, documents, pipeline and procurement demo content.
 * Every row is DEMO. No real customer, vendor, permit or contract is named.
 */

export type Likelihood = 1 | 2 | 3 | 4 | 5;

export interface RiskEntry {
  id: string;
  category: "Power" | "Construction" | "Demand" | "Capital" | "FX" | "Regulatory" | "Supply chain" | "Cyber" | "Operations";
  risk: string;
  likelihood: Likelihood;
  impact: Likelihood;
  control: string;
  owner: string;
}

export const RISK_REGISTER: readonly RiskEntry[] = [
  { id: "R-01", category: "Power", risk: "Interconnection delayed beyond the NPV-viable wait", likelihood: 4, impact: 5, control: "Gate construction on V_NPV(W) > 0; pursue parallel feasibility studies", owner: "PAY MEX Energy" },
  { id: "R-02", category: "Power", risk: "Announced capacity reported as connected capacity", likelihood: 3, impact: 5, control: "Power ladder with documentary evidence per stage; validator blocks promotion", owner: "Gabriel + human reviewer" },
  { id: "R-03", category: "Demand", risk: "Speculative capacity built without contracted demand", likelihood: 3, impact: 4, control: "Size phases to contracted demand plus downside case", owner: "Commercial" },
  { id: "R-04", category: "Construction", risk: "CAPEX overrun on electrical packages", likelihood: 3, impact: 4, control: "EAC tracking, change-order approvals, contingency drawdown rules", owner: "PAY MEX Construction" },
  { id: "R-05", category: "Supply chain", risk: "Long-lead transformer and switchgear delays", likelihood: 4, impact: 4, control: "Early vendor qualification, FAT/SAT plans, dual sourcing", owner: "Procurement" },
  { id: "R-06", category: "FX", risk: "USD/CNY equipment costs against MXN budget", likelihood: 3, impact: 3, control: "FX exposure reporting; hedging policy approved by committee", owner: "Treasury" },
  { id: "R-07", category: "Capital", risk: "Capital not committed at notice to proceed", likelihood: 3, impact: 5, control: "No NTP without committed equity and debt term sheets", owner: "BITINVESTMENT + CFO" },
  { id: "R-08", category: "Regulatory", risk: "Permitting or land-use change", likelihood: 2, impact: 4, control: "Local counsel review; permits tracked as evidence", owner: "Legal" },
  { id: "R-09", category: "Cyber", risk: "Compromise of OT/telemetry or financial systems", likelihood: 2, impact: 5, control: "Segmented networks, MFA, least privilege, incident response", owner: "KIILONOVA security" },
  { id: "R-10", category: "Operations", risk: "Agent action executed without human authorization", likelihood: 1, impact: 5, control: "Recommendation/execution separation; human gate on critical actions", owner: "Meta-harness" },
];

export const riskRating = (r: Pick<RiskEntry, "likelihood" | "impact">): number => r.likelihood * r.impact;

export interface ControlItem {
  area: string;
  control: string;
  status: "Designed" | "To implement" | "To evaluate with counsel";
}

export const CONTROLS: readonly ControlItem[] = [
  { area: "Access", control: "Segregation of duties, least privilege, RBAC, MFA", status: "Designed" },
  { area: "Audit", control: "Append-only audit log of decisions, approvals and agent actions", status: "Designed" },
  { area: "Secrets", control: "Secrets in a managed vault; none in the frontend or repository", status: "Designed" },
  { area: "Data", control: "Encryption in transit and at rest; backups and tested recovery", status: "To implement" },
  { area: "Vulnerabilities", control: "Dependency scanning and patch management", status: "To implement" },
  { area: "Vendors", control: "Vendor review, KYB, sanctions and PEP screening", status: "To evaluate with counsel" },
  { area: "AML / tax", control: "OFAC, PEP, SAT 69-B list checks and LFPIORPI obligations assessed per operation", status: "To evaluate with counsel" },
  { area: "Engineering", control: "Electrical and construction code compliance with independent review", status: "To evaluate with counsel" },
  { area: "Privacy", control: "Personal data protection under applicable local law", status: "To evaluate with counsel" },
  { area: "Incidents", control: "Incident response plan with named roles and drills", status: "To implement" },
  { area: "Decisions", control: "Human approval for payments, contracts, fund release, construction and critical setpoints", status: "Designed" },
];

export interface DutyRow {
  action: string;
  proposes: string;
  validates: string;
  approves: string;
  executes: string;
}

export const SEGREGATION: readonly DutyRow[] = [
  { action: "Release payment to vendor", proposes: "Procurement / agent", validates: "Finance controller", approves: "CFO (+ committee above threshold)", executes: "Treasury" },
  { action: "Sign construction contract", proposes: "Project director", validates: "Legal", approves: "CEO + SPV board", executes: "Legal" },
  { action: "Change critical setpoint", proposes: "Gerry (agent)", validates: "Constraint validator", approves: "Shift engineer", executes: "Control system" },
  { action: "Promote new policy to production", proposes: "Engineering", validates: "Sandbox evaluation", approves: "Human owner", executes: "Release pipeline (versioned, reversible)" },
  { action: "Notice to proceed (construction)", proposes: "Gabriel (agent)", validates: "BITINVESTMENT model", approves: "Investment committee", executes: "Project director" },
];

export interface RoomDoc {
  title: string;
  section: string;
  status: "Demo placeholder" | "In preparation" | "Requires third party";
  note: string;
}

export const INVESTOR_ROOM: readonly RoomDoc[] = [
  { title: "Investment thesis", section: "Thesis", status: "Demo placeholder", note: "Narrative on this site; formal memo in preparation." },
  { title: "Market research", section: "Market", status: "In preparation", note: "Requires current, comparable third-party data." },
  { title: "Site diligence", section: "Sites", status: "Requires third party", note: "No site is under diligence today." },
  { title: "Power diligence", section: "Energy", status: "Requires third party", note: "Utility studies and interconnection evidence." },
  { title: "Technical design", section: "Engineering", status: "In preparation", note: "Concept for 1 / 2 / 5 MW modules; no detailed design." },
  { title: "CAPEX model", section: "Finance", status: "Demo placeholder", note: "Package-level demo budget on the dashboard." },
  { title: "Financial model", section: "Finance", status: "Demo placeholder", note: "Interactive synthetic model on the Investment page." },
  { title: "Risk register", section: "Governance", status: "Demo placeholder", note: "Demo register on the Governance page." },
  { title: "Governance framework", section: "Governance", status: "In preparation", note: "SPV documents to be drafted with counsel." },
  { title: "Project pipeline", section: "Commercial", status: "Demo placeholder", note: "Stages shown; no real counterparties." },
];

export const PIPELINE_STAGES = ["Target", "Contacted", "Qualified", "Technical diligence", "Commercial proposal", "LOI", "Contracted", "Live"] as const;
export type PipelineStage = (typeof PIPELINE_STAGES)[number];

export interface PipelineEntry {
  id: string;
  segment: string;
  stage: PipelineStage;
  scenarioMW: number;
  lastEvidence: string;
}

/** Anonymized demo segments only. LOI is not a contract. */
export const DEMO_PIPELINE: readonly PipelineEntry[] = [
  { id: "P-01", segment: "AI / GPU infrastructure provider", stage: "Qualified", scenarioMW: 1.0, lastEvidence: "Discovery call notes (demo)" },
  { id: "P-02", segment: "Regional colocation provider", stage: "Contacted", scenarioMW: 0.5, lastEvidence: "Intro email (demo)" },
  { id: "P-03", segment: "Bank (disaster recovery)", stage: "Target", scenarioMW: 0.2, lastEvidence: "None" },
  { id: "P-04", segment: "Telecom operator", stage: "Technical diligence", scenarioMW: 0.2, lastEvidence: "Requirements sheet (demo)" },
  { id: "P-05", segment: "Enterprise mission-critical", stage: "Target", scenarioMW: 0.3, lastEvidence: "None" },
];

export interface ProcurementItem {
  item: string;
  leadTimeWeeks: [number, number];
  origin: string;
  critical: boolean;
}

/** Lead-time ranges are planning ASSUMPTIONS to validate with vendors. */
export const PROCUREMENT: readonly ProcurementItem[] = [
  { item: "Power transformers", leadTimeWeeks: [40, 80], origin: "Mexico / Asia / other (to qualify)", critical: true },
  { item: "Medium-voltage switchgear", leadTimeWeeks: [30, 60], origin: "To qualify", critical: true },
  { item: "UPS systems", leadTimeWeeks: [16, 30], origin: "To qualify", critical: true },
  { item: "Generators", leadTimeWeeks: [24, 52], origin: "To qualify", critical: true },
  { item: "Battery energy storage", leadTimeWeeks: [20, 40], origin: "To qualify", critical: false },
  { item: "Chillers / dry coolers", leadTimeWeeks: [20, 40], origin: "To qualify", critical: true },
  { item: "Liquid cooling (CDUs)", leadTimeWeeks: [16, 32], origin: "To qualify", critical: false },
  { item: "Racks, cabling & fiber", leadTimeWeeks: [6, 16], origin: "To qualify", critical: false },
  { item: "Fire detection & suppression", leadTimeWeeks: [10, 20], origin: "To qualify", critical: false },
];
