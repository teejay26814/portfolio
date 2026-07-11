"use client";

import { motion } from "framer-motion";
import { Bot, Workflow, MessageSquare, Cog } from "lucide-react";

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
    <section id="services" className="mx-auto max-w-6xl px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="mb-12 text-center"
      >
        <span className="text-sm font-semibold uppercase tracking-widest text-accent">
          Services
        </span>
        <h2 className="mt-4 text-2xl font-semibold sm:text-3xl">What I can build for you</h2>
      </motion.div>

      <div className="grid gap-6 sm:grid-cols-2">
        {services.map((service, i) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="group rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-lg hover:shadow-accent/5"
          >
            <div className="mb-4 inline-flex rounded-xl border border-border bg-background p-3 text-accent">
              <service.icon size={22} />
            </div>
            <h3 className="text-lg font-semibold">{service.title}</h3>
            <p className="mt-2 text-sm text-muted">{service.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
