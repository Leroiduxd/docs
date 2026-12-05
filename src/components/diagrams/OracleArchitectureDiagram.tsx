import React from "react";

export function OracleArchitectureDiagram() {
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
          Unified Mode A Oracle Architecture (OracleLib.sol & AerodromeLib.sol)
        </span>
        <span className="text-[10.5px] font-mono-num" style={{ color: "var(--text-tertiary)" }}>
          300s TWAP · 24h Chainlink MaxAge · 2% Guard
        </span>
      </div>

      <div className="p-4 chart-dot-bg overflow-x-auto">
        <svg viewBox="0 0 900 245" className="w-full h-auto" role="img" aria-label="Oracle Architecture">
          <defs>
            <marker id="or-eq" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#e8e8e6" />
            </marker>
            <marker id="or-cl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#ffffff" />
            </marker>
          </defs>

          <g transform="translate(20, 28)">
            <rect width="230" height="78" rx="10" fill="var(--surface-2)" stroke="#e8e8e6" strokeOpacity="0.45" />
            <text x="14" y="25" fontSize="12.5" fontWeight="600" fill="var(--text-primary)">Aerodrome CL 300s TWAP</text>
            <text x="14" y="44" fontSize="10.5" fill="var(--text-secondary)">pool.observe([300, 0])</text>
            <text x="14" y="63" fontSize="10" fontFamily="pplxSansMono, monospace" fill="#e8e8e6">Mandatory (reverts TwapUnavailable)</text>
          </g>

          <g transform="translate(20, 138)">
            <rect width="230" height="78" rx="10" fill="var(--surface-2)" stroke="#ffffff" strokeOpacity="0.45" />
            <text x="14" y="25" fontSize="12.5" fontWeight="600" fill="var(--text-primary)">Chainlink NVDA 24/7 Feed</text>
            <text x="14" y="44" fontSize="10.5" fill="var(--text-secondary)">0x48D973...af944 (8 decimals)</text>
            <text x="14" y="63" fontSize="10" fontFamily="pplxSansMono, monospace" fill="#ffffff">Ignored if age &gt; 86,400s (never blocks)</text>
          </g>

          <g transform="translate(335, 76)">
            <rect width="230" height="92" rx="10" fill="var(--surface-2)" stroke="var(--separator-strong)" strokeWidth="1.2" />
            <text x="16" y="28" fontSize="12.5" fontWeight="600" fill="var(--text-primary)">OracleLib.verifyDeviation</text>
            <text x="16" y="48" fontSize="10.5" fontFamily="pplxSansMono, monospace" fill="#d4d6dc">|priceA − CL| / CL ≤ 200 bps</text>
            <text x="16" y="68" fontSize="10" fill="var(--text-secondary)">Reverts OracleDeviationTooHigh()</text>
            <text x="16" y="82" fontSize="9.5" fill="var(--text-tertiary)">Only checked if Chainlink is fresh</text>
          </g>

          <g transform="translate(650, 28)">
            <rect width="230" height="78" rx="10" fill="var(--surface-2)" stroke="#e8e8e6" strokeOpacity="0.45" />
            <text x="14" y="25" fontSize="12.5" fontWeight="600" fill="var(--text-primary)">getRiskPrice18(asset)</text>
            <text x="14" y="44" fontSize="10.5" fill="var(--text-secondary)">Returns validated 300s TWAP</text>
            <text x="14" y="63" fontSize="10" fontFamily="pplxSansMono, monospace" fill="#e8e8e6">Used for Open LTV, Health, SL/TP</text>
          </g>

          <g transform="translate(650, 138)">
            <rect width="230" height="78" rx="10" fill="var(--surface-2)" stroke="#a8abb2" strokeOpacity="0.45" />
            <text x="14" y="25" fontSize="12.5" fontWeight="600" fill="var(--text-primary)">verifySwapExecution()</text>
            <text x="14" y="44" fontSize="10.5" fill="var(--text-secondary)">Checks actual Aerodrome fill price</text>
            <text x="14" y="63" fontSize="10" fontFamily="pplxSansMono, monospace" fill="#a8abb2">Guards opens & voluntary closes</text>
          </g>

          <path d="M 250 67 C 295 67, 295 106, 330 106" stroke="#e8e8e6" strokeWidth="1.6" fill="none" markerEnd="url(#or-eq)" />
          <path d="M 250 177 C 295 177, 295 138, 330 138" stroke="#ffffff" strokeWidth="1.6" fill="none" markerEnd="url(#or-cl)" />
          <path d="M 565 106 C 605 106, 605 67, 645 67" stroke="#e8e8e6" strokeWidth="1.6" fill="none" markerEnd="url(#or-eq)" />
          <path d="M 565 138 C 605 138, 605 177, 645 177" stroke="#ffffff" strokeWidth="1.6" fill="none" markerEnd="url(#or-cl)" />
        </svg>
      </div>
    </div>
  );
}
