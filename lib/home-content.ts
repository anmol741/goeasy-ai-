import {
  BellOff,
  Bot,
  CalendarX,
  Clock,
  Database,
  MapPin,
  Megaphone,
  MonitorSmartphone,
  PhoneMissed,
  Search,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { Faq } from "@/components/ui/FaqList";
import type { ContactTopic } from "@/lib/site-data";
import { siteConfig } from "@/lib/site-config";

// Home page copy. Very simple English. No numbers, prices, guarantees or
// reviews beyond what the owner gave us.

export const RESTAURANT_OS_DEMO_URL = "https://os-system-c980.netlify.app/demo";
export const RESTAURANT_OS_ORDER_URL =
  "https://os-system-c980.netlify.app/order/ember-crust";

export type IconCard = { icon: LucideIcon; title: string; body: string };

export const problems: IconCard[] = [
  {
    icon: PhoneMissed,
    title: "Missed calls",
    body: "You are busy. The phone rings. The caller tries someone else.",
  },
  {
    icon: Clock,
    title: "Slow replies",
    body: "A message waits for hours. By then, the person has asked another business.",
  },
  {
    icon: BellOff,
    title: "No follow-up",
    body: "People ask once. Nobody checks in again, so they forget about you.",
  },
  {
    icon: CalendarX,
    title: "Quiet weekdays",
    body: "Weekends are busy, but Tuesday is empty.",
  },
];

export type Service = IconCard & { topic: ContactTopic; linkLabel: string };

export const services: Service[] = [
  {
    icon: Database,
    title: "CRM",
    body: "Every enquiry, task and follow-up in one list.",
    topic: "crm",
    linkLabel: "Ask about the CRM",
  },
  {
    icon: Bot,
    title: "AI agents",
    body: "Answer calls and messages and book appointments.",
    topic: "ai-agents",
    linkLabel: "Ask about AI agents",
  },
  {
    icon: MonitorSmartphone,
    title: "Website",
    body: "A fast website that works on phones and sends enquiries to your CRM.",
    topic: "website",
    linkLabel: "Ask about a website",
  },
  {
    icon: Search,
    title: "SEO and Google profile",
    body: "Help people find you on Google search and Google Maps.",
    topic: "seo-google",
    linkLabel: "Ask about SEO",
  },
  {
    icon: Megaphone,
    title: "Ads",
    body: "Facebook and Instagram ads that send new enquiries to your CRM. Ad spend is paid separately.",
    topic: "ads",
    linkLabel: "Ask about ads",
  },
];

export const steps: { title: string; body: string }[] = [
  { title: "We talk", body: "Book a 30-minute call. We learn how you work." },
  {
    title: "We set it up",
    body: "We set up your CRM, messages, website or ads.",
  },
  { title: "You reply fast", body: "A new enquiry gets a fast reply." },
  { title: "You follow up", body: "You see who to call today." },
];

export const reasons: IconCard[] = [
  {
    icon: Users,
    title: "One team",
    body: "One team for your CRM, website and ads, so they work together.",
  },
  {
    icon: MapPin,
    title: "Local office in Surrey",
    body: `Our office is at ${siteConfig.address}.`,
  },
  {
    icon: Wrench,
    title: "Set up for your business",
    body: "We set it up around how you work. Ask us for changes.",
  },
];

export const restaurantOsFeatures = [
  "Online pickup and delivery orders",
  "QR ordering at the table",
  "Live kitchen screen",
  "Driver view for your own drivers",
];

export const homeFaqs: Faq[] = [
  {
    question: "What does GoEasyAI do?",
    answer:
      "We help you get enquiries, reply fast and follow up. We set up a CRM, AI agents, websites, your Google profile and Facebook and Instagram ads.",
  },
  {
    question: "Who is GoEasyAI for?",
    answer:
      "Realtors, insurance advisors, immigration consultants, mortgage advisors, restaurants, banquet halls and other small and medium businesses.",
  },
  {
    question: "How long does setup take?",
    answer: "Most setups take 1 to 2 weeks after the planning call.",
  },
  {
    question: "Does the AI give advice to my clients?",
    answer: "No. It handles replies and booking. Advice comes from you.",
  },
  {
    question: "Is ad spend included?",
    answer: "No. Ad spend is paid separately.",
  },
  {
    question: "Do you guarantee bookings or sales?",
    answer: "No. We do the work and show you the results.",
  },
  {
    question: "Can I try the Restaurant OS first?",
    answer: "Yes. Open the demo. It uses sample data.",
  },
  {
    question: "Where are you?",
    answer: `Our office is at ${siteConfig.address}.`,
  },
];
