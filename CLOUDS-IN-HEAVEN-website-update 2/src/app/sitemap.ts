import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return ["", "/fragrances", "/fragrances/veil-of-winter-blossom", "/fragrances/quiet-masculinity", "/fragrances/osmanthus-skin", "/compare", "/research", "/evaluate", "/about", "/faq"].map((path) => ({ url: `${base}${path}`, lastModified: new Date(), changeFrequency: "monthly", priority: path === "" ? 1 : .6 }));
}
