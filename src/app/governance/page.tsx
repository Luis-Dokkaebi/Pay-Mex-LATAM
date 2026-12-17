import type { Metadata } from "next";
import { Note, PageHeader, Section, TableWrap, Tag, td, th } from "@/components/ui";
import { CONTROLS, RISK_REGISTER, SEGREGATION, riskRating } from "@/lib/demo/governance";

export const metadata: Metadata = { title: "Governance & Risk" };

const STATUS_TONE = { Designed: "text-ok", "To implement": "text-warn", "To evaluate with counsel": "text-volt" } as const;

function ratingTone(r: number): string {
  if (r >= 16) return "bg-risk/20 text-risk";
  if (r >= 9) return "bg-warn/15 text-warn";
  return "bg-line text-silver";
}

export default function GovernancePage() {
  const sorted = [...RISK_REGISTER].sort((a, b) => riskRating(b) - riskRating(a));
  return (
    <>
      <PageHeader
        n="10"
        eyebrow="GOVERNANCE & RISK"
        title="Controls before capital. Separation of duties before speed."
        lede="Risk register, compliance controls, audit, permits, security and human approval gates. References to regulations are controls to evaluate per operation and jurisdiction, never claims of automatic compliance."
        tags={["DEMO", "RISK"]}
      />

      <Section kicker="RISK REGISTER" title="Rated likelihood × impact, each with a control and an owner.">
        <TableWrap>
          <table className="w-full min-w-[860px]">
            <thead>
              <tr>{["ID", "Category", "Risk", "L", "I", "Rating", "Control", "Owner"].map((h) => <th key={h} className={th}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {sorted.map((r) => {
                const rating = riskRating(r);
                return (
                  <tr key={r.id}>
                    <td className={`${td} font-mono text-xs text-volt`}>{r.id}</td>
                    <td className={`${td} text-muted`}>{r.category}</td>
                    <td className={td}>{r.risk}</td>
                    <td className={`${td} num font-mono`}>{r.likelihood}</td>
                    <td className={`${td} num font-mono`}>{r.impact}</td>
                    <td className={td}><span className={`num rounded-sm px-2 py-0.5 font-mono text-xs ${ratingTone(rating)}`}>{rating}</span></td>
                    <td className={`${td} text-muted`}>{r.control}</td>
                    <td className={`${td} text-xs text-silver`}>{r.owner}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </TableWrap>
        <p className="mt-3 text-xs text-muted">Method: likelihood and impact on 1–5; rating = L × I. ≥16 critical, 9–15 high. Demo register.</p>
      </Section>

      <Section kicker="SEGREGATION OF DUTIES" title="Whoever proposes never approves." className="pt-0">
        <TableWrap>
          <table className="w-full min-w-[820px]">
            <thead><tr>{["Action", "Proposes", "Validates", "Approves", "Executes"].map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead>
            <tbody>
              {SEGREGATION.map((s) => (
                <tr key={s.action}>
                  <td className={td}>{s.action}</td>
                  <td className={`${td} text-muted`}>{s.proposes}</td>
                  <td className={`${td} text-muted`}>{s.validates}</td>
                  <td className={`${td} text-ok`}>{s.approves}</td>
                  <td className={`${td} text-muted`}>{s.executes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableWrap>
      </Section>

      <Section kicker="CONTROLS" title="Security, compliance and audit controls." className="pt-0">
        <div className="grid gap-px overflow-hidden rounded-md border border-line bg-line md:grid-cols-2">
          {CONTROLS.map((c) => (
            <div key={c.control} className="bg-panel p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="font-mono text-xs text-muted">{c.area.toUpperCase()}</p>
                <span className={`font-mono text-[11px] ${STATUS_TONE[c.status]}`}>{c.status}</span>
              </div>
              <p className="mt-1.5 text-sm">{c.control}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 space-y-3">
          <Note kind="RISK">
            OFAC, PEP, SAT 69-B, LFPIORPI and similar references are controls to evaluate for each operation and jurisdiction. They are not a statement
            that PAY MEX is compliant. Local legal and tax counsel is required.
          </Note>
          <div className="flex items-start gap-3 text-sm text-muted">
            <Tag kind="FACT" className="mt-0.5" />
            <p>This website stores no personal data and holds no secrets in the frontend. The contact form only works when a server-side webhook is configured.</p>
          </div>
        </div>
      </Section>
    </>
  );
}
