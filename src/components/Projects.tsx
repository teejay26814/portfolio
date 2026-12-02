"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";

const featured = {
  title: "BrightSmile Dental: WhatsApp lead-to-booking suite",
  problem:
    "A two-branch dental clinic paid for high-value implant and Invisalign leads, but WhatsApp enquiries sat unanswered for hours, booking meant manual back-and-forth across two locations and four dentists, and 1,200 patient records sat dormant with no recall system.",
  solution:
    "An AI agent on WhatsApp (Twilio, Claude via OpenRouter) reads each conversation, qualifies the procedure and urgency, checks live Airtable availability, and books the right dentist at the right branch. Day-before reminders go out automatically, and a weekly campaign reaches out to dormant patients.",
  result:
    "Leads get a reply within seconds instead of hours, sent to the right branch. Patients get reminded before their appointment, and the old patient list is now a working recall channel.",
  tags: ["n8n", "WhatsApp (Twilio)", "Claude (OpenRouter)", "Airtable", "AI Agent", "Telegram"],
  image: "/projects/brightsmile-dental/brightsmile-n8n-workflow.png",
  imageAlt: "The n8n workflow behind the BrightSmile Dental WhatsApp booking suite",
  link: "https://youtu.be/tF9ZOYHYQuA?si=vMxTQ1R9HcH3UO5w",
};

const projects = [
  {
    title: "Plumbing Co: AI customer support",
    problem:
      "After-hours enquiries went unanswered, and bookings, quotes, and emergencies all funnelled through one overloaded inbox.",
    solution:
      "One AI assistant behind both website chat and Telegram. It quotes services and prices from a Pinecone knowledge base, books appointments against live Google Calendar availability, saves every lead to Airtable. Messages about gas leaks or burst pipes skip the queue and trigger instant Gmail and Telegram alerts.",
    result:
      "Enquiries are answered and booked at any hour, and the knowledge base re-syncs itself from Google Drive every night.",
    tags: ["n8n", "Claude (OpenRouter)", "Pinecone", "Google Calendar", "Airtable", "Telegram"],
    image: "/projects/plumbing-co/plumbing-co-n8n-workflow.jpg",
    imageAlt: "The n8n workflow powering the plumbing support assistant",
    link: "https://www.loom.com/share/163727ff41794a7f81e0797f518ea7ec",
  },
  {
    title: "CareBridge Africa: AI health triage bot",
    problem:
      "People often can't tell whether symptoms need a hospital visit, and many would rather send a voice note than type.",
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
    title: "AI CRM: lead capture and qualification",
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
    title: "Mama Tee's Kitchen: voice ordering agent",
    problem: "The restaurant missed orders whenever staff were too busy to pick up the phone.",
    solution:
      "A VAPI voice agent answers every call. It knows the menu, prices and delivery zones, and n8n routes each outcome into Airtable as an order, reservation, or callback.",
    result:
      "Calls get answered even during the lunch rush, and every order is logged without note-taking.",
    tags: ["VAPI", "n8n", "Airtable", "GPT-4.1", "Deepgram", "Webhooks"],
    image: "/projects/mama-tees-kitchen/mama-tees-kitchen-n8n-workflow.jpg",
    imageAlt: "The n8n workflow routing voice orders into Airtable",
    link: "https://www.loom.com/share/ea30fe4186154e5bb8aff2af29feab72",
  },
  {
    title: "Gym membership renewals",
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
    { label: "Problem", text: problem },
    { label: "What I built", text: solution },
    { label: "Result", text: result },
  ];
  return (
    <dl className="mt-4 space-y-3 text-sm">
      {rows.map((row) => (
        <div key={row.label}>
          <dt className="font-medium text-foreground">{row.label}</dt>
          <dd className="mt-0.5 leading-relaxed text-muted">{row.text}</dd>
        </div>
      ))}
    </dl>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <p className="mt-5 text-xs leading-relaxed text-muted">{tags.join(" · ")}</p>
  );
}

function WatchDemo() {
  return (
    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent underline-offset-4 group-hover:underline">
      Watch the demo
      <ArrowUpRight size={15} />
    </span>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-28">
      <SectionHeading
        number="03"
        eyebrow="Work"
        title="Selected projects"
        subtitle="Each one has a recorded walkthrough. Click a project to watch it run."
      />

      <motion.a
        href={featured.link}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="group mb-12 grid gap-8 border-b border-border pb-12 md:grid-cols-[1.2fr_1fr]"
      >
        <div className="relative min-h-64 w-full overflow-hidden rounded-md border border-border bg-foreground md:min-h-full">
          <Image
            src={featured.image}
            alt={featured.imageAlt}
            fill
            quality={95}
            sizes="(max-width: 768px) 100vw, 620px"
            className="object-cover transition-opacity duration-300 group-hover:opacity-90"
          />
        </div>
        <div className="flex flex-col">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">Featured</p>
          <h3 className="mt-3 text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">{featured.title}</h3>
          <CaseStudy
            problem={featured.problem}
            solution={featured.solution}
            result={featured.result}
          />
          <Tags tags={featured.tags} />
          <WatchDemo />
        </div>
      </motion.a>

      <div className="grid gap-x-10 gap-y-14 sm:grid-cols-2">
        {projects.map((project, i) => (
          <motion.a
            key={project.title}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
            className="group flex flex-col"
          >
            <div className="relative aspect-video w-full overflow-hidden rounded-md border border-border bg-foreground">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                quality={95}
                sizes="(max-width: 640px) 100vw, (max-width: 1152px) 50vw, 550px"
                className="object-cover object-top transition-opacity duration-300 group-hover:opacity-90"
              />
            </div>
            <h3 className="mt-5 text-xl font-semibold leading-snug">{project.title}</h3>
            <CaseStudy
              problem={project.problem}
              solution={project.solution}
              result={project.result}
            />
            <div className="mt-auto">
              <Tags tags={project.tags} />
              <WatchDemo />
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
