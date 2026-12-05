import React from "react";

export function ShortLifecycleDiagram() {
  return (
    <div
      className="my-6 rounded-xl border overflow-hidden"
      style={{ backgroundColor: "var(--surface-1)", borderColor: "var(--warning-border)" }}
    >
      <div
        className="px-4 py-2.5 border-b flex flex-wrap items-center justify-between gap-2"
        style={{ borderColor: "var(--separator)" }}
      >
        <span className="text-[12px] font-medium" style={{ color: "var(--text-primary)" }}>
          SHORT Position Lifecycle (Implemented in ShortManager.sol)
        </span>
        <span className="text-[10.5px] font-mono-num px-2 py-0.5 rounded" style={{ backgroundColor: "var(--warning-bg)", color: "var(--warning)" }}>
          DISABLED ON BASE MAINNET V1
        </span>
      </div>

      <div className="p-4 chart-dot-bg overflow-x-auto">
        <svg viewBox="0 0 920 195" className="w-full h-auto" role="img" aria-label="Short Position Lifecycle">
          <defs>
            <marker id="sh-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#a8abb2" />
            </marker>
          </defs>

          <g transform="translate(15, 25)">
            <rect width="158" height="86" rx="9" fill="var(--surface-2)" stroke="#ffffff" strokeOpacity="0.45" />
            <text x="12" y="24" fontSize="11.5" fontWeight="600" fill="var(--text-primary)">1. Margin & Fee</text>
            <text x="12" y="43" fontSize="10" fill="var(--text-secondary)">Deposit USDC margin</text>
            <text x="12" y="60" fontSize="9.5" fontFamily="pplxSansMono, monospace" fill="#ffffff">0.10% fee → 100% BROKEX</text>
          </g>

          <g transform="translate(198, 25)">
            <rect width="158" height="86" rx="9" fill="var(--surface-2)" stroke="#e8e8e6" strokeOpacity="0.45" />
            <text x="12" y="24" fontSize="11.5" fontWeight="600" fill="var(--text-primary)">2. Borrow Shares</text>
            <text x="12" y="43" fontSize="10" fill="var(--text-secondary)">From LongManager pool</text>
            <text x="12" y="60" fontSize="9.5" fontFamily="pplxSansMono, monospace" fill="#e8e8e6">≤ maxShortBorrowBps</text>
          </g>

          <g transform="translate(381, 25)">
            <rect width="158" height="86" rx="9" fill="var(--surface-2)" stroke="#e8e8e6" strokeOpacity="0.45" />
            <text x="12" y="24" fontSize="11.5" fontWeight="600" fill="var(--text-primary)">3. Exact-Out Sell</text>
            <text x="12" y="43" fontSize="10" fill="var(--text-secondary)">Sell borrowed NVDAc</text>
            <text x="12" y="60" fontSize="9.5" fontFamily="pplxSansMono, monospace" fill="#e8e8e6">Proceeds → ShortManager</text>
          </g>

          <g transform="translate(564, 25)">
            <rect width="158" height="86" rx="9" fill="var(--surface-2)" stroke="#a8abb2" strokeOpacity="0.45" />
            <text x="12" y="24" fontSize="11.5" fontWeight="600" fill="var(--text-primary)">4. Isolated Pool</text>
            <text x="12" y="43" fontSize="10" fill="var(--text-secondary)">Margin + Proceeds</text>
            <text x="12" y="60" fontSize="9.5" fontFamily="pplxSansMono, monospace" fill="#a8abb2">Never touches Vault</text>
          </g>

          <g transform="translate(747, 25)">
            <rect width="158" height="86" rx="9" fill="var(--surface-2)" stroke="#d4d6dc" strokeOpacity="0.45" />
            <text x="12" y="24" fontSize="11.5" fontWeight="600" fill="var(--text-primary)">5. Repurchase</text>
            <text x="12" y="43" fontSize="10" fill="var(--text-secondary)">Buyback & return shares</text>
            <text x="12" y="60" fontSize="9.5" fontFamily="pplxSansMono, monospace" fill="#d4d6dc">BRX-01: No vol backstop</text>
          </g>

          <path d="M 173 68 L 194 68" stroke="#a8abb2" strokeWidth="1.4" markerEnd="url(#sh-arr)" />
          <path d="M 356 68 L 377 68" stroke="#a8abb2" strokeWidth="1.4" markerEnd="url(#sh-arr)" />
          <path d="M 539 68 L 560 68" stroke="#a8abb2" strokeWidth="1.4" markerEnd="url(#sh-arr)" />
          <path d="M 722 68 L 743 68" stroke="#a8abb2" strokeWidth="1.4" markerEnd="url(#sh-arr)" />

          <rect x="130" y="138" width="660" height="32" rx="8" fill="var(--surface-2)" stroke="var(--warning-border)" />
          <text x="460" y="158" textAnchor="middle" fontSize="10.5" fontFamily="pplxSansMono, monospace" fill="#a8abb2">
            On Base Mainnet V1: shortEnabled = false · Calling openShort() or createLimitOpenOrder(SHORT) reverts ShortNotEnabled()
          </text>
        </svg>
      </div>
    </div>
  );
}
