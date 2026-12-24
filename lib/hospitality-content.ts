// All text for the /hospitality pages lives here, so copy can be changed
// without touching layout code.
//
// Rules for this file (from the brief): plain English; no invented
// testimonials, client names, statistics, rankings or guarantees; no prices;
// only services the main site already offers. Do NOT claim a "Banquet Hall OS",
// online card payment, automatic review requests or 3D menus.

import type { ProblemOption } from "@/components/LeadForm";

export type Faq = { question: string; answer: string };

export type CalculatorCopy = {
  valueLabel: string;
  countLabel: string;
};

export type VideoConfig = {
  /** Path under /public, e.g. "/hospitality/direct-ordering.mp4". Empty = hidden. */
  src: string;
  /** WebVTT captions under /public. Required: the video stays hidden without it. */
  captions: string;
  poster: string;
  title: string;
};

export type HospitalityPage = {
  path: string;
  /** Short name used in breadcrumbs, cards and the OG image. */
  name: string;
  title: string;
  description: string;
  h1: string;
  /** First two sentences: the plain-text answer to the page's main question. */
  answer: string;
  serviceType: string;
};

export const HOSPITALITY_BUSINESS_TYPE = "Restaurant/Hospitality" as const;

export const problemOptions: readonly ProblemOption[] = [
  { label: "Missed calls or after-hours enquiries", service: "AI Voice Agent" },
  {
    label: "Slow replies to messages and website visitors",
    service: "AI Chatbot",
  },
  {
    label: "Not enough orders or bookings from social media",
    service: "Facebook & Instagram Ads",
  },
  {
    label: "Too many orders going through delivery apps",
    service: "Website Development",
  },
  {
    label: "Quiet weekdays at my banquet hall",
    service: "Facebook & Instagram Ads",
  },
  { label: "Enquiries are not followed up", service: "CRM + Automation" },
  { label: "Not sure yet", service: "Full System (All)" },
];

// --- Pages -------------------------------------------------------------------

export const hubPage: HospitalityPage = {
  path: "/hospitality",
  name: "Restaurants & Banquet Halls",
  title: "Restaurant & Banquet Hall Marketing in Surrey, BC | GoEasyAI",
  description:
    "GoEasyAI helps Surrey restaurants and banquet halls get more direct orders and event bookings with Meta ads, an AI receptionist, chatbots and fast follow-up.",
  h1: "Marketing and AI for Restaurants & Banquet Halls in Surrey",
  answer:
    "GoEasyAI helps restaurants and banquet halls in Surrey, BC get more direct orders and event bookings. We run your Facebook and Instagram ads, answer calls and messages with an AI receptionist, and follow up every enquiry so fewer customers slip away.",
  serviceType: "Restaurant and banquet hall marketing",
};

export const restaurantPage: HospitalityPage = {
  path: "/hospitality/restaurant-marketing-surrey",
  name: "Restaurant Marketing",
  title: "Restaurant Marketing in Surrey, BC | GoEasyAI",
  description:
    "Restaurant marketing in Surrey, BC: Facebook and Instagram ads, a fast mobile website, and an AI receptionist that answers calls when your team is busy.",
  h1: "Restaurant Marketing in Surrey, BC",
  answer:
    "GoEasyAI helps Surrey restaurants bring in more customers and more direct orders. We run Facebook and Instagram ads, build fast mobile websites, and set up an AI receptionist that answers calls and messages when your staff are busy or the restaurant is closed.",
  serviceType: "Restaurant marketing",
};

export const banquetPage: HospitalityPage = {
  path: "/hospitality/banquet-hall-marketing-surrey",
  name: "Banquet Hall Marketing",
  title: "Banquet Hall Marketing in Surrey, BC | GoEasyAI",
  description:
    "Banquet hall marketing in Surrey, BC: ads that bring in event enquiries, instant AI replies, and follow-up until the customer books a visit.",
  h1: "Banquet Hall Marketing in Surrey, BC",
  answer:
    "GoEasyAI helps Surrey banquet halls get more event enquiries and turn more of them into bookings. We run Facebook and Instagram ads for weddings, parties and corporate events, reply to every enquiry in seconds with AI, and follow up until the customer books a visit or a call.",
  serviceType: "Banquet hall marketing",
};

