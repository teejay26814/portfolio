"use client";

import { motion } from "framer-motion";
import { Bot, Workflow, MessageSquare, Cog } from "lucide-react";
import SectionHeading from "./SectionHeading";

const services = [
  {
    icon: Workflow,
    title: "Workflow Automation",
    description:
      "I connect the apps you already use — Airtable, Gmail, Google Calendar, WhatsApp — with n8n, Make, or Zapier, so data moves between them without anyone copying and pasting.",
  },
  {
    icon: Bot,
    title: "AI Agent Development",
    description:
      "Agents built on GPT and Claude that do real work: qualify a lead, look up an answer in your knowledge base, book an appointment, or escalate to a human when needed.",
  },
  {
    icon: MessageSquare,
    title: "Chatbot & Voice Assistants",
    description:
      "Chatbots for your website, WhatsApp, or Telegram, and voice agents that answer your phone line — handling support, orders, and bookings when you can't.",
  },
  {
    icon: Cog,
    title: "Custom AI Tools",
    description:
      "Internal tools built around your specific process — triage systems, report generators, data pipelines — rather than off-the-shelf software you have to adapt to.",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative mx-auto max-w-6xl px-6 py-24 sm:py-28">
      <SectionHeading
        eyebrow="Services"
        title="What I can build for you"
        subtitle="Pick the bottleneck that costs you the most time. I'll design the system, build it, and hand it over with monitoring switched on."
      />

      <div className="grid gap-5 sm:grid-cols-2">
        {services.map((service, i) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="group relative overflow-hidden rounded-2xl border border-border bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-2xl hover:shadow-accent/10"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/0 blur-3xl transition-colors duration-500 group-hover:bg-accent/20"
            />
            <div className="flex items-start justify-between">
              <div className="inline-flex rounded-xl bg-accent/10 p-3 text-accent ring-1 ring-accent/20">
                <service.icon size={22} />
              </div>
              <span className="font-mono text-xs text-muted/60">0{i + 1}</span>
            </div>
            <h3 className="mt-5 text-lg font-semibold">{service.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{service.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
