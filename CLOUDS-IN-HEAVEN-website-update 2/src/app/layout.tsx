import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteProvider } from "@/components/site-provider";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { brand } from "@/lib/content";
import { AnalyticsTracker } from "@/components/analytics-tracker";
import { PianoMusicControl } from "@/components/piano-music-control";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: brand.name, template: `%s — ${brand.name}` },
  description: "CLOUDS IN HEAVEN is an independent fragrance project in development in 2027, exploring nature, materials and the quiet language of memory.",
  applicationName: brand.name,
  openGraph: {
    type: "website",
    siteName: brand.name,
    title: `${brand.name} — Fragrance Study`,
    description: "Discover three fragrance studies currently in development.",
    images: [{ url: "/images/lumea-stone-still-life.webp", width: 1648, height: 928, alt: "A quiet perfume still life with white blossoms and warm stone" }],
  },
  twitter: { card: "summary_large_image", title: `${brand.name} — Fragrance Study`, images: ["/images/lumea-stone-still-life.webp"] },
  robots: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true" ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#efede5", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="vi"><body><a className="skip-link" href="#main-content">Skip to content</a><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Brand", name: brand.name, description: brand.introduction.en, url: siteUrl }) }} /><SiteProvider><AnalyticsTracker /><SiteHeader /><main id="main-content">{children}</main><SiteFooter /><PianoMusicControl /></SiteProvider></body></html>;
}
