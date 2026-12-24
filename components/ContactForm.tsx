"use client";

import { motion } from "framer-motion";
import LeadForm from "@/components/LeadForm";

type ContactFormProps = {
  /** Pre-fills the message field, e.g. with the plan the visitor clicked. */
  initialMessage?: string;
  className?: string;
};

// The /contact form: the shared LeadForm with the same fade-in it always had.
export default function ContactForm({
  initialMessage = "",
  className = "",
}: ContactFormProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={className}
    >
      <LeadForm initialMessage={initialMessage} />
    </motion.div>
  );
}
