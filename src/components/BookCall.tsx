"use client";

import { motion } from "framer-motion";
import BookCallButton from "./BookCallButton";
import { CALENDLY_URL } from "@/lib/links";

const points = [
  "Tell me about the task you're doing by hand right now.",
  "I'll tell you honestly whether it's worth automating.",
  "You leave with a rough plan: tools, timeline and cost.",
];

const embedUrl = `${CALENDLY_URL}?hide_gdpr_banner=1&hide_landing_page_details=1`;

export default function BookCall() {
  return (
    <section id="book" className="border-y border-border bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-6 sm:py-28 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-widest text-accent">
            <span className="text-muted">05</span>
            <span className="h-px w-8 bg-border" />
            Book a call
          </p>
          <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            30 minutes, free. Pick a time below.
          </h2>
          <p className="mt-4 text-muted">
            It&apos;s a video call. The booking goes straight into my calendar and you
            get the meeting link by email.
          </p>

          <ol className="mt-8 border-t border-border">
            {points.map((point, i) => (
              <li
                key={point}
                className="grid grid-cols-[2rem_1fr] border-b border-border py-4 text-sm"
              >
                <span className="text-sm font-semibold text-accent">0{i + 1}</span>
                <span>{point}</span>
              </li>
            ))}
          </ol>

          <BookCallButton
            size="lg"
            label="Open my booking page"
            className="mt-8 w-full sm:w-auto"
          />
        </motion.div>

        <div className="overflow-hidden rounded-md border border-border bg-white">
          <iframe
            src={embedUrl}
            title="Book a 30-minute call with Tolulope on Calendly"
            loading="lazy"
            className="block h-[700px] w-full"
          />
        </div>
      </div>
    </section>
  );
}
