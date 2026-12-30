import type { Metadata } from "next";
import TopBar from "@/components/layout/TopBar";
import Footer from "@/components/layout/Footer";
import ContactForm from "@/components/ContactForm";
import CtaBlock from "@/components/ui/CtaBlock";
import Section, { SectionHeading } from "@/components/ui/Section";
import FaqList, { faqSchema } from "@/components/ui/FaqList";
import JsonLd from "@/components/ui/JsonLd";
import {
  HomeChoices,
  HomeDemo,
  HomeHero,
  HomeHowItWorks,
  HomeProblem,
  HomeServices,
  HomeWhyUs,
} from "@/components/home/HomeSections";
import { homeFaqs, services } from "@/lib/home-content";
import { ORGANIZATION_ID, siteConfig } from "@/lib/site-config";

const title = "GoEasyAI | CRM, AI Agents, Websites & Ads in Surrey, BC";
const description =
  "Losing customers because you reply late? GoEasyAI helps you get enquiries, reply fast and follow up with a CRM, AI agents, websites, Google profile and ads.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/" },
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    ...services.map((service) => ({
      "@type": "Service",
      name: service.title,
      description: service.body,
      provider: { "@id": ORGANIZATION_ID },
      areaServed: "Canada",
      url: `${siteConfig.url}/#services`,
    })),
    faqSchema(homeFaqs),
  ],
};

// Sections alternate dark and light. Call to action blocks: hero, after
// "How it works", and the final block with the form.
export default function Home() {
  return (
    <>
      <JsonLd data={schema} />
      <TopBar />
      <main className="flex flex-1 flex-col">
        <HomeHero />
        <HomeProblem />
        <HomeChoices />
        <HomeServices />
        <HomeHowItWorks />
        <CtaBlock
          tone="light"
          title="Want to see how this works for you?"
          text="Book a 30-minute call. We will look at how you get enquiries today and what to fix first."
        />
        <HomeWhyUs />
        <HomeDemo />
        <Section tone="dark" id="faq">
          <SectionHeading tone="dark" title="Questions people ask" />
          <FaqList items={homeFaqs} tone="dark" />
        </Section>
        <CtaBlock
          tone="light"
          id="contact"
          title="Stop losing customers. Start replying fast."
          text="Book a call, send us a WhatsApp, call us, or fill in the form below."
        >
          <div className="mx-auto mt-12 max-w-2xl">
            <h3 className="text-center font-display text-2xl font-bold text-navy-900">
              Send us a message
            </h3>
            <ContactForm className="mt-6" />
          </div>
        </CtaBlock>
      </main>
      <Footer />
    </>
  );
}
