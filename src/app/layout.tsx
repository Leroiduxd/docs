import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { DocsShell } from "@/components/DocsShell";

export const metadata: Metadata = {
  metadataBase: new URL("https://docs.brokex.trade"),
  title: {
    default: "Brokex Documentation — Decentralized Margin Trading for Tokenized Equities on Base",
    template: "%s | Brokex Docs",
  },
  description:
    "Complete protocol documentation, user manual, smart contract architecture, financial research, and internal security reviews for Brokex V1 on Base.",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "Brokex Protocol Documentation",
    description:
      "Decentralized margin trading protocol for tokenized equities on Base Mainnet.",
    url: "https://docs.brokex.trade",
    siteName: "Brokex Docs",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Brokex Protocol Documentation",
    description:
      "Decentralized margin trading protocol for tokenized equities on Base Mainnet.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <DocsShell>{children}</DocsShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
