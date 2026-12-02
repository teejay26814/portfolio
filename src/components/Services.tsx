"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const services = [
  {
    title: "Workflow automation",
    description:
      "I connect the apps you already use, like Airtable, Gmail, Google Calendar and WhatsApp, using n8n, Make or Zapier. Data moves between them without anyone copying it across.",
  },
  {
    title: "AI agents",
    description:
      "Agents on GPT or Claude that do actual work. They qualify a lead, look up an answer in your documents, book an appointment, or hand over to a person when they should.",
  },
  {
    title: "Chatbots and voice assistants",
    description:
      "Chat for your website, WhatsApp or Telegram, and voice agents that pick up your phone line. They handle support, orders and bookings when you can't.",
  },
  {
    title: "Custom internal tools",
    description:
      "Triage systems, report generators and data pipelines built around how your business already works, instead of software you have to bend yourself around.",
  },
];

export default function Services() {
  return (
    <section id="services" className="border-y border-border bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-28">
        <SectionHeading
          number="02"
          eyebrow="Services"
          title="What I can build for you"
          subtitle="Start with whatever eats the most of your week. I design it, build it, and hand it over with monitoring already switched on."
        />

        <div className="grid border-t border-border sm:grid-cols-2">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
              className={`border-b border-border py-8 sm:px-8 ${
                i % 2 === 0 ? "sm:border-r sm:pl-0" : "sm:pr-0"
              }`}
            >
              <h3 className="text-xl font-semibold">{service.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
