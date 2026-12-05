import Link from "next/link";
import {
  ArrowRight,
  TrendingUp,
  Landmark,
  Cpu,
  BarChart3,
  ShieldCheck,
} from "lucide-react";
import { ProtocolArchitectureDiagram } from "@/components/diagrams/ProtocolArchitectureDiagram";
import { VaultCapitalFlowsDiagram } from "@/components/diagrams/VaultCapitalFlowsDiagram";
import { PriceOverlayChart } from "@/components/charts/ResearchCharts";

const ENTRY_POINTS = [
  {
    title: "Start Trading",
    desc: "Open 1.0x–2.0x spot-backed LONG positions on NVDAc, add margin, and configure SL/TP orders.",
    href: "/user-guide/getting-started",
    Icon: TrendingUp,
  },
  {
    title: "Provide Liquidity",
    desc: "Deposit USDC into BrokexVault (brkUSDC) to earn 50% of swap fees and 100% of borrow interest.",
    href: "/user-guide/providing-liquidity",
    Icon: Landmark,
  },
  {
    title: "Protocol Architecture",
    desc: "Inspect the 5 core contracts, O(1) provision-free Vault NAV, Unified Mode A Oracles, and FIFO queue.",
    href: "/architecture/system-architecture",
    Icon: Cpu,
  },
  {
    title: "Financial Research",
    desc: "83-day hourly & 9-day 5m empirical study comparing Aerodrome CL, Chainlink, and Nasdaq/Yahoo.",
    href: "/research/overview",
    Icon: BarChart3,
  },
  {
    title: "Security & Reviews",
    desc: "Internal security reviews, BRX-01 vulnerability & fix, 202 Foundry tests/invariants, and audit status.",
    href: "/security/overview",
    Icon: ShieldCheck,
  },
];

