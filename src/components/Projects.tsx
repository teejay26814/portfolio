"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Play, ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";

const featured = {
  title: "BrightSmile Dental — WhatsApp Lead to Booking Suite",
  problem:
    "A two-branch dental clinic paid for high-value implant and Invisalign leads, but WhatsApp enquiries sat unanswered for hours, booking meant manual back-and-forth across two locations and four dentists, and 1,200 patient records sat dormant with no recall system.",
  solution:
    "An AI agent on WhatsApp (Twilio, Claude via OpenRouter) reads each conversation, qualifies the procedure and urgency, checks live Airtable availability, and books the right dentist at the right branch — backed by automated day-before reminders and a weekly campaign that reaches out to dormant patients.",
  result:
    "Every lead gets an instant, correctly-routed reply instead of a multi-hour wait, no-show-prone appointments get a reminder before they're missed, and the dormant patient list becomes an active recall channel.",
  tags: ["n8n", "WhatsApp (Twilio)", "Claude (OpenRouter)", "Airtable", "AI Agent", "Telegram"],
  image: "/projects/brightsmile-dental/brightsmile-n8n-workflow.png",
  imageAlt: "The n8n workflow behind the BrightSmile Dental WhatsApp booking suite",
  link: "https://youtu.be/tF9ZOYHYQuA?si=vMxTQ1R9HcH3UO5w",
};

const projects = [
  {
    title: "Plumbing Co — AI Customer Support Operation",
    problem:
      "After-hours enquiries went unanswered, and bookings, quotes, and emergencies all funnelled through one overloaded inbox.",
    solution:
      "One AI assistant behind both website chat and Telegram. It quotes services and prices from a Pinecone knowledge base, books appointments against live Google Calendar availability, saves every lead to Airtable — and messages about gas leaks or burst pipes skip the queue with instant Gmail and Telegram alerts.",
    result:
      "Enquiries are answered and booked at any hour, and the knowledge base re-syncs itself from Google Drive every night.",
    tags: ["n8n", "Claude (OpenRouter)", "Pinecone", "Google Calendar", "Airtable", "Telegram"],
    image: "/projects/plumbing-co/plumbing-co-n8n-workflow.jpg",
    imageAlt: "The n8n workflow powering the plumbing support assistant",
    link: "https://www.loom.com/share/163727ff41794a7f81e0797f518ea7ec",
  },
  {
    title: "CareBridge Africa — AI Health Triage Bot",
    problem:
      "People often can't tell whether symptoms need a hospital visit — and many prefer sending a voice note to typing.",
    solution:
      "A Telegram bot that takes symptoms by text or voice, checks the patient's visit history, classifies urgency with safe advice, and lists nearby hospitals.",
    result:
      "Open cases get automatic daily check-ins, and the team gets a weekly email report.",
    tags: ["n8n", "Telegram", "OpenRouter", "Groq Whisper", "Airtable", "Serper.dev"],
    image: "/projects/carebridge/carebridge-n8n-overview.jpg",
    imageAlt: "The n8n workflow behind the CareBridge triage bot",
    link: "https://www.loom.com/share/e19a0e0ffc904da5954b56172a6aafe7",
  },
  {
    title: "AI CRM — Lead Capture & Qualification",
    problem: "Inbound leads sat unanswered for hours, and quiet ones were forgotten.",
    solution:
      "An AI agent qualifies every Telegram lead on arrival, pings a sales rep the moment one is hot, and follows up with unresponsive leads every 6 hours.",
    result:
      "Every lead is scored, tracked in Airtable, and reported to the team daily and weekly.",
    tags: ["n8n", "Telegram", "OpenRouter", "AI Agent", "Airtable", "Gmail"],
    image: "/projects/ai-crm/ai-crm-workflow.jpg",
    imageAlt: "The n8n workflow powering the AI CRM",
    link: "https://www.loom.com/share/d9c75bac77d143eb814f3f84e9ac5754",
  },
  {
    title: "Mama Tee's Kitchen — Voice AI Ordering Agent",
    problem: "The restaurant missed orders whenever staff were too busy to pick up the phone.",
    solution:
      "A VAPI voice agent answers every call — trained on the menu, prices, and delivery zones — and n8n routes each outcome into Airtable as an order, reservation, or callback.",
    result:
      "Calls get answered even during the lunch rush, and every order is logged without note-taking.",
    tags: ["VAPI", "n8n", "Airtable", "GPT-4.1", "Deepgram", "Webhooks"],
    image: "/projects/mama-tees-kitchen/mama-tees-kitchen-n8n-workflow.jpg",
    imageAlt: "The n8n workflow routing voice orders into Airtable",
    link: "https://www.loom.com/share/ea30fe4186154e5bb8aff2af29feab72",
  },
  {
    title: "Gym Subscription Renewal Automation",
    problem: "Staff tracked membership expiry dates by hand, and members lapsed without a reminder.",
    solution:
      "An n8n workflow onboards new members into Airtable, then runs a daily check that sends renewal reminders and keeps every member's status current.",
    result: "Members get reminded before they lapse and a confirmation email when they renew.",
    tags: ["n8n", "Airtable", "Gmail", "WhatsApp"],
    image: "/projects/gym-renewal-n8n-workflow.png",
    imageAlt: "The n8n workflow handling gym membership renewals",
    link: "https://www.loom.com/share/8a2d52b69c954d5e8025cdb761382e59",
  },
];

