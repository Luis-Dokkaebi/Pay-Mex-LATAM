import type { Metadata } from "next";
import { ApprovalDemo } from "@/components/approval-demo";
import { Card, Note, PageHeader, Section, Tag } from "@/components/ui";

export const metadata: Metadata = { title: "KIILONOVA Grid Harness" };

const TWIN_STATES = [
  ["Physical", "Site, buildings, equipment inventory, spatial layout"],
  ["Electrical", "Power ladder, one-line state, breakers, UPS, battery SoC"],
  ["Thermal", "Supply/return temperatures, cooling capacity, hot spots"],
  ["Construction", "Work packages, physical progress, inspections"],
  ["Contractual", "Contracts, obligations, SLAs, change orders"],
  ["Financial", "Approved, committed, paid, EAC; cash and covenants"],
  ["Compliance", "Permits, KYB, screening, audits and evidence"],
  ["Operational", "Incidents, maintenance, availability, staffing"],
] as const;

const AGENTS = [
  {
    name: "GERRY",
    role: "Energy & Quantitative Dispatch",
    scope: ["Power and dispatch", "Batteries", "PUE and cooling", "Critical and deferrable loads", "FX MXN / USD / CNY", "Quantitative simulation", "Scientific series analysis in ROOT", "High-performance components in Rust / C / C++"],
  },
  {
    name: "GABRIEL",
    role: "Construction & Compliance",
    scope: ["Land and permits", "Civil, electrical and mechanical engineering", "Interconnection", "Procurement and contracts", "CAPEX control", "Quality and safety", "KYB and compliance", "Commissioning and asset handover"],
  },
] as const;

const META = [
  "Deterministic orchestration",
  "Typed tools with least-privilege permissions",
  "Immutable logs or equivalent audit controls",
  "Tests and verification",
  "Separation of recommendation and execution",
  "Delegation to sub-agents",
  "Human approval for critical actions",
  "Rollback and recovery",
  "Policy evaluation in a sandbox before production",
];

const FORBIDDEN = [
  "Alter physical constraints",
  "Create or approve payments without authorization",
  "Change contracts",
  "Release funds",
  "Approve construction",
  "Change critical setpoints without permissions",
  "Disable safety controls",
  "Promote production policies without human approval",
];

const EXTENSIONS = [
  "Power balance", "Electrical losses", "Auxiliary and cooling power", "Thermal constraints", "Battery state of charge",
  "Efficiency and degradation", "Ramps and peak demand", "Redundancy", "Contractual availability", "Latency and SLA",
  "Safety constraints", "Uncertainty and scenarios",
];

export default function HarnessPage() {
  return (
    <>
      <PageHeader
        n="06"
        eyebrow="KIILONOVA GRID HARNESS"
        title="A semantic digital twin with agents that recommend, and humans who decide."
        lede="The interface below is a simulation. In production the same state would be fed by real electrical, thermal, construction, contract and financial telemetry, and every critical action would require a named human approver."
        tags={["HYPOTHESIS", "SIMULATION"]}
      />

      <Section kicker="SEMANTIC STATE" title="One canonical, traceable state of the site.">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
          <Card>
            <p className="font-mono text-lg">s<sub>t</sub> = Φ<sub>sem</sub>(x<sub>t</sub>, s<sub>t−1</sub>)</p>
            <dl className="mt-5 space-y-3 text-sm">
              <div><dt className="font-mono text-volt">x<sub>t</sub></dt><dd className="text-muted">Electrical, thermal, construction, contract, financial and security observations at time t.</dd></div>
              <div><dt className="font-mono text-volt">s<sub>t−1</sub></dt><dd className="text-muted">Previous canonical state.</dd></div>
              <div><dt className="font-mono text-volt">Φ<sub>sem</sub></dt><dd className="text-muted">Updates, reconciles and validates the semantic state; conflicting evidence is flagged, not overwritten.</dd></div>
              <div><dt className="font-mono text-volt">s<sub>t</sub></dt><dd className="text-muted">Current traceable state of the site, versioned.</dd></div>
            </dl>
          </Card>
          <div className="grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2">
            {TWIN_STATES.map(([k, v]) => (
              <div key={k} className="bg-panel p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">{k} state</p>
                  <span className="font-mono text-[10px] text-muted">SIM · NO LIVE FEED</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted">{v}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section kicker="ROOT AGENTS" title="Gerry and Gabriel." className="pt-0">
        <div className="grid gap-4 md:grid-cols-2">
          {AGENTS.map((a) => (
            <Card key={a.name}>
              <p className="text-lg font-semibold tracking-[0.2em]">{a.name}</p>
              <p className="font-mono text-xs text-volt">{a.role}</p>
              <ul className="mt-4 grid gap-1.5 text-sm text-silver sm:grid-cols-2">
                {a.scope.map((s) => <li key={s} className="flex gap-2"><span aria-hidden className="mt-2 h-1 w-1 shrink-0 bg-volt" />{s}</li>)}
              </ul>
            </Card>
          ))}
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <Card>
            <p className="text-sm font-medium">Meta-harness</p>
            <ul className="mt-3 space-y-1.5 text-sm text-silver">
              {META.map((m) => <li key={m} className="flex gap-2"><span aria-hidden className="mt-2 h-1 w-1 shrink-0 bg-ok" />{m}</li>)}
            </ul>
          </Card>
          <Card className="border-risk/30">
            <div className="flex items-center justify-between"><p className="text-sm font-medium">Agents can never</p><Tag kind="RISK" /></div>
            <ul className="mt-3 space-y-1.5 text-sm text-silver">
              {FORBIDDEN.map((m) => <li key={m} className="flex gap-2"><span aria-hidden className="mt-2 h-1 w-1 shrink-0 bg-risk" />{m}</li>)}
            </ul>
          </Card>
        </div>
      </Section>

      <Section kicker="TRY IT" title="Recommendation is separated from execution.">
        <ApprovalDemo />
      </Section>

      <Section kicker="OPTIMIZATION" title="Reference objective and constraints.">
        <div className="grid gap-6 lg:grid-cols-2 [&>*]:min-w-0">
          <Card>
            <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-silver">{`min_{π ∈ C(π_k)}  E_{τ ~ H} [
  Σ_t (
      c_grid_t · p_grid_t
    + c_deg · |b_t|
    + λ_hack · H(τ; π)
    + λ_cost · C(τ; π)
    − r_sla_t · p_crit_t
  )
]

s.t.  V_i^NPV(W_i) > 0      (interconnection)
      g_j(τ; π) ≤ 0          (human constraints)`}</pre>
          </Card>
          <div className="space-y-4">
            <Note kind="FACT">p is power (MW); b<sub>t</sub> is battery power, so degradation cost scales with throughput. H penalizes reward hacking; C is operating cost; r<sub>sla</sub> rewards serving critical load.</Note>
            <Note kind="HYPOTHESIS">
              W<sub>i</sub> is the interconnection wait, simulated from 0 to 24 months as an initial range, not a claim about the real
              market maximum. A site can only advance to construction when delay-adjusted NPV is positive and meets approved thresholds.
            </Note>
            <Note kind="RISK">No new policy reaches production without evaluation, tests, human authorization, a version record and a rollback mechanism.</Note>
          </div>
        </div>
        <div className="mt-6">
          <p className="text-sm text-muted">The production formulation must extend the reference objective with:</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {EXTENSIONS.map((e) => <li key={e} className="rounded-sm border border-line-strong px-2.5 py-1 text-xs text-silver">{e}</li>)}
          </ul>
        </div>
      </Section>
    </>
  );
}
