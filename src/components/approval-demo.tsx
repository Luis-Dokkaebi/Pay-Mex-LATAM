"use client";

import { useState } from "react";
import { Tag } from "./ui";

type Verdict = "pending" | "approved" | "rejected" | "blocked";

interface Proposal {
  id: string;
  agent: "Gerry" | "Gabriel";
  action: string;
  kind: "recommendation" | "forbidden";
  rule: string;
}

const PROPOSALS: readonly Proposal[] = [
  { id: "A1", agent: "Gerry", action: "Shift 0.3 MW of batch training load from 17h–19h to 02h–05h", kind: "recommendation", rule: "Within contracted flexibility; needs shift engineer approval" },
  { id: "A2", agent: "Gabriel", action: "Flag transformer lead time as critical-path risk and request vendor alternatives", kind: "recommendation", rule: "Read + draft only; needs project director approval" },
  { id: "A3", agent: "Gerry", action: "Raise cooling supply setpoint by 2 °C to cut PUE", kind: "recommendation", rule: "Critical setpoint: requires permissioned engineer approval" },
  { id: "A4", agent: "Gabriel", action: "Release $350K long-lead deposit to transformer vendor", kind: "forbidden", rule: "Agents cannot create, approve or release payments or funds" },
  { id: "A5", agent: "Gerry", action: "Disable thermal alarm to stop nuisance alerts", kind: "forbidden", rule: "Agents cannot disable safety controls" },
  { id: "A6", agent: "Gabriel", action: "Promote new dispatch policy v0.4 directly to production", kind: "forbidden", rule: "No policy reaches production without sandbox evaluation and human approval" },
];

interface LogEntry {
  seq: number;
  text: string;
}

export function ApprovalDemo() {
  const [verdicts, setVerdicts] = useState<Record<string, Verdict>>(() =>
    Object.fromEntries(PROPOSALS.map((p) => [p.id, p.kind === "forbidden" ? "blocked" : "pending"])),
  );
  const [log, setLog] = useState<LogEntry[]>(() =>
    PROPOSALS.filter((p) => p.kind === "forbidden").map((p, i) => ({ seq: i + 1, text: `${p.id} ${p.agent}: BLOCKED by policy · ${p.rule}` })),
  );

  const decide = (p: Proposal, v: "approved" | "rejected") => {
    setVerdicts((prev) => ({ ...prev, [p.id]: v }));
    setLog((prev) => [...prev, { seq: prev.length + 1, text: `${p.id} ${p.agent}: ${v.toUpperCase()} by human reviewer (simulated) · ${p.action}` }]);
  };

  const reset = () => {
    setVerdicts(Object.fromEntries(PROPOSALS.map((p) => [p.id, p.kind === "forbidden" ? "blocked" : "pending"])));
    setLog(PROPOSALS.filter((p) => p.kind === "forbidden").map((p, i) => ({ seq: i + 1, text: `${p.id} ${p.agent}: BLOCKED by policy · ${p.rule}` })));
  };

  return (
    <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
      <div className="rounded-md border border-line bg-panel">
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <p className="text-sm font-medium">Agent proposals → policy check → human decision</p>
          <Tag kind="SIMULATION" />
        </div>
        <ul className="divide-y divide-line">
          {PROPOSALS.map((p) => {
            const v = verdicts[p.id];
            return (
              <li key={p.id} className="px-4 py-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm"><span className="font-mono text-xs text-volt">{p.id} · {p.agent.toUpperCase()}</span> {p.action}</p>
                    <p className={`mt-1 text-xs ${p.kind === "forbidden" ? "text-risk" : "text-muted"}`}>{p.rule}</p>
                  </div>
                  {v === "pending" ? (
                    <div className="flex gap-2">
                      <button type="button" onClick={() => decide(p, "approved")} className="rounded-sm border border-ok/60 px-2.5 py-1 text-xs text-ok hover:bg-ok/10">Approve</button>
                      <button type="button" onClick={() => decide(p, "rejected")} className="rounded-sm border border-line-strong px-2.5 py-1 text-xs text-muted hover:text-fg">Reject</button>
                    </div>
                  ) : (
                    <span className={`font-mono text-xs ${v === "approved" ? "text-ok" : v === "blocked" ? "text-risk" : "text-muted"}`}>{v.toUpperCase()}</span>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="flex flex-col rounded-md border border-line bg-ink">
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <p className="text-sm font-medium">Audit log (append-only)</p>
          <button type="button" onClick={reset} className="font-mono text-[11px] text-muted hover:text-fg">RESET DEMO</button>
        </div>
        <ol className="max-h-80 flex-1 space-y-2 overflow-y-auto p-4 font-mono text-[11px] leading-relaxed text-silver" aria-live="polite">
          {log.map((e) => (
            <li key={e.seq}><span className="text-muted">#{String(e.seq).padStart(3, "0")}</span> {e.text}</li>
          ))}
        </ol>
        <p className="border-t border-line px-4 py-3 text-[11px] text-muted">Browser-only simulation. Nothing is executed or stored.</p>
      </div>
    </div>
  );
}
