import { ChevronDown } from "lucide-react";
import type { Faq } from "@/lib/hospitality-content";

// FAQ as native <details> (no JavaScript). The FAQPage JSON-LD for the same
// questions is rendered by the page, from the same list.
export default function FaqSection({ faqs }: { faqs: Faq[] }) {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="bg-navy-950 py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2
          id="faq-heading"
          className="text-center font-display text-3xl font-semibold text-cream sm:text-4xl"
        >
          Common <span className="text-gold-500">Questions</span>
        </h2>
        <div className="mt-10 flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <details
              key={faq.question}
              open={i === 0}
              className="group rounded-lg border border-white/10 bg-navy-900"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-left text-sm font-semibold text-cream sm:text-base [&::-webkit-details-marker]:hidden">
                <h3 className="min-w-0">{faq.question}</h3>
                <ChevronDown
                  size={18}
                  aria-hidden="true"
                  className="shrink-0 text-gold-500 transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="px-6 pb-5 text-sm leading-relaxed text-cream/75">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