export const directOrderingPage: HospitalityPage = {
  path: "/hospitality/restaurant-direct-ordering",
  name: "Restaurant Direct Ordering",
  title: "Get More Direct Orders for Your Restaurant | GoEasyAI",
  description:
    "Get more customers ordering straight from your restaurant by phone, WhatsApp or your own website, with local ads and an AI receptionist for busy hours.",
  h1: "Get More Direct Orders for Your Restaurant",
  answer:
    "Direct orders come straight to your restaurant by phone, WhatsApp or your own website, instead of through a delivery app. GoEasyAI runs ads that send local customers to you directly, and sets up an AI receptionist so fewer calls go unanswered during the rush.",
  serviceType: "Restaurant direct-order marketing",
};

export const weekdayPage: HospitalityPage = {
  path: "/hospitality/weekday-banquet-bookings",
  name: "Weekday Banquet Bookings",
  title: "Fill Weekday Dates at Your Banquet Hall | GoEasyAI",
  description:
    "Get more Monday to Thursday bookings for your banquet hall with targeted Facebook and Instagram ads, instant AI replies and steady follow-up.",
  h1: "Fill More Weekday Dates at Your Banquet Hall",
  answer:
    "If your hall is busy on weekends but quiet Monday to Thursday, those empty dates are lost income. GoEasyAI runs ads aimed at weekday events such as corporate meetings, birthdays and community gatherings, replies to each enquiry right away with AI, and follows up until the customer books a visit.",
  serviceType: "Banquet hall weekday booking marketing",
};

export const testimonialsPage: HospitalityPage = {
  path: "/hospitality/testimonials",
  name: "Client Stories",
  title: "Restaurant & Banquet Hall Client Stories | GoEasyAI",
  description:
    "Client stories from restaurants and banquet halls are coming soon. Until then, try the live demo of the restaurant system.",
  h1: "Client Stories",
  answer:
    "We only publish real, approved stories from restaurant and banquet hall owners, and we are still collecting them. Until then, you can try the live demo yourself and see how it works.",
  serviceType: "Restaurant and banquet hall marketing",
};

/** Pages listed in the sitemap (testimonials is noindex and left out). */
export const indexablePages = [
  hubPage,
  restaurantPage,
  banquetPage,
  directOrderingPage,
  weekdayPage,
];

// --- Shared sections --------------------------------------------------------

export const aiHelp = {
  heading: "How our AI helps restaurants and banquet halls",
  intro:
    "Busy kitchens and event days mean calls and messages get missed. These are the same AI tools we offer every GoEasyAI client, set up for hospitality.",
  items: [
    {
      title: "AI receptionist",
      body: "Answers your phone when staff are busy, handles common questions, and passes anything it can't handle to your team with the details.",
    },
    {
      title: "24/7 voice agent",
      body: "Picks up after-hours calls so late-night and early-morning enquiries don't go to voicemail. It can book a call or a visit for the next day.",
    },
    {
      title: "Website chatbot",
      body: "Gives website visitors instant answers, collects their contact details, and helps them book a time to talk.",
    },
    {
      title: "Follow-up automation",
      body: "Every enquiry goes into your CRM and gets followed up by WhatsApp, text or email, so no lead is forgotten.",
    },
  ],
};

export const howItWorks = [
  {
    title: "Book a free strategy call",
    body: "Tell us about your restaurant or hall and what you want more of.",
  },
  {
    title: "We set it up",
    body: "We build your ads, AI receptionist and follow-up. Most setups go live within 1–2 weeks.",
  },
  {
    title: "You get the enquiries",
    body: "New orders, calls and event enquiries come to you, and every one gets a reply.",
  },
];

