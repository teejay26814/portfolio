"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import BookCallButton from "./BookCallButton";

const facts = [
  "6 systems built for real businesses",
  "A recorded demo for each one",
  "Error alerts on every workflow",
];

export default function Hero() {
  return (
    <section id="home" className="px-5 pb-16 pt-24 sm:px-6 sm:pb-24 sm:pt-36">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.4fr_1fr] md:items-end md:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4">
            <Image
              src="/headshot.jpg"
              alt="Tolulope Fatoyinbo"
              width={64}
              height={64}
              priority
              className="h-14 w-14 rounded-full object-cover md:hidden"
            />
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              Tolulope Fatoyinbo
              <br className="md:hidden" />
              <span className="hidden md:inline"> · </span>
              AI &amp; automation developer
            </p>
          </div>

          <h1 className="mt-6 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            I build AI assistants and automations for{" "}
            <span className="text-accent">small businesses.</span>
          </h1>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <BookCallButton size="lg" label="Book a free 30-min call" />
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 px-2 py-3 text-sm font-medium underline-offset-4 hover:underline"
            >
              See my work <ArrowRight size={16} />
            </a>
          </div>
          <p className="mt-3 text-sm text-muted">
            Free. Pick any time that suits you on my calendar.
          </p>

          <p className="mt-10 max-w-xl text-lg leading-relaxed text-muted">
            WhatsApp agents that book appointments. Voice agents that take orders when
            nobody can get to the phone. Lead pipelines that follow up on their own.
            Every project on this page has a recorded demo, so you can see it working
            before we talk.
          </p>
        </motion.div>

        <motion.figure
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="hidden md:block"
        >
          <Image
            src="/headshot.jpg"
            alt="Tolulope Fatoyinbo"
            width={420}
            height={520}
            priority
            className="aspect-[4/5] w-full rounded-md object-cover"
          />
          <figcaption className="mt-3 flex justify-between text-xs text-muted">
            <span>Tolulope Fatoyinbo</span>
            <span>Available for projects</span>
          </figcaption>
        </motion.figure>
      </div>

      <ul className="mx-auto mt-14 grid max-w-6xl border-y border-border sm:grid-cols-3">
        {facts.map((fact, i) => (
          <li
            key={fact}
            className={`py-4 text-sm text-muted sm:px-5 sm:first:pl-0 ${
              i > 0 ? "border-t border-border sm:border-l sm:border-t-0" : ""
            }`}
          >
            {fact}
          </li>
        ))}
      </ul>
    </section>
  );
}
