"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { DEFAULT_INPUTS, maxViableDelay, npvByDelay, runProject, sensitivity, validateInputs, type ProjectInputs } from "@/lib/finance";
import { num, pct, usd } from "@/lib/format";
import { Stat, Tag } from "./ui";

interface Field {
  key: keyof ProjectInputs;
  label: string;
  min: number;
  max: number;
  step: number;
  /** Display multiplier (e.g. 100 for percentages). */
  scale?: number;
  unit: string;
}

const PRIMARY: readonly Field[] = [
  { key: "targetMW", label: "Target IT capacity", min: 1, max: 5, step: 0.5, unit: "MW" },
  { key: "capexPerMW", label: "CAPEX", min: 5, max: 14, step: 0.25, unit: "USD M / MW" },
  { key: "interconnectionDelayMonths", label: "Interconnection wait (W)", min: 0, max: 24, step: 1, unit: "months" },
  { key: "energyPriceUSDperMWh", label: "Energy price", min: 40, max: 180, step: 5, unit: "USD / MWh" },
  { key: "occupancy", label: "Occupancy (contracted)", min: 0.3, max: 1, step: 0.05, scale: 100, unit: "%" },
  { key: "capacityPriceUSDperKWMonth", label: "Capacity price", min: 120, max: 400, step: 5, unit: "USD / kW-mo" },
  { key: "opexUSDperKWMonth", label: "Non-power OPEX", min: 5, max: 60, step: 1, unit: "USD / kW-mo" },
  { key: "discountRate", label: "Discount rate", min: 0.06, max: 0.2, step: 0.005, scale: 100, unit: "%" },
];

const ADVANCED: readonly Field[] = [
  { key: "pue", label: "Design PUE", min: 1.1, max: 1.8, step: 0.05, unit: "" },
  { key: "gearing", label: "Debt share", min: 0, max: 0.75, step: 0.05, scale: 100, unit: "%" },
  { key: "debtRate", label: "Debt rate", min: 0.04, max: 0.15, step: 0.005, scale: 100, unit: "%" },
  { key: "exitMultiple", label: "Exit EBITDA multiple", min: 0, max: 14, step: 0.5, unit: "×" },
];

const AXIS = { stroke: "#8a93a5", fontSize: 11 };
const TOOLTIP_STYLE = { background: "#0e121a", border: "1px solid #2a3346", borderRadius: 4, fontSize: 12 };

