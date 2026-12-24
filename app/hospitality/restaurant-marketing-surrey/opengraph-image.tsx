import { renderOgImage } from "@/lib/hospitality-meta";
import { restaurantPage } from "@/lib/hospitality-content";

export const alt = "GoEasyAI: restaurant marketing in Surrey, BC";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage(restaurantPage);
}
