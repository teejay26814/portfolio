"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Play } from "lucide-react";

const projects = [
  {
    title: "Plumbing Co — AI Customer Support Operation",
    problem:
      "A plumbing business was losing after-hours enquiries and handling bookings, quotes, and emergencies through one overloaded inbox.",
    solution:
      "I built a single AI assistant behind both the website chat and Telegram. It answers from a Pinecone knowledge base of services, pricing, and policies, books appointments against live Google Calendar availability, and saves every lead to Airtable. Messages mentioning gas leaks or burst pipes skip the queue and trigger immediate Gmail and Telegram alerts.",
    result:
      "Enquiries get answered and booked at any hour, and the knowledge base re-syncs itself from Google Drive every night — three coordinated n8n workflows, no manual upkeep.",
    tags: ["n8n", "Claude (OpenRouter)", "Pinecone", "Google Calendar", "Airtable", "Telegram"],
    image: "/projects/plumbing-co/plumbing-co-n8n-workflow.jpg",
    link: "https://www.loom.com/share/163727ff41794a7f81e0797f518ea7ec",
  },
  {
    title: "CareBridge Africa — AI Health Triage Bot",
    problem:
      "People often can't tell whether symptoms need a hospital visit, and many prefer sending a voice note to typing.",
    solution:
      "I built a Telegram bot that takes symptoms by text or voice (transcribed with Groq Whisper), pulls the patient's visit history from Airtable for context, and classifies urgency as EMERGENCY, URGENT, or NON-URGENT with safe general advice. It also finds nearby hospitals via Google Places.",
    result:
      "Open cases get automatic daily check-ins (better / same / worse), the team receives a weekly email report, and any workflow failure alerts me on Telegram and Gmail within minutes.",
    tags: ["n8n", "Telegram", "OpenRouter", "Groq Whisper", "Airtable", "Serper.dev"],
    image: "/projects/carebridge/carebridge-n8n-overview.jpg",
    link: "https://www.loom.com/share/e19a0e0ffc904da5954b56172a6aafe7",
  },
  {
    title: "AI CRM — Lead Capture & Qualification",
    problem:
      "Inbound leads were sitting unanswered for hours, and nobody was following up with the ones that went quiet.",
    solution:
      "I built an n8n pipeline that captures leads from Telegram, has an AI agent qualify each one on arrival, and pings a sales rep the moment a hot lead comes in. Unresponsive leads get a context-aware follow-up message every 6 hours instead of being forgotten.",
    result:
      "Every lead is scored, tracked in Airtable, and followed up automatically, with daily and weekly pipeline reports emailed to the team.",
    tags: ["n8n", "Telegram", "OpenRouter", "AI Agent", "Airtable", "Gmail"],
    image: "/projects/ai-crm/ai-crm-workflow.jpg",
    link: "https://www.loom.com/share/d9c75bac77d143eb814f3f84e9ac5754",
  },
  {
    title: "Mama Tee's Kitchen — Voice AI Ordering Agent",
    problem:
      "A Nigerian restaurant was missing orders whenever staff were too busy to pick up the phone.",
    solution:
      "I set up a VAPI voice agent that answers every inbound call, trained on the full menu, prices, opening hours, delivery zones, and payment methods. After each call, an n8n workflow parses the outcome and routes it into the right Airtable table — orders, reservations, or callback requests — with the customer's details and timestamp.",
    result:
      "Calls get answered even during the lunch rush, and every order lands in Airtable without anyone taking notes.",
    tags: ["VAPI", "n8n", "Airtable", "GPT-4.1", "Deepgram", "Webhooks"],
    image: "/projects/mama-tees-kitchen/mama-tees-kitchen-n8n-workflow.jpg",
    link: "https://www.loom.com/share/ea30fe4186154e5bb8aff2af29feab72",
  },
  {
    title: "Gym Subscription Renewal Automation",
    problem:
      "Gym staff were tracking membership expiry dates by hand and members were lapsing without ever getting a reminder.",
    solution:
      "I built an n8n workflow that onboards new members via webhook into Airtable (details and profile photo included), then runs a daily check that sends renewal reminders and keeps each member's status current: active, expiring soon, or expired.",
    result:
      "Members get reminded before they lapse and a confirmation email when they renew — staff no longer track any of it manually.",
    tags: ["n8n", "Airtable", "Gmail", "WhatsApp"],
    image: "/projects/gym-renewal-n8n-workflow.png",
    link: "https://www.loom.com/share/8a2d52b69c954d5e8025cdb761382e59",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="mb-12 text-center"
      >
        <span className="text-sm font-semibold uppercase tracking-widest text-accent">
          Projects
        </span>
        <h2 className="mt-4 text-2xl font-semibold sm:text-3xl">Selected work</h2>
      </motion.div>

      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((project, i) => (
          <motion.a
            key={project.title}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:border-accent/50"
          >
            <div className="relative aspect-video w-full overflow-hidden border-b border-border bg-surface">
              <Image
                src={project.image}
                alt={`${project.title} — workflow overview`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1152px) 50vw, 550px"
                className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-lg font-semibold">{project.title}</h3>
              <div className="mt-3 space-y-2 text-sm text-muted">
                <p>
                  <span className="font-medium text-foreground">The problem: </span>
                  {project.problem}
                </p>
                <p>
                  <span className="font-medium text-foreground">What I built: </span>
                  {project.solution}
                </p>
                <p>
                  <span className="font-medium text-foreground">The result: </span>
                  {project.result}
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border px-3 py-1 text-xs text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent">
                <Play size={14} className="fill-current" />
                Watch the demo
              </span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
