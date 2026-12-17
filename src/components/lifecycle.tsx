"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

const STEPS = ["CAPITAL", "SITE", "POWER", "ENGINEERING", "BUILD", "COMMISSION", "OPERATE", "CASH FLOW"] as const;
const DETAIL: Readonly<Record<(typeof STEPS)[number], string>> = {
  CAPITAL: "Equity and debt committed to a project SPV, with gates.",
  SITE: "Market screening, land control, permits. NO-GO is a valid answer.",
  POWER: "Requested → contracted → connected → energized. Only evidence counts.",
  ENGINEERING: "Concept and detailed design sized to contracted demand.",
  BUILD: "EPC packages, procurement, cost and schedule control.",
  COMMISSION: "Integrated testing and acceptance before any capacity is sold as live.",
  OPERATE: "SLA, maintenance, security, telemetry through the digital twin.",
  "CASH FLOW": "Contracted capacity turns into distributions and the next site.",
};
const TICK_MS = 2200;

export function Lifecycle() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setActive((a) => (a + 1) % STEPS.length), TICK_MS);
    return () => clearInterval(id);
  }, [reduce]);

  const step = STEPS[active];
  return (
    <div className="rounded-md border border-line bg-panel/70 p-5 sm:p-6">
      <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8" aria-label="Asset lifecycle">
        {STEPS.map((s, i) => (
          <li key={s}>
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              className={`relative w-full overflow-hidden rounded-sm border px-2 py-3 text-left font-mono text-[11px] tracking-wider transition-colors ${
                i === active ? "border-volt text-fg" : "border-line-strong text-muted hover:text-silver"
              }`}
            >
              {i === active && (
                <motion.span
                  layoutId="lifecycle-active"
                  className="absolute inset-0 bg-volt-soft"
                  transition={{ type: "spring", stiffness: 300, damping: 32 }}
                />
              )}
              <span className="relative">
                <span className="block text-[10px] text-volt">{String(i + 1).padStart(2, "0")}</span>
                {s}
              </span>
            </button>
          </li>
        ))}
      </ol>
      <p className="mt-4 min-h-[3rem] text-sm leading-relaxed text-silver" aria-live="polite">
        <span className="font-mono text-xs text-volt">{step} · </span>
        {DETAIL[step]}
      </p>
    </div>
  );
}
