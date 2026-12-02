"use client";

import { motion } from "framer-motion";
import { PackageCheck, PlayCircle, BellRing } from "lucide-react";
import SectionHeading from "./SectionHeading";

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
    <section id="about" className="mx-auto max-w-6xl px-6 py-24 sm:py-28">
      <div className="grid gap-12 md:grid-cols-2 md:items-center">
        <div>
          <SectionHeading
            align="left"
            eyebrow="About"
            title={
              <>
                I turn repetitive business processes into{" "}
                <span className="gradient-text">automated systems.</span>
              </>
            }
          />
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="-mt-4 text-muted"
          >
            I work mainly with n8n, Make, and the OpenAI and Anthropic APIs, building
            complete automations: customer support assistants, voice ordering agents,
            lead qualification pipelines, and scheduled workflows that keep data in
            sync. Every system I hand over includes failure alerts and regular
            reports, so you know it&apos;s working — and hear about it immediately when
            something needs attention.
          </motion.p>
        </div>

        <div className="space-y-4">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group flex items-start gap-4 rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent/40"
            >
              <div className="rounded-xl bg-accent/10 p-2.5 text-accent ring-1 ring-accent/20 transition-colors group-hover:bg-accent/20">
                <item.icon size={20} />
              </div>
              <div>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm text-muted">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
