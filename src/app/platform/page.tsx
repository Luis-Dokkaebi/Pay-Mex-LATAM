import type { Metadata } from "next";
import { Card, PageHeader, Section, Tag } from "@/components/ui";

export const metadata: Metadata = { title: "Platform" };

interface PlatformDef {
  id: string;
  name: string;
  role: string;
  duties: string[];
  earns: string;
  risk: string;
}

const PLATFORMS: readonly PlatformDef[] = [
  {
    id: "paymex",
    name: "PAY MEX",
    role: "Development, Construction & Operations",
    duties: [
      "Origination and project development",
      "Land evaluation and control; feasibility and due diligence",
      "Engineering and design; national and international procurement",
      "Civil, structural, electrical and mechanical construction",
      "Substations, UPS, generators, batteries and cooling integration",
      "Commissioning, testing and acceptance",
      "Operations, maintenance, security and SLA",
      "Capacity and infrastructure services commercialization",
      "Treasury, payments, FX, contracts and supplier traceability",
    ],
    earns: "Development, engineering, EPC, commissioning and O&M fees by contract; SPV economics where agreed.",
    risk: "Construction, delivery and operational performance risk under contract.",
  },
  {
    id: "kiilonova",
    name: "KIILONOVA",
    role: "Industrial Intelligence",
    duties: [
      "Semantic digital twin of the site",
      "Canonical, traceable operating state",
      "Orchestration of specialized agents",
      "Construction, budget and procurement control",
      "Electrical and thermal telemetry",
      "Energy dispatch and load optimization",
      "Predictive maintenance",
      "Financial and contractual reconciliation",
      "Cybersecurity, audit and governance; human approval of critical decisions",
    ],
    earns: "Software and services agreements with each SPV or operator (to be defined).",
    risk: "Software reliability, cyber and model risk; never holds authority to execute critical actions.",
  },
  {
    id: "bitinvestment",
    name: "BITINVESTMENT",
    role: "Quantitative Investment Intelligence",
    duties: [
      "Financial modeling and scenarios",
      "NPV, IRR, DSCR and sensitivity evaluation",
      "Construction, energy, demand and FX risk",
      "Committed and disbursed capital tracking",
      "Portfolio and performance analysis",
      "Covenant and SPV performance monitoring",
      "Reports for investment committees and lenders",
    ],
    earns: "Analytics and reporting services (to be defined).",
    risk: "Model risk; outputs are inputs to human committees, not decisions.",
  },
];

const FLOWS = [
  ["PAY MEX → KIILONOVA", "Construction progress, telemetry, contracts, invoices and evidence feed the digital twin."],
  ["KIILONOVA → BITINVESTMENT", "Canonical state (power ladder, CAPEX paid vs EAC, risks) feeds the financial model."],
  ["BITINVESTMENT → Committee", "NPV, IRR, DSCR and downside cases go to the human investment committee."],
  ["Committee → PAY MEX", "Approved gates (notice to proceed, fund release) return as authorized work."],
] as const;

export default function PlatformPage() {
  return (
    <>
      <PageHeader
        n="02"
        eyebrow="PLATFORM"
        title="Three platforms. One asset lifecycle. Separate contracts and risks."
        lede="PAY MEX executes, KIILONOVA keeps the canonical state and BITINVESTMENT prices the risk. They coordinate through data and human gates, not through shared balance sheets."
        tags={["HYPOTHESIS"]}
      />

      <Section>
        <div className="grid gap-5 lg:grid-cols-3">
          {PLATFORMS.map((p) => (
            <Card key={p.id} className="flex flex-col">
              <div id={p.id} className="scroll-mt-24" />
              <p className="text-lg font-semibold tracking-[0.16em]">{p.name}</p>
              <p className="font-mono text-xs text-volt">{p.role}</p>
              <ul className="mt-5 space-y-2 text-sm leading-relaxed text-silver">
                {p.duties.map((d) => (
                  <li key={d} className="flex gap-2">
                    <span aria-hidden className="mt-2 h-1 w-1 shrink-0 bg-volt" />
                    {d}
                  </li>
                ))}
              </ul>
              <div className="mt-auto space-y-3 pt-6 text-sm">
                <p><span className="font-mono text-[11px] text-ok">EARNS · </span><span className="text-muted">{p.earns}</span></p>
                <p><span className="font-mono text-[11px] text-risk">CARRIES · </span><span className="text-muted">{p.risk}</span></p>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section kicker="HOW THEY CONNECT" title="Data flows up, authority flows down." intro="No platform approves its own output. Each hand-off crosses a validation step and, for critical actions, a named human approver.">
        <div className="grid gap-px overflow-hidden rounded-md border border-line bg-line md:grid-cols-2">
          {FLOWS.map(([k, v]) => (
            <div key={k} className="bg-panel p-5">
              <p className="font-mono text-xs text-volt">{k}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{v}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 flex items-start gap-3 text-sm text-muted">
          <Tag kind="RISK" className="mt-0.5" />
          <p>Related-party risk: when PAY MEX entities contract with an SPV they may co-own, fees and terms must be at market and approved by the SPV&apos;s independent governance.</p>
        </div>
      </Section>
    </>
  );
}
