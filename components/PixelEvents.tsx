"use client";

import { useEffect } from "react";
import { BOOKING_PATH, trackPixel, trackPixelCustom } from "@/lib/site-config";

// Site-wide pixel listeners. One delegated click handler covers every tel:,
// WhatsApp and booking link, including ones rendered by server components.
// Events carry only the link type — never personal data.
export default function PixelEvents() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const target = e.target as Element | null;
      if (target?.closest?.('a[href^="tel:"]')) {
        trackPixel("Contact", { content_name: "Phone" });
      } else if (target?.closest?.('a[href^="https://wa.me/"]')) {
        trackPixel("Contact", { content_name: "WhatsApp" });
      } else if (target?.closest?.(`a[href="${BOOKING_PATH}"]`)) {
        trackPixelCustom("BookingClick", { content_name: "Strategy call" });
      } else if (target?.closest?.('a[href^="https://cal.com/"]')) {
        trackPixelCustom("BookingClick", { content_name: "Phone call" });
      }
    }
    document.addEventListener("click", onClick, { capture: true });
    return () =>
      document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
