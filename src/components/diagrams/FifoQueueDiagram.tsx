import React from "react";

export function FifoQueueDiagram() {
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
          Strict FIFO Withdrawal Queue (BrokexVault.processWithdrawals)
        </span>
        <span className="text-[10.5px] font-mono-num" style={{ color: "var(--text-tertiary)" }}>
          MAX_FIFO_BATCH = 50 · Ring-Fenced Reserves
        </span>
      </div>

      <div className="p-4 chart-dot-bg overflow-x-auto">
        <svg viewBox="0 0 900 165" className="w-full h-auto" role="img" aria-label="FIFO Withdrawal Queue">
          <g transform="translate(15, 28)">
            <rect width="195" height="100" rx="10" fill="var(--surface-2)" stroke="#e8e8e6" strokeOpacity="0.5" />
            <text x="14" y="24" fontSize="12" fontWeight="600" fill="var(--text-primary)">Head #0 · LP A</text>
            <text x="14" y="44" fontSize="10.5" fill="var(--text-secondary)">idle ≥ assetsOwed</text>
            <text x="14" y="63" fontSize="10" fontFamily="pplxSansMono, monospace" fill="#e8e8e6">100% Settled → Burned</text>
            <text x="14" y="82" fontSize="9.5" fontFamily="pplxSansMono, monospace" fill="var(--text-tertiary)">queueHead++</text>
          </g>

          <g transform="translate(238, 28)">
            <rect width="205" height="100" rx="10" fill="var(--surface-2)" stroke="#a8abb2" strokeOpacity="0.5" />
            <text x="14" y="24" fontSize="12" fontWeight="600" fill="var(--text-primary)">Head #1 · LP B</text>
            <text x="14" y="44" fontSize="10.5" fill="var(--text-secondary)">idle &lt; assetsOwed</text>
            <text x="14" y="63" fontSize="10" fontFamily="pplxSansMono, monospace" fill="#a8abb2">Partial Fill → Loop Breaks</text>
            <text x="14" y="82" fontSize="9.5" fontFamily="pplxSansMono, monospace" fill="var(--text-tertiary)">sharesRemaining decremented</text>
          </g>

          <g transform="translate(471, 28)">
            <rect width="195" height="100" rx="10" fill="var(--surface-2)" stroke="var(--separator-strong)" />
            <text x="14" y="24" fontSize="12" fontWeight="600" fill="var(--text-primary)">Queued #2 · LP C</text>
            <text x="14" y="44" fontSize="10.5" fill="var(--text-secondary)">Waits strictly behind #1</text>
            <text x="14" y="63" fontSize="10" fontFamily="pplxSansMono, monospace" fill="#d4d6dc">Instant withdraw() reverts</text>
            <text x="14" y="82" fontSize="9.5" fontFamily="pplxSansMono, monospace" fill="var(--text-tertiary)">QueueNotEmpty()</text>
          </g>

          <g transform="translate(694, 28)">
            <rect width="190" height="100" rx="10" fill="var(--surface-2)" stroke="#c8cad0" strokeOpacity="0.5" />
            <text x="14" y="24" fontSize="12" fontWeight="600" fill="var(--text-primary)">Blacklist Fallback</text>
            <text x="14" y="44" fontSize="10.5" fill="var(--text-secondary)">If USDC transfer() fails</text>
            <text x="14" y="63" fontSize="10" fontFamily="pplxSansMono, monospace" fill="#c8cad0">claimableUsdc[owner] += amt</text>
            <text x="14" y="82" fontSize="9.5" fontFamily="pplxSansMono, monospace" fill="var(--text-tertiary)">claimWithdrawal() pull</text>
          </g>
        </svg>
      </div>
    </div>
  );
}
