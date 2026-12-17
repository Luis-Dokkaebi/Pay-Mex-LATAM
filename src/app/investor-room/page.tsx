import type { Metadata } from "next";
import Link from "next/link";
import { Card, Note, PageHeader, Section, Tag } from "@/components/ui";
import { DEMO_PIPELINE, INVESTOR_ROOM, PIPELINE_STAGES } from "@/lib/demo/governance";

export const metadata: Metadata = { title: "Investor Room" };

const STATUS_TONE = { "Demo placeholder": "text-warn", "In preparation": "text-volt", "Requires third party": "text-muted" } as const;

const VALIDATE = [
  ["Power", "Utility feasibility study, interconnection timeline and a signed supply or interconnection agreement."],
  ["Site", "Land control, land-use and environmental permits, geotechnical, water and seismic studies."],
  ["Demand", "Anchor client LOIs that convert to capacity agreements; phase size matched to contracted demand."],
  ["Engineering", "Concept and detailed design with an independent review of redundancy, cooling and PUE assumptions."],
  ["CAPEX", "Contractor and vendor quotes replacing synthetic per-MW figures; long-lead delivery dates."],
  ["Capital", "Equity commitments and lender term sheets; DSCR covenants tested under downside cases."],
  ["Team", "Named project director, electrical lead and operations lead with verifiable track record."],
  ["Legal & tax", "SPV structure, related-party terms, AML/KYB screening and local regulatory review."],
] as const;

const REPLICATE = [
  "Screen markets with the Site Intelligence Engine; record NO-GO decisions.",
  "Verify power before land; land before design; design before capital.",
  "One SPV per asset, with standard documents and independent governance.",
  "Reuse modular 1 / 2 / 5 MW designs, qualified vendors and commissioning playbooks.",
  "Operate every asset on the same KIILONOVA twin and BITINVESTMENT reporting.",
];

export default function InvestorRoomPage() {
  const byStage = PIPELINE_STAGES.map((s) => ({ stage: s, items: DEMO_PIPELINE.filter((p) => p.stage === s) }));
  return (
    <>
      <PageHeader
        n="11"
        eyebrow="INVESTOR ROOM"
        title="Diligence index. Honest about what exists."
        lede="Each document below is marked as a demo placeholder, in preparation, or dependent on a third party. Nothing here is a final diligence document."
        tags={["DEMO"]}
      />

      <Section kicker="DOCUMENTS">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {INVESTOR_ROOM.map((d, i) => (
            <Card key={d.title} className="flex flex-col">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-muted">IR-{String(i + 1).padStart(2, "0")} · {d.section}</span>
                <Tag kind="DEMO" />
              </div>
              <p className="mt-3 font-medium">{d.title}</p>
              <p className="mt-1 text-sm text-muted">{d.note}</p>
              <p className={`mt-auto pt-4 font-mono text-[11px] ${STATUS_TONE[d.status]}`}>{d.status.toUpperCase()} · NO DOWNLOAD</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section kicker="PIPELINE" title="Commercial pipeline by stage. An LOI is not a contract." className="pt-0">
        <div className="overflow-x-auto">
          <ol className="grid min-w-[880px] grid-cols-8 gap-2">
            {byStage.map(({ stage, items }, i) => (
              <li key={stage} className="rounded-md border border-line bg-panel p-3">
                <p className="font-mono text-[10px] text-volt">{String(i + 1).padStart(2, "0")}</p>
                <p className="text-xs font-medium">{stage}</p>
                <p className="num mt-2 font-mono text-2xl">{items.length}</p>
                <ul className="mt-2 space-y-2">
                  {items.map((p) => (
                    <li key={p.id} className="rounded-sm border border-line-strong bg-ink p-2 text-[11px] leading-snug">
                      <span className="font-mono text-muted">{p.id}</span> {p.segment}
                      <span className="mt-1 block text-muted">{p.scenarioMW} MW (scenario) · {p.lastEvidence}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-4"><Note kind="DEMO">Anonymized segments only. No real counterparty is named or implied. Every stage change requires attached evidence.</Note></div>
      </Section>

      <Section id="validate" kicker="BEFORE INVESTING" title="What must be validated." className="pt-0">
        <ol className="grid gap-px overflow-hidden rounded-md border border-line bg-line md:grid-cols-2">
          {VALIDATE.map(([k, v], i) => (
            <li key={k} className="bg-panel p-5">
              <p className="font-mono text-xs text-warn">V{i + 1} · {k.toUpperCase()}</p>
              <p className="mt-2 text-sm leading-relaxed text-silver">{v}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section kicker="REPLICATION" title="How the model repeats across Latin America." className="pt-0">
        <ol className="space-y-2">
          {REPLICATE.map((r, i) => (
            <li key={r} className="flex gap-4 border-l border-line-strong pl-4 text-sm"><span className="font-mono text-volt">{i + 1}</span>{r}</li>
          ))}
        </ol>
        <p className="mt-8 text-sm text-muted">
          Questions or diligence requests: <Link href="/contact" className="text-fg underline-offset-2 hover:underline">contact</Link>.
        </p>
      </Section>
    </>
  );
}
