import { CalendarDays, Phone } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { bookingLinkProps, phoneHref, whatsappLinkProps } from "@/lib/site-config";

const item =
  "flex flex-1 flex-col items-center justify-center gap-1 py-2 text-xs font-semibold";

// Mobile-only call/WhatsApp/book bar for the hospitality pages. It floats
// 76px up so Netlify's 64px "Powered by Netlify" badge (fixed bottom-right)
// never covers it. While it is on the page, the site-wide floating WhatsApp
// button is hidden on mobile (globals.css), since this bar already has one.
export default function StickyCtaBar() {
  return (
    <nav
      aria-label="Quick contact"
      className="hosp-sticky-bar fixed inset-x-3 bottom-[76px] z-40 flex overflow-hidden rounded-2xl border border-white/10 bg-navy-950/95 shadow-lg shadow-black/40 backdrop-blur sm:hidden"
    >
      <a href={phoneHref} className={`${item} text-cream`}>
        <Phone size={18} aria-hidden="true" />
        Call
      </a>
      <a {...whatsappLinkProps} className={`${item} bg-[#25D366] text-navy-950`}>
        <WhatsAppIcon size={18} />
        WhatsApp
      </a>
      <a {...bookingLinkProps} className={`${item} bg-gold-500 text-navy-950`}>
        <CalendarDays size={18} aria-hidden="true" />
        Book a call
      </a>
    </nav>
  );
}
