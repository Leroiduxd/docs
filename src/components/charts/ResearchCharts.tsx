"use client";

import React, { useMemo, useState } from "react";
import researchData from "@/data/researchSeries.json";

type AssetKey = "NVDA" | "AAPL" | "MSFT";
type DatasetMode = "5m" | "83d";

interface FiveMinPoint {
  t: string;
  aero: number;
  yahoo: number | null;
  yahooRef: number | null;
  cl: number | null;
  cl24: number | null;
  session: string;
  spYahoo: number | null;
  spYahooRef: number | null;
  spCl: number | null;
}

interface HourlyPoint {
  t: string;
  aero: number;
  yahooLive: number | null;
  yahooRef: number | null;
  cl: number | null;
  session: string;
  spAeroYahooLive: number | null;
  spAeroCl: number | null;
  spAeroYahooRef: number | null;
}

const SPREAD_DATA_5M: Record<
  AssetKey,
  {
    aeroVsYahoo: { mean: number; median: number; p95: number; p99: number; max: number; n: number; gt05: number; gt10: number };
    aeroVsClStd: { mean: number; median: number; p95: number; p99: number; max: number; n: number; gt05: number; gt10: number; gt20: number };
  }
> = {
  NVDA: {
    aeroVsYahoo: { mean: 0.0942, median: 0.0764, p95: 0.2119, p99: 0.3148, max: 1.171, n: 721, gt05: 0.55, gt10: 0.14 },
    aeroVsClStd: { mean: 0.8919, median: 0.6422, p95: 2.4561, p99: 4.2972, max: 15.7637, n: 2321, gt05: 57.86, gt10: 33.56, gt20: 10.73 },
  },
  AAPL: {
    aeroVsYahoo: { mean: 0.0465, median: 0.0383, p95: 0.1097, p99: 0.1405, max: 0.6328, n: 580, gt05: 0.17, gt10: 0.0 },
    aeroVsClStd: { mean: 0.3259, median: 0.195, p95: 1.246, p99: 1.4788, max: 1.6363, n: 1679, gt05: 16.08, gt10: 9.05, gt20: 0.0 },
  },
  MSFT: {
    aeroVsYahoo: { mean: 0.0609, median: 0.0459, p95: 0.1672, p99: 0.2633, max: 0.3732, n: 573, gt05: 0.0, gt10: 0.0 },
    aeroVsClStd: { mean: 0.9667, median: 0.7306, p95: 2.6359, p99: 3.0639, max: 3.4329, n: 1503, gt05: 56.82, gt10: 41.38, gt20: 15.64 },
  },
};

const SESSION_DATA_83D: Record<
  AssetKey,
  { session: string; label: string; aeroVsClMean: number; aeroVsYahooRefMean: number; aeroVsYahooLiveMean: number | null }[]
