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
  PointsSection,
} from "@/components/hospitality/Sections";
import {
  banquetCalculator,
  banquetFaqs,
  banquetPage,
  banquetPoints,
} from "@/lib/hospitality-content";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/hospitality-schema";
import { hospitalityMetadata } from "@/lib/hospitality-meta";

export const metadata = hospitalityMetadata(banquetPage);

export default function BanquetHallMarketingPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema(banquetPage),
          faqSchema(banquetFaqs),
          breadcrumbSchema(banquetPage),
        ]}
      />
      <TopBar />
      <main className="flex flex-1 flex-col">
        <Hero page={banquetPage} />
        <PointsSection
          id="what-we-do"
          dark
          heading={
            <>
              What we do for <span className="text-gold-500">banquet halls</span>
            </>
          }
          points={banquetPoints}
        />
        <AiHelpSection />
        <HowItWorks />
        <HospitalityCalculator copy={banquetCalculator} />
        <FaqSection faqs={banquetFaqs} />
        <LeadSection heading="Get more bookings for your hall" />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
