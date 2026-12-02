"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const groups = [
  {
    label: "Automation platforms",
    skills: ["n8n", "Make (Integromat)", "Zapier", "Bubble"],
  },
  {
    label: "AI & agents",
    skills: [
      "OpenAI API",
      "Claude / Anthropic API",
      "Claude Code",
      "Prompt Engineering",
      "Vector Databases",
      "Voiceflow",
      "Vapi",
      "Retell AI",
    ],
  },
  {
    label: "Data & integrations",
    skills: ["Airtable", "Supabase", "Notion API", "Webhooks & APIs"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-28">
      <SectionHeading number="04" eyebrow="Stack" title="Tools I use" />

      <div className="grid gap-10 md:grid-cols-3">
        {groups.map((group, gi) => (
          <motion.div
            key={group.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: gi * 0.08 }}
          >
            <h3 className="border-b border-foreground pb-3 text-sm font-semibold uppercase tracking-widest">
              {group.label}
            </h3>
            <ul>
              {group.skills.map((skill) => (
                <li key={skill} className="border-b border-border py-2.5 text-muted">
                  {skill}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
