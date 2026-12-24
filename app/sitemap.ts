import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { indexablePages } from "@/lib/hospitality-content";

// /thank-you and /hospitality/testimonials are noindex, so they're left out.
export default function sitemap(): MetadataRoute.Sitemap {
  const existing: MetadataRoute.Sitemap = [
    { url: `${siteConfig.url}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${siteConfig.url}/book`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteConfig.url}/contact`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteConfig.url}/privacy-policy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${siteConfig.url}/terms-of-service`, changeFrequency: "yearly", priority: 0.3 },
  ];

  const hospitality: MetadataRoute.Sitemap = indexablePages.map((page) => ({
    url: `${siteConfig.url}${page.path}`,
    changeFrequency: "monthly",
    priority: page.path === "/hospitality" ? 0.9 : 0.8,
  }));

  return [...existing, ...hospitality];
}
