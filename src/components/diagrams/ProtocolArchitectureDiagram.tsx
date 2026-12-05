import React from "react";

export function ProtocolArchitectureDiagram() {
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
          Brokex V1 — Core Smart Contract & Liquidity Topology
        </span>
        <div className="flex flex-wrap items-center gap-3 text-[10.5px] font-mono-num" style={{ color: "var(--text-tertiary)" }}>
          <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#ffffff]" />USDC</span>
          <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#e8e8e6]" />NVDAc Equity</span>
          <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#c8cad0]" />brkUSDC</span>
          <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#a8abb2]" />Debt / Interest</span>
          <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#d4d6dc]" />Risk / Oracle</span>
        </div>
      </div>

      <div className="p-4 chart-dot-bg overflow-x-auto">
        <svg viewBox="0 0 960 540" className="w-full h-auto" role="img" aria-label="Brokex V1 System Architecture">
          <defs>
            <marker id="arr-usdc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#ffffff" />
            </marker>
            <marker id="arr-eq" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#e8e8e6" />
            </marker>
            <marker id="arr-lp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#c8cad0" />
            </marker>
            <marker id="arr-debt" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#a8abb2" />
            </marker>
            <marker id="arr-risk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#d4d6dc" />
            </marker>
          </defs>

          {/* Column Labels */}
          <text x="95" y="24" textAnchor="middle" fontSize="10" fontWeight="600" letterSpacing="1.2" fill="var(--text-tertiary)">ACTORS</text>
          <text x="455" y="24" textAnchor="middle" fontSize="10" fontWeight="600" letterSpacing="1.2" fill="var(--text-tertiary)">BROKEX CORE CONTRACTS (BASE 8453)</text>
          <text x="835" y="24" textAnchor="middle" fontSize="10" fontWeight="600" letterSpacing="1.2" fill="var(--text-tertiary)">EXTERNAL VENUES</text>

          {/* Actors Column */}
          <g transform="translate(20, 50)">
            <rect width="150" height="74" rx="10" fill="var(--surface-2)" stroke="var(--separator-strong)" strokeWidth="1" />
            <rect x="0" y="14" width="3" height="46" rx="1.5" fill="#ffffff" />
            <text x="16" y="31" fontSize="13" fontWeight="600" fill="var(--text-primary)">Trader</text>
            <text x="16" y="48" fontSize="10.5" fill="var(--text-secondary)">1x–2x LONG Margin</text>
            <text x="16" y="63" fontSize="10" fontFamily="pplxSansMono, monospace" fill="var(--text-tertiary)">Approves Router only</text>
          </g>

          <g transform="translate(20, 200)">
            <rect width="150" height="74" rx="10" fill="var(--surface-2)" stroke="var(--separator-strong)" strokeWidth="1" />
            <rect x="0" y="14" width="3" height="46" rx="1.5" fill="#c8cad0" />
            <text x="16" y="31" fontSize="13" fontWeight="600" fill="var(--text-primary)">Liquidity Provider</text>
            <text x="16" y="48" fontSize="10.5" fill="var(--text-secondary)">Supplies USDC Liquidity</text>
            <text x="16" y="63" fontSize="10" fontFamily="pplxSansMono, monospace" fill="#c8cad0">Holds brkUSDC (9 dec)</text>
          </g>

          <g transform="translate(20, 355)">
            <rect width="150" height="74" rx="10" fill="var(--surface-2)" stroke="var(--separator-strong)" strokeWidth="1" />
            <rect x="0" y="14" width="3" height="46" rx="1.5" fill="#d4d6dc" />
            <text x="16" y="31" fontSize="13" fontWeight="600" fill="var(--text-primary)">Keeper Bot</text>
            <text x="16" y="48" fontSize="10.5" fill="var(--text-secondary)">Orders, Liq & FIFO</text>
            <text x="16" y="63" fontSize="10" fontFamily="pplxSansMono, monospace" fill="var(--text-tertiary)">DIRECT / PAYMASTER</text>
          </g>

          {/* Core Contracts */}
          <g transform="translate(255, 50)">
            <rect width="175" height="82" rx="10" fill="var(--surface-2)" stroke="var(--separator-strong)" strokeWidth="1" />
            <text x="14" y="24" fontSize="13" fontWeight="600" fill="var(--text-primary)">BrokexRouter</text>
            <rect x="122" y="11" width="40" height="16" rx="4" fill="rgba(255,255,255,0.10)" />
            <text x="142" y="22.5" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#e8e8e6">LIVE</text>
            <text x="14" y="42" fontSize="10.5" fill="var(--text-secondary)">Single Entry & Order Escrow</text>
            <text x="14" y="60" fontSize="10" fontFamily="pplxSansMono, monospace" fill="var(--text-tertiary)">0xCC3841...Fb1d26</text>
            <text x="14" y="74" fontSize="9.5" fill="#ffffff">Limit / SL / TP Margin Hold</text>
          </g>

          <g transform="translate(255, 196)">
            <rect width="175" height="86" rx="10" fill="var(--surface-2)" stroke="var(--separator-strong)" strokeWidth="1" />
            <text x="14" y="24" fontSize="13" fontWeight="600" fill="var(--text-primary)">BrokexVault</text>
            <rect x="122" y="11" width="40" height="16" rx="4" fill="rgba(255,255,255,0.10)" />
            <text x="142" y="22.5" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#e8e8e6">LIVE</text>
            <text x="14" y="42" fontSize="10.5" fill="var(--text-secondary)">ERC-4626 Pool & FIFO Queue</text>
            <text x="14" y="60" fontSize="10" fontFamily="pplxSansMono, monospace" fill="var(--text-tertiary)">0x7a463b...F89148</text>
            <text x="14" y="75" fontSize="9.5" fill="#c8cad0">O(1) NAV · Offset = 3</text>
          </g>

          <g transform="translate(505, 50)">
            <rect width="180" height="82" rx="10" fill="var(--surface-2)" stroke="#e8e8e6" strokeOpacity="0.45" strokeWidth="1.2" />
            <text x="14" y="24" fontSize="13" fontWeight="600" fill="var(--text-primary)">LongManager</text>
            <rect x="127" y="11" width="40" height="16" rx="4" fill="rgba(255,255,255,0.10)" />
            <text x="147" y="22.5" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#e8e8e6">LIVE</text>
            <text x="14" y="42" fontSize="10.5" fill="var(--text-secondary)">Physical NVDAc Custody</text>
            <text x="14" y="60" fontSize="10" fontFamily="pplxSansMono, monospace" fill="var(--text-tertiary)">0x9fa2C7...f7D24e</text>
            <text x="14" y="74" fontSize="9.5" fill="#a8abb2">Global RAY Debt Index (1e27)</text>
          </g>

          <g transform="translate(505, 196)">
            <rect width="180" height="86" rx="10" fill="var(--surface-2)" stroke="#a8abb2" strokeOpacity="0.4" strokeDasharray="4 3" strokeWidth="1" />
            <text x="14" y="24" fontSize="13" fontWeight="600" fill="var(--text-primary)">ShortManager</text>
            <rect x="112" y="11" width="56" height="16" rx="4" fill="rgba(255,255,255,0.07)" />
            <text x="140" y="22.5" textAnchor="middle" fontSize="9" fontWeight="600" fill="#a8abb2">DISABLED</text>
            <text x="14" y="42" fontSize="10.5" fill="var(--text-secondary)">Isolated Short Collateral</text>
            <text x="14" y="60" fontSize="10" fontFamily="pplxSansMono, monospace" fill="var(--text-tertiary)">0x9Dbc42...8148b2</text>
            <text x="14" y="75" fontSize="9.5" fill="#a8abb2">shortEnabled = false in V1</text>
          </g>

          <g transform="translate(365, 355)">
            <rect width="215" height="74" rx="10" fill="var(--surface-2)" stroke="var(--separator-strong)" strokeWidth="1" />
            <text x="14" y="24" fontSize="13" fontWeight="600" fill="var(--text-primary)">BrokexRegistry</text>
            <text x="14" y="42" fontSize="10.5" fill="var(--text-secondary)">Config, Roles & Mode A Oracle</text>
            <text x="14" y="59" fontSize="10" fontFamily="pplxSansMono, monospace" fill="var(--text-tertiary)">0x9fF053...231F298 · Zero Funds</text>
          </g>

          {/* External Venues */}
          <g transform="translate(755, 50)">
            <rect width="185" height="82" rx="10" fill="var(--surface-2)" stroke="#e8e8e6" strokeOpacity="0.4" strokeWidth="1" />
            <text x="14" y="25" fontSize="13" fontWeight="600" fill="var(--text-primary)">Aerodrome CL Pool</text>
            <text x="14" y="43" fontSize="10.5" fill="var(--text-secondary)">NVDAc / USDC (tickSpacing 10)</text>
            <text x="14" y="60" fontSize="10" fontFamily="pplxSansMono, monospace" fill="var(--text-tertiary)">0x853F5f...C7ab9</text>
            <text x="14" y="74" fontSize="9.5" fill="#e8e8e6">Spot Swaps + 300s TWAP</text>
          </g>

          <g transform="translate(755, 196)">
            <rect width="185" height="86" rx="10" fill="var(--surface-2)" stroke="#d4d6dc" strokeOpacity="0.4" strokeWidth="1" />
            <text x="14" y="25" fontSize="13" fontWeight="600" fill="var(--text-primary)">Chainlink 24/7 Feed</text>
            <text x="14" y="43" fontSize="10.5" fill="var(--text-secondary)">NVDA Reference Price</text>
            <text x="14" y="60" fontSize="10" fontFamily="pplxSansMono, monospace" fill="var(--text-tertiary)">0x48D973...af944</text>
            <text x="14" y="75" fontSize="9.5" fill="#d4d6dc">≤ 2.00% Deviation Guard</text>
          </g>

          <g transform="translate(755, 355)">
            <rect width="185" height="74" rx="10" fill="var(--surface-2)" stroke="#a8abb2" strokeOpacity="0.35" strokeDasharray="4 3" strokeWidth="1" />
            <text x="14" y="25" fontSize="13" fontWeight="600" fill="var(--text-primary)">Aave V4 Spoke</text>
            <text x="14" y="43" fontSize="10.5" fill="var(--text-secondary)">Idle USDC Yield Compartment</text>
            <text x="14" y="60" fontSize="10" fontFamily="pplxSansMono, monospace" fill="#a8abb2">Disabled (aaveSpoke = 0x0)</text>
          </g>

          {/* Curved Flow Paths with Pill Labels */}
          {/* Trader -> Router */}
          <path d="M 170 87 L 250 87" stroke="#ffffff" strokeWidth="1.6" fill="none" markerEnd="url(#arr-usdc)" />
          <rect x="182" y="71" width="54" height="15" rx="4" fill="var(--surface-1)" stroke="var(--separator)" />
          <text x="209" y="81.5" textAnchor="middle" fontSize="9" fontFamily="pplxSansMono, monospace" fill="#ffffff">USDC</text>

          {/* LP <-> Vault */}
          <path d="M 170 228 L 250 228" stroke="#ffffff" strokeWidth="1.6" fill="none" markerEnd="url(#arr-usdc)" />
          <path d="M 250 250 L 170 250" stroke="#c8cad0" strokeWidth="1.6" fill="none" markerEnd="url(#arr-lp)" />
          <text x="210" y="221" textAnchor="middle" fontSize="9" fontFamily="pplxSansMono, monospace" fill="#ffffff">Deposit</text>
          <text x="210" y="264" textAnchor="middle" fontSize="9" fontFamily="pplxSansMono, monospace" fill="#c8cad0">brkUSDC</text>

          {/* Router -> LongManager */}
          <path d="M 430 87 L 500 87" stroke="#ffffff" strokeWidth="1.6" fill="none" markerEnd="url(#arr-usdc)" />
          <text x="465" y="79" textAnchor="middle" fontSize="9" fontFamily="pplxSansMono, monospace" fill="#ffffff">Margin</text>

          {/* Vault <-> LongManager */}
          <path d="M 380 196 C 395 145, 455 125, 501 112" stroke="#a8abb2" strokeWidth="1.6" fill="none" markerEnd="url(#arr-debt)" />
          <rect x="380" y="142" width="102" height="16" rx="4" fill="var(--surface-1)" stroke="var(--separator)" />
          <text x="431" y="153" textAnchor="middle" fontSize="9" fontFamily="pplxSansMono, monospace" fill="#a8abb2">Borrow / Repay + 50% Fee</text>

          {/* LongManager <-> Aerodrome */}
          <path d="M 685 83 L 750 83" stroke="#ffffff" strokeWidth="1.6" fill="none" markerEnd="url(#arr-usdc)" />
          <path d="M 750 103 L 685 103" stroke="#e8e8e6" strokeWidth="1.6" fill="none" markerEnd="url(#arr-eq)" />
          <text x="717" y="75" textAnchor="middle" fontSize="9" fontFamily="pplxSansMono, monospace" fill="#ffffff">USDC</text>
          <text x="717" y="117" textAnchor="middle" fontSize="9" fontFamily="pplxSansMono, monospace" fill="#e8e8e6">NVDAc</text>

          {/* Registry <-> Chainlink & Aerodrome TWAP */}
          <path d="M 580 385 C 675 385, 700 245, 750 245" stroke="#d4d6dc" strokeWidth="1.4" fill="none" markerEnd="url(#arr-risk)" />
          <rect x="618" y="302" width="106" height="16" rx="4" fill="var(--surface-1)" stroke="var(--separator)" />
          <text x="671" y="313" textAnchor="middle" fontSize="9" fontFamily="pplxSansMono, monospace" fill="#d4d6dc">2% Deviation Check</text>

          {/* Keeper -> Router / LongManager / Vault */}
          <path d="M 170 392 C 192 392, 192 118, 251 118" stroke="#d4d6dc" strokeWidth="1.3" strokeDasharray="3 3" fill="none" markerEnd="url(#arr-risk)" />
          <path d="M 170 392 C 192 392, 192 272, 251 272" stroke="#d4d6dc" strokeWidth="1.3" strokeDasharray="3 3" fill="none" markerEnd="url(#arr-risk)" />
          <text x="195" y="330" textAnchor="start" fontSize="9" fontFamily="pplxSansMono, monospace" fill="#d4d6dc">executeOrder</text>

          {/* Vault -> Aave (Disabled) */}
          <path d="M 332 282 L 332 496 L 845 496 L 845 433" stroke="#a8abb2" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="4 4" fill="none" markerEnd="url(#arr-debt)" />
          <text x="610" y="514" textAnchor="middle" fontSize="9.5" fontFamily="pplxSansMono, monospace" fill="var(--text-tertiary)">Aave V4 Rebalancing (Disabled in V1)</text>
        </svg>
      </div>
    </div>
  );
}