> = {
  NVDA: [
    { session: "REGULAR", label: "Regular (09:30–16:00 ET)", aeroVsClMean: 0.7112, aeroVsYahooRefMean: 0.2629, aeroVsYahooLiveMean: 0.2629 },
    { session: "EXTENDED", label: "Extended (Pre/Post)", aeroVsClMean: 0.6205, aeroVsYahooRefMean: 0.3024, aeroVsYahooLiveMean: 0.3024 },
    { session: "NIGHT_CLOSED", label: "Overnight Closed", aeroVsClMean: 0.4888, aeroVsYahooRefMean: 0.7963, aeroVsYahooLiveMean: null },
    { session: "WEEKEND_HOLIDAY", label: "Weekend / Holiday", aeroVsClMean: 0.6338, aeroVsYahooRefMean: 0.7522, aeroVsYahooLiveMean: null },
  ],
  AAPL: [
    { session: "REGULAR", label: "Regular (09:30–16:00 ET)", aeroVsClMean: 0.6536, aeroVsYahooRefMean: 0.275, aeroVsYahooLiveMean: 0.275 },
    { session: "EXTENDED", label: "Extended (Pre/Post)", aeroVsClMean: 0.637, aeroVsYahooRefMean: 0.2926, aeroVsYahooLiveMean: 0.2926 },
    { session: "NIGHT_CLOSED", label: "Overnight Closed", aeroVsClMean: 0.5483, aeroVsYahooRefMean: 0.3695, aeroVsYahooLiveMean: null },
    { session: "WEEKEND_HOLIDAY", label: "Weekend / Holiday", aeroVsClMean: 0.6697, aeroVsYahooRefMean: 0.4044, aeroVsYahooLiveMean: null },
  ],
  MSFT: [
    { session: "REGULAR", label: "Regular (09:30–16:00 ET)", aeroVsClMean: 0.7964, aeroVsYahooRefMean: 0.2797, aeroVsYahooLiveMean: 0.2797 },
    { session: "EXTENDED", label: "Extended (Pre/Post)", aeroVsClMean: 0.8193, aeroVsYahooRefMean: 0.3037, aeroVsYahooLiveMean: 0.3037 },
    { session: "NIGHT_CLOSED", label: "Overnight Closed", aeroVsClMean: 0.7592, aeroVsYahooRefMean: 0.441, aeroVsYahooLiveMean: null },
    { session: "WEEKEND_HOLIDAY", label: "Weekend / Holiday", aeroVsClMean: 0.7683, aeroVsYahooRefMean: 0.4872, aeroVsYahooLiveMean: null },
  ],
};

