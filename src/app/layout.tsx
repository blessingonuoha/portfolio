import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { Analytics } from "@vercel/analytics/next";

const satoshi = localFont({
  variable: "--font-satoshi",
  display: "swap",
  src: [
    { path: "../fonts/Satoshi-Light.ttf", weight: "300", style: "normal" },
    { path: "../fonts/Satoshi-Regular.ttf", weight: "400", style: "normal" },
    { path: "../fonts/Satoshi-Medium.ttf", weight: "500", style: "normal" },
    { path: "../fonts/Satoshi-Bold.ttf", weight: "700", style: "normal" },
    { path: "../fonts/Satoshi-Black.ttf", weight: "900", style: "normal" },
  ],
});

const siteUrl = "https://portfolio.blessingonuoha.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Blessing Onuoha — Product Engineer",
    template: "%s · Blessing Onuoha",
  },
  description:
    "Portfolio of Blessing Onuoha, a product engineer building fast, accessible production web apps — fintech, proptech, SaaS and Web3 — with React, Next.js, TypeScript and Node.js.",
  keywords: [
    "frontend engineer",
    "web3 engineer",
    "React",
    "Next.js",
    "Solidity",
    "smart contracts",
    "portfolio",
  ],
  openGraph: {
    title: "Blessing Onuoha — Product Engineer",
    description:
      "Building fast, accessible production web apps with React, Next.js, TypeScript and Solidity.",
    url: siteUrl,
    siteName: "Blessing Onuoha",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blessing Onuoha — Product Engineer",
    description: "Frontend & web3 engineer building fast, accessible web apps.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${satoshi.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#fbf1ea] text-ink">
        {/* Without JS the reveal overlays would never lift — show images plainly. */}
        <noscript>
          <style>{`.reveal-half-l,.reveal-half-r{display:none}.reveal-img{transform:none}`}</style>
        </noscript>
        <Navbar />
        <div className="page-wrapper flex flex-1 flex-col">
          {children}
          <Footer />
        </div>
        <Analytics />
      </body>
    </html>
  );
}
