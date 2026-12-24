import { renderOgImage } from "@/lib/hospitality-meta";
import { banquetPage } from "@/lib/hospitality-content";

export const alt = "GoEasyAI: banquet hall marketing in Surrey, BC";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage(banquetPage);
}
