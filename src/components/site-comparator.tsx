"use client";

import { useState } from "react";
import { CANDIDATE_MARKETS } from "@/lib/demo/markets";
import { usd } from "@/lib/format";
import { CRITERIA, DEFAULT_WEIGHTS, GROUP_LABELS, rankSites, type CriterionGroup, type Decision, type GroupWeights, type SiteEvaluation } from "@/lib/sites";
import { Bar, Tag } from "./ui";

const DECISION_STYLE: Readonly<Record<Decision, string>> = {
  "NO-GO": "border-risk/60 text-risk",
  CONDITIONAL: "border-warn/60 text-warn",
  "ADVANCE TO DILIGENCE": "border-ok/60 text-ok",
};
const DOT: Readonly<Record<Decision, string>> = { "NO-GO": "#ff6b6b", CONDITIONAL: "#f2b84b", "ADVANCE TO DILIGENCE": "#3ddc97" };

const LON = [-112, -34] as const;
const LAT = [-40, 32] as const;
const W = 420;
const H = 520;
const px = (lon: number) => ((lon - LON[0]) / (LON[1] - LON[0])) * W;
const py = (lat: number) => ((LAT[1] - lat) / (LAT[1] - LAT[0])) * H;

export function SiteComparator() {
  const [weights, setWeights] = useState<GroupWeights>(DEFAULT_WEIGHTS);
  const [selected, setSelected] = useState<string>(CANDIDATE_MARKETS[0].id);
  const [onlyViable, setOnlyViable] = useState(false);

  const ranked = rankSites(CANDIDATE_MARKETS, weights);
  const shown = onlyViable ? ranked.filter((e) => e.decision !== "NO-GO") : ranked;
  const current = ranked.find((e) => e.market.id === selected) ?? ranked[0];

  return (
    <div className="space-y-6">
      <div className="rounded-md border border-line bg-panel p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-medium">Weights by criterion group</p>
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 text-xs text-muted">
              <input type="checkbox" checked={onlyViable} onChange={(e) => setOnlyViable(e.target.checked)} className="accent-[#3d8bff]" />
              Hide NO-GO
            </label>
            <button type="button" onClick={() => setWeights(DEFAULT_WEIGHTS)} className="font-mono text-[11px] text-muted hover:text-fg">RESET</button>
          </div>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {(Object.keys(GROUP_LABELS) as CriterionGroup[]).map((g) => (
            <div key={g}>
              <div className="flex justify-between text-xs">
                <label htmlFor={`w-${g}`} className="text-muted">{GROUP_LABELS[g]}</label>
                <span className="num font-mono text-silver">{weights[g]}</span>
              </div>
              <input id={`w-${g}`} type="range" min={0} max={50} step={5} value={weights[g]} className="mt-2 w-full" onChange={(e) => setWeights({ ...weights, [g]: Number(e.target.value) })} />
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-muted">Hard gates ignore weights: scenario power below target or delay-adjusted NPV ≤ 0 is always NO-GO.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[420px_1fr] [&>*]:min-w-0">
        <div className="rounded-md border border-line bg-panel p-3">
          <div className="flex items-center justify-between px-2 pb-2">
            <p className="text-xs text-muted">Candidate markets (schematic, lat/lon)</p>
            <Tag kind="SIMULATION" />
          </div>
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Schematic map of candidate markets by latitude and longitude">
            {[-30, -15, 0, 15, 30].map((lat) => (
              <g key={`lat${lat}`}>
                <line x1={0} x2={W} y1={py(lat)} y2={py(lat)} stroke="#1d2433" strokeDasharray={lat === 0 ? "0" : "2 4"} />
                <text x={4} y={py(lat) - 3} fill="#5b6475" fontSize="9">{lat === 0 ? "EQ" : `${lat}°`}</text>
              </g>
            ))}
            {[-100, -80, -60, -40].map((lon) => (
              <g key={`lon${lon}`}>
                <line y1={0} y2={H} x1={px(lon)} x2={px(lon)} stroke="#1d2433" strokeDasharray="2 4" />
                <text x={px(lon) + 3} y={H - 4} fill="#5b6475" fontSize="9">{lon}°</text>
              </g>
            ))}
            {ranked.map((e) => {
              const isSel = e.market.id === current.market.id;
              const x = px(e.market.lon);
              const y = py(e.market.lat);
              return (
                <g key={e.market.id} onClick={() => setSelected(e.market.id)} className="cursor-pointer">
                  {isSel && <circle cx={x} cy={y} r={14} fill="none" stroke="#3d8bff" />}
                  <circle cx={x} cy={y} r={6} fill={DOT[e.decision]} />
                  <text x={x + 10} y={y + 4} fill={isSel ? "#e7eaf0" : "#8a93a5"} fontSize="11">{e.market.market}</text>
                </g>
              );
            })}
          </svg>
          <p className="px-2 pt-2 text-[11px] text-muted">Points are city centers for orientation only. No parcel, substation or land position is shown or implied. Map provider can be configured later (see README).</p>
        </div>

        <div className="space-y-4">
          <div className="overflow-x-auto rounded-md border border-line">
            <table className="w-full min-w-[560px] text-sm">
              <thead>
                <tr className="bg-panel-2 text-left text-xs uppercase tracking-wider text-muted">
                  <th className="px-3 py-2.5">Market</th><th className="px-3 py-2.5">Score</th><th className="px-3 py-2.5">Wait</th><th className="px-3 py-2.5">NPV (sim)</th><th className="px-3 py-2.5">Decision</th>
                </tr>
              </thead>
              <tbody>
                {shown.map((e) => (
                  <tr key={e.market.id} onClick={() => setSelected(e.market.id)} className={`cursor-pointer border-t border-line ${e.market.id === current.market.id ? "bg-volt-soft/40" : "hover:bg-panel"}`}>
                    <td className="px-3 py-2.5"><span className="block">{e.market.market}</span><span className="text-xs text-muted">{e.market.country}</span></td>
                    <td className="num px-3 py-2.5 font-mono">{e.score.toFixed(0)}</td>
                    <td className="num px-3 py-2.5 font-mono">{e.market.interconnectionDelayMonths} mo</td>
                    <td className={`num px-3 py-2.5 font-mono ${e.npv <= 0 ? "text-risk" : ""}`}>{usd(e.npv)}</td>
                    <td className="px-3 py-2.5"><span className={`rounded-sm border px-1.5 py-0.5 font-mono text-[10px] ${DECISION_STYLE[e.decision]}`}>{e.decision}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Detail e={current} />
        </div>
      </div>
    </div>
  );
}

function Detail({ e }: { e: SiteEvaluation }) {
  return (
    <div className="rounded-md border border-line bg-panel p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-lg font-semibold">{e.market.market} <span className="text-sm font-normal text-muted">· {e.market.country}</span></p>
          <p className="mt-1 text-sm text-muted">{e.market.note}</p>
        </div>
        <span className={`rounded-sm border px-2 py-1 font-mono text-xs ${DECISION_STYLE[e.decision]}`}>{e.decision}</span>
      </div>
      <dl className="mt-4 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
        <div><dt className="text-xs text-muted">Scenario power</dt><dd className="num font-mono">{e.market.scenarioAvailableMW} MW</dd></div>
        <div><dt className="text-xs text-muted">Verified power</dt><dd className="num font-mono text-risk">{e.market.verifiedPowerMW} MW</dd></div>
        <div><dt className="text-xs text-muted">Energy price</dt><dd className="num font-mono">${e.market.energyPriceUSDperMWh}/MWh</dd></div>
        <div><dt className="text-xs text-muted">CAPEX factor</dt><dd className="num font-mono">×{e.market.capexMultiplier.toFixed(2)}</dd></div>
      </dl>
      <div className="mt-5 grid gap-x-6 gap-y-2 sm:grid-cols-2">
        {CRITERIA.map((c) => {
          const v = e.market.scores[c.key] ?? 0;
          return (
            <div key={c.key}>
              <div className="flex justify-between text-xs"><span className="text-muted">{c.label}</span><span className="num font-mono">{v.toFixed(1)}</span></div>
              <div className="mt-1"><Bar value={v / 5} tone={v < 1.5 ? "risk" : v < 2.5 ? "warn" : "volt"} /></div>
            </div>
          );
        })}
      </div>
      {e.reasons.length > 0 && (
        <ul className="mt-5 space-y-1 text-sm">
          {e.reasons.map((r) => <li key={r} className="flex gap-2 text-muted"><span aria-hidden className="mt-2 h-1 w-1 shrink-0 bg-warn" />{r}</li>)}
        </ul>
      )}
    </div>
  );
}
