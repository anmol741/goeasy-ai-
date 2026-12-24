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
  PointsSection,
  VideoSlot,
} from "@/components/hospitality/Sections";
import {
  banquetCalculator,
  weekdayFaqs,
  weekdayPage,
  weekdayProblems,
  weekdaySteps,
  weekdayVideo,
} from "@/lib/hospitality-content";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/hospitality-schema";
import { hospitalityMetadata } from "@/lib/hospitality-meta";

export const metadata = hospitalityMetadata(weekdayPage);

// Ad landing page: minimal header, no main menu.
export default function WeekdayBookingsPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema(weekdayPage),
          faqSchema(weekdayFaqs),
          breadcrumbSchema(weekdayPage),
        ]}
      />
      <LandingHeader />
      <main className="flex flex-1 flex-col">
        <Hero page={weekdayPage} topPadding="pt-12" />
        <PointsSection
          id="the-problem"
          dark
          heading={
            <>
              Why weekdays <span className="text-gold-500">stay empty</span>
            </>
          }
          points={weekdayProblems}
        />
        <PointsSection
          id="how-we-help"
          heading={
            <>
              How we help you <span className="text-gold-500">fill them</span>
            </>
          }
          points={weekdaySteps}
        />
        <VideoSlot video={weekdayVideo} />
        <HospitalityCalculator copy={banquetCalculator} />
        <AiHelpSection />
        <FaqSection faqs={weekdayFaqs} />
        <LeadSection heading="Fill your weekday dates" />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
