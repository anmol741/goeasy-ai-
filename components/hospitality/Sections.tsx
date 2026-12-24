import Link from "next/link";
import {
  ArrowRight,
  Bike,
  Bot,
  ChefHat,
  CirclePlay,
  Headset,
  Languages,
  MessageCircle,
  Phone,
  QrCode,
  Workflow,
} from "lucide-react";
import { restaurantDemoLinkProps } from "@/lib/site-config";
import CtaButtons from "@/components/hospitality/CtaButtons";
import LeadForm from "@/components/LeadForm";
import {
  aiHelp,
  howItWorks,
  orderingSystem,
  hubPage,
  HOSPITALITY_BUSINESS_TYPE,
  problemOptions,
  type HospitalityPage,
  type VideoConfig,
} from "@/lib/hospitality-content";

// Server-rendered building blocks shared by the /hospitality pages.

export function Breadcrumbs({ page }: { page: HospitalityPage }) {
  const isHub = page.path === hubPage.path;
  return (
    <nav aria-label="Breadcrumb" className="text-xs text-cream/60">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <Link href="/" className="hover:text-gold-400">
            Home
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        {isHub ? (
          <li aria-current="page" className="text-cream/80">
            {hubPage.name}
          </li>
        ) : (
          <>
            <li>
              <Link href={hubPage.path} className="hover:text-gold-400">
                {hubPage.name}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-cream/80">
              {page.name}
            </li>
          </>
        )}
      </ol>
    </nav>
  );
}

