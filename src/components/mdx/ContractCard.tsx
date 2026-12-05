"use client";

import React, { useState } from "react";
import { Copy, Check, ExternalLink } from "lucide-react";

export function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      onClick={handleCopy}
      className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border text-[11px] font-mono-num transition-colors hover:bg-[var(--surface-2)] cursor-pointer"
      style={{
        borderColor: "var(--separator)",
        color: copied ? "var(--positive)" : "var(--text-secondary)",
      }}
      title="Copy to clipboard"
    >
      {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
      <span>{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}

export function ContractCard({
  name,
  address,
  txHash,
  block,
  responsibilities,
  sourcePath,
  status = "Live",
}: {
  name: string;
  address: string;
  txHash?: string;
  block?: string;
  responsibilities: string;
  sourcePath?: string;
  status?: "Live" | "Deployed (Disabled)";
}) {
  return (
    <div
      className="my-4 rounded-xl border p-4"
      style={{
        backgroundColor: "var(--surface-1)",
        borderColor: "var(--separator)",
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-2">
          <span className="font-medium text-[14px]" style={{ color: "var(--text-primary)" }}>
            {name}
          </span>
          <span
            className="text-[10.5px] font-mono-num px-1.5 py-0.5 rounded"
            style={{
              backgroundColor: status === "Live" ? "var(--positive-bg)" : "var(--warning-bg)",
              color: status === "Live" ? "var(--positive)" : "var(--warning)",
            }}
          >
            {status}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <CopyButton text={address} />
          <a
            href={`https://basescan.org/address/${address}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border text-[11px] font-mono-num transition-colors hover:bg-[var(--surface-2)]"
            style={{ borderColor: "var(--separator)", color: "var(--text-secondary)" }}
          >
            <span>BaseScan</span>
            <ExternalLink className="w-3 h-3 opacity-60" />
          </a>
        </div>
      </div>

      <div
        className="font-mono-num text-[12px] break-all mb-2.5 px-3 py-2 rounded-lg border"
        style={{
          backgroundColor: "var(--bg-canvas)",
          borderColor: "var(--separator)",
          color: "var(--text-primary)",
        }}
      >
        {address}
      </div>

      <p className="text-[13px] mb-2 leading-relaxed" style={{ color: "var(--text-secondary)" }}>
        {responsibilities}
      </p>

      {(txHash || block || sourcePath) && (
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11.5px] font-mono-num" style={{ color: "var(--text-tertiary)" }}>
          {block && <span>Block #{block}</span>}
          {sourcePath && <span>{sourcePath}</span>}
          {txHash && (
            <a
              href={`https://basescan.org/tx/${txHash}`}
              target="_blank"
              rel="noreferrer"
              className="hover:underline"
              style={{ color: "var(--accent)" }}
            >
              Deploy Tx ↗
            </a>
          )}
        </div>
      )}
    </div>
  );
}
