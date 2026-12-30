import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { isReady } from "@/lib/navigation";
import {
  activeSocialLinks,
  bookingLinkProps,
  emailHref,
  phoneHref,
  siteConfig,
  whatsappLinkProps,
} from "@/lib/site-config";

const headingClass = "text-sm font-bold tracking-wide text-gold-400 uppercase";
const linkClass = "hover:text-gold-400 hover:underline underline-offset-4";

export default function Footer() {
  const pageLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about", show: isReady("/about") },
    { label: "Pricing", href: "/pricing" },
    { label: "Banquet Halls", href: "/banquet-hall-marketing-surrey" },
    { label: "Contact", href: "/contact" },
  ].filter((link) => link.show !== false);

  return (
    // Extra bottom padding on phones keeps the last links clear of the
    // floating WhatsApp button (which also hides while the footer is visible).
    <footer data-wa-avoid className="border-t border-white/10 bg-navy-950 pt-14 pb-28 text-cream/85 sm:pb-14">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <Link href="/" className="font-display text-2xl font-extrabold text-gold-500">
            GoEasyAI
          </Link>
          <p className="mt-3 text-base leading-relaxed">
            CRM, AI agents, websites and ads. A BCG Services Group company.
          </p>
          <a
            {...bookingLinkProps}
            className="mt-5 inline-flex min-h-11 items-center rounded-xl bg-gold-500 px-5 text-base font-bold text-navy-950 hover:bg-gold-400"
          >
            Book a call
          </a>
        </div>

        <div>
          <h2 className={headingClass}>Contact</h2>
          <ul className="mt-4 flex flex-col gap-3 text-base">
            <li>
              <address className="flex items-start gap-2 not-italic">
                <MapPin size={18} aria-hidden="true" className="mt-0.5 shrink-0" />
                {siteConfig.address}
              </address>
            </li>
            <li>
              <a href={phoneHref} className={`flex items-center gap-2 ${linkClass}`}>
                <Phone size={18} aria-hidden="true" />
                {siteConfig.phone.display}
              </a>
            </li>
            <li>
              <a {...whatsappLinkProps} className={`flex items-center gap-2 ${linkClass}`}>
                <WhatsAppIcon size={18} />
                WhatsApp {siteConfig.whatsapp.display}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={emailHref} className={`flex items-center gap-2 ${linkClass}`}>
                <Mail size={18} aria-hidden="true" />
                {siteConfig.email}
              </a>
            </li>
          </ul>
        </div>

        <nav aria-label="Footer">
          <h2 className={headingClass}>Pages</h2>
          <ul className="mt-4 flex flex-col gap-3 text-base">
            {pageLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/privacy-policy" className={linkClass}>
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms-of-service" className={linkClass}>
                Terms of Service
              </Link>
            </li>
          </ul>
        </nav>

        {activeSocialLinks.length > 0 && (
          <div>
            <h2 className={headingClass}>Follow us</h2>
            <ul className="mt-4 flex flex-col gap-3 text-base">
              {activeSocialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {social.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <p className="mx-auto mt-12 max-w-6xl border-t border-white/10 px-4 pt-6 text-sm text-cream/70 sm:px-6">
        © 2026 {siteConfig.legalName}. All rights reserved.
      </p>
    </footer>
  );
}
