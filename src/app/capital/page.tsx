import type { Metadata } from "next";
import { EquityFields } from "@/components/equity-fields";
import { Card, Note, PageHeader, Section, TableWrap, Tag, td, th } from "@/components/ui";

export const metadata: Metadata = { title: "Capital Structure" };

const COMPARE = [
  ["Who funds the project", "Client or investor provides project capital", "SPV raises equity and/or debt; PAY MEX may contribute if agreed"],
  ["Who owns the asset", "Client or its SPV", "The project SPV, per its legal structure"],
  ["PAY MEX role", "Originate, develop, design, build, integrate", "Originate, develop, manage, execute, operate; possible co-owner"],
  ["PAY MEX earns", "Development, engineering, EPC, commissioning and O&M fees", "Same fees at market terms plus economic participation, if agreed"],
  ["Risk allocation", "Defined by contract: warranties, insurance, liabilities, payments", "Shared via SPV documents; reserved matters for the board/committee"],
  ["Decision rights", "Client", "SPV board or committee defined in SPV documents"],
] as const;

const TREE = [
  { name: "PAY MEX HOLDCO", depth: 0, last: false },
  { name: "PAY MEX DEVELOPMENT", depth: 1, last: false },
  { name: "PAY MEX CONSTRUCTION / EPC", depth: 1, last: false },
  { name: "PAY MEX ENERGY", depth: 1, last: false },
  { name: "PAY MEX DATA CENTER OPERATIONS", depth: 1, last: false },
  { name: "KIILONOVA TECHNOLOGY", depth: 1, last: false },
  { name: "BITINVESTMENT ANALYTICS", depth: 1, last: false },
  { name: "PROJECT SPVs", depth: 1, last: true },
  { name: "DATA CENTER 01 SPV", depth: 2, last: false },
  { name: "DATA CENTER 02 SPV", depth: 2, last: false },
  { name: "ENERGY INFRASTRUCTURE SPVs", depth: 2, last: true },
] as const;

const REVENUE = [
  ["Development fee", "On origination and development milestones", "PAY MEX Development"],
  ["Engineering fee", "Concept and detailed design", "PAY MEX Construction"],
  ["EPC margin", "Construction and integration contracts", "PAY MEX Construction"],
  ["Commissioning fee", "Testing and acceptance", "PAY MEX Construction"],
  ["O&M fee", "Operations, maintenance, SLA", "PAY MEX Operations"],
  ["Capacity revenue", "kW-month contracts with clients (belongs to the SPV)", "Project SPV"],
  ["Economic participation", "Equity or economic rights in the SPV, if agreed", "PAY MEX Holdco"],
] as const;

const VEHICLES = [
  ["PAY MEX DIGITAL INFRASTRUCTURE FUND", "Development and data center assets"],
  ["PAY MEX ENERGY & GRID FUND", "Eligible energy and electrical infrastructure"],
  ["BITINVESTMENT DIGITAL ASSETS FUND", "Quantitative investment and asset analytics"],
] as const;

export default function CapitalPage() {
  return (
    <>
      <PageHeader
        n="09"
        eyebrow="CAPITAL STRUCTURE"
        title="Two operating models. Never mixed financially."
        lede="PAY MEX can build for a client, or develop and co-own through a project SPV. Each asset sits in its own SPV, with its own contracts, governance and lenders."
        tags={["HYPOTHESIS"]}
      />

      <Section kicker="MODEL A vs MODEL B">
        <TableWrap>
          <table className="w-full min-w-[720px]">
            <thead>
              <tr><th className={th}><span className="sr-only">Dimension</span></th><th className={th}>Model A · EPC / developer-for-hire</th><th className={th}>Model B · Developer / co-owner / operator</th></tr>
            </thead>
            <tbody>
              {COMPARE.map(([k, a, b]) => (
                <tr key={k}>
                  <td className={`${td} text-muted`}>{k}</td>
                  <td className={td}>{a}</td>
                  <td className={td}>{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableWrap>
      </Section>

      <Section id="spv" kicker="ILLUSTRATIVE STRUCTURE" title="Holdco, operating companies and one SPV per asset." className="pt-0">
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <ul className="font-mono text-xs sm:text-sm">
              {TREE.map((n) => (
                <li key={n.name} className="flex items-center py-1" style={{ paddingLeft: `${Math.max(0, n.depth - 1) * 28}px` }}>
                  {n.depth > 0 && <span aria-hidden className="mr-2 text-muted">{n.last ? "└──" : "├──"}</span>}
                  <span className={n.depth === 0 ? "font-semibold text-fg" : n.name.includes("SPV") ? "text-volt" : "text-silver"}>{n.name}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-muted">Illustrative. Final structure depends on jurisdiction, tax and lender requirements.</p>
          </Card>
          <div className="space-y-4">
            <Note kind="FACT">The SPV owns or controls the asset under its legal structure. Reserved decisions belong to the board or committee defined in the SPV documents.</Note>
            <Note kind="RISK">When PAY MEX both contracts with and co-owns an SPV, fees must be transparent, at market, and approved by independent SPV governance.</Note>
            <Note kind="HYPOTHESIS">No ownership percentages, waterfall, carried interest, fees, valuations or capital commitments are stated. They are fields to negotiate, below.</Note>
          </div>
        </div>
      </Section>

      <Section id="revenue" kicker="HOW REVENUE IS GENERATED" title="Fees to the operating companies; capacity revenue to the SPV." className="pt-0">
        <TableWrap>
          <table className="w-full min-w-[620px]">
            <thead><tr><th className={th}>Stream</th><th className={th}>Earned on</th><th className={th}>Recipient</th></tr></thead>
            <tbody>
              {REVENUE.map(([s, o, r]) => (
                <tr key={s}><td className={td}>{s}</td><td className={`${td} text-muted`}>{o}</td><td className={`${td} font-mono text-xs text-silver`}>{r}</td></tr>
              ))}
            </tbody>
          </table>
        </TableWrap>
      </Section>

      <Section kicker="EQUITY & TERMS" title="Editable fields. Nothing pre-filled." className="pt-0">
        <EquityFields />
      </Section>

      <Section kicker="CONCEPTUAL VEHICLES" title="Three structuring concepts. Not existing funds. Not an offering." className="pt-0">
        <div className="grid gap-4 md:grid-cols-3">
          {VEHICLES.map(([n, d], i) => (
            <Card key={n}>
              <div className="flex items-center justify-between"><span className="font-mono text-xs text-volt">V{i + 1}</span><Tag kind="HYPOTHESIS" /></div>
              <p className="mt-3 font-semibold leading-snug">{n}</p>
              <p className="mt-2 text-sm text-muted">{d}</p>
            </Card>
          ))}
        </div>
        <div className="mt-6">
          <Note kind="RISK">
            These are structuring concepts, not existing funds or securities offerings. Neither PAY MEX nor BITINVESTMENT claims authorization to manage
            funds. Any vehicle requires legal, tax and regulatory structuring in each jurisdiction and can be replaced by a different structure.
          </Note>
        </div>
      </Section>
    </>
  );
}
