"use client";

import { motion } from "framer-motion";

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
      "Prompt Engineering",
      "Vector Databases",
      "Voiceflow",
      "Vapi",
    ],
  },
  {
    label: "Data & integrations",
    skills: ["Airtable", "Notion API", "Webhooks & APIs"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="mb-12 text-center"
      >
        <span className="text-sm font-semibold uppercase tracking-widest text-accent">
          Skills &amp; Tools
        </span>
        <h2 className="mt-4 text-2xl font-semibold sm:text-3xl">The stack I build with</h2>
      </motion.div>

      <div className="mx-auto max-w-3xl space-y-8">
        {groups.map((group, gi) => (
          <motion.div
            key={group.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: gi * 0.08 }}
            className="flex flex-col items-center gap-3 sm:flex-row sm:items-baseline sm:gap-6"
          >
            <h3 className="w-44 shrink-0 text-center text-sm font-semibold text-foreground sm:text-right">
              {group.label}
            </h3>
            <div className="flex flex-wrap justify-center gap-3 sm:justify-start">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-border bg-surface px-4 py-2 text-sm text-muted transition-colors hover:border-accent hover:text-foreground"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
