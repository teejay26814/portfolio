"use client";

import { motion } from "framer-motion";
import { Workflow, Sparkles, Database } from "lucide-react";
import SectionHeading from "./SectionHeading";

const groups = [
  {
    icon: Workflow,
    label: "Automation platforms",
    skills: ["n8n", "Make (Integromat)", "Zapier", "Bubble"],
  },
  {
    icon: Sparkles,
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
    icon: Database,
    label: "Data & integrations",
    skills: ["Airtable", "Supabase", "Notion API", "Webhooks & APIs"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-24 sm:py-28">
      <SectionHeading eyebrow="Stack" title="The tools I build with" />

      <div className="grid gap-5 md:grid-cols-3">
        {groups.map((group, gi) => (
          <motion.div
            key={group.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: gi * 0.08 }}
            className="rounded-2xl border border-border bg-surface p-6"
          >
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-accent/10 p-2.5 text-accent ring-1 ring-accent/20">
                <group.icon size={20} />
              </div>
              <h3 className="font-semibold">{group.label}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-border bg-white/[0.03] px-3 py-1.5 text-sm text-muted transition-colors hover:border-accent/60 hover:text-foreground"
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
