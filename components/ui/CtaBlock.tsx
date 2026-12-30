import type { ReactNode } from "react";
import Section, { SectionHeading, type Tone } from "@/components/ui/Section";
import CtaButtons from "@/components/ui/CtaButtons";

type CtaBlockProps = {
  tone: Tone;
  title: ReactNode;
  text?: ReactNode;
  id?: string;
  /** Extra content under the buttons, e.g. the contact form. */
  children?: ReactNode;
};

/** A call to action band: heading, short text and the three buttons. */
export default function CtaBlock({ tone, title, text, id, children }: CtaBlockProps) {
  return (
    <Section tone={tone} id={id}>
      <SectionHeading tone={tone} title={title} intro={text} />
      <CtaButtons tone={tone} className="mt-8" />
      {children}
    </Section>
  );
}
