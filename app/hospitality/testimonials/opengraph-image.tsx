import { renderOgImage } from "@/lib/hospitality-meta";
import { testimonialsPage } from "@/lib/hospitality-content";

export const alt = "GoEasyAI: restaurant and banquet hall client stories";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage(testimonialsPage);
}
