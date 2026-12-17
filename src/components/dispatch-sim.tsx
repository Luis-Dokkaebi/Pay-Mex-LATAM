"use client";

import { useState } from "react";
import { Area, CartesianGrid, ComposedChart, Legend, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { DEFAULT_BATTERY, DEMO_PRICES, baselineCost, dispatchCost, simulateDispatch } from "@/lib/energy";
import { Stat, Tag } from "./ui";

const AXIS = { stroke: "#8a93a5", fontSize: 11 };
const TOOLTIP_STYLE = { background: "#0e121a", border: "1px solid #2a3346", borderRadius: 4, fontSize: 12 };

export function DispatchSim() {
  const [critical, setCritical] = useState(1.2);
  const [flexible, setFlexible] = useState(0.3);
  const [powerMW, setPowerMW] = useState(DEFAULT_BATTERY.powerMW);
  const [energyMWh, setEnergyMWh] = useState(DEFAULT_BATTERY.energyMWh);

  const battery = { ...DEFAULT_BATTERY, powerMW, energyMWh };
  const hours = simulateDispatch(DEMO_PRICES, critical, flexible, battery);
  const cost = dispatchCost(hours);
  const base = baselineCost(DEMO_PRICES, critical, flexible);
  const peakGrid = Math.max(...hours.map((h) => h.gridMW));
  const data = hours.map((h) => ({
    h: `${String(h.hour).padStart(2, "0")}h`,
    grid: Number(h.gridMW.toFixed(3)),
    critical: h.criticalMW,
    soc: Number(h.socMWh.toFixed(3)),
    price: h.price,
  }));

  return (
    <div className="rounded-md border border-line bg-panel p-5">
      <div className="flex flex-wrap items-center gap-3">
        <p className="font-medium">24 h dispatch: critical vs flexible load with battery</p>
        <Tag kind="SIMULATION" />
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Slider label="Critical IT load" unit="MW" value={critical} min={0.2} max={2} step={0.1} onChange={setCritical} />
        <Slider label="Flexible load" unit="MW" value={flexible} min={0} max={1} step={0.05} onChange={setFlexible} />
        <Slider label="Battery power" unit="MW" value={powerMW} min={0} max={1.5} step={0.1} onChange={setPowerMW} />
        <Slider label="Battery energy" unit="MWh" value={energyMWh} min={0.2} max={4} step={0.2} onChange={setEnergyMWh} />
      </div>
      <div className="mt-6 h-72 w-full">
        <ResponsiveContainer>
          <ComposedChart data={data} margin={{ top: 5, right: 10, bottom: 0, left: -10 }}>
            <CartesianGrid stroke="#1d2433" vertical={false} />
            <XAxis dataKey="h" tick={AXIS} interval={2} />
            <YAxis yAxisId="mw" tick={AXIS} label={{ value: "MW / MWh", angle: -90, position: "insideLeft", fill: "#8a93a5", fontSize: 11 }} />
            <YAxis yAxisId="usd" orientation="right" tick={AXIS} />
            <Tooltip contentStyle={TOOLTIP_STYLE} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Area yAxisId="mw" type="stepAfter" dataKey="grid" name="Grid draw (MW)" stroke="#3d8bff" fill="#3d8bff" fillOpacity={0.15} />
            <Line yAxisId="mw" type="stepAfter" dataKey="critical" name="Critical load (MW)" stroke="#c4cad6" dot={false} strokeDasharray="4 3" />
            <Line yAxisId="mw" type="monotone" dataKey="soc" name="Battery SoC (MWh)" stroke="#3ddc97" dot={false} />
            <Line yAxisId="usd" type="monotone" dataKey="price" name="Price (USD/MWh)" stroke="#f2b84b" dot={false} strokeOpacity={0.7} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Energy cost (day)" value={`$${cost.toFixed(0)}`} tag="SIMULATION" />
        <Stat label="Unmanaged baseline" value={`$${base.toFixed(0)}`} tag="SIMULATION" />
        <Stat label="Savings" value={`${base > 0 ? (((base - cost) / base) * 100).toFixed(1) : "0"}%`} tag="SIMULATION" tone="ok" />
        <Stat label="Peak grid draw" value={`${peakGrid.toFixed(2)} MW`} tag="SIMULATION" />
      </div>
      <p className="mt-4 text-xs leading-relaxed text-muted">
        Heuristic: battery charges in the cheapest third of hours and discharges in the most expensive quarter, within
        {` ${(DEFAULT_BATTERY.minSoC * 100).toFixed(0)}–${(DEFAULT_BATTERY.maxSoC * 100).toFixed(0)}%`} state of charge and
        {` ${(DEFAULT_BATTERY.roundTripEfficiency * 100).toFixed(0)}%`} round-trip efficiency. Flexible load shifts out of peak hours;
        critical load is always served. Degradation and thermal limits are captured as derated usable MWh. Peak shaving in
        production requires technical and legal viability.
      </p>
    </div>
  );
}

interface SliderProps {
  label: string;
  unit: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
}

function Slider({ label, unit, value, min, max, step, onChange }: SliderProps) {
  const id = `dispatch-${label.replace(/\s+/g, "-").toLowerCase()}`;
  return (
    <div>
      <div className="flex items-baseline justify-between text-xs">
        <label htmlFor={id} className="text-muted">{label}</label>
        <span className="num font-mono text-silver">{value.toFixed(2)} {unit}</span>
      </div>
      <input id={id} type="range" className="mt-2 w-full" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </div>
  );
}
