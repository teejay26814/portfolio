"use client";

import { motion } from "framer-motion";
import { Workflow, Sparkles, Database } from "lucide-react";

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

      <div className="grid gap-6 md:grid-cols-3">
        {groups.map((group, gi) => (
          <motion.div
            key={group.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: gi * 0.08 }}
            className="rounded-2xl border border-border bg-surface p-6"
          >
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-xl border border-border bg-background p-2.5 text-accent">
                <group.icon size={20} />
              </div>
              <h3 className="font-semibold">{group.label}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-border bg-background px-3 py-1.5 text-sm text-muted transition-colors hover:border-accent hover:text-foreground"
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
