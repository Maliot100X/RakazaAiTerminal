import type { Metadata, Viewport } from "next";
import { Anybody, Dela_Gothic_One, Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { SITE_TAGLINE } from "@/lib/site";
import { PROD_URL } from "@/lib/share";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });
const anybody = Anybody({ variable: "--font-anybody", subsets: ["latin"], axes: ["wdth"], display: "swap" });
const instrument = Instrument_Serif({ variable: "--font-instrument", subsets: ["latin"], weight: "400", style: ["italic", "normal"], display: "swap" });
const dela = Dela_Gothic_One({ variable: "--font-dela", subsets: ["latin"], weight: "400", display: "swap" });

const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? (process.env.NODE_ENV === "development" ? "http://localhost:3200" : PROD_URL);

export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: { default: "Rakaza", template: "%s · Rakaza" },
  description: "Rakaza: an AI character on Solana that talks, keeps a daily diary and risk-checks pump.fun coins.",
  applicationName: "Rakaza",
  verification: { google: "ZwRZKOU5lRuAd2RGYFjWXI85feh9E7BNMTfkmIJrv08" },
  // Indexing: public pages are crawlable. Owner pages set their own noindex in (dash)/layout.tsx and robots.txt blocks them.
  openGraph: { type: "website", siteName: "Rakaza", title: "Rakaza", description: SITE_TAGLINE },
  twitter: { card: "summary_large_image", title: "Rakaza", description: SITE_TAGLINE },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#120828" },
    { media: "(prefers-color-scheme: light)", color: "#f8f5ff" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-skin="classic"
      className={`${geist.variable} ${geistMono.variable} ${anybody.variable} ${instrument.variable} ${dela.variable} dark h-full`}
      suppressHydrationWarning
    >
      <head>
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="/theme.js" />
      </head>
      <body className="min-h-dvh">
        <noscript>
          <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-53MLQDVD" height="0" width="0" style={{ display: "none", visibility: "hidden" }} />
        </noscript>
        {children}
        {/* Google Tag Manager / Analytics */}
        <Script id="gtm-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});`}
        </Script>
        <Script src="https://www.googletagmanager.com/gtm.js?id=GTM-53MLQDVD" strategy="afterInteractive" />
      </body>
    </html>
  );
}
