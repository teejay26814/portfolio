"use client";

import { motion } from "framer-motion";
import { Check, Clock, Video } from "lucide-react";
import BookCallButton from "./BookCallButton";
import { CALENDLY_URL } from "@/lib/links";

const points = [
  "Walk me through the task you're doing by hand today",
  "Get an honest answer on whether it can (and should) be automated",
  "Leave with a rough plan, tools, and timeline — no obligation",
];

const embedUrl = `${CALENDLY_URL}?hide_gdpr_banner=1&hide_landing_page_details=1&background_color=0e111a&text_color=eef1f8&primary_color=7c6cff`;

export default function BookCall() {
  return (
    <section id="book" className="relative mx-auto max-w-6xl px-6 py-24 sm:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/3 h-[420px] w-[720px] max-w-full -translate-x-1/2 rounded-full bg-accent/15 blur-[130px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6 }}
        className="glow-border relative grid overflow-hidden rounded-3xl border border-border bg-surface lg:grid-cols-[1fr_1.15fr]"
      >
        <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent-2">
            <span className="h-px w-6 bg-accent-2/60" />
            Book a call
          </span>
          <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Let&apos;s map out your <span className="gradient-text">first automation.</span>
          </h2>
          <p className="mt-4 text-muted">
            A free 30-minute video call. Pick any open slot — it lands straight in
            my calendar with a meeting link.
          </p>

          <ul className="mt-7 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-400/15 text-emerald-400">
                  <Check size={12} strokeWidth={3} />
                </span>
                <span className="text-foreground/90">{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap gap-4 text-xs text-muted">
            <span className="inline-flex items-center gap-1.5">
              <Clock size={14} /> 30 minutes
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Video size={14} /> Video call
            </span>
          </div>

          <BookCallButton size="lg" label="Open the booking page" className="mt-8 w-full sm:w-fit" />
        </div>

        <div className="border-t border-border bg-background/40 lg:border-l lg:border-t-0">
          <iframe
            src={embedUrl}
            title="Book a 30-minute call with Tolulope on Calendly"
            loading="lazy"
            className="block h-[680px] w-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