export function InvestmentCalculator() {
  const [inputs, setInputs] = useState<ProjectInputs>(DEFAULT_INPUTS);
  const errors = validateInputs(inputs);
  if (errors.length > 0) {
    return <p className="text-risk">Invalid inputs: {errors.join("; ")}</p>;
  }

  const r = runProject(inputs);
  const curve = npvByDelay(inputs, 24, 1).map((p) => ({ months: p.months, npv: p.npv / 1e6 }));
  const tornado = sensitivity(inputs).map((s) => ({ driver: s.driver, low: (s.low - r.npv) / 1e6, high: (s.high - r.npv) / 1e6, lowLabel: s.lowLabel, highLabel: s.highLabel }));
  const viable = maxViableDelay(inputs, 60);
  const set = (k: keyof ProjectInputs, v: number) => setInputs((prev) => ({ ...prev, [k]: v }));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3 rounded-md border border-warn/40 bg-warn/5 px-4 py-3 text-sm">
        <Tag kind="SIMULATION" />
        <span className="text-silver">Synthetic starting values. Pre-tax, unlevered project model with a simple debt overlay. Not an investment recommendation.</span>
      </div>

      <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
        <div className="space-y-5 rounded-md border border-line bg-panel p-5">
          {PRIMARY.map((f) => <Slider key={f.key} f={f} value={inputs[f.key]} onChange={(v) => set(f.key, v)} />)}
          <details className="group border-t border-line pt-4">
            <summary className="cursor-pointer font-mono text-xs tracking-wider text-muted group-open:text-fg">ADVANCED ASSUMPTIONS</summary>
            <div className="mt-4 space-y-5">
              {ADVANCED.map((f) => <Slider key={f.key} f={f} value={inputs[f.key]} onChange={(v) => set(f.key, v)} />)}
            </div>
          </details>
          <button type="button" onClick={() => setInputs(DEFAULT_INPUTS)} className="w-full rounded-sm border border-line-strong py-2 font-mono text-xs tracking-wider text-muted hover:text-fg">
            RESET TO SYNTHETIC DEFAULTS
          </button>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            <Stat label="Project NPV" value={usd(r.npv)} tag="SIMULATION" tone={r.npv > 0 ? "ok" : "risk"} sub={`at ${pct(inputs.discountRate)} discount`} />
            <Stat label="Project IRR" value={pct(r.projectIRR)} tag="SIMULATION" />
            <Stat label="Equity IRR" value={pct(r.equityIRR)} tag="SIMULATION" sub={`${pct(inputs.gearing, 0)} debt`} />
            <Stat label="Equity MOIC" value={r.moic === null ? "n/a" : `${num(r.moic, 2)}×`} tag="SIMULATION" />
            <Stat label="Min DSCR" value={r.minDSCR === null ? "n/a" : `${num(r.minDSCR, 2)}×`} tag="SIMULATION" tone={r.minDSCR !== null && r.minDSCR < 1.2 ? "warn" : "default"} sub="Annual, incl. ramp year" />
            <Stat label="Stabilized EBITDA" value={usd(r.stabilizedEBITDA)} tag="SIMULATION" sub={`${pct(r.ebitdaMargin, 0)} margin`} />
            <Stat label="CAPEX per MW" value={usd(r.capexPerMWEffective)} tag="SIMULATION" sub={`${usd(r.costPerKW)} per kW · incl. delay escalation`} />
            <Stat label="Max viable wait" value={viable === null ? "None" : viable >= 60 ? "> 60 mo" : `${viable} mo`} tag="SIMULATION" tone={viable !== null && viable >= inputs.interconnectionDelayMonths ? "ok" : "risk"} sub="Largest W with NPV > 0" />
          </div>

          <div className="rounded-md border border-line bg-panel p-5">
            <p className="text-sm font-medium">V<sup>NPV</sup>(W): NPV vs interconnection wait (USD M)</p>
            <div className="mt-4 h-60">
              <ResponsiveContainer>
                <LineChart data={curve} margin={{ top: 5, right: 10, bottom: 0, left: -10 }}>
                  <CartesianGrid stroke="#1d2433" vertical={false} />
                  <XAxis dataKey="months" tick={AXIS} label={{ value: "months", position: "insideBottomRight", fill: "#8a93a5", fontSize: 11 }} />
                  <YAxis tick={AXIS} />
                  <Tooltip contentStyle={TOOLTIP_STYLE} formatter={(v) => [`$${Number(v).toFixed(2)}M`, "NPV"]} labelFormatter={(l) => `W = ${l} months`} />
                  <ReferenceLine y={0} stroke="#ff6b6b" strokeDasharray="4 3" />
                  <ReferenceLine x={inputs.interconnectionDelayMonths} stroke="#3d8bff" />
                  <Line type="monotone" dataKey="npv" stroke="#c4cad6" dot={false} strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-md border border-line bg-panel p-5">
            <p className="text-sm font-medium">Sensitivity: change in NPV vs base (USD M)</p>
            <div className="mt-4 h-64">
              <ResponsiveContainer>
                <BarChart data={tornado} layout="vertical" margin={{ top: 0, right: 10, bottom: 0, left: 40 }} stackOffset="sign">
                  <CartesianGrid stroke="#1d2433" horizontal={false} />
                  <XAxis type="number" tick={AXIS} />
                  <YAxis type="category" dataKey="driver" tick={AXIS} width={120} />
                  <Tooltip contentStyle={TOOLTIP_STYLE} formatter={(v, name, item) => {
                    const p = (item as { payload?: { lowLabel: string; highLabel: string } }).payload;
                    const label = name === "low" ? p?.lowLabel : p?.highLabel;
                    return [`${Number(v) >= 0 ? "+" : ""}${Number(v).toFixed(2)}M`, label ?? String(name)];
                  }} />
                  <ReferenceLine x={0} stroke="#2a3346" />
                  <Bar dataKey="low" fill="#ff6b6b" fillOpacity={0.75} stackId="s" />
                  <Bar dataKey="high" fill="#3d8bff" fillOpacity={0.8} stackId="s" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="mt-2 text-xs text-muted">Red: downside shock · Blue: upside shock. CAPEX ±20%, wait ±6 mo, energy ±20%, occupancy −15/+10 pp, price ±15%, discount ±2 pp.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Slider({ f, value, onChange }: { f: Field; value: number; onChange: (v: number) => void }) {
  const scale = f.scale ?? 1;
  const shown = value * scale;
  const id = `inv-${String(f.key)}`;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-2 text-xs">
        <label htmlFor={id} className="text-muted">{f.label}</label>
        <span className="num font-mono text-silver">{Number.isInteger(shown) ? shown : shown.toFixed(scale === 100 ? 1 : 2)} {f.unit}</span>
      </div>
      <input id={id} type="range" className="mt-2 w-full" min={f.min} max={f.max} step={f.step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </div>
  );
}
