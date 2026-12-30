import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Briefcase, Check, ExternalLink, Store } from "lucide-react";
import Section, { SectionHeading, cardClass } from "@/components/ui/Section";
import CtaButtons from "@/components/ui/CtaButtons";
import { audienceHref } from "@/lib/navigation";
import {
  RESTAURANT_OS_DEMO_URL,
  RESTAURANT_OS_ORDER_URL,
  problems,
  reasons,
  restaurantOsFeatures,
  services,
  steps,
} from "@/lib/home-content";

// 1-2. Hero: H1, short text and the first call to action block.
export function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-navy-900 pt-36 pb-16 text-cream sm:pt-40 sm:pb-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_0%,rgba(201,168,76,0.16),transparent_55%)]"
      />
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <p className="text-sm font-bold tracking-wide text-gold-400 uppercase">
            CRM · AI agents · Websites · Ads
          </p>
          <h1 className="mt-3 font-display text-4xl leading-[1.1] font-extrabold sm:text-5xl lg:text-6xl">
            Are you losing customers because you{" "}
            <span className="text-gold-400">reply late?</span>
          </h1>
          <p className="mt-6 max-w-xl text-xl leading-relaxed text-cream/85">
            GoEasyAI helps you get enquiries, reply fast and follow up.
          </p>
          <CtaButtons tone="dark" align="left" className="mt-8" />
        </div>

        {/* Desktop only, and lazy, so phones never download it. */}
        <div className="relative hidden aspect-4/3 overflow-hidden rounded-3xl border border-white/10 lg:block">
          <Image
            src="/hero-ai-professional.jpg"
            alt="A business owner smiling while he replies to customer enquiries on his laptop"
            fill
            sizes="(min-width: 1024px) 480px, 1px"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}

// 3. The problem
export function HomeProblem() {
  return (
    <Section tone="light" id="problem">
      <SectionHeading
        tone="light"
        eyebrow="The problem"
        title="Where customers get lost"
        intro="Most businesses do not lose customers on purpose. It happens in small ways, every day."
      />
      <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[1fr_1fr]">
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {problems.map(({ icon: Icon, title, body }) => (
            <li key={title} className={cardClass("light")}>
              <Icon size={28} aria-hidden="true" className="text-gold-700" />
              <h3 className="mt-3 font-display text-xl font-bold">{title}</h3>
              <p className="mt-2 text-base leading-relaxed text-ink">{body}</p>
            </li>
          ))}
        </ul>
        <div className="relative hidden min-h-80 overflow-hidden rounded-2xl md:block">
          <Image
            src="/case-study-realestate.jpg"
            alt="Two busy office workers at a desk covered in paper files"
            fill
            sizes="(min-width: 1024px) 540px, (min-width: 768px) 100vw, 1px"
            className="object-cover"
          />
        </div>
      </div>
    </Section>
  );
}

// 4. Two large choices
export function HomeChoices() {
  const choices = [
    {
      icon: Briefcase,
      title: "I am a professional",
      body: "Realtors, insurance advisors, immigration consultants and mortgage advisors.",
      href: audienceHref("professional"),
    },
    {
      icon: Store,
      title: "I run a business",
      body: "Restaurants, banquet halls and small and medium businesses.",
      href: audienceHref("business"),
    },
  ];

  return (
    <Section tone="dark" id="choose">
      <SectionHeading
        tone="dark"
        title="Which one are you?"
        intro="Pick one. We will show you how we can help."
      />
      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {choices.map(({ icon: Icon, title, body, href }) => (
          <Link
            key={title}
            href={href}
            className="group flex flex-col rounded-3xl border-2 border-gold-500/60 bg-navy-950 p-8 transition-colors hover:border-gold-400 hover:bg-navy-800 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-gold-400 sm:p-10"
          >
            <Icon size={40} aria-hidden="true" className="text-gold-400" />
            <span className="mt-5 font-display text-2xl font-extrabold text-cream sm:text-3xl">
              {title}
            </span>
            <span className="mt-3 text-lg leading-relaxed text-cream/80">{body}</span>
            <span className="mt-6 inline-flex items-center gap-2 text-lg font-bold text-gold-400">
              This is me
              <ArrowRight
                size={20}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              />
            </span>
          </Link>
        ))}
      </div>
    </Section>
  );
}

