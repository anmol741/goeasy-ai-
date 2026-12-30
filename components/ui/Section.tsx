import type { ReactNode } from "react";

export type Tone = "dark" | "light";

const toneClass: Record<Tone, string> = {
  dark: "bg-navy-900 text-cream",
  light: "bg-cream text-navy-900",
};

type SectionProps = {
  tone: Tone;
  id?: string;
  className?: string;
  children: ReactNode;
};

/** A full-width band. Pages alternate dark and light sections. */
export default function Section({
  tone,
  id,
  className = "",
  children,
}: SectionProps) {
  return (
    <section id={id} className={`py-16 sm:py-24 ${toneClass[tone]} ${className}`}>
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">{children}</div>
    </section>
  );
}

type SectionHeadingProps = {
  tone: Tone;
  title: ReactNode;
  intro?: ReactNode;
  eyebrow?: string;
  /** Heading id, for aria-labelledby. */
  id?: string;
  align?: "center" | "left";
};

export function SectionHeading({
  tone,
  title,
  intro,
  eyebrow,
  id,
  align = "center",
}: SectionHeadingProps) {
  const center = align === "center";
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <p
          className={`text-sm font-bold tracking-wide uppercase ${
            tone === "dark" ? "text-gold-400" : "text-gold-700"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className={`font-display text-3xl leading-tight font-extrabold sm:text-4xl ${
          eyebrow ? "mt-2" : ""
        } ${tone === "dark" ? "text-cream" : "text-navy-900"}`}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`mt-4 text-lg leading-relaxed ${
            tone === "dark" ? "text-cream/80" : "text-ink"
          }`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}

/** A card inside a section; matches the section's tone. */
export function cardClass(tone: Tone) {
  return tone === "dark"
    ? "rounded-2xl border border-white/10 bg-navy-950 p-6 sm:p-7"
    : "rounded-2xl border border-navy-900/10 bg-white p-6 shadow-sm sm:p-7";
}
