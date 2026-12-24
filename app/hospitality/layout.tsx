import StickyCtaBar from "@/components/hospitality/StickyCtaBar";

// Shared by every /hospitality page: adds the mobile call/WhatsApp/book bar.
export default function HospitalityLayout({
  children,
}: LayoutProps<"/hospitality">) {
  return (
    <>
      {children}
      <StickyCtaBar />
    </>
  );
}
