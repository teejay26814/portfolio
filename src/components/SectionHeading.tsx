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
      <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-widest text-accent">
        <span className="text-muted">{number}</span>
        <span className="h-px w-8 bg-border" />
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-4 max-w-xl text-muted">{subtitle}</p>}
    </motion.div>
  );
}
