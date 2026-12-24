import type { Metadata } from "next";
import Image from "next/image";
import { CalendarDays, ChevronDown, Phone } from "lucide-react";
import TopBar from "@/components/layout/TopBar";
import Footer from "@/components/layout/Footer";
import ContactForm from "@/components/ContactForm";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { siteConfig } from "@/lib/site-config";

// Standalone banquet hall landing page. Self-contained on purpose: it only
// reuses the shared header, footer and contact form, and changes no other file.
// No prices, testimonials or "Banquet Hall OS" on this page.

const PATH = "/banquet-hall-marketing-surrey";
const TITLE = "Banquet Hall Marketing in Surrey | Fill Weekdays | GoEasyAI";
const DESCRIPTION =
  "Get more weekday enquiries for your Surrey banquet hall with event pages, Google Business Profile, ads and fast follow-up.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PATH,
    siteName: siteConfig.name,
    locale: "en_CA",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

const BOOK_URL = "https://cal.com/goeasyai/30min";
const WHATSAPP_URL = "https://wa.me/17787180500";
const CALL_HREF = "tel:+12362013810";

const problems = [
  {
    title: "Weekdays stay empty",
    body: "Your weekends fill up. Monday to Thursday often do not.",
  },
  {
    title: "Enquiries go cold",
    body: "A family asks about a date, waits for a reply, and books another hall.",
  },
  {
    title: "Guests cannot see the details",
    body: "No packages, no date check and no clear next step on the website.",
  },
];

const features = [
  {
    title: "Event pages",
    body: "One page each for birthdays, anniversaries, weddings and office events.",
  },
  {
    title: "Google Business Profile",
    body: "Photos, posts and review replies so local families find you.",
  },
  {
    title: "Local SEO and AI search",
    body: "Clear answers on capacity, food and location.",
  },
  {
    title: "Ads",
    body: "Facebook and Instagram ads for your open days. Ad spend is paid separately.",
  },
  {
    title: "Follow-up",
    body: "Every enquiry goes into one list with automatic replies and reminders.",
  },
  {
    title: "Past guests",
    body: "Messages before birthdays and anniversaries, only to people who agreed.",
  },
];

const steps = [
  "A family sends the date and guest count.",
  "They get an automatic reply.",
  "We help them book a hall tour.",
  "Your team confirms the date.",
];

const faqs = [
  {
    question: "Do I need new booking software?",
    answer:
      "No. We start with your website, Google profile and enquiry follow-up.",
  },
  {
    question: "Do you guarantee bookings?",
    answer:
      "No. We cannot promise a number of bookings. We promise the work and a monthly report.",
  },
  {
    question: "How long does setup take?",
    answer:
      "Most setups take 1 to 2 weeks after the planning call. Your start date is confirmed in writing.",
  },
  {
    question: "How much does it cost?",
    answer:
      "It depends on what you need. You get a written quote with the setup fee and monthly fee.",
  },
  {
    question: "Can I cancel?",
    answer:
      "You can cancel with 30 days' written notice, unless your service agreement says otherwise. Setup fees are not refunded.",
  },
];

// Hidden until a video file AND a captions file are added under /public.
const video = {
  src: "",
  captions: "",
  poster: "/banquet/banquet-hall-weekday.svg",
  title: "How we help halls fill weekdays",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Banquet hall marketing in Surrey",
  serviceType: "Banquet hall marketing",
  description: DESCRIPTION,
  url: `${siteConfig.url}${PATH}`,
  areaServed: { "@type": "City", name: "Surrey" },
  provider: {
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
  },
};

function Ctas({ center = false }: { center?: boolean }) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3.5 text-sm font-semibold transition-transform hover:scale-105";
  return (
    <div
      className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap ${center ? "sm:justify-center" : ""}`}
    >
      <a
        href={BOOK_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} bg-gold-500 text-navy-950 hover:bg-gold-400`}
      >
        <CalendarDays size={18} aria-hidden="true" />
        Book a 30-minute video call
      </a>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} bg-[#25D366] text-navy-950`}
      >
        <WhatsAppIcon size={18} />
        WhatsApp
      </a>
      <a
        href={CALL_HREF}
        className={`${base} border border-gold-500/60 text-gold-400 hover:bg-gold-500/10`}
      >
        <Phone size={18} aria-hidden="true" />
        Call 236-201-3810
      </a>
    </div>
  );
}

function Heading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2
      id={id}
      className="text-center font-display text-3xl font-semibold text-cream sm:text-4xl"
    >
      {children}
    </h2>
  );
}

