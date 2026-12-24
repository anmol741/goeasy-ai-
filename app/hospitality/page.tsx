import TopBar from "@/components/layout/TopBar";
import Footer from "@/components/layout/Footer";
import JsonLd from "@/components/hospitality/JsonLd";
import FaqSection from "@/components/hospitality/FaqSection";
import HospitalityCalculator from "@/components/hospitality/HospitalityCalculator";
import {
  AiHelpSection,
  CtaBand,
  Hero,
  HowItWorks,
  LeadSection,
  PageLinks,
  SectionHeading,
} from "@/components/hospitality/Sections";
import {
  banquetPage,
  directOrderingPage,
  hubCalculator,
  hubFaqs,
  hubPage,
  restaurantPage,
  weekdayPage,
} from "@/lib/hospitality-content";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/hospitality-schema";
import { hospitalityMetadata } from "@/lib/hospitality-meta";

export const metadata = hospitalityMetadata(hubPage);

export default function HospitalityPage() {
  return (
    <>
      <JsonLd
        data={[serviceSchema(hubPage), faqSchema(hubFaqs), breadcrumbSchema(hubPage)]}
      />
      <TopBar />
      <main className="flex flex-1 flex-col">
        <Hero page={hubPage} />

        <section aria-labelledby="who-we-help" className="bg-navy-950 py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <SectionHeading
              id="who-we-help"
              intro="Pick the page that fits your business."
            >
              Who we <span className="text-gold-500">help</span>
            </SectionHeading>
            <PageLinks
              pages={[restaurantPage, banquetPage, directOrderingPage, weekdayPage]}
            />
          </div>
        </section>

        <AiHelpSection />
        <HowItWorks />
        <HospitalityCalculator copy={hubCalculator} />
        <FaqSection faqs={hubFaqs} />
        <LeadSection />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