function CaseStudy({
  problem,
  solution,
  result,
}: {
  problem: string;
  solution: string;
  result: string;
}) {
  const rows = [
    { label: "Problem", text: problem, dot: "bg-rose-400" },
    { label: "Built", text: solution, dot: "bg-accent" },
    { label: "Result", text: result, dot: "bg-emerald-400" },
  ];
  return (
    <dl className="mt-4 space-y-3 text-sm text-muted">
      {rows.map((row) => (
        <div key={row.label}>
          <dt className="mb-0.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-foreground/80">
            <span className={`h-1.5 w-1.5 rounded-full ${row.dot}`} />
            {row.label}
          </dt>
          <dd className="leading-relaxed">{row.text}</dd>
        </div>
      ))}
    </dl>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="mt-5 flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <span
          key={tag}
          className="rounded-md border border-border bg-white/[0.03] px-2 py-1 font-mono text-[11px] text-muted"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

function WatchDemo() {
  return (
    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent-2 transition-colors group-hover:text-foreground">
      <Play size={14} className="fill-current" />
      Watch the demo
      <ArrowUpRight
        size={14}
        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </span>
  );
}

function PlayBadge() {
  return (
    <span className="absolute inset-0 grid place-items-center bg-background/0 transition-colors duration-300 group-hover:bg-background/40">
      <span className="grid h-14 w-14 scale-90 place-items-center rounded-full bg-white/90 text-background opacity-0 shadow-xl transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
        <Play size={20} className="ml-0.5 fill-current" />
      </span>
    </span>
  );
}

const cardHover =
  "transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-2xl hover:shadow-accent/10";

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-24 sm:py-28">
      <SectionHeading
        eyebrow="Selected work"
        title="Systems running for real businesses"
        subtitle="Every build below has a recorded walkthrough — click any card to watch it run."
      />

      <motion.a
        href={featured.link}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className={`glow-border group mb-6 grid overflow-hidden rounded-3xl border border-border bg-surface md:grid-cols-2 ${cardHover}`}
      >
        <div className="relative min-h-64 w-full overflow-hidden border-b border-border bg-background md:border-b-0 md:border-r">
          <Image
            src={featured.image}
            alt={featured.imageAlt}
            fill
            quality={95}
            sizes="(max-width: 768px) 100vw, 576px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <PlayBadge />
        </div>
        <div className="flex flex-col p-6 sm:p-9">
          <span className="gradient-bg mb-4 inline-flex w-fit rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
            Featured project
          </span>
          <h3 className="text-xl font-semibold leading-snug sm:text-2xl">{featured.title}</h3>
          <CaseStudy
            problem={featured.problem}
            solution={featured.solution}
            result={featured.result}
          />
          <Tags tags={featured.tags} />
          <WatchDemo />
        </div>
      </motion.a>

      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((project, i) => (
          <motion.a
            key={project.title}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
            className={`group flex flex-col overflow-hidden rounded-3xl border border-border bg-surface ${cardHover}`}
          >
            <div className="relative aspect-video w-full overflow-hidden border-b border-border bg-background">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                quality={95}
                sizes="(max-width: 640px) 100vw, (max-width: 1152px) 50vw, 550px"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <PlayBadge />
            </div>
            <div className="flex flex-1 flex-col p-6 sm:p-7">
              <h3 className="text-lg font-semibold leading-snug">{project.title}</h3>
              <CaseStudy
                problem={project.problem}
                solution={project.solution}
                result={project.result}
              />
              <div className="mt-auto">
                <Tags tags={project.tags} />
                <WatchDemo />
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
