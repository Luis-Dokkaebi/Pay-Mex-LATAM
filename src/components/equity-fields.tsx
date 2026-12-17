"use client";

import { useState } from "react";
import { Tag } from "./ui";

const HOLDERS = ["PAY MEX (development / co-owner)", "Equity investor(s)", "Strategic / anchor partner", "Management / incentive pool"] as const;
const TERMS = ["Development fee", "EPC margin", "Commissioning fee", "O&M fee", "Preferred return", "Promote / carried interest", "Reserved matters"] as const;

export function EquityFields() {
  const [shares, setShares] = useState<Record<string, string>>({});
  const [terms, setTerms] = useState<Record<string, string>>({});
  const filled = Object.values(shares).filter((v) => v.trim() !== "");
  const total = filled.reduce((a, v) => a + (Number(v) || 0), 0);
  const hasInvalid = filled.some((v) => Number.isNaN(Number(v)) || Number(v) < 0);

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="rounded-md border border-line bg-panel p-5">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium">SPV equity split (editable)</p>
          <Tag kind="HYPOTHESIS" />
        </div>
        <div className="mt-4 space-y-3">
          {HOLDERS.map((h) => (
            <div key={h} className="grid grid-cols-[1fr_120px] items-center gap-3">
              <label htmlFor={`eq-${h}`} className="text-sm text-silver">{h}</label>
              <div className="relative">
                <input
                  id={`eq-${h}`}
                  inputMode="decimal"
                  placeholder="To be negotiated"
                  value={shares[h] ?? ""}
                  onChange={(e) => setShares({ ...shares, [h]: e.target.value })}
                  className="w-full rounded-sm border border-line-strong bg-ink px-2 py-1.5 pr-6 text-right font-mono text-sm placeholder:text-[11px] placeholder:text-muted"
                />
                <span className="pointer-events-none absolute right-2 top-1.5 text-xs text-muted">%</span>
              </div>
            </div>
          ))}
        </div>
        <p className={`mt-4 font-mono text-xs ${hasInvalid || total > 100 ? "text-risk" : "text-muted"}`}>
          {filled.length === 0 ? "No split entered. Illustrative only." : hasInvalid ? "Enter non-negative numbers." : `Total entered: ${total.toFixed(1)}%${total > 100 ? " exceeds 100%" : ""}`}
        </p>
      </div>
      <div className="rounded-md border border-line bg-panel p-5">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium">Economic terms (editable)</p>
          <Tag kind="HYPOTHESIS" />
        </div>
        <div className="mt-4 space-y-3">
          {TERMS.map((t) => (
            <div key={t} className="grid grid-cols-[1fr_1.2fr] items-center gap-3">
              <label htmlFor={`t-${t}`} className="text-sm text-silver">{t}</label>
              <input
                id={`t-${t}`}
                placeholder="To be negotiated / Illustrative only"
                value={terms[t] ?? ""}
                onChange={(e) => setTerms({ ...terms, [t]: e.target.value })}
                className="w-full rounded-sm border border-line-strong bg-ink px-2 py-1.5 text-sm placeholder:text-[11px] placeholder:text-muted"
              />
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted">Fields stay in this browser tab only. Nothing is saved or sent.</p>
      </div>
    </div>
  );
}
