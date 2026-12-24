import { renderOgImage } from "@/lib/hospitality-meta";
import { directOrderingPage } from "@/lib/hospitality-content";

export const alt = "GoEasyAI: get more direct orders for your restaurant";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage(directOrderingPage);
}