export function PriceOverlayChart({ defaultAsset = "NVDA", defaultMode = "5m" }: { defaultAsset?: AssetKey; defaultMode?: DatasetMode }) {
  const [asset, setAsset] = useState<AssetKey>(defaultAsset);
  const [mode, setMode] = useState<DatasetMode>(defaultMode);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const series = useMemo(() => {
    if (mode === "5m") {
      const pts = (researchData.fiveMin as Record<AssetKey, FiveMinPoint[]>)[asset] || [];
      return pts.map((p) => ({
        t: p.t,
        aero: p.aero,
        yahoo: p.yahooRef ?? p.yahoo,
        isLive: p.yahoo !== null,
        cl: p.cl,
        session: p.session,
        spYahoo: p.spYahoo,
        spRef: p.spYahooRef,
        spCl: p.spCl,
      }));
    }
    const pts = (researchData.hourly83d as Record<AssetKey, HourlyPoint[]>)[asset] || [];
    return pts.map((p) => ({
      t: p.t,
      aero: p.aero,
      yahoo: p.yahooRef ?? p.yahooLive,
      isLive: p.yahooLive !== null,
      cl: p.cl,
      session: p.session,
      spYahoo: p.spAeroYahooLive,
      spRef: p.spAeroYahooRef,
      spCl: p.spAeroCl,
    }));
  }, [asset, mode]);

  const activePoint = hoverIdx !== null && series[hoverIdx] ? series[hoverIdx] : series[series.length - 1];

  const { minP, maxP, maxSp, aeroPath, yahooPath, clPath, spClPath, spRefPath } = useMemo(() => {
    if (series.length === 0) {
      return { minP: 0, maxP: 1, maxSp: 1, aeroPath: "", yahooPath: "", clPath: "", spClPath: "", spRefPath: "" };
    }
    const prices: number[] = [];
    let spMax = 0.5;
    for (const p of series) {
      prices.push(p.aero);
      if (p.yahoo != null) prices.push(p.yahoo);
      if (p.cl != null) prices.push(p.cl);
      if (p.spCl != null && p.spCl > spMax) spMax = p.spCl;
      if (p.spRef != null && p.spRef > spMax) spMax = p.spRef;
    }
    const lo = Math.min(...prices) * 0.995;
    const hi = Math.max(...prices) * 1.005;
    const spCap = Math.min(Math.ceil(spMax * 1.1), 16);

    const w = 820;
    const hPrice = 175;
    const yTop = 18;
    const ySpTop = 225;
    const hSp = 85;
    const x0 = 56;

    const toX = (i: number) => x0 + (i / Math.max(1, series.length - 1)) * w;
    const toYP = (v: number) => yTop + hPrice - ((v - lo) / Math.max(1e-6, hi - lo)) * hPrice;
    const toYS = (v: number) => ySpTop + hSp - (Math.min(v, spCap) / spCap) * hSp;

    const buildPath = (vals: (number | null)[], yFn: (v: number) => number) =>
      vals
        .map((v, i) => (v == null ? "" : `${i === 0 || vals[i - 1] == null ? "M" : "L"}${toX(i).toFixed(1)},${yFn(v).toFixed(1)}`))
        .filter(Boolean)
        .join(" ");

    return {
      minP: lo,
      maxP: hi,
      maxSp: spCap,
      aeroPath: buildPath(series.map((s) => s.aero), toYP),
      yahooPath: buildPath(series.map((s) => s.yahoo), toYP),
      clPath: buildPath(series.map((s) => s.cl), toYP),
      spClPath: buildPath(series.map((s) => s.spCl), toYS),
      spRefPath: buildPath(series.map((s) => s.spRef), toYS),
    };
  }, [series]);

  const hoverX = hoverIdx !== null && series.length > 1 ? 56 + (hoverIdx / (series.length - 1)) * 820 : null;

  return (
    <div className="my-6 rounded-xl border overflow-hidden" style={{ backgroundColor: "var(--surface-1)", borderColor: "var(--separator)" }}>
      <div className="px-4 py-3 border-b flex flex-wrap items-center justify-between gap-3" style={{ borderColor: "var(--separator)" }}>
        <div>
          <div className="text-[12.5px] font-medium" style={{ color: "var(--text-primary)" }}>
            Aerodrome CL vs. Nasdaq (Yahoo Ref) vs. Chainlink — Price & Spread Overlay
          </div>
          <div className="text-[11px] font-mono-num mt-0.5 flex flex-wrap items-center gap-3" style={{ color: "var(--text-tertiary)" }}>
            <span>t = {activePoint?.t} UTC</span>
            <span style={{ color: "#ffffff" }}>Aero: ${activePoint?.aero?.toFixed(2)}</span>
            <span style={{ color: "rgba(255,255,255,0.75)" }}>TradFi: ${activePoint?.yahoo?.toFixed(2) ?? "-"}</span>
            <span style={{ color: "rgba(255,255,255,0.75)" }}>Chainlink: ${activePoint?.cl?.toFixed(2) ?? "-"}</span>
            <span style={{ color: "rgba(255,255,255,0.75)" }}>
              Spread: {activePoint?.spRef != null ? `${activePoint.spRef.toFixed(3)}%` : "-"}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-lg p-0.5 border" style={{ backgroundColor: "var(--bg-canvas)", borderColor: "var(--separator)" }}>
            {(["5m", "83d"] as DatasetMode[]).map((m) => (
              <button
                key={m}
                onClick={() => { setMode(m); setHoverIdx(null); }}
                className="px-2.5 py-1 rounded-md text-[11px] font-mono-num transition-colors cursor-pointer"
                style={{
                  backgroundColor: mode === m ? "var(--surface-2)" : "transparent",
                  color: mode === m ? "var(--text-primary)" : "var(--text-tertiary)",
                }}
              >
                {m === "5m" ? "9d · 5m Swaps" : "83d · 1h Grid"}
              </button>
            ))}
          </div>

          <div className="flex rounded-lg p-0.5 border" style={{ backgroundColor: "var(--bg-canvas)", borderColor: "var(--separator)" }}>
            {(["NVDA", "AAPL", "MSFT"] as AssetKey[]).map((k) => (
              <button
                key={k}
                onClick={() => { setAsset(k); setHoverIdx(null); }}
                className="px-2.5 py-1 rounded-md text-[11px] font-mono-num transition-colors cursor-pointer"
                style={{
                  backgroundColor: asset === k ? "var(--surface-2)" : "transparent",
                  color: asset === k ? "var(--text-primary)" : "var(--text-tertiary)",
                }}
              >
                {k}c
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="p-3 overflow-x-auto">
        <svg
          viewBox="0 0 900 340"
          className="w-full h-auto min-w-[460px] select-none"
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const relX = ((e.clientX - rect.left) / rect.width) * 900;
            const idx = Math.round(((relX - 56) / 820) * (series.length - 1));
            if (idx >= 0 && idx < series.length) setHoverIdx(idx);
          }}
          onMouseLeave={() => setHoverIdx(null)}
        >
          {/* Price Y Grid */}
          {[0, 0.5, 1].map((f) => {
            const y = 18 + (1 - f) * 175;
            const val = minP + f * (maxP - minP);
            return (
              <g key={f}>
                <line x1="56" y1={y} x2="876" y2={y} stroke="rgba(255,255,255,0.07)" strokeDasharray="3 3" />
                <text x="50" y={y + 3} textAnchor="end" fontSize="9.5" fontFamily="pplxSansMono, monospace" fill="rgba(255,255,255,0.45)">
                  ${val.toFixed(0)}
                </text>
              </g>
            );
          })}

          {/* Price Lines — Pure Monochrome White Hierarchy */}
          <path d={yahooPath} fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" strokeDasharray="3 3" />
          <path d={clPath} fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="1.3" />
          <path d={aeroPath} fill="none" stroke="#ffffff" strokeWidth="1.8" />

          {/* Divider between Price and Spread subchart */}
          <text x="56" y="216" fontSize="9.5" fontWeight="600" letterSpacing="0.8" fill="rgba(255,255,255,0.45)">
            RELATIVE PRICE DEVIATION (%) — AERO VS CHAINLINK (SOLID) &amp; VS TRADFI REF (DASHED)
          </text>
          {[0, 0.5, 1].map((f) => {
            const y = 225 + (1 - f) * 85;
            const val = f * maxSp;
            return (
              <g key={f}>
                <line x1="56" y1={y} x2="876" y2={y} stroke="rgba(255,255,255,0.07)" strokeDasharray="3 3" />
                <text x="50" y={y + 3} textAnchor="end" fontSize="9.5" fontFamily="pplxSansMono, monospace" fill="rgba(255,255,255,0.45)">
                  {val.toFixed(1)}%
                </text>
              </g>
            );
          })}

          {/* 2% Guard Line */}
          {maxSp >= 2 && (
            <line
              x1="56"
              y1={225 + 85 - (2 / maxSp) * 85}
              x2="876"
              y2={225 + 85 - (2 / maxSp) * 85}
              stroke="rgba(255,255,255,0.28)"
              strokeDasharray="4 4"
            />
          )}

          <path d={spClPath} fill="none" stroke="#ffffff" strokeWidth="1.4" />
          <path d={spRefPath} fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1.2" strokeDasharray="3 2" />

          {hoverX !== null && (
            <line x1={hoverX} y1="14" x2={hoverX} y2="312" stroke="rgba(255,255,255,0.4)" strokeWidth="1" strokeDasharray="3 3" />
          )}

          {/* Legend */}
          <g transform="translate(60, 330)" fontSize="9.5" fontFamily="pplxSansMono, monospace" fill="rgba(255,255,255,0.65)">
            <line x1="-8" y1="-3" x2="6" y2="-3" stroke="#ffffff" strokeWidth="2" /><text x="12" y="0">Aerodrome CL</text>
            <line x1="108" y1="-3" x2="122" y2="-3" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" strokeDasharray="3 2" /><text x="128" y="0">Yahoo/Nasdaq Ref</text>
            <line x1="252" y1="-3" x2="266" y2="-3" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5" /><text x="272" y="0">Chainlink Std</text>
          </g>
        </svg>
      </div>
    </div>
  );
}

export function SpreadPercentileChart() {
  const [asset, setAsset] = useState<AssetKey>("NVDA");
  const d = SPREAD_DATA_5M[asset];
  const metrics = [
    { label: "Median", y: d.aeroVsYahoo.median, cl: d.aeroVsClStd.median },
    { label: "Mean", y: d.aeroVsYahoo.mean, cl: d.aeroVsClStd.mean },
    { label: "P95", y: d.aeroVsYahoo.p95, cl: d.aeroVsClStd.p95 },
    { label: "P99", y: d.aeroVsYahoo.p99, cl: d.aeroVsClStd.p99 },
  ];
  const maxVal = Math.max(...metrics.map((m) => Math.max(m.y, m.cl)), 1);

  return (
    <div className="my-6 rounded-xl border overflow-hidden" style={{ backgroundColor: "var(--surface-1)", borderColor: "var(--separator)" }}>
      <div className="px-4 py-3 border-b flex flex-wrap items-center justify-between gap-2" style={{ borderColor: "var(--separator)" }}>
        <div>
          <div className="text-[12.5px] font-medium" style={{ color: "var(--text-primary)" }}>
            Spread Percentiles — 9-Day 5-Minute On-Chain Swaps
          </div>
          <div className="text-[11px] font-mono-num mt-0.5" style={{ color: "var(--text-tertiary)" }}>
            Aerodrome Spot vs Yahoo Live (n={d.aeroVsYahoo.n}) and vs Chainlink Std (n={d.aeroVsClStd.n})
          </div>
        </div>
        <div className="flex rounded-lg p-0.5 border" style={{ backgroundColor: "var(--bg-canvas)", borderColor: "var(--separator)" }}>
          {(["NVDA", "AAPL", "MSFT"] as AssetKey[]).map((k) => (
            <button
              key={k}
              onClick={() => setAsset(k)}
              className="px-2.5 py-1 rounded-md text-[11px] font-mono-num transition-colors cursor-pointer"
              style={{
                backgroundColor: asset === k ? "var(--surface-2)" : "transparent",
                color: asset === k ? "var(--text-primary)" : "var(--text-tertiary)",
              }}
            >
              {k}c
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 space-y-3.5">
        {metrics.map((m) => (
          <div key={m.label} className="space-y-1.5">
            <div className="flex justify-between text-[12px]">
              <span className="font-medium" style={{ color: "var(--text-primary)" }}>{m.label}</span>
              <span className="font-mono-num text-[11.5px]" style={{ color: "var(--text-secondary)" }}>
                vs Yahoo: <strong style={{ color: "#ffffff" }}>{m.y.toFixed(4)}%</strong> · vs Chainlink:{" "}
                <strong style={{ color: "rgba(255,255,255,0.75)" }}>{m.cl.toFixed(4)}%</strong>
              </span>
            </div>
            <div className="h-2 rounded-full overflow-hidden" style={{ backgroundColor: "var(--surface-2)" }}>
              <div className="h-full rounded-full" style={{ width: `${Math.max(1.5, (m.y / maxVal) * 100)}%`, backgroundColor: "#ffffff" }} />
            </div>
            <div className="h-2 rounded-full overflow-hidden" style={{ backgroundColor: "var(--surface-2)" }}>
              <div className="h-full rounded-full" style={{ width: `${Math.max(1.5, (m.cl / maxVal) * 100)}%`, backgroundColor: "rgba(255,255,255,0.45)" }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SessionComparisonChart() {
  const [asset, setAsset] = useState<AssetKey>("NVDA");
  const rows = SESSION_DATA_83D[asset];

  return (
    <div className="my-6 rounded-xl border overflow-hidden" style={{ backgroundColor: "var(--surface-1)", borderColor: "var(--separator)" }}>
      <div className="px-4 py-3 border-b flex flex-wrap items-center justify-between gap-2" style={{ borderColor: "var(--separator)" }}>
        <div className="text-[12.5px] font-medium" style={{ color: "var(--text-primary)" }}>
          83-Day Hourly Mean Spread by Market Session (%)
        </div>
        <div className="flex rounded-lg p-0.5 border" style={{ backgroundColor: "var(--bg-canvas)", borderColor: "var(--separator)" }}>
          {(["NVDA", "AAPL", "MSFT"] as AssetKey[]).map((k) => (
            <button
              key={k}
              onClick={() => setAsset(k)}
              className="px-2.5 py-1 rounded-md text-[11px] font-mono-num transition-colors cursor-pointer"
              style={{
                backgroundColor: asset === k ? "var(--surface-2)" : "transparent",
                color: asset === k ? "var(--text-primary)" : "var(--text-tertiary)",
              }}
            >
              {k}c
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {rows.map((r) => (
          <div
            key={r.session}
            className="rounded-xl border p-3.5"
            style={{ backgroundColor: "var(--bg-canvas)", borderColor: "var(--separator)" }}
          >
            <div className="text-[10.5px] font-mono-num uppercase tracking-wider mb-2" style={{ color: "var(--text-tertiary)" }}>
              {r.session}
            </div>
            <div className="text-[11px] mb-2" style={{ color: "var(--text-secondary)" }}>
              {r.label}
            </div>
            <div className="space-y-1 text-[12px] font-mono-num">
              <div className="flex justify-between">
                <span style={{ color: "var(--text-tertiary)" }}>vs CL Std</span>
                <span style={{ color: "#ffffff" }}>{r.aeroVsClMean.toFixed(4)}%</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: "var(--text-tertiary)" }}>vs TradFi Ref</span>
                <span style={{ color: "#a8abb2" }}>{r.aeroVsYahooRefMean.toFixed(4)}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ChainlinkLagChart() {
  const feeds = [
    { name: "NVDA CL Std", rounds: "1,603", medUpdateMin: 20.0, medLagMin: 14.0, p95LagHr: 13.8 },
    { name: "NVDA CL 24/7", rounds: "714", medUpdateMin: 12.0, medLagMin: 180.9, p95LagHr: 31.7 },
    { name: "AAPL CL Std", rounds: "347", medUpdateMin: 65.5, medLagMin: 1340.9, p95LagHr: 193.5 },
    { name: "MSFT CL Std", rounds: "451", medUpdateMin: 48.5, medLagMin: 1324.4, p95LagHr: 147.3 },
  ];

  return (
    <div className="my-6 rounded-xl border overflow-hidden" style={{ backgroundColor: "var(--surface-1)", borderColor: "var(--separator)" }}>
      <div className="px-4 py-3 border-b flex items-center justify-between" style={{ borderColor: "var(--separator)" }}>
        <span className="text-[12.5px] font-medium" style={{ color: "var(--text-primary)" }}>
          Chainlink On-Chain Update Interval &amp; ≥0.5% Breach Response Lag
        </span>
        <span className="text-[10.5px] font-mono-num" style={{ color: "var(--text-tertiary)" }}>
          chainlink_lag_analysis.csv
        </span>
      </div>
      <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {feeds.map((f) => (
          <div key={f.name} className="rounded-xl border p-3.5" style={{ backgroundColor: "var(--bg-canvas)", borderColor: "var(--separator)" }}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[12.5px] font-medium" style={{ color: "var(--text-primary)" }}>{f.name}</span>
              <span className="text-[10px] font-mono-num" style={{ color: "var(--text-tertiary)" }}>{f.rounds} rds</span>
            </div>
            <div className="space-y-1 text-[11.5px] font-mono-num">
              <div className="flex justify-between">
                <span style={{ color: "var(--text-tertiary)" }}>Med Interval</span>
                <span style={{ color: "#ffffff" }}>{f.medUpdateMin.toFixed(1)} min</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: "var(--text-tertiary)" }}>Med ≥0.5% Lag</span>
                <span style={{ color: "#a8abb2" }}>{f.medLagMin >= 60 ? `${(f.medLagMin / 60).toFixed(1)}h` : `${f.medLagMin.toFixed(1)}m`}</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: "var(--text-tertiary)" }}>P95 Lag</span>
                <span style={{ color: "#d4d6dc" }}>{f.p95LagHr.toFixed(1)}h</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