export function Hero({
  page,
  demo = false,
  topPadding = "pt-32",
}: {
  page: HospitalityPage;
  demo?: boolean;
  topPadding?: string;
}) {
  return (
    <section className={`bg-navy-900 ${topPadding} pb-16`}>
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Breadcrumbs page={page} />
        <h1 className="mt-5 font-display text-4xl leading-tight font-semibold text-cream sm:text-5xl">
          {page.h1}
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-cream/80">
          {page.answer}
        </p>
        <div className="mt-8">
          <CtaButtons demo={demo} />
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({
  id,
  children,
  intro,
}: {
  id: string;
  children: React.ReactNode;
  intro?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <h2 id={id} className="font-display text-3xl font-semibold text-cream sm:text-4xl">
        {children}
      </h2>
      {intro && <p className="mt-4 text-cream/70">{intro}</p>}
    </div>
  );
}

/** Simple list of points: what we do / problems we fix. */
export function PointsSection({
  id,
  heading,
  intro,
  points,
  dark = false,
}: {
  id: string;
  heading: React.ReactNode;
  intro?: string;
  points: { title: string; body: string }[];
  dark?: boolean;
}) {
  return (
    <section
      aria-labelledby={id}
      className={`${dark ? "bg-navy-950" : "bg-navy-900"} py-20`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading id={id} intro={intro}>
          {heading}
        </SectionHeading>
        <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {points.map((p) => (
            <li
              key={p.title}
              className="rounded-xl border border-white/10 bg-navy-950/60 p-6"
            >
              <h3 className="font-semibold text-cream">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-cream/75">{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const aiIcons = [Phone, Headset, MessageCircle, Workflow];

export function AiHelpSection() {
  return (
    <section aria-labelledby="ai-help" className="bg-navy-950 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading id="ai-help" intro={aiHelp.intro}>
          <Bot size={30} aria-hidden="true" className="mx-auto mb-3 block text-gold-500" />
          {aiHelp.heading}
        </SectionHeading>
        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {aiHelp.items.map((item, i) => {
            const Icon = aiIcons[i % aiIcons.length];
            return (
              <li
                key={item.title}
                className="rounded-xl border border-white/10 bg-navy-900 p-6"
              >
                <Icon size={22} aria-hidden="true" className="text-gold-500" />
                <h3 className="mt-4 font-semibold text-cream">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/75">
                  {item.body}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

const orderingIcons = [QrCode, ChefHat, Bike, Languages];

/** Restaurant ordering system (pilot) with the demo button. */
export function OrderingSystemSection({ dark = false }: { dark?: boolean }) {
  return (
    <section
      id="ordering-system"
      aria-labelledby="ordering-system-heading"
      className={`${dark ? "bg-navy-950" : "bg-navy-900"} py-20`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading id="ordering-system-heading" intro={orderingSystem.intro}>
          Restaurant ordering system{" "}
          <span className="text-gold-500">(pilot)</span>
        </SectionHeading>
        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {orderingSystem.items.map((item, i) => {
            const Icon = orderingIcons[i % orderingIcons.length];
            return (
              <li
                key={item.title}
                className={`rounded-xl border border-white/10 ${dark ? "bg-navy-900" : "bg-navy-950"} p-6`}
              >
                <Icon size={22} aria-hidden="true" className="text-gold-500" />
                <h3 className="mt-4 font-semibold text-cream">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/75">
                  {item.body}
                </p>
              </li>
            );
          })}
        </ul>
        <div className="mt-10 flex justify-center">
          <a
            {...restaurantDemoLinkProps}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-gold-500 px-8 py-3.5 text-sm font-semibold text-navy-950 transition-transform hover:scale-105 hover:bg-gold-400"
          >
            <CirclePlay size={18} aria-hidden="true" />
            Try the Ordering System Demo
          </a>
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section aria-labelledby="how-it-works" className="bg-navy-900 py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading id="how-it-works">
          How it <span className="text-gold-500">works</span>
        </SectionHeading>
        <ol className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {howItWorks.map((step, i) => (
            <li key={step.title} className="rounded-xl border border-white/10 bg-navy-950 p-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold-500 text-sm font-bold text-navy-950">
                {i + 1}
              </span>
              <h3 className="mt-4 font-semibold text-cream">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-cream/75">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Cards linking to the other hospitality pages. */
export function PageLinks({ pages }: { pages: HospitalityPage[] }) {
  return (
    <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
      {pages.map((p) => (
        <li key={p.path}>
          <Link
            href={p.path}
            className="group flex h-full flex-col rounded-xl border border-white/10 bg-navy-950 p-6 transition-colors hover:border-gold-500/60"
          >
            <h3 className="font-display text-xl font-semibold text-cream">{p.name}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-cream/75">
              {p.description}
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-400">
              Learn more
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function LeadSection({
  heading = "Tell us about your business",
}: {
  heading?: string;
}) {
  return (
    <section id="get-started" aria-labelledby="lead-form" className="bg-navy-900 py-20">
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <SectionHeading
          id="lead-form"
          intro="Fill in the form and we'll get back to you. Prefer to talk now? Call, WhatsApp or book a time below."
        >
          {heading}
        </SectionHeading>
        <LeadForm
          variant="hospitality"
          defaultBusinessType={HOSPITALITY_BUSINESS_TYPE}
          problemOptions={problemOptions}
          submitLabel="Send My Enquiry"
          className="mt-8"
        />
      </div>
    </section>
  );
}

export function CtaBand({ demo = false }: { demo?: boolean }) {
  return (
    <section aria-labelledby="cta-band" className="bg-navy-950 py-16">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <h2 id="cta-band" className="font-display text-2xl font-semibold text-cream sm:text-3xl">
          Ready to get more orders and bookings?
        </h2>
        <p className="mt-3 text-cream/70">
          Book a free strategy call, or reach us by WhatsApp or phone.
        </p>
        <div className="mt-8">
          <CtaButtons demo={demo} center />
        </div>
      </div>
    </section>
  );
}

/**
 * Video slot for the landing pages. Renders nothing until both a video file
 * and a captions file are set in lib/hospitality-content.ts. No autoplay,
 * preload="none" so it costs nothing until the visitor presses play.
 */
export function VideoSlot({ video }: { video: VideoConfig }) {
  if (!video.src || !video.captions) return null;
  return (
    <section aria-labelledby="video-heading" className="bg-navy-950 py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeading id="video-heading">{video.title}</SectionHeading>
        <video
          controls
          preload="none"
          playsInline
          poster={video.poster}
          width={1280}
          height={720}
          className="mt-8 aspect-video h-auto w-full rounded-xl border border-white/10 bg-navy-900"
        >
          <source src={video.src} type="video/mp4" />
          <track kind="captions" src={video.captions} srcLang="en" label="English" default />
        </video>
      </div>
    </section>
  );
}