const sharedFaqs: Faq[] = [
  {
    question: "Do you only work with businesses in Surrey?",
    answer:
      "No. We are based in Surrey, BC, and we work with restaurants and banquet halls across Canada.",
  },
  {
    question: "How quickly can we get started?",
    answer:
      "Most setups go live within 1–2 weeks of your strategy call, depending on what you need.",
  },
  {
    question: "Will the AI sound robotic to my customers?",
    answer:
      "No. Our voice agents and chatbots use natural, conversational language tuned to your business, and every flow includes a handoff to a person when a conversation needs one.",
  },
  {
    question: "How much does it cost?",
    answer:
      "It depends on what you need. Book a free strategy call and we will recommend the setup that fits your business.",
  },
];

export const hubFaqs: Faq[] = [
  {
    question: "What does GoEasyAI do for restaurants and banquet halls?",
    answer:
      "We run Facebook and Instagram ads, build fast mobile websites, answer calls and messages with an AI receptionist and chatbot, and follow up every enquiry through your CRM.",
  },
  ...sharedFaqs,
];

export const restaurantFaqs: Faq[] = [
  {
    question: "Can the AI answer calls during our busiest hours?",
    answer:
      "Yes. The AI receptionist answers calls when your staff can't, handles common questions, and passes anything it can't handle to your team with the details.",
  },
  {
    question: "Do you build restaurant websites?",
    answer:
      "Yes. We build fast, mobile-first websites connected to your CRM and booking calendar.",
  },
  {
    question: "Can I see a demo?",
    answer:
      "Yes. You can try the live demo from this page, or book a call and we will walk you through it.",
  },
  ...sharedFaqs,
];

export const banquetFaqs: Faq[] = [
  {
    question: "Can the AI reply to event enquiries at night?",
    answer:
      "Yes. The voice agent and chatbot answer around the clock, collect the event details, and help the customer book a visit or a call.",
  },
  {
    question: "Which events can the ads target?",
    answer:
      "We build ads around the events you want more of, such as weddings, receptions, birthdays, corporate events and community gatherings.",
  },
  ...sharedFaqs,
];

export const directOrderingFaqs: Faq[] = [
  {
    question: "What is a direct order?",
    answer:
      "A direct order is one the customer places with your restaurant by phone, WhatsApp or your own website, instead of through a delivery app.",
  },
  ...restaurantFaqs.slice(0, 1),
  {
    question: "Can I see a demo?",
    answer: "Yes. Use the demo button on this page to try it yourself.",
  },
  ...sharedFaqs.slice(1),
];

export const weekdayFaqs: Faq[] = [
  {
    question: "Why focus on weekday bookings?",
    answer:
      "If your weekends are busy but Monday to Thursday is quiet, ads aimed at weekday events help you sell those empty dates.",
  },
  ...banquetFaqs.slice(0, 2),
  ...sharedFaqs.slice(1),
];

// --- Calculator -------------------------------------------------------------

export const restaurantCalculator: CalculatorCopy = {
  valueLabel: "Average order value",
  countLabel: "Extra orders per month",
};

export const banquetCalculator: CalculatorCopy = {
  valueLabel: "Average booking value",
  countLabel: "Extra bookings per month",
};

export const hubCalculator: CalculatorCopy = {
  valueLabel: "Average order or booking value",
  countLabel: "Extra orders or bookings per month",
};

// --- Videos (hidden until a file and captions are added) --------------------

export const directOrderingVideo: VideoConfig = {
  src: "",
  captions: "",
  poster: "/hospitality/video-poster.svg",
  title: "How direct ordering works",
};

export const weekdayVideo: VideoConfig = {
  src: "",
  captions: "",
  poster: "/hospitality/video-poster.svg",
  title: "How we fill weekday dates",
};

// --- Page sections ----------------------------------------------------------

type Point = { title: string; body: string };

export const restaurantPoints: Point[] = [
  {
    title: "Facebook & Instagram ads",
    body: "We run your Meta ads to reach hungry locals near you, and send every lead straight into your CRM.",
  },
  {
    title: "A fast mobile website",
    body: "A quick, mobile-first site with your menu, hours and location, so customers can find you and contact you directly.",
  },
  {
    title: "Calls answered in the rush",
    body: "An AI receptionist picks up when your staff are busy, so fewer calls go unanswered.",
  },
  {
    title: "Replies after closing time",
    body: "A 24/7 voice agent and website chatbot handle enquiries that come in late at night or early in the morning.",
  },
  {
    title: "Catering and group enquiries",
    body: "Larger enquiries are captured with the customer's details and followed up by WhatsApp, text or email.",
  },
  {
    title: "Everything in one CRM",
    body: "See every enquiry in one place, with automatic follow-up so nobody is forgotten.",
  },
];

