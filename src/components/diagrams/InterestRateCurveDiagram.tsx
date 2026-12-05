import React from "react";

export function InterestRateCurveDiagram() {
  const x0 = 64;
  const y0 = 210;
  const w = 520;
  const h = 175;
  const toX = (u: number) => x0 + (u / 100) * w;
  const toY = (apr: number) => y0 - (apr / 44) * h;

  const p0 = `${toX(0)},${toY(2)}`;
  const pOpt = `${toX(80)},${toY(8)}`;
  const pMax = `${toX(100)},${toY(40)}`;

  return (
    <div
      className="my-6 rounded-xl border overflow-hidden"
      style={{ backgroundColor: "var(--surface-1)", borderColor: "var(--separator)" }}
    >
      <div
        className="px-4 py-2.5 border-b flex items-center justify-between"
        style={{ borderColor: "var(--separator)" }}
      >
        <span className="text-[12px] font-medium" style={{ color: "var(--text-primary)" }}>
          Kinked Long Borrowing Interest Rate Curve (LongRateConfig)
        </span>
        <span className="text-[10.5px] font-mono-num" style={{ color: "var(--text-tertiary)" }}>
          min 2% · opt 8% @ 80% · max 40%
        </span>
      </div>

      <div className="p-4 chart-dot-bg overflow-x-auto">
        <svg viewBox="0 0 650 250" className="w-full h-auto min-w-[480px]" role="img" aria-label="Brokex Interest Rate Curve">
          <defs>
            <linearGradient id="rateArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {[0, 10, 20, 30, 40].map((apr) => (
            <g key={apr}>
              <line x1={x0} y1={toY(apr)} x2={x0 + w} y2={toY(apr)} stroke="var(--separator)" strokeDasharray="3 3" />
              <text x={x0 - 10} y={toY(apr) + 3.5} textAnchor="end" fontSize="10" fontFamily="pplxSansMono, monospace" fill="var(--text-tertiary)">{apr}%</text>
            </g>
          ))}
          {[0, 20, 40, 60, 80, 100].map((u) => (
            <g key={u}>
              <line x1={toX(u)} y1={28} x2={toX(u)} y2={y0} stroke="var(--separator)" strokeDasharray="3 3" />
              <text x={toX(u)} y={y0 + 16} textAnchor="middle" fontSize="10" fontFamily="pplxSansMono, monospace" fill="var(--text-tertiary)">{u}%</text>
            </g>
          ))}

          <line x1={x0} y1={y0} x2={x0 + w} y2={y0} stroke="var(--separator-strong)" />
          <line x1={x0} y1={28} x2={x0} y2={y0} stroke="var(--separator-strong)" />
          <line x1={toX(80)} y1={28} x2={toX(80)} y2={y0} stroke="#a8abb2" strokeWidth="1.2" strokeDasharray="4 4" />

          <polygon points={`${toX(0)},${y0} ${p0} ${pOpt} ${pMax} ${toX(100)},${y0}`} fill="url(#rateArea)" />
          <polyline points={`${p0} ${pOpt} ${pMax}`} fill="none" stroke="#ffffff" strokeWidth="2.2" />

          <circle cx={toX(0)} cy={toY(2)} r="4" fill="#ffffff" />
          <text x={toX(0) + 8} y={toY(2) - 8} fontSize="10" fontFamily="pplxSansMono, monospace" fill="var(--text-primary)">2.00% min</text>

          <circle cx={toX(80)} cy={toY(8)} r="4.5" fill="#a8abb2" />
          <text x={toX(80) - 10} y={toY(8) - 10} textAnchor="end" fontSize="10" fontFamily="pplxSansMono, monospace" fill="#a8abb2">8.00% @ 80% kink</text>

          <circle cx={toX(100)} cy={toY(40)} r="4.5" fill="#d4d6dc" />
          <text x={toX(100) - 10} y={toY(40) - 8} textAnchor="end" fontSize="10" fontFamily="pplxSansMono, monospace" fill="#d4d6dc">40.00% max</text>

          <text x={x0 + w / 2} y={242} textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Vault Utilization (debt / grossAssets)</text>
        </svg>
      </div>
    </div>
  );
}
