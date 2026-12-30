import type { MetadataRoute } from "next";
import { mainMenu } from "@/lib/navigation";
import { siteConfig } from "@/lib/site-config";

// Public pages only. /thank-you (noindex) and Testimonials stay out.
// Menu pages join automatically once their `ready` flag is on.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...mainMenu.filter((item) => item.ready).map((item) => item.href),
    "/book",
    "/banquet-hall-marketing-surrey",
    "/weekday-banquet-bookings",
    "/privacy-policy",
    "/terms-of-service",
  ];

  return [...new Set(paths)].map((path) => ({
    url: path === "/" ? siteConfig.url : `${siteConfig.url}${path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
