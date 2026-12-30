"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { readyMenu } from "@/lib/navigation";
import {
  bookingLinkProps,
  emailHref,
  phoneHref,
  siteConfig,
  whatsappLinkProps,
} from "@/lib/site-config";

// Fixed header, 100px tall: a 36px top line plus a 64px main row.
// Pages start their content below it (pt-32 or more).
export default function TopBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setMenuOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-navy-900">
      {/* Top line: email, phone, location */}
      <div className="bg-navy-950 text-cream/85">
        <div className="mx-auto flex h-9 max-w-6xl items-center justify-center gap-5 px-4 text-sm sm:justify-end sm:px-6">
          <a
            href={emailHref}
            className="hidden items-center gap-1.5 hover:text-gold-400 sm:flex"
          >
            <Mail size={15} aria-hidden="true" />
            {siteConfig.email}
          </a>
          <a href={phoneHref} className="flex items-center gap-1.5 hover:text-gold-400">
            <Phone size={15} aria-hidden="true" />
            {siteConfig.phone.display}
          </a>
          <span className="flex items-center gap-1.5">
            <MapPin size={15} aria-hidden="true" />
            Surrey, BC
          </span>
        </div>
      </div>

      {/* Main row */}
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/"
          onClick={close}
          className="shrink-0 font-display text-xl font-extrabold tracking-tight text-gold-500 sm:text-2xl"
        >
          GoEasyAI
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          {readyMenu.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`text-[15px] font-semibold transition-colors hover:text-gold-400 ${
                  active
                    ? "text-gold-400 underline decoration-2 underline-offset-8"
                    : "text-cream/90"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            {...bookingLinkProps}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-gold-500 px-3 text-sm font-bold whitespace-nowrap text-navy-950 transition-colors hover:bg-gold-400 sm:px-5 sm:text-base"
          >
            <CalendarCheck size={18} aria-hidden="true" className="hidden sm:block" />
            Book a call
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border-2 border-cream/60 px-2.5 text-sm font-bold text-cream hover:bg-white/10 lg:hidden"
          >
            {menuOpen ? (
              <X size={20} aria-hidden="true" />
            ) : (
              <Menu size={20} aria-hidden="true" />
            )}
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="max-h-[calc(100dvh-100px)] overflow-y-auto border-t border-white/10 bg-navy-900 px-4 pb-6 sm:px-6 lg:hidden"
        >
          <ul className="mx-auto flex max-w-6xl flex-col py-2">
            {readyMenu.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={close}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className="block border-b border-white/10 py-4 text-lg font-semibold text-cream hover:text-gold-400"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mx-auto mt-4 flex max-w-6xl flex-col gap-3">
            <a
              {...whatsappLinkProps}
              onClick={close}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-whatsapp text-base font-bold text-white"
            >
              <WhatsAppIcon size={20} />
              WhatsApp us
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href={phoneHref}
              onClick={close}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border-2 border-cream/70 text-base font-bold text-cream"
            >
              <Phone size={20} aria-hidden="true" />
              Call {siteConfig.phone.display}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
