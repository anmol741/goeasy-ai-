import Footer from "@/components/layout/Footer";
import LandingHeader from "@/components/hospitality/LandingHeader";
import JsonLd from "@/components/hospitality/JsonLd";
import FaqSection from "@/components/hospitality/FaqSection";
import HospitalityCalculator from "@/components/hospitality/HospitalityCalculator";
import {
  AiHelpSection,
  CtaBand,
  Hero,
  LeadSection,
  OrderingSystemSection,
  PointsSection,
  VideoSlot,
} from "@/components/hospitality/Sections";
import {
  directOrderingFaqs,
  directOrderingPage,
  directOrderingProblems,
  directOrderingSteps,
  directOrderingVideo,
  restaurantCalculator,
} from "@/lib/hospitality-content";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/hospitality-schema";
import { hospitalityMetadata } from "@/lib/hospitality-meta";

export const metadata = hospitalityMetadata(directOrderingPage);

// Ad landing page: minimal header, no main menu.
export default function DirectOrderingPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema(directOrderingPage),
          faqSchema(directOrderingFaqs),
          breadcrumbSchema(directOrderingPage),
        ]}
      />
      <LandingHeader />
      <main className="flex flex-1 flex-col">
        <Hero page={directOrderingPage} demo topPadding="pt-12" />
        <PointsSection
          id="the-problem"
          dark
          heading={
            <>
              Why orders <span className="text-gold-500">slip away</span>
            </>
          }
          points={directOrderingProblems}
        />
        <PointsSection
          id="how-we-help"
          heading={
            <>
              How we bring orders <span className="text-gold-500">back to you</span>
            </>
          }
          points={directOrderingSteps}
        />
        <OrderingSystemSection dark />
        <VideoSlot video={directOrderingVideo} />
        <HospitalityCalculator copy={restaurantCalculator} />
        <AiHelpSection />
        <FaqSection faqs={directOrderingFaqs} />
        <LeadSection heading="Get more direct orders" />
        <CtaBand demo />
      </main>
      <Footer />
    </>
  );
}
