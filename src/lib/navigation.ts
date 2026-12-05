export interface NavItem {
  title: string;
  href: string;
  badge?: string;
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

export const DOCS_NAVIGATION: NavSection[] = [
  {
    title: "OVERVIEW",
    items: [
      { title: "Introduction to Brokex", href: "/overview/introduction" },
      { title: "Why Brokex?", href: "/overview/why-brokex" },
      { title: "Protocol Overview", href: "/overview/protocol-overview" },
      { title: "Supported Markets", href: "/overview/supported-markets" },
      { title: "Current Deployment Status", href: "/overview/deployment-status" },
    ],
  },
  {
    title: "USER GUIDE",
    items: [
      { title: "Getting Started", href: "/user-guide/getting-started" },
      { title: "Connecting Your Wallet", href: "/user-guide/connecting-wallet" },
      { title: "Opening a LONG Position", href: "/user-guide/opening-long" },
      { title: "Opening a SHORT Position", href: "/user-guide/opening-short", badge: "Disabled" },
      { title: "Managing Positions", href: "/user-guide/managing-positions" },
      { title: "Adding Margin", href: "/user-guide/adding-margin" },
      { title: "Closing Positions", href: "/user-guide/closing-positions" },
      { title: "Market and Limit Orders", href: "/user-guide/market-and-limit-orders" },
      { title: "Stop Loss and Take Profit", href: "/user-guide/stop-loss-and-take-profit" },
      { title: "Slippage Settings", href: "/user-guide/slippage-settings" },
      { title: "Understanding Liquidation", href: "/user-guide/understanding-liquidation" },
      { title: "Providing Liquidity", href: "/user-guide/providing-liquidity" },
      { title: "Withdrawing Liquidity", href: "/user-guide/withdrawing-liquidity" },
      { title: "Understanding the Withdrawal Queue", href: "/user-guide/withdrawal-queue" },
      { title: "Frequently Asked Questions", href: "/user-guide/faq" },
    ],
  },
  {
    title: "PROTOCOL ARCHITECTURE",
    items: [
      { title: "System Architecture", href: "/architecture/system-architecture" },
      { title: "Smart Contract Overview", href: "/architecture/smart-contract-overview" },
      { title: "BrokexRegistry", href: "/architecture/brokex-registry" },
      { title: "BrokexRouter", href: "/architecture/brokex-router" },
      { title: "BrokexVault", href: "/architecture/brokex-vault" },
      { title: "LongManager", href: "/architecture/long-manager" },
      { title: "ShortManager", href: "/architecture/short-manager", badge: "Disabled" },
      { title: "External Integrations", href: "/architecture/external-integrations" },
      { title: "Permissions and Access Control", href: "/architecture/permissions-and-access-control" },
    ],
  },
  {
    title: "PROTOCOL MECHANICS",
    items: [
      { title: "LONG Trading", href: "/mechanics/long-trading" },
      { title: "SHORT Trading", href: "/mechanics/short-trading", badge: "Disabled" },
      { title: "Capital Allocation", href: "/mechanics/capital-allocation" },
      { title: "Vault Accounting and NAV", href: "/mechanics/vault-accounting-and-nav" },
      { title: "LP Token Mechanics", href: "/mechanics/lp-token-mechanics" },
      { title: "Interest Rate Model", href: "/mechanics/interest-rate-model" },
      { title: "Trading Fees and Revenue Distribution", href: "/mechanics/trading-fees-and-revenue" },
      { title: "Liquidity Availability", href: "/mechanics/liquidity-availability" },
      { title: "Liquidation Engine", href: "/mechanics/liquidation-engine" },
      { title: "Oracle Architecture", href: "/mechanics/oracle-architecture" },
      { title: "Order Execution", href: "/mechanics/order-execution" },
      { title: "Withdrawal Queue", href: "/mechanics/withdrawal-queue" },
      { title: "Aave Integration", href: "/mechanics/aave-integration", badge: "Disabled" },
      { title: "Protocol Solvency", href: "/mechanics/protocol-solvency" },
    ],
  },
  {
    title: "FINANCIAL RESEARCH",
    items: [
      { title: "Research Overview", href: "/research/overview" },
      { title: "Tokenized Equity Price Integrity", href: "/research/price-integrity" },
      { title: "Nasdaq vs Aerodrome", href: "/research/nasdaq-vs-aerodrome" },
      { title: "Chainlink vs Aerodrome", href: "/research/chainlink-vs-aerodrome" },
      { title: "Price Deviation Analysis", href: "/research/price-deviation-analysis" },
      { title: "Market Hours and Off-Hours Behavior", href: "/research/market-hours-behavior" },
      { title: "Oracle Reliability", href: "/research/oracle-reliability" },
      { title: "Liquidity and Execution Analysis", href: "/research/liquidity-and-execution" },
      { title: "Financial Risk Assessment", href: "/research/financial-risk-assessment" },
      { title: "Methodology and Reproducibility", href: "/research/methodology-and-reproducibility" },
    ],
  },
  {
    title: "ACCOUNTING VALIDATION",
    items: [
      { title: "Accounting Validation Overview", href: "/accounting/overview" },
      { title: "Solvency and Stress Tests", href: "/accounting/solvency-and-stress-tests" },
      { title: "Balance Sheet Walkthroughs", href: "/accounting/balance-sheet-walkthroughs" },
    ],
  },
  {
    title: "SECURITY & REVIEWS",
    items: [
      { title: "Security Overview", href: "/security/overview" },
      { title: "Internal Security Review", href: "/security/internal-security-review" },
      { title: "Vulnerability Register", href: "/security/vulnerability-register" },
      { title: "Smart Contract Testing", href: "/security/smart-contract-testing" },
      { title: "Accounting Invariants", href: "/security/accounting-invariants" },
      { title: "Stress Testing", href: "/security/stress-testing" },
      { title: "Oracle Security", href: "/security/oracle-security" },
      { title: "Access Control", href: "/security/access-control" },
      { title: "Known Limitations", href: "/security/known-limitations" },
      { title: "External Audit Status", href: "/security/external-audit-status" },
    ],
  },
  {
    title: "DEVELOPERS",
    items: [
      { title: "Base Mainnet Deployment", href: "/developers/base-mainnet-deployment" },
      { title: "Contract Addresses", href: "/developers/contract-addresses" },
      { title: "Contract ABIs", href: "/developers/contract-abis" },
      { title: "Smart Contract Integration", href: "/developers/smart-contract-integration" },
      { title: "REST API Reference", href: "/developers/rest-api-reference" },
      { title: "WebSocket API", href: "/developers/websocket-api" },
      { title: "Backend Architecture", href: "/developers/backend-architecture" },
      { title: "Blockchain Indexer", href: "/developers/blockchain-indexer" },
      { title: "Keeper Infrastructure", href: "/developers/keeper-infrastructure" },
      { title: "Protocol Configuration", href: "/developers/protocol-configuration" },
      { title: "GitHub Repositories", href: "/developers/github-repositories" },
    ],
  },
];

export const ALL_DOC_PAGES = DOCS_NAVIGATION.flatMap((section) =>
  section.items.map((item) => ({
    ...item,
    section: section.title,
  }))
);

export function getPrevNextPages(href: string) {
  const index = ALL_DOC_PAGES.findIndex((p) => p.href === href);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? ALL_DOC_PAGES[index - 1] : null,
    next: index < ALL_DOC_PAGES.length - 1 ? ALL_DOC_PAGES[index + 1] : null,
  };
}

export function getPageMeta(href: string) {
  return ALL_DOC_PAGES.find((p) => p.href === href) ?? null;
}
