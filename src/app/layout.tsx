import type { Metadata, Viewport } from "next";
import type { CSSProperties, ReactNode } from "react";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Providers } from "@/components/Providers";
import { site } from "@/data/site";
import "lenis/dist/lenis.css";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-lab-serif",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#241c18",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: "%s · Baodium",
  },
  description: site.description,
  applicationName: "Baodium",
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: {
    canonical: site.url,
  },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: "Baodium",
    title: site.title,
    description: site.description,
    locale: "en_US",
    images: [{ url: "/opengraph-image" }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: ["/twitter-image"],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} ${newsreader.variable} h-full antialiased`}
      style={
        {
          // Remap legacy CSS variables so existing classnames keep working
          // with only Geist, Geist Mono, and Newsreader loaded.
          "--font-lab-sans": "var(--font-geist)",
          "--font-lab-mono": "var(--font-geist-mono)",
          "--font-book": "var(--font-lab-serif)",
          "--font-instrument": "var(--font-lab-serif)",
        } as CSSProperties
      }
    >
      <body className="min-h-full bg-cream font-sans text-cream">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  );
}
