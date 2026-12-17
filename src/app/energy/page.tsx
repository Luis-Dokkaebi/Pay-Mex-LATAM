import type { Metadata } from "next";
import { DispatchSim } from "@/components/dispatch-sim";
import { Card, Note, PageHeader, Section, Tag } from "@/components/ui";
import { DEMO_POWER_LADDER } from "@/lib/demo/project";
import { POWER_STAGES, pue } from "@/lib/energy";

export const metadata: Metadata = { title: "Energy & Grid" };

const PUE_EXAMPLE = { it: 1000, cooling: 280, auxiliary: 40, losses: 80 };

const CAPABILITIES = [
  "Interconnection and substations",
  "Supply contracts and electricity sourcing",
  "UPS and backup",
  "Battery storage",
  "Cooling and efficiency",
  "Critical vs deferrable load management",
  "Peak shaving where technically and legally viable",
  "Energy price and FX risk management",
  "Metering, telemetry and audit",
];

export default function EnergyPage() {
  const max = DEMO_POWER_LADDER.requested;
  const examplePue = pue(PUE_EXAMPLE);
  const total = PUE_EXAMPLE.it + PUE_EXAMPLE.cooling + PUE_EXAMPLE.auxiliary + PUE_EXAMPLE.losses;

  return (
    <>
      <PageHeader
        n="05"
        eyebrow="ENERGY & GRID"
        title="Power is the product."
        lede="Real power is a condition for investment and operation, not a decorative sales figure. Announced power is never presented as connected power."
        tags={["FACT", "DEMO"]}
      />

      <Section kicker="THE POWER LADDER" title="Eight separate indicators. Each needs its own evidence." intro="A megawatt only climbs a rung when the document that proves it is on file. Demo project shown: 5 MW requested, nothing connected.">
        <div className="rounded-md border border-line bg-panel">
          <div className="flex items-center justify-between border-b border-line px-5 py-3">
            <p className="text-sm font-medium">LATAM Data Center 01 · power by stage (MW)</p>
            <Tag kind="DEMO" />
          </div>
          <ol className="divide-y divide-line">
            {POWER_STAGES.map((s, i) => {
              const v = DEMO_POWER_LADDER[s.key];
              return (
                <li key={s.key} className="grid gap-2 px-5 py-4 md:grid-cols-[28px_220px_1fr_80px] md:items-center">
                  <span className="font-mono text-xs text-volt">{i + 1}</span>
                  <div>
                    <p className="text-sm font-medium">{s.label}</p>
                    <p className="text-xs text-muted">{s.meaning}</p>
                  </div>
                  <div>
                    <div className="h-2 overflow-hidden rounded-full bg-line">
                      <div className={`h-full ${v > 0 ? "bg-volt" : ""}`} style={{ width: `${(v / max) * 100}%` }} />
                    </div>
                    <p className="mt-1 text-[11px] text-muted">Evidence: {s.evidence}</p>
                  </div>
                  <p className={`num text-right font-mono text-lg ${v === 0 ? "text-risk" : ""}`}>{v.toFixed(1)}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </Section>

      <Section kicker="SITE POWER DIAGRAM" title="Critical loads, flexible loads, batteries and cooling.">
        <PowerDiagram />
      </Section>

      <Section kicker="DISPATCH" title="Power in MW, energy in MWh. The battery has both.">
        <DispatchSim />
      </Section>

      <Section kicker="PUE, CORRECTLY" title="PUE = total facility energy ÷ IT equipment energy.">
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <div className="flex items-center justify-between"><p className="font-medium">Energy balance (one period)</p><Tag kind="SIMULATION" /></div>
            <dl className="mt-4 divide-y divide-line text-sm">
              {([["IT equipment", PUE_EXAMPLE.it], ["Cooling", PUE_EXAMPLE.cooling], ["Auxiliary (lighting, security, offices)", PUE_EXAMPLE.auxiliary], ["Electrical losses (transformers, UPS, distribution)", PUE_EXAMPLE.losses]] as const).map(([k, v]) => (
                <div key={k} className="flex justify-between py-2"><dt className="text-muted">{k}</dt><dd className="num font-mono">{v} MWh</dd></div>
              ))}
              <div className="flex justify-between py-2 font-medium"><dt>Total facility</dt><dd className="num font-mono">{total} MWh</dd></div>
            </dl>
            <p className="mt-4 font-mono text-sm">PUE = {total} / {PUE_EXAMPLE.it} = <span className="text-volt">{examplePue.toFixed(2)}</span></p>
          </Card>
          <div className="space-y-4">
            <Note kind="FACT">PUE is a ratio of energies measured over the same period, not a universal multiplier. It moves with load, climate, cooling mode and redundancy, so it must be reported with its period and conditions.</Note>
            <Note kind="RISK">No PUE is promised for any PAY MEX design before detailed engineering and independent validation.</Note>
            <Card>
              <p className="text-sm font-medium">PAY MEX Energy capabilities</p>
              <ul className="mt-3 grid gap-1.5 text-sm text-silver sm:grid-cols-2">
                {CAPABILITIES.map((c) => <li key={c} className="flex gap-2"><span aria-hidden className="mt-2 h-1 w-1 shrink-0 bg-volt" />{c}</li>)}
              </ul>
            </Card>
          </div>
        </div>
      </Section>
    </>
  );
}

function PowerDiagram() {
  const box = "fill-[#0e121a] stroke-[#2a3346]";
  const txt = "fill-[#e7eaf0] text-[12px]";
  const sub = "fill-[#8a93a5] text-[10px]";
  return (
    <div className="overflow-x-auto rounded-md border border-line bg-panel p-4">
      <svg viewBox="0 0 900 320" className="min-w-[720px]" role="img" aria-labelledby="pd-title">
        <title id="pd-title">Site power diagram: grid and generators feed switchgear; UPS and batteries protect critical IT; flexible loads and cooling are fed separately.</title>
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="#3d8bff" />
          </marker>
        </defs>
        <g strokeWidth="1">
          <rect x="20" y="40" width="130" height="56" rx="4" className={box} />
          <text x="34" y="64" className={txt}>Utility grid</text><text x="34" y="82" className={sub}>contracted MW</text>
          <rect x="20" y="200" width="130" height="56" rx="4" className={box} />
          <text x="34" y="224" className={txt}>Generators</text><text x="34" y="242" className={sub}>backup MW</text>
          <rect x="210" y="120" width="140" height="56" rx="4" className={box} />
          <text x="224" y="144" className={txt}>Substation +</text><text x="224" y="162" className={txt}>switchgear / ATS</text>
          <rect x="420" y="40" width="150" height="56" rx="4" className={box} />
          <text x="434" y="64" className={txt}>UPS</text><text x="434" y="82" className={sub}>ride-through</text>
          <rect x="420" y="130" width="150" height="56" rx="4" className={box} />
          <text x="434" y="154" className={txt}>Battery (BESS)</text><text x="434" y="172" className={sub}>MW rating · MWh capacity</text>
          <rect x="420" y="230" width="150" height="56" rx="4" className={box} />
          <text x="434" y="254" className={txt}>Cooling plant</text><text x="434" y="272" className={sub}>chillers · pumps · CDUs</text>
          <rect x="650" y="40" width="220" height="56" rx="4" className="fill-[#16305c] stroke-[#3d8bff]" />
          <text x="664" y="64" className={txt}>Critical IT load</text><text x="664" y="82" className={sub}>always served · SLA</text>
          <rect x="650" y="130" width="220" height="56" rx="4" className={box} />
          <text x="664" y="154" className={txt}>Flexible / deferrable load</text><text x="664" y="172" className={sub}>batch, training jobs (by contract)</text>
          <rect x="650" y="230" width="220" height="56" rx="4" className={box} />
          <text x="664" y="254" className={txt}>Auxiliary + losses</text><text x="664" y="272" className={sub}>counted in PUE</text>
        </g>
        <g stroke="#3d8bff" strokeWidth="1.5" fill="none" markerEnd="url(#arrow)">
          <path d="M150 68 H180 V140 H208" />
          <path d="M150 228 H180 V160 H208" />
          <path d="M350 140 H385 V68 H418" />
          <path d="M350 150 H418" />
          <path d="M350 160 H385 V258 H418" />
          <path d="M570 68 H648" />
          <path d="M570 158 H610 V80 H648" />
          <path d="M570 158 H648" />
          <path d="M570 258 H648" />
        </g>
      </svg>
    </div>
  );
}
