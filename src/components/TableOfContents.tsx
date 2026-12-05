"use client";

import React from "react";
import type { HeadingItem } from "@/lib/mdx";

export function TableOfContents({ headings }: { headings: HeadingItem[] }) {
  if (!headings || headings.length === 0) return null;

  return (
    <aside className="hidden xl:block w-60 shrink-0">
      <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pr-2">
        <div
          className="text-xs font-semibold uppercase tracking-wider mb-3"
          style={{ color: "var(--text-tertiary)" }}
        >
          On this page
        </div>
        <nav className="space-y-1.5 border-l pl-3" style={{ borderColor: "var(--separator)" }}>
          {headings.map((h) => (
            <a
              key={h.id}
              href={`#${h.id}`}
              className={`block text-xs leading-5 transition-colors hover:text-[var(--text-primary)] ${
                h.level === 3 ? "pl-3" : ""
              }`}
              style={{ color: "var(--text-secondary)" }}
            >
              {h.text}
            </a>
          ))}
        </nav>
      </div>
    </aside>
  );
}
