import type { Metadata } from "next";
import { Card, Note, PageHeader, Section, Tag, TableWrap, td, th } from "@/components/ui";

export const metadata: Metadata = { title: "Modular Data Centers" };

const SCENARIOS = [
  { mw: 1, use: "Edge, enterprise, disaster recovery", racks: "~100–150 air-cooled racks at 7–10 kW", cooling: "Air-cooled baseline", phase: "Pilot module" },
  { mw: 2, use: "Colocation, cloud, mixed AI inference", racks: "~150–250 racks, mixed density", cooling: "Air + rear-door / liquid-ready", phase: "Phase 1 reference design" },
  { mw: 5, use: "AI training & inference, GPU, HPC", racks: "High-density pods, 30–80+ kW per rack", cooling: "Direct-to-chip liquid cooling", phase: "Campus expansion" },
] as const;

const PHASES = [
  "Site screening",
  "Power and fiber diligence",
  "Land control and permitting",
  "Concept and detailed engineering",
  "Capital structuring and offtake",
  "Procurement and construction",
  "Electrical and mechanical integration",
  "Commissioning and acceptance",
  "Commercial operations",
  "Expansion and optimization",
];

const GATES = [
  "Market passes screening; NO-GO recorded otherwise",
  "Power and fiber evidence on file",
  "Land under option; permitting path confirmed",
  "Design frozen at 60% with CAPEX estimate",
  "Committed capital and anchor demand",
  "Notice to proceed approved by committee",
  "Systems installed and inspected",
  "Integrated systems test passed",
  "Capacity contracted and live",
  "Next phase sized to contracted demand",
];

const WORKLOADS = [
  "Colocation", "Enterprise cloud infrastructure", "AI training and inference", "GPU compute", "High-performance computing",
  "Storage and backup", "Disaster recovery", "Low-latency workloads", "Simulation and scientific computing",
];

const POWER_TRAIN = ["Utility grid", "Substation", "MV switchgear", "Transformers", "LV switchgear", "UPS + batteries", "PDU / busway", "IT racks"];
const BACKUP = ["Generators", "BESS (optional)", "Automatic transfer"];
const COOLING = ["Heat rejection (dry cooler / chiller)", "Facility water loop", "CRAH / rear-door or CDU", "Rack / chip"];

const REDUNDANCY = [
  ["N", "Capacity equals load. No spare component. Lowest CAPEX, lowest resilience."],
  ["N+1", "One spare component per system. Common for UPS and cooling."],
  ["2N", "Two independent full paths. Highest resilience and CAPEX."],
] as const;

function ChainRow({ label, items, tone }: { label: string; items: readonly string[]; tone: "volt" | "warn" | "ok" }) {
  const color = { volt: "border-volt/50", warn: "border-warn/50", ok: "border-ok/50" }[tone];
  return (
    <div className="grid gap-3 md:grid-cols-[120px_1fr] md:items-center">
      <p className="font-mono text-xs uppercase tracking-wider text-muted">{label}</p>
      <ol className="flex flex-wrap items-center gap-y-2">
        {items.map((it, i) => (
          <li key={it} className="flex items-center">
            <span className={`rounded-sm border bg-ink px-2.5 py-1.5 text-xs ${color}`}>{it}</span>
            {i < items.length - 1 && <span aria-hidden className="mx-1 text-muted">→</span>}
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function ProductPage() {
  return (
    <>
      <PageHeader
        n="03"
        eyebrow="DATA CENTER PRODUCT"
        title="Modular data centers: 1 MW, 2 MW and up to 5 MW design scenarios."
        lede="Capacity figures are hypothetical design targets, not connected power or commercially available capacity. Every phase is subject to electrical feasibility, demand, permits, design, financing and contracting."
        tags={["HYPOTHESIS"]}
      />

      <Section kicker="DESIGN SCENARIOS" title="Size the module to contracted demand, not to ambition.">
        <div className="grid gap-4 md:grid-cols-3">
          {SCENARIOS.map((s) => (
            <Card key={s.mw}>
              <div className="flex items-start justify-between">
                <p className="num text-5xl font-semibold tracking-tight">{s.mw}<span className="ml-1 text-xl text-muted">MW IT</span></p>
                <Tag kind="HYPOTHESIS" />
              </div>
              <p className="mt-2 font-mono text-xs text-volt">{s.phase}</p>
              <dl className="mt-5 space-y-3 text-sm">
                <div><dt className="text-xs uppercase tracking-wider text-muted">Target workloads</dt><dd>{s.use}</dd></div>
                <div><dt className="text-xs uppercase tracking-wider text-muted">Indicative density</dt><dd>{s.racks}</dd></div>
                <div><dt className="text-xs uppercase tracking-wider text-muted">Cooling approach</dt><dd>{s.cooling}</dd></div>
              </dl>
            </Card>
          ))}
        </div>
        <div className="mt-6">
          <Note kind="RISK">
            No latency, availability, PUE, certification, redundancy level or SLA is promised. Those require technical
            design and independent validation. Rack counts are indicative ranges for planning only.
          </Note>
        </div>
      </Section>

      <section className="border-y border-line bg-panel">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
          <p className="font-mono text-xs tracking-[0.2em] text-volt">ARCHITECTURE (CONCEPT)</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight">Power, backup and cooling as one system</h2>
          <div className="mt-8 space-y-6">
            <ChainRow label="Power train" items={POWER_TRAIN} tone="volt" />
            <ChainRow label="Backup" items={BACKUP} tone="warn" />
            <ChainRow label="Cooling" items={COOLING} tone="ok" />
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {REDUNDANCY.map(([k, v]) => (
              <div key={k} className="rounded-md border border-line bg-ink p-4">
                <p className="font-mono text-lg">{k}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{v}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted">Redundancy topology is selected per system in detailed design and priced in the CAPEX model.</p>
        </div>
      </section>

      <Section kicker="TEN PHASES" title="From screening to expansion. Each phase has an exit gate.">
        <TableWrap>
          <table className="w-full min-w-[520px]">
            <thead>
              <tr><th className={th}>#</th><th className={th}>Phase</th><th className={th}>Exit gate</th></tr>
            </thead>
            <tbody>
              {PHASES.map((p, i) => (
                <tr key={p}>
                  <td className={`${td} font-mono text-volt`}>{String(i + 1).padStart(2, "0")}</td>
                  <td className={td}>{p}</td>
                  <td className={`${td} text-muted`}>{GATES[i]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableWrap>
      </Section>

      <Section kicker="WORKLOADS" title="Loads the model can serve, subject to design and contracts.">
        <ul className="flex flex-wrap gap-2">
          {WORKLOADS.map((w) => (
            <li key={w} className="rounded-sm border border-line-strong px-3 py-2 text-sm text-silver">{w}</li>
          ))}
        </ul>
      </Section>
    </>
  );
}
