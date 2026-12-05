import React from "react";

export function LongLifecycleDiagram() {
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
          LONG Position Lifecycle
        </span>
        <span className="text-[11px] font-mono-num" style={{ color: "var(--text-tertiary)" }}>
          Base Mainnet · 1.0x–2.0x
        </span>
      </div>

      <div className="p-5 overflow-x-auto">
        <svg viewBox="0 0 820 260" className="w-full h-auto" role="img" aria-label="LONG Position Lifecycle">
          <defs>
            <marker id="s-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="rgba(255,255,255,0.6)" />
            </marker>
          </defs>

          {/* Row 1: Open Flow */}
          <g transform="translate(10, 20)">
            <rect width="170" height="64" rx="8" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
            <text x="85" y="27" textAnchor="middle" fontSize="12" fontWeight="600" fill="#ffffff">1. Trader Margin</text>
            <text x="85" y="46" textAnchor="middle" fontSize="10.5" fill="rgba(255,255,255,0.6)">USDC → BrokexRouter</text>
          </g>

          <g transform="translate(220, 20)">
            <rect width="170" height="64" rx="8" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
            <text x="85" y="27" textAnchor="middle" fontSize="12" fontWeight="600" fill="#ffffff">2. Vault Borrow</text>
            <text x="85" y="46" textAnchor="middle" fontSize="10.5" fill="rgba(255,255,255,0.6)">(L−1)×M + 0.10% Fee</text>
          </g>

          <g transform="translate(430, 20)">
            <rect width="170" height="64" rx="8" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
            <text x="85" y="27" textAnchor="middle" fontSize="12" fontWeight="600" fill="#ffffff">3. Aerodrome Swap</text>
            <text x="85" y="46" textAnchor="middle" fontSize="10.5" fill="rgba(255,255,255,0.6)">USDC → NVDAc Spot</text>
          </g>

          <g transform="translate(640, 20)">
            <rect width="170" height="64" rx="8" fill="none" stroke="rgba(255,255,255,0.38)" strokeWidth="1.2" />
            <text x="85" y="27" textAnchor="middle" fontSize="12" fontWeight="600" fill="#ffffff">4. Share Custody</text>
            <text x="85" y="46" textAnchor="middle" fontSize="10.5" fill="rgba(255,255,255,0.6)">Held in LongManager</text>
          </g>

          <line x1="180" y1="52" x2="214" y2="52" stroke="rgba(255,255,255,0.5)" strokeWidth="1.2" markerEnd="url(#s-arr)" />
          <line x1="390" y1="52" x2="424" y2="52" stroke="rgba(255,255,255,0.5)" strokeWidth="1.2" markerEnd="url(#s-arr)" />
          <line x1="600" y1="52" x2="634" y2="52" stroke="rgba(255,255,255,0.5)" strokeWidth="1.2" markerEnd="url(#s-arr)" />

          {/* Vertical connector */}
          <line x1="725" y1="84" x2="725" y2="150" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#s-arr)" />
          <text x="712" y="122" textAnchor="end" fontSize="10" fill="rgba(255,255,255,0.55)">Interest accrues (2%–40% APR)</text>

          {/* Row 2: Close Waterfall (Right to Left) */}
          <g transform="translate(640, 156)">
            <rect width="170" height="64" rx="8" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
            <text x="85" y="27" textAnchor="middle" fontSize="12" fontWeight="600" fill="#ffffff">5. Sell NVDAc</text>
            <text x="85" y="46" textAnchor="middle" fontSize="10.5" fill="rgba(255,255,255,0.6)">Swap back to USDC</text>
          </g>

          <g transform="translate(430, 156)">
            <rect width="170" height="64" rx="8" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
            <text x="85" y="27" textAnchor="middle" fontSize="12" fontWeight="600" fill="#ffffff">6. Repay Vault Debt</text>
            <text x="85" y="46" textAnchor="middle" fontSize="10.5" fill="rgba(255,255,255,0.6)">Principal + Interest</text>
          </g>

          <g transform="translate(220, 156)">
            <rect width="170" height="64" rx="8" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
            <text x="85" y="27" textAnchor="middle" fontSize="12" fontWeight="600" fill="#ffffff">7. Close Fee</text>
            <text x="85" y="46" textAnchor="middle" fontSize="10.5" fill="rgba(255,255,255,0.6)">0.10% (50% LP / 50% BROKEX)</text>
          </g>

          <g transform="translate(10, 156)">
            <rect width="170" height="64" rx="8" fill="none" stroke="rgba(255,255,255,0.38)" strokeWidth="1.2" />
            <text x="85" y="27" textAnchor="middle" fontSize="12" fontWeight="600" fill="#ffffff">8. Trader Payout</text>
            <text x="85" y="46" textAnchor="middle" fontSize="10.5" fill="rgba(255,255,255,0.6)">Remaining USDC → Wallet</text>
          </g>

          <line x1="640" y1="188" x2="606" y2="188" stroke="rgba(255,255,255,0.5)" strokeWidth="1.2" markerEnd="url(#s-arr)" />
          <line x1="430" y1="188" x2="396" y2="188" stroke="rgba(255,255,255,0.5)" strokeWidth="1.2" markerEnd="url(#s-arr)" />
          <line x1="220" y1="188" x2="186" y2="188" stroke="rgba(255,255,255,0.5)" strokeWidth="1.2" markerEnd="url(#s-arr)" />
        </svg>
      </div>
    </div>
  );
}
