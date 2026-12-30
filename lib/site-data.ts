// --- Pricing section -----------------------------------------------------

export type PlanSlug = "starter" | "growth" | "scale" | "leadgen";

export type PricingTier = {
  slug: PlanSlug;
  name: string;
  setupPrice: string;
  monthlyPrice: number;
  tagline: string;
  features: string[];
  featured?: boolean;
};

export const pricingTiers: PricingTier[] = [
  {
    slug: "starter",
    name: "Starter",
    setupPrice: "C$899",
    monthlyPrice: 99,
    tagline: "Solopreneurs and small service businesses",
    features: [
      "Sites, Forms, CRM, Pipeline, Calendar",
      "Personal WhatsApp",
      "Basic Workflows",
      "Up to 3 staff",
      "3,000 contacts",
    ],
  },
  {
    slug: "growth",
    name: "Growth",
    setupPrice: "C$1,899",
    monthlyPrice: 199,
    tagline: "Businesses actively growing leads",
    featured: true,
    features: [
      "Everything in Starter",
      "WABA",
      "AI Agent",
      "Advanced Workflows",
      "Salons, Bulk Campaigns, Ad Launcher",
      "Unlimited staff",
      "Unlimited contacts",
    ],
  },
  {
    slug: "scale",
    name: "Scale",
    setupPrice: "C$3,899",
    monthlyPrice: 299,
    tagline: "Agencies and growing teams",
    features: [
      "Everything in Growth",
      "Community",
      "Courses / LMS",
      "Shop",
      "AI Agents",
      "Advanced reporting",
    ],
  },
];

export const pricingAddon = {
  slug: "leadgen" as const,
  planName: "Lead Generation",
  name: "Lead Generation & Full AI Automation System to Follow Up Leads",
  setupPrice: "C$1,899",
  monthlyPrice: 699,
};

/** Contact-page link for a plan, e.g. /contact?plan=growth */
export function planContactHref(slug: PlanSlug) {
  return `/contact?plan=${slug}`;
}

/** Message pre-filled into the contact form when arriving from a plan button. */
export function planInterestMessage(slug: string | undefined) {
  if (!slug) return "";
  const tier = pricingTiers.find((t) => t.slug === slug);
  if (tier) {
    return `Interested in the ${tier.name} plan`;
  }
  if (slug === pricingAddon.slug) {
    return `Interested in the ${pricingAddon.planName} plan`;
  }
  return "";
}

// --- Results section -----------------------------------------------------

export type ResultCard = {
  industry: string;
  headline: string;
  before: string;
  after: string;
  image: string;
};

export const results: ResultCard[] = [
  {
    industry: "Insurance Advisor",
    headline: "Never Miss an After-Hours Call",
    before: "after-hours calls went to voicemail.",
    after:
      "an AI voice agent answers 24/7, qualifies the caller and books a meeting.",
    image: "/problem-manual-work.jpg",
  },
  {
    industry: "Real Estate Agent",
    headline: "Instant Reply to Every Facebook Lead",
    before: "Facebook leads waited hours for a reply.",
    after: "instant WhatsApp + AI call, showing booked automatically.",
    image: "/services-ai-dashboard.jpg",
  },
  {
    industry: "Local Business",
    headline: "Follow-Up That Never Stops",
    before: "missed calls and no follow-up.",
    after:
      "AI answers, sends a booking link, and follows up until they book.",
    image: "/hero-ai-professional.jpg",
  },
];

// --- Contact / business types -----------------------------------------------------

export const businessTypes = [
  "Real Estate",
  "Insurance",
  "Immigration",
  "Healthcare/Clinic",
  "Restaurant/Hospitality",
  "Retail",
  "Mortgage",
  "Banquet Hall",
  "Other",
] as const;

export const serviceInterests = [
  "CRM + Automation",
  "Facebook & Instagram Ads",
  "AI Voice Agent",
  "AI Chatbot",
  "Website Development",
  "Restaurant OS",
  "Full System (All)",
] as const;

export const monthlyLeadOptions = [
  "0–20",
  "20–100",
  "100–500",
  "500+",
  "Not sure",
] as const;

// --- Contact page starting messages ------------------------------------

/**
 * Starting message for the contact form, from /contact?topic=... links.
 * Only these fixed texts are used; any other topic is ignored.
 */
export const contactTopics = {
  professional: "Professional services enquiry",
  business: "Business systems enquiry",
  crm: "I would like to know about the CRM.",
  "ai-agents": "I would like to know about AI agents.",
  website: "I would like to know about a website.",
  "seo-google": "I would like to know about SEO and my Google profile.",
  ads: "I would like to know about Facebook and Instagram ads.",
} as const;

export type ContactTopic = keyof typeof contactTopics;

export function topicMessage(topic: string | undefined) {
  return topic && Object.hasOwn(contactTopics, topic)
    ? contactTopics[topic as ContactTopic]
    : "";
}
