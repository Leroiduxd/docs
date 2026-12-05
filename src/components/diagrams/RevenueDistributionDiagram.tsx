import React from "react";

export function RevenueDistributionDiagram() {
  return (
    <div
      className="my-6 rounded-xl border overflow-hidden"
      style={{ backgroundColor: "var(--surface-1)", borderColor: "var(--separator)" }}
    >
      <div
        className="px-4 py-2.5 border-b flex flex-wrap items-center justify-between gap-2"
        style={{ borderColor: "var(--separator)" }}
      >
        <span className="text-[12px] font-medium" style={{ color: "var(--text-primary)" }}>
          Protocol Fee & Interest Distribution (Base Mainnet FeeConfig)
        </span>
        <span className="text-[10.5px] font-mono-num" style={{ color: "var(--text-tertiary)" }}>
          0% Extra Liquidation Penalty
        </span>
      </div>

      <div className="p-4 chart-dot-bg overflow-x-auto">
        <svg viewBox="0 0 900 280" className="w-full h-auto" role="img" aria-label="Revenue Distribution SVG">
          <defs>
            <marker id="rv-lp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#c8cad0" />
            </marker>
            <marker id="rv-tr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#ffffff" />
            </marker>
          </defs>

          {/* Left Sources */}
          <g transform="translate(20, 24)">
            <rect width="260" height="62" rx="9" fill="var(--surface-2)" stroke="#e8e8e6" strokeOpacity="0.45" />
            <text x="14" y="24" fontSize="12" fontWeight="600" fill="var(--text-primary)">Long Open & Close Fees</text>
            <text x="14" y="42" fontSize="10.5" fontFamily="pplxSansMono, monospace" fill="#e8e8e6">0.10% (10 bps) · LIVE</text>
          </g>

          <g transform="translate(20, 108)">
            <rect width="260" height="62" rx="9" fill="var(--surface-2)" stroke="#a8abb2" strokeOpacity="0.45" />
            <text x="14" y="24" fontSize="12" fontWeight="600" fill="var(--text-primary)">Long Borrowing Interest</text>
            <text x="14" y="42" fontSize="10.5" fontFamily="pplxSansMono, monospace" fill="#a8abb2">2.00%–40.00% APR · LIVE</text>
          </g>

          <g transform="translate(20, 192)">
            <rect width="260" height="62" rx="9" fill="var(--surface-2)" stroke="var(--separator)" strokeDasharray="4 3" />
            <text x="14" y="24" fontSize="12" fontWeight="600" fill="var(--text-tertiary)">Short Fees, Short Interest & Aave</text>
            <text x="14" y="42" fontSize="10.5" fontFamily="pplxSansMono, monospace" fill="#a8abb2">DISABLED IN BASE V1</text>
          </g>

          {/* Right Sinks */}
          <g transform="translate(610, 40)">
            <rect width="270" height="90" rx="10" fill="var(--surface-2)" stroke="#c8cad0" strokeOpacity="0.5" />
            <text x="16" y="26" fontSize="13" fontWeight="600" fill="var(--text-primary)">BrokexVault LPs (brkUSDC)</text>
            <text x="16" y="46" fontSize="10.5" fill="var(--text-secondary)">• 50% of Long Open/Close Fees</text>
            <text x="16" y="63" fontSize="10.5" fill="var(--text-secondary)">• 100% of Long Borrow Interest</text>
            <text x="16" y="80" fontSize="9.5" fontFamily="pplxSansMono, monospace" fill="#c8cad0">Directly increases totalAssets() / NAV</text>
          </g>

          <g transform="translate(610, 155)">
            <rect width="270" height="90" rx="10" fill="var(--surface-2)" stroke="#ffffff" strokeOpacity="0.5" />
            <text x="16" y="26" fontSize="13" fontWeight="600" fill="var(--text-primary)">BROKEX Treasury</text>
            <text x="16" y="46" fontSize="10.5" fill="var(--text-secondary)">• 50% of Long Open/Close Fees</text>
            <text x="16" y="63" fontSize="10.5" fill="var(--text-tertiary)">• Isolated in brokexAccruedRevenue</text>
            <text x="16" y="80" fontSize="9.5" fontFamily="pplxSansMono, monospace" fill="#ffffff">Excluded from Vault LP NAV</text>
          </g>

          {/* Split Flows */}
          <path d="M 280 48 C 430 48, 460 72, 604 72" stroke="#c8cad0" strokeWidth="1.8" fill="none" markerEnd="url(#rv-lp)" />
          <rect x="392" y="42" width="110" height="16" rx="4" fill="var(--surface-1)" stroke="var(--separator)" />
          <text x="447" y="53" textAnchor="middle" fontSize="9.5" fontFamily="pplxSansMono, monospace" fill="#c8cad0">50% Direct Transfer</text>

          <path d="M 280 65 C 430 65, 450 185, 604 185" stroke="#ffffff" strokeWidth="1.8" fill="none" markerEnd="url(#rv-tr)" />
          <rect x="382" y="138" width="118" height="16" rx="4" fill="var(--surface-1)" stroke="var(--separator)" />
          <text x="441" y="149" textAnchor="middle" fontSize="9.5" fontFamily="pplxSansMono, monospace" fill="#ffffff">50% claimRevenue()</text>

          <path d="M 280 139 C 430 139, 460 105, 604 105" stroke="#a8abb2" strokeWidth="2" fill="none" markerEnd="url(#rv-lp)" />
          <rect x="392" y="102" width="110" height="16" rx="4" fill="var(--surface-1)" stroke="var(--separator)" />
          <text x="447" y="113" textAnchor="middle" fontSize="9.5" fontFamily="pplxSansMono, monospace" fill="#a8abb2">100% to LP NAV</text>

          <path d="M 280 223 L 604 223" stroke="var(--separator-strong)" strokeWidth="1.2" strokeDasharray="4 4" fill="none" />
          <text x="442" y="216" textAnchor="middle" fontSize="9.5" fontFamily="pplxSansMono, monospace" fill="var(--text-tertiary)">Short / Short Aave (100% BROKEX when enabled)</text>
        </svg>
      </div>
    </div>
  );
}
