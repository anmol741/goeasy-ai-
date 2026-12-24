import Link from "next/link";
import { Phone } from "lucide-react";
import { bookingLinkProps, phoneHref } from "@/lib/site-config";

// Minimal header for the two ad landing pages: logo, call and book only, so
// visitors from ads aren't pulled away into the rest of the site.
export default function LandingHeader() {
  return (
    <header className="border-b border-white/10 bg-navy-950">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <Link
          href="/"
          className="shrink-0 font-display text-xl font-semibold tracking-tight text-gold-500 sm:text-2xl"
        >
          GoEasyAI
        </Link>
        <div className="flex items-center gap-2 sm:gap-4">
          <a
            href={phoneHref}
            className="hidden items-center gap-2 text-sm font-medium text-cream/85 hover:text-gold-400 sm:flex"
          >
            <Phone size={16} aria-hidden="true" />
            Call us
          </a>
          <a
            {...bookingLinkProps}
            className="shrink-0 rounded-lg bg-gold-500 px-3 py-2 text-xs font-semibold whitespace-nowrap text-navy-950 transition-transform hover:scale-105 hover:bg-gold-400 sm:px-5 sm:py-2.5 sm:text-sm"
          >
            Book a Free Call
          </a>
        </div>
      </div>
    </header>
  );
}
