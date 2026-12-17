import type { Metadata } from "next";
import { BudgetBoard } from "@/components/budget-board";
import { Card, Chain, Note, PageHeader, Section, TableWrap, Tag, td, th } from "@/components/ui";
import { PROCUREMENT } from "@/lib/demo/governance";

export const metadata: Metadata = { title: "Construction & EPC" };

const DIVISIONS = [
  ["Civil & Structural", "Foundations, structure, envelope, seismic design"],
  ["Site Preparation & Earthworks", "Grading, drainage, access, geotechnics"],
  ["Electrical EPC", "MV/LV distribution, grounding, protection"],
  ["Substations & Grid Interconnection", "Utility interface, metering, protection studies"],
  ["UPS, Generators & Backup", "Critical power continuity and fuel systems"],
  ["Battery Energy Storage Systems", "Sizing in MW and MWh, thermal and safety limits"],
  ["Mechanical & HVAC", "Heat rejection, air handling, controls"],
  ["Liquid Cooling Integration", "CDUs, manifolds, facility water for high density"],
  ["Fire & Life Safety", "Detection, suppression, egress"],
  ["Network Pathways & Fiber", "Meet-me rooms, diverse conduits, cross-connects"],
  ["Physical Security", "Perimeter, access control, CCTV, mantraps"],
  ["Commissioning & Testing", "Level 1–5 commissioning, load-bank tests"],
  ["Operations & Maintenance", "Maintenance plans, spares, SLA reporting"],
] as const;

const CONTROLS = ["Vendor qualification", "KYB", "Sanctions screening", "Origin & traceability", "Validated tariff classification", "Landed cost", "Insurance & logistics", "FX MXN / USD / CNY", "FAT / SAT quality testing", "Warranties", "Spare parts", "Supplier concentration risk"];

export default function ConstructionPage() {
  return (
    <>
      <PageHeader
        n="04"
        eyebrow="CONSTRUCTION & EPC"
        title="Industrial EPC discipline for data center infrastructure."
        lede="PAY MEX Construction is positioned as a specialized design, integration and construction platform, inspired by the discipline of large industrial contractors. It claims no affiliation with, or equivalent capacity to, any company."
        tags={["HYPOTHESIS"]}
      />

      <Section kicker="EXECUTION CHAIN">
        <Chain steps={["LAND", "POWER", "DESIGN", "PROCUREMENT", "BUILD", "INTEGRATE", "COMMISSION", "OPERATE", "OPTIMIZE"]} />
      </Section>

      <Section kicker="DIVISIONS" title="Thirteen work packages, one integrated schedule." className="pt-0">
        <div className="grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {DIVISIONS.map(([t, d], i) => (
            <div key={t} className="bg-panel p-4">
              <p className="font-mono text-[11px] text-volt">WP-{String(i + 1).padStart(2, "0")}</p>
              <p className="mt-1 font-medium">{t}</p>
              <p className="mt-1 text-sm text-muted">{d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section kicker="PROJECT CONTROL" title="Approved, committed, contracted, paid, EAC. Never blended." intro="Physical and financial progress are tracked separately; a payment is not progress. Demo project shown.">
        <BudgetBoard />
      </Section>

      <Section kicker="PROCUREMENT MÉXICO–ASIA" title="Long-lead equipment decides the schedule.">
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <TableWrap>
            <table className="w-full min-w-[520px]">
              <thead>
                <tr><th className={th}>Equipment</th><th className={th}>Lead time (wk)</th><th className={th}>Origin</th><th className={th}>Critical path</th></tr>
              </thead>
              <tbody>
                {PROCUREMENT.map((p) => (
                  <tr key={p.item}>
                    <td className={td}>{p.item}</td>
                    <td className={`${td} num`}>{p.leadTimeWeeks[0]}–{p.leadTimeWeeks[1]}</td>
                    <td className={`${td} text-muted`}>{p.origin}</td>
                    <td className={td}>{p.critical ? <span className="text-warn">Yes</span> : <span className="text-muted">No</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </TableWrap>
          <Card>
            <div className="flex items-center justify-between"><p className="font-medium">Supply controls</p><Tag kind="HYPOTHESIS" /></div>
            <ul className="mt-4 grid grid-cols-1 gap-2 text-sm text-silver sm:grid-cols-2 lg:grid-cols-1">
              {CONTROLS.map((c) => (
                <li key={c} className="flex gap-2"><span aria-hidden className="mt-2 h-1 w-1 shrink-0 bg-volt" />{c}</li>
              ))}
            </ul>
          </Card>
        </div>
        <div className="mt-6 space-y-3">
          <Note kind="SIMULATION">Lead-time ranges are planning assumptions to validate with qualified vendors. No vendor is named or contracted.</Note>
          <Note kind="RISK">No tax evasion, sanctions circumvention or opaque structures. Customs, tax and legal treatment is subject to professional review in each jurisdiction.</Note>
        </div>
      </Section>
    </>
  );
}
