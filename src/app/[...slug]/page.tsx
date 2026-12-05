import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import rehypeSlug from "rehype-slug";
import rehypePrettyCode from "rehype-pretty-code";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getAllDocSlugs, getDocBySlug } from "@/lib/mdx";
import { getPageMeta, getPrevNextPages } from "@/lib/navigation";
import { TableOfContents } from "@/components/TableOfContents";
import { Callout } from "@/components/mdx/Callout";
import { ContractCard, CopyButton } from "@/components/mdx/ContractCard";
import { ProtocolArchitectureDiagram } from "@/components/diagrams/ProtocolArchitectureDiagram";
import { LongLifecycleDiagram } from "@/components/diagrams/LongLifecycleDiagram";
import { ShortLifecycleDiagram } from "@/components/diagrams/ShortLifecycleDiagram";
import { VaultCapitalFlowsDiagram } from "@/components/diagrams/VaultCapitalFlowsDiagram";
import { RevenueDistributionDiagram } from "@/components/diagrams/RevenueDistributionDiagram";
import { LiquidationLifecycleDiagram } from "@/components/diagrams/LiquidationLifecycleDiagram";
import { OracleArchitectureDiagram } from "@/components/diagrams/OracleArchitectureDiagram";
import { FifoQueueDiagram } from "@/components/diagrams/FifoQueueDiagram";
import { InterestRateCurveDiagram } from "@/components/diagrams/InterestRateCurveDiagram";
import { KeeperInfrastructureDiagram } from "@/components/diagrams/KeeperInfrastructureDiagram";
import {
  PriceOverlayChart,
  SpreadPercentileChart,
  SessionComparisonChart,
  ChainlinkLagChart,
} from "@/components/charts/ResearchCharts";

const MDX_COMPONENTS = {
  table: (props: React.TableHTMLAttributes<HTMLTableElement>) => (
    <div
      className="my-5 w-full overflow-x-auto rounded-xl border"
      style={{ borderColor: "var(--separator)", backgroundColor: "var(--surface-1)" }}
    >
      <table {...props} />
    </div>
  ),
  Callout,
  ContractCard,
  CopyButton,
  ProtocolArchitectureDiagram,
  LongLifecycleDiagram,
  ShortLifecycleDiagram,
  VaultCapitalFlowsDiagram,
  RevenueDistributionDiagram,
  LiquidationLifecycleDiagram,
  OracleArchitectureDiagram,
  FifoQueueDiagram,
  InterestRateCurveDiagram,
  KeeperInfrastructureDiagram,
  PriceOverlayChart,
  SpreadPercentileChart,
  SessionComparisonChart,
  ChainlinkLagChart,
};

export async function generateStaticParams() {
  return getAllDocSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const doc = getDocBySlug(slug);
  if (!doc) return { title: "Not Found" };
  return {
    title: doc.title,
    description: doc.description || `${doc.title} — Brokex Protocol Documentation`,
  };
}

export default async function DocPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const doc = getDocBySlug(slug);
  if (!doc) notFound();

  const href = `/${slug.join("/")}`;
  const meta = getPageMeta(href);
  const { prev, next } = getPrevNextPages(href);

  return (
    <div className="flex gap-10 max-w-5xl mx-auto">
      <article className="flex-1 min-w-0">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-xs mb-4" style={{ color: "var(--text-tertiary)" }}>
          <Link href="/" className="hover:text-[var(--text-primary)]">
            Docs
          </Link>
          <span>/</span>
          {meta && (
            <>
              <span>{meta.section}</span>
              <span>/</span>
            </>
          )}
          <span style={{ color: "var(--text-secondary)" }}>{doc.title}</span>
        </div>

        {/* MDX Body */}
        <div className="docs-prose">
          <h1>{doc.title}</h1>
          {doc.description && (
            <p className="text-base" style={{ color: "var(--text-secondary)" }}>
              {doc.description}
            </p>
          )}
          <MDXRemote
            source={doc.content}
            components={MDX_COMPONENTS}
            options={{
              mdxOptions: {
                remarkPlugins: [remarkGfm, remarkMath],
                rehypePlugins: [
                  rehypeSlug,
                  rehypeKatex,
                  [rehypePrettyCode, { theme: "github-dark-default", keepBackground: false }],
                ],
              },
            }}
          />
        </div>

        {/* Prev / Next Navigation */}
        <div
          className="mt-12 pt-6 border-t grid grid-cols-1 sm:grid-cols-2 gap-4"
          style={{ borderColor: "var(--separator)" }}
        >
          {prev ? (
            <Link
              href={prev.href}
              className="rounded-xl border p-4 transition-colors hover:border-[var(--accent-border)]"
              style={{ backgroundColor: "var(--surface-1)", borderColor: "var(--separator-strong)" }}
            >
              <div className="flex items-center gap-1 text-xs mb-1" style={{ color: "var(--text-tertiary)" }}>
                <ChevronLeft className="w-3.5 h-3.5" />
                Previous
              </div>
              <div className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                {prev.title}
              </div>
            </Link>
          ) : (
            <div />
          )}

          {next && (
            <Link
              href={next.href}
              className="rounded-xl border p-4 text-right transition-colors hover:border-[var(--accent-border)]"
              style={{ backgroundColor: "var(--surface-1)", borderColor: "var(--separator-strong)" }}
            >
              <div className="flex items-center justify-end gap-1 text-xs mb-1" style={{ color: "var(--text-tertiary)" }}>
                Next
                <ChevronRight className="w-3.5 h-3.5" />
              </div>
              <div className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                {next.title}
              </div>
            </Link>
          )}
        </div>
      </article>

      <TableOfContents headings={doc.headings} />
    </div>
  );
}
