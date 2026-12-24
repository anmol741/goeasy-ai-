import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Check, ChevronDown, MapPin, Phone } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { siteConfig } from "@/lib/site-config";

// Ad landing page for weekday banquet bookings. Deliberately has NO website
// menu and is not linked from the menu or footer: simple header (logo, Call,
// WhatsApp, Book) and simple footer (address, Privacy, Terms).
// No prices or testimonials on this page.

const PATH = "/weekday-banquet-bookings";
const TITLE = "Get Weekday Banquet Hall Bookings | GoEasyAI";
const DESCRIPTION =
  "An enquiry page, ads and fast follow-up to promote open weekday dates at your banquet hall.";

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
const ADDRESS = "18267 64 Avenue, Surrey, BC";

const setup = [
  "A weekday offer page: your packages, photos and a date enquiry form.",
  "Ads to local people planning a birthday, anniversary or office event.",
  "An automatic first reply to every enquiry.",
];

const expect = [
  "A written quote before you pay.",
  "A monthly report of enquiries.",
  "Cancel with 30 days' written notice.",
];

const faqs = [
  {
    question: "Which events can we promote?",
    answer:
      "Birthdays, anniversaries, showers, office events and community functions.",
  },
  {
    question: "Do you guarantee bookings?",
    answer: "No. We show you every enquiry and what happened to it.",
  },
  {
    question: "How much does it cost?",
    answer:
      "It depends on what you need. You get a written quote with the setup fee and monthly fee.",
  },
];

// Hidden until a video file AND a captions file are added under /public.
const video = {
  src: "",
  captions: "",
  poster: "/banquet/banquet-hall-weekday.svg",
  title: "How we promote your open weekdays",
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

const btn =
  "inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3.5 text-sm font-semibold transition-transform hover:scale-105";

function Ctas({ center = false }: { center?: boolean }) {
  return (
    <div
      className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap ${center ? "sm:justify-center" : ""}`}
    >
      <a
        href={BOOK_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`${btn} bg-gold-500 text-navy-950 hover:bg-gold-400`}
      >
        <CalendarDays size={18} aria-hidden="true" />
        Book a 30-minute video call
      </a>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`${btn} bg-[#25D366] text-navy-950`}
      >
        <WhatsAppIcon size={18} />
        WhatsApp
      </a>
      <a
        href={CALL_HREF}
        className={`${btn} border border-gold-500/60 text-gold-400 hover:bg-gold-500/10`}
      >
        <Phone size={18} aria-hidden="true" />
        Call 236-201-3810
      </a>
    </div>
  );
}

function SimpleHeader() {
  const small =
    "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold sm:px-4 sm:text-sm";
  return (
    <header className="border-b border-white/10 bg-navy-950">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:px-6 sm:py-4">
        <Link
          href="/"
          className="shrink-0 font-display text-xl font-semibold tracking-tight text-gold-500 sm:text-2xl"
        >
          GoEasyAI
        </Link>
        <nav aria-label="Contact" className="flex items-center gap-1.5 sm:gap-3">
          <a href={CALL_HREF} className={`${small} text-cream/90 hover:text-gold-400`}>
            <Phone size={16} aria-hidden="true" />
            {/* Icon only on very small phones (< 360px) so the header fits. */}
            <span className="max-[359px]:sr-only">Call</span>
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${small} text-cream/90 hover:text-gold-400`}
          >
            <WhatsAppIcon size={16} />
            <span className="max-[359px]:sr-only">WhatsApp</span>
          </a>
          <a
            href={BOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${small} bg-gold-500 text-navy-950 hover:bg-gold-400`}
          >
            Book
          </a>
        </nav>
      </div>
    </header>
  );
}

function SimpleFooter() {
  return (
    <footer className="border-t border-white/10 bg-navy-950 pt-10 pb-28 sm:pb-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 text-center text-sm text-cream/70 sm:px-6">
        <span className="font-display text-xl font-semibold text-gold-500">GoEasyAI</span>
        <address className="flex items-center gap-2 not-italic">
          <MapPin size={16} aria-hidden="true" />
          {ADDRESS}
        </address>
        <div className="flex gap-4 text-xs text-cream/60">
          <Link href="/privacy-policy" className="hover:text-gold-400">
            Privacy Policy
          </Link>
          <Link href="/terms-of-service" className="hover:text-gold-400">
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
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

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="mx-auto mt-8 flex max-w-2xl flex-col gap-3">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-3 rounded-xl border border-white/10 bg-navy-950 p-5 text-cream/85"
        >
          <Check size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-gold-500" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function WeekdayBanquetBookingsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />
      <SimpleHeader />
      <main className="flex flex-1 flex-col">
        {/* Hero */}
        <section className="bg-navy-900 pt-12 pb-16 sm:pt-16">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
            <div>
              <h1 className="font-display text-4xl leading-tight font-semibold text-cream sm:text-5xl">
                How many weekdays did your hall sit empty last month?
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-cream/80">
                Put your open dates in front of families and offices planning
                an event.
              </p>
              <div className="mt-8">
                <Ctas />
              </div>
            </div>
            <Image
              src="/banquet/banquet-hall-weekday.svg"
              alt="Banquet hall with tables set for an event, and a calendar showing an open Wednesday to fill"
              width={1200}
              height={800}
              priority
              unoptimized
              className="h-auto w-full rounded-xl border border-white/10"
            />
          </div>
        </section>

        {/* What we set up */}
        <section aria-labelledby="setup" className="bg-navy-900 pb-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <Heading id="setup">
              What we <span className="text-gold-500">set up</span>
            </Heading>
            <CheckList items={setup} />
          </div>
        </section>

        {/* What you can expect + middle CTAs */}
        <section aria-labelledby="expect" className="bg-navy-950 py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <Heading id="expect">
              What you can <span className="text-gold-500">expect</span>
            </Heading>
            <CheckList items={expect} />
            <div className="mt-12">
              <Ctas center />
            </div>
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
              Ask about your <span className="text-gold-500">open dates</span>
            </Heading>
            <p className="mt-4 text-center text-cream/70">
              Send us a message, or book a call, WhatsApp or phone us.
            </p>
            <div className="mt-8">
              <Ctas center />
            </div>
            <ContactForm initialMessage="Weekday banquet enquiry" className="mt-10" />
          </div>
        </section>
      </main>
      <SimpleFooter />
    </>
  );
}