// 5. Services, each with a link
export function HomeServices() {
  return (
    <Section tone="light" id="services">
      <SectionHeading
        tone="light"
        eyebrow="Services"
        title="What we can set up for you"
        intro="Pick what you need. We set it up and connect it together."
      />
      <ul className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map(({ icon: Icon, title, body, topic, linkLabel }) => (
          <li key={title} className={`flex flex-col ${cardClass("light")}`}>
            <Icon size={30} aria-hidden="true" className="text-gold-700" />
            <h3 className="mt-3 font-display text-xl font-bold">{title}</h3>
            <p className="mt-2 flex-1 text-base leading-relaxed text-ink">{body}</p>
            <Link
              href={`/contact?topic=${topic}`}
              className="mt-5 inline-flex min-h-11 items-center gap-2 font-bold text-navy-900 underline decoration-gold-700 decoration-2 underline-offset-4 hover:text-gold-700"
            >
              {linkLabel}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

// 6. How it works in 4 steps
export function HomeHowItWorks() {
  return (
    <Section tone="dark" id="how-it-works">
      <SectionHeading tone="dark" eyebrow="How it works" title="Four simple steps" />
      <ol className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <li key={step.title} className={cardClass("dark")}>
            <span
              aria-hidden="true"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-500 font-display text-xl font-extrabold text-navy-950"
            >
              {i + 1}
            </span>
            <h3 className="mt-4 font-display text-xl font-bold text-cream">
              <span className="sr-only">Step {i + 1}: </span>
              {step.title}
            </h3>
            <p className="mt-2 text-base leading-relaxed text-cream/80">{step.body}</p>
          </li>
        ))}
      </ol>
      <p className="mt-8 text-center text-lg text-cream/80">
        Most setups take 1 to 2 weeks after the planning call.
      </p>
    </Section>
  );
}

// 7. Why GoEasyAI
export function HomeWhyUs() {
  return (
    <Section tone="dark" id="why-goeasyai">
      <SectionHeading tone="dark" eyebrow="Why GoEasyAI" title="Why people choose us" />
      <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {reasons.map(({ icon: Icon, title, body }) => (
          <li key={title} className={cardClass("dark")}>
            <Icon size={30} aria-hidden="true" className="text-gold-400" />
            <h3 className="mt-3 font-display text-xl font-bold text-cream">{title}</h3>
            <p className="mt-2 text-base leading-relaxed text-cream/80">{body}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

// 8. Demo: Restaurant OS
export function HomeDemo() {
  const linkBase =
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-6 py-3 text-base font-bold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-navy-900";

  return (
    <Section tone="light" id="restaurant-os-demo">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
        <div>
          <SectionHeading
            tone="light"
            align="left"
            eyebrow="Demo"
            title="See our Restaurant OS"
            intro="Your own restaurant system, with online orders that come straight to you."
          />
          <ul className="mt-6 flex flex-col gap-3 text-lg">
            {restaurantOsFeatures.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <Check size={22} aria-hidden="true" className="mt-1 shrink-0 text-gold-700" />
                {feature}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row" data-wa-avoid>
            <a
              href={RESTAURANT_OS_DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${linkBase} bg-navy-900 text-cream hover:bg-navy-800`}
            >
              Try the demo
              <ExternalLink size={18} aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href={RESTAURANT_OS_ORDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${linkBase} border-2 border-navy-900 text-navy-900 hover:bg-navy-900/5`}
            >
              Try online ordering
              <ExternalLink size={18} aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
          <p className="mt-4 text-base text-ink">Demo with sample data.</p>
        </div>

        <a
          href={RESTAURANT_OS_DEMO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="block overflow-hidden rounded-2xl border border-navy-900/15 shadow-lg focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-navy-900"
        >
          <Image
            src="/home/restaurant-os-demo.webp"
            alt="Restaurant OS demo screen for the sample restaurant Ember & Crust, with views for the owner, kitchen, waiter and driver"
            width={1040}
            height={556}
            sizes="(min-width: 1024px) 540px, 100vw"
            className="h-auto w-full"
          />
          <span className="sr-only"> (opens the demo in a new tab)</span>
        </a>
      </div>
    </Section>
  );
}
