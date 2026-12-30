import { CalendarCheck, Phone } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import {
  bookingLinkProps,
  phoneHref,
  siteConfig,
  whatsappLinkProps,
} from "@/lib/site-config";
import type { Tone } from "@/components/ui/Section";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-6 py-3 text-base font-bold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2";

/** Gold "Book a 30-minute call" button. */
export const bookButtonClass = `${base} bg-gold-500 text-navy-950 hover:bg-gold-400 focus-visible:outline-gold-400`;

type CtaButtonsProps = {
  tone: Tone;
  align?: "center" | "left";
  className?: string;
};

/**
 * The three ways to reach us: Book a 30-minute call, WhatsApp, Call.
 * Marked data-wa-avoid so the floating WhatsApp button hides while these are
 * on screen and never covers them.
 */
export default function CtaButtons({
  tone,
  align = "center",
  className = "",
}: CtaButtonsProps) {
  const callClass =
    tone === "dark"
      ? `${base} border-2 border-cream/70 text-cream hover:bg-white/10 focus-visible:outline-cream`
      : `${base} border-2 border-navy-900 text-navy-900 hover:bg-navy-900/5 focus-visible:outline-navy-900`;

  return (
    <div
      data-wa-avoid
      className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap ${
        align === "center" ? "sm:justify-center" : ""
      } ${className}`}
    >
      <a {...bookingLinkProps} className={bookButtonClass}>
        <CalendarCheck size={20} aria-hidden="true" />
        Book a 30-minute call
      </a>
      <a
        {...whatsappLinkProps}
        className={`${base} bg-whatsapp text-white hover:brightness-110 focus-visible:outline-whatsapp`}
      >
        <WhatsAppIcon size={20} />
        WhatsApp us
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
      <a href={phoneHref} className={callClass}>
        <Phone size={20} aria-hidden="true" />
        Call {siteConfig.phone.display}
      </a>
    </div>
  );
}
