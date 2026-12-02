"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const highlights = [
  {
    title: "I build the whole thing",
    description:
      "Intake, the AI logic, error alerts and reporting. Nothing goes live without monitoring.",
  },
  {
    title: "You can watch it run",
    description:
      "Each project here has a recorded walkthrough of the system doing its job.",
  },
  {
    title: "I hear about failures first",
    description:
      "Every workflow pings me the moment something errors, so I can fix it before you notice.",
  },
];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-28">
      <SectionHeading number="01" eyebrow="About" title="Less copy and paste. Fewer missed messages." />

      <div className="grid gap-12 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="space-y-4 text-lg leading-relaxed text-muted"
        >
          <p>
            Most of my clients are small teams doing the same jobs by hand every day:
            replying to enquiries, booking appointments, chasing leads, updating
            spreadsheets.
          </p>
          <p>
            I take those jobs off their plate using n8n, Make, and the OpenAI and
            Anthropic APIs. That might be a support assistant, a voice agent that
            takes orders, or a scheduled workflow that keeps your data in sync.
            Whatever it is, you get failure alerts and regular reports with it, so you
            always know it&apos;s working.
          </p>
        </motion.div>

        <ul className="border-t border-border">
          {highlights.map((item, i) => (
            <motion.li
              key={item.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="grid grid-cols-[2rem_1fr] border-b border-border py-5"
            >
              <span className="text-sm font-semibold text-accent">0{i + 1}</span>
              <div>
                <h3 className="font-medium">{item.title}</h3>
                <p className="mt-1 text-sm text-muted">{item.description}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