export default function HomePage() {
  return (
    <div className="max-w-5xl mx-auto space-y-10">
      {/* Hero */}
      <section className="space-y-4 pt-1">
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono-num">
          <span
            className="px-2.5 py-1 rounded-md"
            style={{ backgroundColor: "var(--positive-bg)", color: "var(--positive)" }}
          >
            Base Mainnet (8453) · V1 LONG-ONLY Live
          </span>
          <span
            className="px-2.5 py-1 rounded-md"
            style={{ backgroundColor: "var(--warning-bg)", color: "var(--warning)" }}
          >
            Internal Security Review Only · Unaudited
          </span>
        </div>

        <h1
          className="text-3xl sm:text-[2.35rem] font-semibold tracking-tight leading-tight"
          style={{ color: "var(--text-primary)" }}
        >
          Spot-Backed Margin Trading for Tokenized Equities
        </h1>

        <p
          className="text-[15px] max-w-3xl leading-relaxed"
          style={{ color: "var(--text-secondary)" }}
        >
          Brokex is a decentralized margin protocol on Base. Every leveraged position is backed by{" "}
          <strong style={{ color: "var(--text-primary)" }}>real tokenized equity shares</strong>{" "}
          (<code className="font-mono-num text-[13px]">NVDAc</code>) purchased on Aerodrome Slipstream
          and held in on-chain custody by <code className="font-mono-num text-[13px]">LongManager</code>.
        </p>
      </section>

      {/* Metrics Strip (brokex-live style divided card) */}
      <section
        className="rounded-xl border grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x overflow-hidden"
        style={{
          backgroundColor: "var(--surface-1)",
          borderColor: "var(--separator)",
        }}
      >
        <div className="p-4" style={{ borderColor: "var(--separator)" }}>
          <div className="text-[11px] uppercase tracking-wider mb-1" style={{ color: "var(--text-tertiary)" }}>
            Base Mainnet
          </div>
          <div className="text-xl font-semibold font-mono-num" style={{ color: "var(--text-primary)" }}>
            5 Contracts
          </div>
          <div className="text-[11.5px] mt-0.5" style={{ color: "var(--text-secondary)" }}>
            Verified on BaseScan
          </div>
        </div>
        <div className="p-4" style={{ borderColor: "var(--separator)" }}>
          <div className="text-[11px] uppercase tracking-wider mb-1" style={{ color: "var(--text-tertiary)" }}>
            Foundry Suite
          </div>
          <div className="text-xl font-semibold font-mono-num" style={{ color: "var(--text-primary)" }}>
            202 Checks
          </div>
          <div className="text-[11.5px] mt-0.5" style={{ color: "var(--text-secondary)" }}>
            Unit, fuzz &amp; 10 invariants
          </div>
        </div>
        <div className="p-4" style={{ borderColor: "var(--separator)" }}>
          <div className="text-[11px] uppercase tracking-wider mb-1" style={{ color: "var(--text-tertiary)" }}>
            NVDAc 5m Median Spread
          </div>
          <div className="text-xl font-semibold font-mono-num" style={{ color: "var(--text-primary)" }}>
            0.0764%
          </div>
          <div className="text-[11.5px] mt-0.5" style={{ color: "var(--text-secondary)" }}>
            vs Yahoo Finance Live
          </div>
        </div>
        <div className="p-4" style={{ borderColor: "var(--separator)" }}>
          <div className="text-[11px] uppercase tracking-wider mb-1" style={{ color: "var(--text-tertiary)" }}>
            Live Leverage
          </div>
          <div className="text-xl font-semibold font-mono-num" style={{ color: "var(--text-primary)" }}>
            1.0x – 2.0x
          </div>
          <div className="text-[11.5px] mt-0.5" style={{ color: "var(--text-secondary)" }}>
            60% open / 80% liq LTV
          </div>
        </div>
      </section>

      {/* 5 Entry Points */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {ENTRY_POINTS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group rounded-xl border p-4.5 transition-colors hover:bg-[var(--surface-2)]"
            style={{
              backgroundColor: "var(--surface-1)",
              borderColor: "var(--separator)",
            }}
          >
            <div className="flex items-center justify-between mb-3">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: "var(--bg-canvas)", border: "1px solid var(--separator)" }}
              >
                <item.Icon className="w-4 h-4" style={{ color: "var(--text-primary)" }} />
              </div>
              <ArrowRight
                className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                style={{ color: "var(--text-tertiary)" }}
              />
            </div>
            <h2 className="text-[14.5px] font-medium mb-1" style={{ color: "var(--text-primary)" }}>
              {item.title}
            </h2>
            <p className="text-[12.5px] leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              {item.desc}
            </p>
          </Link>
        ))}
      </section>

      {/* Architecture & Liquidity Flows */}
      <section className="space-y-2">
        <h2 className="text-lg font-semibold" style={{ color: "var(--text-primary)" }}>
          Protocol Architecture &amp; Liquidity Flows
        </h2>
        <p className="text-[13.5px]" style={{ color: "var(--text-secondary)" }}>
          In V1 LONG-ONLY, <code className="font-mono-num text-[12px]">BrokexRouter</code>,{" "}
          <code className="font-mono-num text-[12px]">BrokexVault</code>,{" "}
          <code className="font-mono-num text-[12px]">LongManager</code>, and{" "}
          <code className="font-mono-num text-[12px]">BrokexRegistry</code> are live for{" "}
          <code className="font-mono-num text-[12px]">NVDAc</code>.{" "}
          <code className="font-mono-num text-[12px]">ShortManager</code> and Aave V4 are deployed/wired but disabled.
        </p>
        <ProtocolArchitectureDiagram />
        <VaultCapitalFlowsDiagram />
      </section>

      {/* Empirical Aerodrome vs Nasdaq Chart */}
      <section className="space-y-2">
        <h2 className="text-lg font-semibold" style={{ color: "var(--text-primary)" }}>
          Aerodrome CL vs. Nasdaq / Chainlink Price Integrity
        </h2>
        <p className="text-[13.5px]" style={{ color: "var(--text-secondary)" }}>
          Interactive empirical data from <code className="font-mono-num text-[12px]">aerodrome-chainlink-stocks-study/</code> comparing
          on-chain Aerodrome swap prices against TradFi reference prints and Chainlink feeds.
        </p>
        <PriceOverlayChart defaultAsset="NVDA" defaultMode="5m" />
      </section>
    </div>
  );
}
