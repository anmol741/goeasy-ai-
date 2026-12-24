import { siteConfig } from "@/lib/site-config";
import { hubPage, type Faq, type HospitalityPage } from "@/lib/hospitality-content";

// schema.org JSON-LD for the /hospitality pages. The Organization itself is
// declared once in app/layout.tsx; these reference it by @id.

const ORG_ID = `${siteConfig.url}/#organization`;
const abs = (path: string) => `${siteConfig.url}${path}`;

export function serviceSchema(page: HospitalityPage) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.h1,
    serviceType: page.serviceType,
    description: page.description,
    url: abs(page.path),
    provider: { "@id": ORG_ID },
    areaServed: [
      { "@type": "City", name: "Surrey" },
      { "@type": "AdministrativeArea", name: "British Columbia" },
    ],
    audience: {
      "@type": "BusinessAudience",
      audienceType: "Restaurants and banquet halls",
    },
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function breadcrumbSchema(page: HospitalityPage) {
  const trail = [
    { name: "Home", path: "/" },
    { name: hubPage.name, path: hubPage.path },
    ...(page.path === hubPage.path ? [] : [{ name: page.name, path: page.path }]),
  ];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}
