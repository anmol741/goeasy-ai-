import { renderOgImage } from "@/lib/hospitality-meta";
import { hubPage } from "@/lib/hospitality-content";

export const alt = "GoEasyAI: marketing and AI for restaurants and banquet halls in Surrey, BC";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage(hubPage);
}
