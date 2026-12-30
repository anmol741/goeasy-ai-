import { ChevronDown } from "lucide-react";
import type { Tone } from "@/components/ui/Section";

export type Faq = { question: string; answer: string };

/** FAQ list built on <details>, so it works without JavaScript. */
export default function FaqList({ items, tone }: { items: Faq[]; tone: Tone }) {
  const dark = tone === "dark";
  return (
    <div className="mx-auto mt-10 flex max-w-3xl flex-col gap-3">
      {items.map((faq) => (
        <details
          key={faq.question}
          className={`faq-item group rounded-xl border ${
            dark ? "border-white/10 bg-navy-950" : "border-navy-900/10 bg-white"
          }`}
        >
          <summary
            className={`flex min-h-14 cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-lg font-semibold ${
              dark ? "text-cream" : "text-navy-900"
            }`}
          >
            <span className="min-w-0">{faq.question}</span>
            <ChevronDown
              size={22}
              aria-hidden="true"
              className={`faq-chevron shrink-0 transition-transform duration-200 ${
                dark ? "text-gold-400" : "text-gold-700"
              }`}
            />
          </summary>
          <p
            className={`px-5 pb-5 text-base leading-relaxed sm:text-lg ${
              dark ? "text-cream/80" : "text-ink"
            }`}
          >
            {faq.answer}
          </p>
        </details>
      ))}
    </div>
  );
}

/** schema.org FAQPage for the same questions. */
export function faqSchema(items: Faq[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}
