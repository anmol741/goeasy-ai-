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
  OrderingSystemSection,
  PointsSection,
} from "@/components/hospitality/Sections";
import {
  restaurantCalculator,
  restaurantFaqs,
  restaurantPage,
  restaurantPoints,
} from "@/lib/hospitality-content";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/hospitality-schema";
import { hospitalityMetadata } from "@/lib/hospitality-meta";

export const metadata = hospitalityMetadata(restaurantPage);

export default function RestaurantMarketingPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema(restaurantPage),
          faqSchema(restaurantFaqs),
          breadcrumbSchema(restaurantPage),
        ]}
      />
      <TopBar />
      <main className="flex flex-1 flex-col">
        <Hero page={restaurantPage} demo />
        <PointsSection
          id="what-we-do"
          dark
          heading={
            <>
              What we do for <span className="text-gold-500">restaurants</span>
            </>
          }
          points={restaurantPoints}
        />
        <OrderingSystemSection />
        <AiHelpSection />
        <HowItWorks />
        <HospitalityCalculator copy={restaurantCalculator} />
        <FaqSection faqs={restaurantFaqs} />
        <LeadSection heading="Get more customers for your restaurant" />
        <CtaBand demo />
      </main>
      <Footer />
    </>
  );
}
