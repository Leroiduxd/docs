import React from "react";

export function KeeperInfrastructureDiagram() {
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
          Backend Indexer & Keeper Execution Pipeline (DIRECT & PAYMASTER Modes)
        </span>
        <span className="text-[10.5px] font-mono-num" style={{ color: "var(--text-tertiary)" }}>
          Fastify · SQLite WAL · viem · permissionless
        </span>
      </div>

      <div className="p-4 chart-dot-bg overflow-x-auto">
        <svg viewBox="0 0 880 230" className="w-full h-auto" role="img" aria-label="Keeper Infrastructure">
          <g transform="translate(15, 25)">
            <rect width="205" height="78" rx="10" fill="var(--surface-2)" stroke="#ffffff" strokeOpacity="0.45" />
            <text x="14" y="25" fontSize="12" fontWeight="600" fill="var(--text-primary)">BlockchainIndexer</text>
            <text x="14" y="44" fontSize="10" fill="var(--text-secondary)">WS watchBlock + 3s HTTP poll</text>
            <text x="14" y="63" fontSize="9.5" fontFamily="pplxSansMono, monospace" fill="#ffffff">32-block reorg rollback</text>
          </g>

          <g transform="translate(15, 128)">
            <rect width="205" height="78" rx="10" fill="var(--surface-2)" stroke="var(--separator-strong)" />
            <text x="14" y="25" fontSize="12" fontWeight="600" fill="var(--text-primary)">SQLite (WAL Mode)</text>
            <text x="14" y="44" fontSize="10" fill="var(--text-secondary)">acquireKeeperTxLock()</text>
            <text x="14" y="63" fontSize="9.5" fontFamily="pplxSansMono, monospace" fill="var(--text-tertiary)">Idempotent tx & state cache</text>
          </g>

          <g transform="translate(285, 25)">
            <rect width="250" height="181" rx="10" fill="var(--surface-2)" stroke="var(--separator-strong)" />
            <text x="16" y="26" fontSize="12.5" fontWeight="600" fill="var(--text-primary)">3 Automated Workers</text>
            <text x="16" y="54" fontSize="10.5" fill="var(--text-secondary)">• OrderExecutorWorker</text>
            <text x="16" y="76" fontSize="10.5" fill="var(--text-secondary)">• LongLiquidationWorker</text>
            <text x="16" y="98" fontSize="10.5" fill="var(--text-secondary)">• FifoKeeperWorker (batch 25)</text>
            <line x1="16" y1="118" x2="234" y2="118" stroke="var(--separator)" />
            <text x="16" y="138" fontSize="9.5" fontFamily="pplxSansMono, monospace" fill="#a8abb2">Allowlist (3 selectors only):</text>
            <text x="16" y="155" fontSize="9.5" fontFamily="pplxSansMono, monospace" fill="var(--text-tertiary)">executeOrder · liquidateLong</text>
            <text x="16" y="170" fontSize="9.5" fontFamily="pplxSansMono, monospace" fill="var(--text-tertiary)">processWithdrawals</text>
          </g>

          <g transform="translate(600, 25)">
            <rect width="265" height="80" rx="10" fill="var(--surface-2)" stroke="#e8e8e6" strokeOpacity="0.45" />
            <text x="14" y="25" fontSize="12" fontWeight="600" fill="var(--text-primary)">DIRECT Mode (EOA)</text>
            <text x="14" y="45" fontSize="10" fill="var(--text-secondary)">Serialized nonces + simulateContract</text>
            <text x="14" y="64" fontSize="9.5" fontFamily="pplxSansMono, monospace" fill="#e8e8e6">Base L1 + L2 gas budget guard</text>
          </g>

          <g transform="translate(600, 126)">
            <rect width="265" height="80" rx="10" fill="var(--surface-2)" stroke="#c8cad0" strokeOpacity="0.45" />
            <text x="14" y="25" fontSize="12" fontWeight="600" fill="var(--text-primary)">PAYMASTER Mode (ERC-4337)</text>
            <text x="14" y="45" fontSize="10" fill="var(--text-secondary)">Coinbase Smart Account v1.1</text>
            <text x="14" y="64" fontSize="9.5" fontFamily="pplxSansMono, monospace" fill="#c8cad0">CDP Paymaster & Bundler UserOps</text>
          </g>

          <path d="M 220 64 L 285 64" stroke="#ffffff" strokeWidth="1.5" />
          <path d="M 220 167 L 285 167" stroke="var(--separator-strong)" strokeWidth="1.5" />
          <path d="M 535 75 L 600 65" stroke="#e8e8e6" strokeWidth="1.5" />
          <path d="M 535 155 L 600 166" stroke="#c8cad0" strokeWidth="1.5" />
        </svg>
      </div>
    </div>
  );
}