export const banquetPoints: Point[] = [
  {
    title: "Ads for the events you want",
    body: "Facebook and Instagram ads for weddings, receptions, birthdays, corporate events and community gatherings.",
  },
  {
    title: "Instant replies to enquiries",
    body: "The AI chatbot and voice agent reply right away, day or night, and collect the event details.",
  },
  {
    title: "Hall visits booked for you",
    body: "Interested customers can book a visit or a call straight into your calendar.",
  },
  {
    title: "Follow-up until they decide",
    body: "Every enquiry is followed up by WhatsApp, text or email, so warm leads don't go cold.",
  },
  {
    title: "One place for every enquiry",
    body: "All your event enquiries sit in one CRM pipeline, so you can see who to call next.",
  },
  {
    title: "A website that books visits",
    body: "A fast, mobile-first site for your hall, connected to your CRM and booking calendar.",
  },
];

export const directOrderingProblems: Point[] = [
  {
    title: "Delivery apps own the customer",
    body: "When orders come through an app, the app keeps the customer relationship, not you.",
  },
  {
    title: "Missed calls are missed orders",
    body: "During the rush, the phone rings out and the customer orders somewhere else.",
  },
  {
    title: "Regulars forget to come back",
    body: "Without follow-up, even happy customers can drift away.",
  },
];

export const directOrderingSteps: Point[] = [
  {
    title: "Local ads that point to you",
    body: "We run Facebook and Instagram ads that send nearby customers to order from you by phone, WhatsApp or your website.",
  },
  {
    title: "Your own menu website",
    body: "A fast, mobile-first website with your menu, so customers can find you and contact you directly.",
  },
  {
    title: "An AI receptionist on the phone",
    body: "It answers when staff are busy and passes anything it can't handle to your team with the details.",
  },
];

export const weekdayProblems: Point[] = [
  {
    title: "Empty dates earn nothing",
    body: "A weeknight with no event still has rent, staff and bills to cover.",
  },
  {
    title: "Enquiries come in after hours",
    body: "Event enquiries can arrive at any hour. A slow reply can lose the booking.",
  },
  {
    title: "Follow-up falls through the cracks",
    body: "On busy weekends, weekday enquiries are easy to forget.",
  },
];

export const weekdaySteps: Point[] = [
  {
    title: "Ads aimed at weekday events",
    body: "Facebook and Instagram ads for corporate meetings, birthdays, community gatherings and other events that suit weekdays.",
  },
  {
    title: "Every enquiry answered at once",
    body: "Our AI chatbot and voice agent reply right away, day or night, and collect the event details.",
  },
  {
    title: "Follow-up until they book a visit",
    body: "Each enquiry gets follow-up by WhatsApp, text or email, and can book a hall visit straight into your calendar.",
  },
];

// --- Restaurant ordering system (pilot) ---------------------------------------
// Shown on the restaurant marketing and direct ordering pages. Describe only
// these four features. Do NOT claim online card payment or automatic review
// requests.

export const orderingSystem = {
  heading: "Restaurant ordering system (pilot)",
  intro:
    "We are piloting a simple ordering system for restaurants. It is new, and we are improving it together with the restaurants that use it. Try the demo, or ask us whether it fits your restaurant.",
  items: [
    {
      title: "Order from the table",
      body: "Guests scan the QR code on their table and order on their own phone.",
    },
    {
      title: "Orders on the kitchen screen",
      body: "Each new order appears on a screen in the kitchen, so staff see it right away.",
    },
    {
      title: "Pickup and your own delivery",
      body: "Customers can order for pickup, or for delivery by your restaurant's own driver.",
    },
    {
      title: "English and Punjabi",
      body: "Guests can use the ordering screens in English or Punjabi.",
    },
  ],
};
