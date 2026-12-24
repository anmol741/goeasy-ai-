import { renderOgImage } from "@/lib/hospitality-meta";
import { weekdayPage } from "@/lib/hospitality-content";

export const alt = "GoEasyAI: fill more weekday dates at your banquet hall";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage(weekdayPage);
}
