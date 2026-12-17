import { Bar, Stat, TableWrap, Tag, td, th } from "@/components/ui";
import {
  DEMO_APPROVALS,
  DEMO_BLOCKERS,
  DEMO_BUDGET,
  DEMO_CHANGE_ORDERS,
  DEMO_EVIDENCE,
  DEMO_PROJECT_NAME,
  budgetTotals,
} from "@/lib/demo/project";
import { pct, usd } from "@/lib/format";

const SEV = { Critical: "text-risk", High: "text-warn", Medium: "text-silver" } as const;

export function BudgetBoard() {
  const t = budgetTotals(DEMO_BUDGET);
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <p className="font-mono text-xs tracking-wider text-silver">{DEMO_PROJECT_NAME}</p>
        <Tag kind="DEMO" />
        <Tag kind="SIMULATION" />
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
        <Stat label="Approved" value={usd(t.approved)} tag="DEMO" />
        <Stat label="Committed" value={usd(t.committed)} tag="DEMO" />
        <Stat label="Contracted" value={usd(t.contracted)} tag="DEMO" />
        <Stat label="Paid" value={usd(t.paid)} tag="DEMO" />
        <Stat label="EAC" value={usd(t.eac)} sub={`${usd(t.eac - t.approved)} vs approved`} tag="DEMO" tone={t.eac > t.approved ? "warn" : "default"} />
        <Stat label="Physical / financial" value={`${pct(t.physical, 0)} / ${pct(t.financial, 0)}`} sub="Weighted by approved budget / paid ÷ EAC" tag="DEMO" />
      </div>

      <TableWrap>
        <table className="w-full min-w-[820px]">
          <thead>
            <tr>
              {["Package", "Approved", "Committed", "Contracted", "Paid", "EAC", "Physical"].map((h) => (
                <th key={h} className={th}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {DEMO_BUDGET.map((l) => (
              <tr key={l.pkg}>
                <td className={td}>{l.pkg}</td>
                <td className={`${td} num`}>{usd(l.approved, 2)}</td>
                <td className={`${td} num text-muted`}>{usd(l.committed, 2)}</td>
                <td className={`${td} num text-muted`}>{usd(l.contracted, 2)}</td>
                <td className={`${td} num text-muted`}>{usd(l.paid, 2)}</td>
                <td className={`${td} num ${l.eac > l.approved ? "text-warn" : ""}`}>{usd(l.eac, 2)}</td>
                <td className={`${td} w-32`}><Bar value={l.physical} tone="ok" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </TableWrap>

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Scope changes">
          {DEMO_CHANGE_ORDERS.map((c) => (
            <Row key={c.id} left={<><span className="font-mono text-xs text-volt">{c.id}</span> {c.title}</>} right={`${usd(c.amount)} · ${c.status}`} sub={`Approver: ${c.approver}`} />
          ))}
        </Panel>
        <Panel title="Risks & blockers">
          {DEMO_BLOCKERS.map((b) => (
            <Row key={b.title} left={b.title} right={<span className={SEV[b.severity]}>{b.severity}</span>} sub={`Owner: ${b.owner}`} />
          ))}
        </Panel>
        <Panel title="Documentary evidence">
          {DEMO_EVIDENCE.map((e) => (
            <Row key={e.name} left={e.name} right={<span className={e.status === "Missing" ? "text-risk" : e.status === "In preparation" ? "text-warn" : "text-ok"}>{e.status}</span>} />
          ))}
        </Panel>
        <Panel title="Human approvals">
          {DEMO_APPROVALS.map((a) => (
            <Row key={a.item} left={a.item} right={<span className={a.status === "Approved" ? "text-ok" : "text-warn"}>{a.status}</span>} sub={`Required: ${a.requiredBy}`} />
          ))}
        </Panel>
      </div>
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-md border border-line bg-panel">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <p className="text-sm font-medium">{title}</p>
        <Tag kind="DEMO" />
      </div>
      <ul className="divide-y divide-line">{children}</ul>
    </div>
  );
}

function Row({ left, right, sub }: { left: React.ReactNode; right: React.ReactNode; sub?: string }) {
  return (
    <li className="px-4 py-3 text-sm">
      <div className="flex items-start justify-between gap-4">
        <span>{left}</span>
        <span className="shrink-0 text-right text-xs">{right}</span>
      </div>
      {sub && <p className="mt-1 text-xs text-muted">{sub}</p>}
    </li>
  );
}
