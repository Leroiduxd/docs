import React from "react";

export function VaultCapitalFlowsDiagram() {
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
          BrokexVault Capital Flows — O(1) NAV Accounting vs. Immediately Withdrawable Liquidity
        </span>
        <span className="text-[10.5px] font-mono-num" style={{ color: "var(--text-tertiary)" }}>
          ERC-4626 · brkUSDC (9 decimals)
        </span>
      </div>

      <div className="p-4 chart-dot-bg overflow-x-auto">
        <svg viewBox="0 0 920 340" className="w-full h-auto" role="img" aria-label="BrokexVault Capital Flows">
          <defs>
            <marker id="vc-usdc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#ffffff" />
            </marker>
            <marker id="vc-debt" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#a8abb2" />
            </marker>
            <marker id="vc-risk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#d4d6dc" />
            </marker>
          </defs>

          {/* Left: LPs */}
          <g transform="translate(20, 110)">
            <rect width="205" height="114" rx="10" fill="var(--surface-2)" stroke="#c8cad0" strokeOpacity="0.45" />
            <text x="14" y="25" fontSize="13" fontWeight="600" fill="var(--text-primary)">Liquidity Providers</text>
            <text x="14" y="45" fontSize="10" fill="var(--text-secondary)">Deposit USDC → Mint brkUSDC</text>
            <text x="14" y="65" fontSize="9.5" fontFamily="pplxSansMono, monospace" fill="#c8cad0">Share Price = NAV / Supply</text>
            <text x="14" y="83" fontSize="9.5" fill="var(--text-tertiary)">Virtual Offset = 10³ (1,000)</text>
            <text x="14" y="99" fontSize="9.5" fill="var(--text-tertiary)">Earn 50% Fees + 100% Interest</text>
          </g>

          {/* Center: Vault Balance Sheet */}
          <g transform="translate(275, 45)">
            <rect width="265" height="245" rx="12" fill="var(--surface-2)" stroke="var(--separator-strong)" strokeWidth="1.2" />
            <text x="16" y="26" fontSize="13" fontWeight="600" fill="var(--text-primary)">BrokexVault Balance Sheet</text>
            <line x1="16" y1="38" x2="249" y2="38" stroke="var(--separator)" />

            {/* Compartment 1: Idle */}
            <rect x="16" y="50" width="233" height="52" rx="8" fill="var(--bg-canvas)" stroke="#ffffff" strokeOpacity="0.35" />
            <text x="26" y="70" fontSize="11" fontWeight="600" fill="#ffffff">1. Idle USDC Buffer</text>
            <text x="26" y="88" fontSize="10" fontFamily="pplxSansMono, monospace" fill="var(--text-secondary)">balanceOf(Vault) − unclaimedUsdc</text>

            {/* Compartment 2: Debt Receivables */}
            <rect x="16" y="112" width="233" height="52" rx="8" fill="var(--bg-canvas)" stroke="#a8abb2" strokeOpacity="0.35" />
            <text x="26" y="132" fontSize="11" fontWeight="600" fill="#a8abb2">2. Long Debt Receivables</text>
            <text x="26" y="150" fontSize="10" fontFamily="pplxSansMono, monospace" fill="var(--text-secondary)">totalLongDebtShares × index / RAY</text>

            {/* Compartment 3: Aave (Disabled) */}
            <rect x="16" y="174" width="233" height="46" rx="8" fill="var(--bg-canvas)" stroke="var(--separator)" strokeDasharray="4 3" />
            <text x="26" y="193" fontSize="10.5" fontWeight="600" fill="var(--text-tertiary)">3. Aave V4 Supplied (0 in V1)</text>
            <text x="26" y="210" fontSize="9.5" fontFamily="pplxSansMono, monospace" fill="var(--text-tertiary)">globalAaveEnabled = false</text>

            <text x="132" y="236" textAnchor="middle" fontSize="10" fontFamily="pplxSansMono, monospace" fill="var(--text-primary)">
              totalAssets() = Idle + Debt + Aave
            </text>
          </g>

          {/* Right Top: Long Loans */}
          <g transform="translate(630, 35)">
            <rect width="270" height="86" rx="10" fill="var(--surface-2)" stroke="#e8e8e6" strokeOpacity="0.45" />
            <text x="14" y="24" fontSize="12" fontWeight="600" fill="var(--text-primary)">LongManager Borrowers</text>
            <text x="14" y="43" fontSize="10.5" fill="var(--text-secondary)">Borrows from Available Liquidity</text>
            <text x="14" y="61" fontSize="10" fontFamily="pplxSansMono, monospace" fill="#e8e8e6">Accrues 2%–40% APR → NAV ↑</text>
            <text x="14" y="76" fontSize="9.5" fill="#d4d6dc">Liquidation bad debt → NAV ↓</text>
          </g>

          {/* Right Middle: FIFO Reserve */}
          <g transform="translate(630, 142)">
            <rect width="270" height="82" rx="10" fill="var(--surface-2)" stroke="#d4d6dc" strokeOpacity="0.45" />
            <text x="14" y="24" fontSize="12" fontWeight="600" fill="var(--text-primary)">Ring-Fenced FIFO Reserve</text>
            <text x="14" y="43" fontSize="10.5" fill="var(--text-secondary)">queuedWithdrawalAssets() (Ceil)</text>
            <text x="14" y="61" fontSize="10" fontFamily="pplxSansMono, monospace" fill="#d4d6dc">Protected from new Long borrows</text>
            <text x="14" y="75" fontSize="9.5" fill="var(--text-tertiary)">Settled strictly at queueHead</text>
          </g>

          {/* Right Bottom: Available Formula */}
          <g transform="translate(630, 245)">
            <rect width="270" height="62" rx="10" fill="var(--bg-canvas)" stroke="var(--separator-strong)" />
            <text x="14" y="23" fontSize="11" fontWeight="600" fill="var(--text-primary)">Withdrawable / Borrowable</text>
            <text x="14" y="42" fontSize="10" fontFamily="pplxSansMono, monospace" fill="#ffffff">avail = max(0, instant − queuedFifo)</text>
          </g>

          {/* Flows */}
          <path d="M 225 145 L 270 145" stroke="#ffffff" strokeWidth="1.6" fill="none" markerEnd="url(#vc-usdc)" />
          <path d="M 270 185 L 225 185" stroke="#c8cad0" strokeWidth="1.6" fill="none" />
          <path d="M 540 90 C 585 90, 585 75, 624 75" stroke="#a8abb2" strokeWidth="1.6" fill="none" markerEnd="url(#vc-debt)" />
          <path d="M 540 165 C 585 165, 585 182, 624 182" stroke="#d4d6dc" strokeWidth="1.6" fill="none" markerEnd="url(#vc-risk)" />
        </svg>
      </div>
    </div>
  );
}
