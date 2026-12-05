import React from "react";

export function LiquidationLifecycleDiagram() {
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
          Liquidation Engine — Health Factor Breach & TWAP-Bounded Execution
        </span>
        <span className="text-[10.5px] font-mono-num" style={{ color: "#d4d6dc" }}>
          Liq LTV = 80% · 0% Penalty
        </span>
      </div>

      <div className="p-4 chart-dot-bg overflow-x-auto">
        <svg viewBox="0 0 920 150" className="w-full h-auto" role="img" aria-label="Liquidation Lifecycle">
          <defs>
            <marker id="lq-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#d4d6dc" />
            </marker>
          </defs>

          <g transform="translate(15, 25)">
            <rect width="160" height="92" rx="9" fill="var(--surface-2)" stroke="#d4d6dc" strokeOpacity="0.5" />
            <text x="12" y="24" fontSize="11.5" fontWeight="600" fill="var(--text-primary)">1. Health Breach</text>
            <text x="12" y="44" fontSize="10" fill="var(--text-secondary)">getLongHealth(trader)</text>
            <text x="12" y="61" fontSize="9.5" fontFamily="pplxSansMono, monospace" fill="#d4d6dc">HF &lt; 1e18 (LTV &gt; 80%)</text>
            <text x="12" y="78" fontSize="9" fill="var(--text-tertiary)">Priced via 300s TWAP</text>
          </g>

          <g transform="translate(200, 25)">
            <rect width="160" height="92" rx="9" fill="var(--surface-2)" stroke="#a8abb2" strokeOpacity="0.45" />
            <text x="12" y="24" fontSize="11.5" fontWeight="600" fill="var(--text-primary)">2. Recall if Needed</text>
            <text x="12" y="44" fontSize="10" fill="var(--text-secondary)">Check physical custody</text>
            <text x="12" y="61" fontSize="9.5" fontFamily="pplxSansMono, monospace" fill="#a8abb2">recallShortForLiquidation</text>
            <text x="12" y="78" fontSize="9" fill="var(--text-tertiary)">No-op while Shorts off</text>
          </g>

          <g transform="translate(385, 25)">
            <rect width="160" height="92" rx="9" fill="var(--surface-2)" stroke="#e8e8e6" strokeOpacity="0.45" />
            <text x="12" y="24" fontSize="11.5" fontWeight="600" fill="var(--text-primary)">3. Bounded Swap</text>
            <text x="12" y="44" fontSize="10" fill="var(--text-secondary)">Sell NVDAc on Aerodrome</text>
            <text x="12" y="61" fontSize="9.5" fontFamily="pplxSansMono, monospace" fill="#e8e8e6">minOut ≥ 95% of TWAP</text>
            <text x="12" y="78" fontSize="9" fill="var(--text-tertiary)">Blocks sandwich attacks</text>
          </g>

          <g transform="translate(570, 25)">
            <rect width="160" height="92" rx="9" fill="var(--surface-2)" stroke="#ffffff" strokeOpacity="0.45" />
            <text x="12" y="24" fontSize="11.5" fontWeight="600" fill="var(--text-primary)">4. Repay Debt</text>
            <text x="12" y="44" fontSize="10" fill="var(--text-secondary)">Vault debt settled first</text>
            <text x="12" y="61" fontSize="9.5" fontFamily="pplxSansMono, monospace" fill="#ffffff">Bad debt → LP NAV</text>
            <text x="12" y="78" fontSize="9" fill="var(--text-tertiary)">0.10% close fee on rem</text>
          </g>

          <g transform="translate(755, 25)">
            <rect width="150" height="92" rx="9" fill="var(--surface-2)" stroke="#c8cad0" strokeOpacity="0.45" />
            <text x="12" y="24" fontSize="11.5" fontWeight="600" fill="var(--text-primary)">5. Trader Surplus</text>
            <text x="12" y="44" fontSize="10" fill="var(--text-secondary)">Remaining USDC</text>
            <text x="12" y="61" fontSize="9.5" fontFamily="pplxSansMono, monospace" fill="#c8cad0">0% Liq Penalty</text>
            <text x="12" y="78" fontSize="9" fill="var(--text-tertiary)">Returned to trader</text>
          </g>

          <path d="M 175 71 L 195 71" stroke="#d4d6dc" strokeWidth="1.5" markerEnd="url(#lq-arr)" />
          <path d="M 360 71 L 380 71" stroke="#d4d6dc" strokeWidth="1.5" markerEnd="url(#lq-arr)" />
          <path d="M 545 71 L 565 71" stroke="#d4d6dc" strokeWidth="1.5" markerEnd="url(#lq-arr)" />
          <path d="M 730 71 L 750 71" stroke="#d4d6dc" strokeWidth="1.5" markerEnd="url(#lq-arr)" />
        </svg>
      </div>
    </div>
  );
}
