import type { Metadata } from "next";
import TopBar from "@/components/layout/TopBar";
import Footer from "@/components/layout/Footer";
import Pricing from "@/components/sections/Pricing";
import CtaBlock from "@/components/ui/CtaBlock";
import CtaButtons from "@/components/ui/CtaButtons";

const title = "Pricing | GoEasyAI";
const description =
  "GoEasyAI plans for CRM, AI agents and automation, with setup and monthly prices in Canadian dollars.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/pricing" },
  openGraph: { title, description, url: "/pricing" },
};

// Prices come unchanged from lib/site-data.ts (moved here from the home page).
export default function PricingPage() {
  return (
    <>
      <TopBar />
      <main className="flex flex-1 flex-col">
        <section className="bg-navy-900 pt-36 pb-12 text-center text-cream sm:pt-40">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <h1 className="font-display text-4xl font-extrabold sm:text-5xl">Pricing</h1>
            <p className="mt-4 text-xl leading-relaxed text-cream/85">
              Our plans, in Canadian dollars. Not sure which one fits? Talk to us first.
            </p>
            <CtaButtons tone="dark" className="mt-8" />
          </div>
        </section>
        <Pricing />
        <CtaBlock
          tone="light"
          title="Not sure which plan fits?"
          text="Book a 30-minute call. We will help you pick."
        />
      </main>
      <Footer />
    </>
  );
}
