"use client";

import { motion } from "framer-motion";
import { PackageCheck, PlayCircle, BellRing } from "lucide-react";

const highlights = [
  {
    icon: PackageCheck,
    title: "End-to-end delivery",
    description:
      "From intake and AI logic to error alerts and reporting — nothing ships without monitoring.",
  },
  {
    icon: PlayCircle,
    title: "A demo for every build",
    description:
      "Each project in this portfolio has a recorded walkthrough showing the system running.",
  },
  {
    icon: BellRing,
    title: "You hear about failures first",
    description:
      "Every workflow alerts me the moment something errors, so fixes happen before you notice.",
  },
];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24">
      <div className="grid gap-12 md:grid-cols-2 md:items-center">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-sm font-semibold uppercase tracking-widest text-accent">
            About
          </span>
          <h2 className="mt-4 text-2xl font-semibold leading-snug sm:text-3xl">
            I turn repetitive business processes into automated systems.
          </h2>
          <p className="mt-6 text-muted">
            I work mainly with n8n, Make, and the OpenAI and Anthropic APIs, building
            complete automations: customer support assistants, voice ordering agents,
            lead qualification pipelines, and scheduled workflows that keep data in
            sync. Every system I hand over includes failure alerts and regular
            reports, so you know it&apos;s working — and hear about it immediately when
            something needs attention.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-4"
        >
          {highlights.map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-4 rounded-2xl border border-border bg-surface p-5"
            >
              <div className="rounded-xl border border-border bg-background p-2.5 text-accent">
                <item.icon size={20} />
              </div>
              <div>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm text-muted">{item.description}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
