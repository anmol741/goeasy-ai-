"use client";

import { useEffect, useState } from "react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { whatsappLinkProps } from "@/lib/site-config";

// Site-wide floating WhatsApp button. It hides while any element marked
// data-wa-avoid (button rows, the contact form, the footer) is on screen, so
// it never sits on top of another button. Those rows have their own WhatsApp
// button anyway.
export default function FloatingWhatsApp() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setHidden(visible.size > 0);
    });

    const observeAll = () =>
      document.querySelectorAll("[data-wa-avoid]").forEach((el) => observer.observe(el));
    observeAll();
    // Client-side navigation swaps page content; watch for new rows.
    const mutations = new MutationObserver(observeAll);
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, []);

  return (
    <a
      {...whatsappLinkProps}
      aria-label="Chat with GoEasyAI on WhatsApp (opens in a new tab)"
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      className={`fixed right-4 bottom-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg shadow-black/30 transition-all duration-200 hover:scale-110 sm:right-6 sm:bottom-6 ${
        hidden ? "pointer-events-none translate-y-4 opacity-0" : "opacity-100"
      }`}
    >
      <WhatsAppIcon size={28} />
    </a>
  );
}
