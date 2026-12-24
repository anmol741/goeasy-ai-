import type { Metadata } from "next";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";
import type { HospitalityPage } from "@/lib/hospitality-content";

/** Title, description, canonical and Open Graph for a hospitality page. */
export function hospitalityMetadata(
  page: HospitalityPage,
  { noindex = false }: { noindex?: boolean } = {}
): Metadata {
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: page.path },
    openGraph: {
      title: page.title,
      description: page.description,
      url: page.path,
      siteName: siteConfig.name,
      locale: "en_CA",
      type: "website",
    },
    twitter: { card: "summary_large_image" },
    ...(noindex && { robots: { index: false, follow: true } }),
  };
}

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

/** 1200×630 Open Graph image in the site colours, generated at build time. */
export function renderOgImage(page: HospitalityPage) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "#0a1c3f",
          color: "#f7f4ec",
          borderLeft: "16px solid #c9a84c",
        }}
      >
        <div style={{ display: "flex", fontSize: 40, fontWeight: 700, color: "#c9a84c" }}>
          GoEasyAI
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 30, color: "#e0c069" }}>
            Restaurants &amp; Banquet Halls · Surrey, BC
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 20,
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.1,
            }}
          >
            {page.h1}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 28, opacity: 0.75 }}>goeasyai.ca</div>
      </div>
    ),
    ogSize
  );
}
