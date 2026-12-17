import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Pay-Mex-LATAM · PAY MEX LATAM Digital Infrastructure",
    template: "%s · Pay-Mex-LATAM",
  },
  description:
    "PAY MEX develops, constructs and operates digital infrastructure by integrating power, engineering, capital and intelligent operations. Strategic proposal with synthetic data.",
  applicationName: "Pay-Mex-LATAM",
};

export const viewport: Viewport = {
  themeColor: "#080a0f",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-panel focus:px-3 focus:py-2">
          Skip to content
        </a>
        <div className="border-b border-line bg-panel-2">
          <p className="mx-auto max-w-6xl px-5 py-2 text-[11px] leading-snug text-muted sm:px-8">
            <span className="font-mono text-warn">PROPOSAL · </span>
            No data center, land, permit, power contract, customer, fund or connected MW exists today. Figures are labeled
            FACT, HYPOTHESIS, SIMULATION, RISK or DEMO.{" "}
            <Link href="/investor-room#validate" className="text-silver underline-offset-2 hover:underline">
              What must be validated
            </Link>
          </p>
        </div>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