export default function BanquetHallMarketingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([serviceSchema, faqSchema]).replace(/</g, "\\u003c"),
        }}
      />
      <TopBar />
      <main className="flex flex-1 flex-col">
        {/* Hero */}
        <section className="bg-navy-900 pt-32 pb-16">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold tracking-wide text-gold-400 uppercase">
                Banquet hall marketing in Surrey
              </p>
              <h1 className="mt-3 font-display text-4xl leading-tight font-semibold text-cream sm:text-5xl">
                Your hall is busy Saturday. What about Wednesday?
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-cream/80">
                We help banquet and party halls promote birthdays,
                anniversaries, office events and family functions on open days.
              </p>
              <div className="mt-8">
                <Ctas />
              </div>
            </div>
            <Image
              src="/banquet/banquet-hall-weekday.svg"
              alt="Banquet hall with round tables set for an event, and a calendar showing Wednesday as an open day to fill"
              width={1200}
              height={800}
              priority
              unoptimized
              className="h-auto w-full rounded-xl border border-white/10"
            />
          </div>
        </section>

        {/* Problems */}
        <section aria-labelledby="problems" className="bg-navy-950 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Heading id="problems">
              Problems we <span className="text-gold-500">solve</span>
            </Heading>
            <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
              {problems.map((p) => (
                <li key={p.title} className="rounded-xl border border-white/10 bg-navy-900 p-6">
                  <h3 className="font-semibold text-cream">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream/75">{p.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* What you get */}
        <section aria-labelledby="what-you-get" className="bg-navy-900 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Heading id="what-you-get">
              What you <span className="text-gold-500">get</span>
            </Heading>
            <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {features.map((f) => (
                <li key={f.title} className="rounded-xl border border-white/10 bg-navy-950 p-6">
                  <h3 className="font-semibold text-cream">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream/75">{f.body}</p>
                </li>
              ))}
            </ul>
            <div className="mt-12">
              <Ctas center />
            </div>
          </div>
        </section>

        {/* Steps */}
        <section aria-labelledby="steps" className="bg-navy-950 py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <Heading id="steps">
              From enquiry to <span className="text-gold-500">booked date</span>
            </Heading>
            <ol className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step, i) => (
                <li key={step} className="rounded-xl border border-white/10 bg-navy-900 p-6">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold-500 text-sm font-bold text-navy-950">
                    {i + 1}
                  </span>
                  <p className="mt-4 text-sm leading-relaxed text-cream/85">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Video slot: renders nothing until both files are set above. */}
        {video.src && video.captions && (
          <section aria-labelledby="video" className="bg-navy-900 py-20">
            <div className="mx-auto max-w-4xl px-4 sm:px-6">
              <Heading id="video">{video.title}</Heading>
              <video
                controls
                preload="none"
                playsInline
                poster={video.poster}
                width={1280}
                height={720}
                className="mt-8 aspect-video h-auto w-full rounded-xl border border-white/10 bg-navy-950"
              >
                <source src={video.src} type="video/mp4" />
                <track kind="captions" src={video.captions} srcLang="en" label="English" default />
              </video>
            </div>
          </section>
        )}

        {/* FAQ */}
        <section aria-labelledby="questions" className="bg-navy-900 py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <Heading id="questions">
              <span className="text-gold-500">Questions</span>
            </Heading>
            <div className="mt-10 flex flex-col gap-3">
              {faqs.map((faq, i) => (
                <details
                  key={faq.question}
                  open={i === 0}
                  className="group rounded-lg border border-white/10 bg-navy-950"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-left text-sm font-semibold text-cream sm:text-base [&::-webkit-details-marker]:hidden">
                    <h3 className="min-w-0">{faq.question}</h3>
                    <ChevronDown
                      size={18}
                      aria-hidden="true"
                      className="shrink-0 text-gold-500 transition-transform group-open:rotate-180"
                    />
                  </summary>
                  <p className="px-6 pb-5 text-sm leading-relaxed text-cream/75">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Enquiry form + end CTAs */}
        <section aria-labelledby="enquiry" className="bg-navy-950 py-20">
          <div className="mx-auto max-w-2xl px-4 sm:px-6">
            <Heading id="enquiry">
              Tell us about your <span className="text-gold-500">hall</span>
            </Heading>
            <p className="mt-4 text-center text-cream/70">
              Send us a message, or book a call, WhatsApp or phone us.
            </p>
            <div className="mt-8">
              <Ctas center />
            </div>
            <ContactForm initialMessage="Banquet hall enquiry" className="mt-10" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
