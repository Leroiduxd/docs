"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search,
  Sun,
  Moon,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  ArrowUpRight,
  CandlestickChart,
  Landmark,
  BookOpen,
  BarChart3,
  ShieldCheck,
  Code2,
} from "lucide-react";
import { DOCS_NAVIGATION } from "@/lib/navigation";
import { useTheme } from "./ThemeProvider";
import { SearchModal } from "./SearchModal";

const RAIL_LINKS = [
  { label: "Home", href: "/", Icon: BookOpen },
  { label: "User Guide", href: "/user-guide/getting-started", Icon: CandlestickChart },
  { label: "Vault & Mechanics", href: "/mechanics/vault-accounting-and-nav", Icon: Landmark },
  { label: "Financial Research", href: "/research/overview", Icon: BarChart3 },
  { label: "Security", href: "/security/overview", Icon: ShieldCheck },
  { label: "Developers", href: "/developers/contract-addresses", Icon: Code2 },
];

export function DocsShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const toggleSection = (title: string) => {
    setCollapsedSections((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  const renderSidebarContent = () => (
    <nav className="space-y-4 py-4 px-3">
      {DOCS_NAVIGATION.map((section) => {
        const isCollapsed = !!collapsedSections[section.title];
        return (
          <div key={section.title}>
            <button
              onClick={() => toggleSection(section.title)}
              className="w-full flex items-center justify-between px-2 py-1 text-[10.5px] font-medium tracking-[0.08em] uppercase transition-colors hover:text-[var(--text-primary)] cursor-pointer"
              style={{ color: "var(--text-tertiary)" }}
            >
              <span>{section.title}</span>
              {isCollapsed ? (
                <ChevronRight className="w-3 h-3 opacity-60" />
              ) : (
                <ChevronDown className="w-3 h-3 opacity-60" />
              )}
            </button>

            {!isCollapsed && (
              <ul className="mt-1 space-y-0.5">
                {section.items.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileNavOpen(false)}
                        className={`flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-[12.5px] transition-colors ${
                          active
                            ? "font-medium bg-[var(--surface-2)] text-[var(--text-primary)]"
                            : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-1)]"
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          {active && (
                            <span
                              className="w-1 h-3.5 rounded-full shrink-0"
                              style={{ backgroundColor: "var(--accent)" }}
                            />
                          )}
                          <span className="truncate">{item.title}</span>
                        </span>
                        {item.badge && (
                          <span
                            className="text-[9.5px] font-mono-num px-1.5 py-0.5 rounded shrink-0"
                            style={{
                              backgroundColor: "var(--warning-bg)",
                              color: "var(--warning)",
                            }}
                          >
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: "var(--bg-page)" }}>
      {/* Far-left 56px Terminal Rail (matching brokex-live Sidebar) */}
      <aside
        className="hidden md:flex flex-col items-center justify-between w-[56px] shrink-0 border-r h-screen sticky top-0 py-3 select-none z-40"
        style={{ borderColor: "var(--separator)", backgroundColor: "var(--bg-page)" }}
      >
        <div className="flex flex-col items-center w-full gap-4">
          <Link
            href="/"
            title="Brokex Docs"
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors hover:bg-[var(--surface-2)]"
            style={{ color: "var(--text-primary)" }}
          >
            <svg viewBox="96 96 320 320" className="w-[21px] h-[21px]" fill="none">
              <path d="M256 96L128 222V336L184 270L256 96Z" fill="currentColor" />
              <path d="M252 162L208 256L252 350V162Z" fill="currentColor" />
              <path d="M260 162V350L304 256L260 162Z" fill="currentColor" />
              <path d="M256 416L384 290V176L328 242L256 416Z" fill="currentColor" />
            </svg>
          </Link>

          <nav className="flex flex-col items-center gap-1.5 w-full px-1.5">
            {RAIL_LINKS.map(({ label, href, Icon }) => {
              const active =
                href === "/" ? pathname === "/" : pathname.startsWith("/" + href.split("/")[1]);
              return (
                <Link
                  key={label}
                  href={href}
                  title={label}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                    active
                      ? "bg-[var(--surface-2)] text-[var(--text-primary)]"
                      : "text-[var(--text-tertiary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-1)]"
                  }`}
                >
                  <Icon className="w-[16px] h-[16px] stroke-[1.75]" />
                </Link>
              );
            })}
          </nav>
        </div>

        <button
          onClick={toggleTheme}
          title="Toggle theme"
          className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors hover:bg-[var(--surface-2)] cursor-pointer"
          style={{ color: "var(--text-tertiary)" }}
        >
          {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </aside>

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Sticky 48px TerminalHeader (matching brokex-live) */}
        <header
          className="sticky top-0 z-30 h-[48px] border-b backdrop-blur-md"
          style={{
            backgroundColor: theme === "dark" ? "rgba(21,23,27,0.92)" : "rgba(247,247,245,0.92)",
            borderColor: "var(--separator)",
          }}
        >
          <div className="max-w-[1380px] mx-auto h-full px-4 lg:px-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                onClick={() => setMobileNavOpen((prev) => !prev)}
                className="lg:hidden p-1.5 rounded-lg border"
                style={{ borderColor: "var(--separator)", color: "var(--text-primary)" }}
                aria-label="Toggle navigation"
              >
                {mobileNavOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>

              <Link href="/" className="flex items-center gap-1.5 sm:gap-2 text-[12.5px] min-w-0">
                <span className="hidden sm:inline" style={{ color: "var(--text-secondary)" }}>Brokex</span>
                <ChevronRight className="hidden sm:inline w-3.5 h-3.5 opacity-30" />
                <span className="font-medium truncate" style={{ color: "var(--text-primary)" }}>
                  <span className="sm:hidden">Brokex Docs</span>
                  <span className="hidden sm:inline">Documentation</span>
                </span>
                <span
                  className="hidden sm:inline-block text-[10px] font-mono-num px-1.5 py-0.5 rounded shrink-0"
                  style={{
                    backgroundColor: "var(--positive-bg)",
                    color: "var(--positive)",
                  }}
                >
                  Base 8453
                </span>
              </Link>

              <button
                onClick={() => setSearchOpen(true)}
                className="hidden sm:flex items-center justify-between w-64 md:w-80 h-[32px] px-3 ml-2 rounded-lg border text-[12.5px] transition-colors hover:border-[var(--separator-strong)] cursor-pointer"
                style={{
                  backgroundColor: "var(--surface-1)",
                  borderColor: "var(--separator)",
                  color: "var(--text-tertiary)",
                }}
              >
                <span className="flex items-center gap-2">
                  <Search className="w-3.5 h-3.5 opacity-60" />
                  <span>Search contracts, formulas, research...</span>
                </span>
                <kbd
                  className="px-1.5 py-0.5 rounded text-[10px] font-mono-num"
                  style={{ backgroundColor: "var(--surface-2)", color: "var(--text-secondary)" }}
                >
                  ⌘K
                </kbd>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setSearchOpen(true)}
                className="sm:hidden p-1.5 rounded-lg border"
                style={{ borderColor: "var(--separator)", color: "var(--text-secondary)" }}
                aria-label="Search"
              >
                <Search className="w-4 h-4" />
              </button>

              <a
                href="https://basescan.org/address/0x9fF053AD0A45AD2E237bc7E203eaa272D231F298"
                target="_blank"
                rel="noreferrer"
                className="hidden md:inline-flex items-center gap-1 h-[30px] px-2.5 rounded-lg text-[12px] transition-colors hover:bg-[var(--surface-1)]"
                style={{ color: "var(--text-secondary)" }}
              >
                <span>BaseScan</span>
                <ExternalLink className="w-3 h-3 opacity-60" />
              </a>

              <button
                onClick={toggleTheme}
                className="md:hidden p-1.5 rounded-lg border"
                style={{ borderColor: "var(--separator)", color: "var(--text-secondary)" }}
                aria-label="Toggle theme"
              >
                {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <a
                href="https://app.brokex.trade"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 h-[30px] px-2.5 sm:px-3 rounded-lg text-[12px] font-medium whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: "var(--text-primary)",
                  color: "var(--bg-page)",
                }}
              >
                <span>Launch App</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </div>
        </header>

        {/* Mobile Drawer */}
        {mobileNavOpen && (
          <div
            className="fixed inset-0 top-[48px] z-30 lg:hidden overflow-y-auto border-r"
            style={{ backgroundColor: "var(--bg-page)", borderColor: "var(--separator)" }}
          >
            {renderSidebarContent()}
          </div>
        )}

        {/* Workspace Grid */}
        <div className="max-w-[1380px] w-full mx-auto flex-1 flex">
          <aside
            className="hidden lg:block w-[248px] min-w-[248px] max-w-[248px] shrink-0 border-r"
            style={{ borderColor: "var(--separator)" }}
          >
            <div
              className="sticky top-[48px] h-[calc(100vh-48px)] overflow-y-auto"
              style={{ scrollbarGutter: "stable" }}
            >
              {renderSidebarContent()}
            </div>
          </aside>

          <main className="flex-1 min-w-0 px-5 sm:px-8 lg:px-10 py-8">{children}</main>
        </div>
      </div>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
