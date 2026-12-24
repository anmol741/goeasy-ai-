import { CirclePlay } from "lucide-react";
import TopBar from "@/components/layout/TopBar";
import Footer from "@/components/layout/Footer";
import JsonLd from "@/components/hospitality/JsonLd";
import { CtaBand, Hero } from "@/components/hospitality/Sections";
import { testimonialsPage } from "@/lib/hospitality-content";
import { breadcrumbSchema } from "@/lib/hospitality-schema";
import { hospitalityMetadata } from "@/lib/hospitality-meta";
import { restaurantDemoLinkProps } from "@/lib/site-config";

// noindex and left out of the sitemap until real, approved stories exist.
// Do not add quotes here unless the client has approved them in writing.
export const metadata = hospitalityMetadata(testimonialsPage, { noindex: true });

export default function TestimonialsPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema(testimonialsPage)]} />
      <TopBar />
      <main className="flex flex-1 flex-col">
        <Hero page={testimonialsPage} demo />
        <section aria-labelledby="demo" className="bg-navy-950 py-20">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
            <h2 id="demo" className="font-display text-3xl font-semibold text-cream sm:text-4xl">
              See it for <span className="text-gold-500">yourself</span>
            </h2>
            <p className="mt-4 text-cream/70">
              The live demo shows the restaurant system the way your customers
              and your team would use it.
            </p>
            <a
              {...restaurantDemoLinkProps}
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-gold-500 px-8 py-3.5 text-sm font-semibold text-navy-950 transition-transform hover:scale-105 hover:bg-gold-400"
            >
              <CirclePlay size={18} aria-hidden="true" />
              Open the Live Demo
            </a>
          </div>
        </section>
        <CtaBand demo />
      </main>
      <Footer />
    </>
  );
}
