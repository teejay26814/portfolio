"use client";

import { motion } from "framer-motion";

export default function SectionHeading({
  number,
  eyebrow,
  title,
  subtitle,
}: {
  number: string;
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      className="mb-12 max-w-2xl"
    >
      <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-muted">
        <span className="text-accent-2">{number}</span>
        <span className="h-px w-8 bg-border" />
        {eyebrow}
      </p>
      <h2 className="mt-4 font-serif text-4xl leading-[1.1] sm:text-5xl">{title}</h2>
      {subtitle && <p className="mt-4 max-w-xl text-muted">{subtitle}</p>}
    </motion.div>
  );
}
