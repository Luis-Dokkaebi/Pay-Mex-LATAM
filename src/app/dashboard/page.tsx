import type { Metadata } from "next";
import Link from "next/link";
import { Bar, Note, Section, Stat, TableWrap, Tag, td, th } from "@/components/ui";
import { POWER_STAGES } from "@/lib/energy";
import { DEMO_BUDGET, DEMO_POWER_LADDER, DEMO_PROJECT_NAME, DEMO_RISK_FACTORS, DEMO_STATUS, budgetTotals, riskScore } from "@/lib/demo/project";
import { pct, usd } from "@/lib/format";

export const metadata: Metadata = { title: "Demo Dashboard" };

export default function DashboardPage() {
  const t = budgetTotals(DEMO_BUDGET);
  const score = riskScore(DEMO_RISK_FACTORS);

  return (
    <>
      <header className="border-b border-warn/30 bg-warn/5">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <Tag kind="DEMO" />
            <Tag kind="SIMULATION" />
            <span className="font-mono text-xs text-warn">FICTIONAL PROJECT · NOT A REAL ASSET</span>
          </div>
          <h1 className="mt-4 text-2xl font-semibold tracking-tight sm:text-4xl">{DEMO_PROJECT_NAME}</h1>
          <p className="mt-3 max-w-3xl text-muted">
            A pre-construction demonstration of how PAY MEX would report a single asset. Nothing is connected, contracted or built.
          </p>
        </div>
      </header>

      <Section>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          <Stat label="Target capacity" value={`${DEMO_STATUS.targetCapacityMW} MW IT`} sub="Design target, phase 1" tag="DEMO" />
          <Stat label="Verified connected power" value={`${DEMO_POWER_LADDER.physicallyConnected} MW`} sub={`${DEMO_POWER_LADDER.requested} MW requested · ${DEMO_POWER_LADDER.allocated} MW allocated`} tag="DEMO" tone="risk" />
          <Stat label="Contracted capacity" value={`${DEMO_STATUS.contractedCapacityMW} MW`} sub={`${DEMO_STATUS.pipelineScenarioMW} MW in pipeline (scenario, no LOI)`} tag="DEMO" tone="risk" />
          <Stat label="Construction progress" value={pct(t.physical, 0)} sub="Physical, weighted by budget" tag="DEMO" />
          <Stat label="CAPEX committed" value={usd(t.committed)} sub={`of ${usd(t.approved)} approved`} tag="DEMO" />
          <Stat label="CAPEX paid" value={usd(t.paid)} sub={`${pct(t.financial, 1)} of EAC`} tag="DEMO" />
          <Stat label="Estimate at completion" value={usd(t.eac)} sub={`${usd(t.eac - t.approved)} over approved`} tag="DEMO" tone="warn" />
          <Stat label="Contracted utilization" value={pct(DEMO_STATUS.contractedUtilization, 0)} sub="No capacity contracted" tag="DEMO" />
          <Stat label="Commissioning readiness" value={pct(DEMO_STATUS.commissioningReadiness, 0)} sub="Not started" tag="DEMO" />
          <div className="col-span-2 rounded-md border border-line bg-panel p-4 lg:col-span-1">
            <div className="flex items-center justify-between"><p className="text-xs uppercase tracking-wider text-muted">Interconnection</p><Tag kind="DEMO" /></div>
            <p className="mt-2 text-sm">{DEMO_STATUS.interconnectionStatus}</p>
          </div>
          <div className="col-span-2 rounded-md border border-line bg-panel p-4">
            <div className="flex items-center justify-between"><p className="text-xs uppercase tracking-wider text-muted">Cooling</p><Tag kind="DEMO" /></div>
            <p className="mt-2 text-sm">{DEMO_STATUS.coolingStatus}</p>
          </div>
        </div>
      </Section>

      <Section kicker="RISK SCORE" title={`${score.toFixed(0)} / 100. Higher is riskier.`} className="pt-0" intro="Methodology: score = Σ(weight × level) ÷ Σ(weight × 5) × 100, levels 0–5. Weights are fixed before scoring, not tuned to the result.">
        <TableWrap>
          <table className="w-full min-w-[640px]">
            <thead><tr>{["Factor", "Weight", "Level (0–5)", "Contribution", "Rationale"].map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead>
            <tbody>
              {DEMO_RISK_FACTORS.map((f) => (
                <tr key={f.factor}>
                  <td className={td}>{f.factor}</td>
                  <td className={`${td} num font-mono`}>{f.weight}</td>
                  <td className={`${td} w-40`}><div className="flex items-center gap-2"><span className="num font-mono">{f.level}</span><Bar value={f.level / 5} tone={f.level >= 4 ? "risk" : "warn"} /></div></td>
                  <td className={`${td} num font-mono`}>{f.weight * f.level}</td>
                  <td className={`${td} text-muted`}>{f.rationale}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableWrap>
      </Section>

      <Section kicker="POWER LADDER" title="Requested is not connected." className="pt-0">
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {POWER_STAGES.map((s) => {
            const v = DEMO_POWER_LADDER[s.key];
            return (
              <div key={s.key} className="rounded-md border border-line bg-panel p-3">
                <p className="text-xs text-muted">{s.label}</p>
                <p className={`num mt-1 font-mono text-xl ${v === 0 ? "text-risk" : ""}`}>{v.toFixed(1)} MW</p>
              </div>
            );
          })}
        </div>
      </Section>

      <Section className="pt-0">
        <Note kind="DEMO">
          All values are fictional and kept separate from any other PAY MEX business. No user counts, MRR or ARR from other ventures are reused here.
          Full package budget, change orders, evidence and approvals: <Link href="/construction" className="text-fg underline-offset-2 hover:underline">Construction &amp; EPC</Link>.
        </Note>
      </Section>
    </>
  );
}
