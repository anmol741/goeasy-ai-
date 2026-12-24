import { CalendarDays, CirclePlay, Phone, PhoneCall } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import {
  bookingLinkProps,
  phoneCallBookingLinkProps,
  phoneHref,
  restaurantDemoLinkProps,
  siteConfig,
  whatsappLinkProps,
} from "@/lib/site-config";

const primary =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-gold-500 px-6 py-3.5 text-sm font-semibold text-navy-950 transition-transform hover:scale-105 hover:bg-gold-400";
const secondary =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-gold-500/60 px-6 py-3.5 text-sm font-semibold text-gold-400 transition-colors hover:bg-gold-500/10";
const ghost =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-medium text-cream/85 transition-colors hover:border-gold-500/60 hover:text-gold-400";

// The calls to action used on every hospitality page. Click tracking for
// phone, WhatsApp and booking links is handled site-wide by PixelEvents.
export default function CtaButtons({
  demo = false,
  center = false,
}: {
  /** Show the restaurant demo button (restaurant pages only). */
  demo?: boolean;
  center?: boolean;
}) {
  return (
    <div className={`flex flex-col gap-3 ${center ? "items-center" : ""}`}>
      <div
        className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap ${center ? "sm:justify-center" : ""}`}
      >
        <a {...bookingLinkProps} className={primary}>
          <CalendarDays size={18} aria-hidden="true" />
          Book a Free Strategy Call
        </a>
        {demo ? (
          <a {...restaurantDemoLinkProps} className={secondary}>
            <CirclePlay size={18} aria-hidden="true" />
            Try the Live Demo
          </a>
        ) : (
          <a {...phoneCallBookingLinkProps} className={secondary}>
            <PhoneCall size={18} aria-hidden="true" />
            Book a Quick Phone Call
          </a>
        )}
      </div>
      <div
        className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap ${center ? "sm:justify-center" : ""}`}
      >
        <a {...whatsappLinkProps} className={ghost}>
          <WhatsAppIcon size={18} />
          WhatsApp {siteConfig.whatsapp.display}
        </a>
        <a href={phoneHref} className={ghost}>
          <Phone size={18} aria-hidden="true" />
          Call {siteConfig.phone.display}
        </a>
        {demo && (
          <a {...phoneCallBookingLinkProps} className={ghost}>
            <PhoneCall size={18} aria-hidden="true" />
            Book a Quick Phone Call
          </a>
        )}
      </div>
    </div>
  );
}
