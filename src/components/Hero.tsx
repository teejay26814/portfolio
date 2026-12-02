"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowDown, CheckCircle2, PhoneCall, MessageCircle } from "lucide-react";
import BookCallButton from "./BookCallButton";

const stats = [
  { value: "6", label: "Automation systems built & demoed" },
  { value: "24/7", label: "Customers answered, even after hours" },
  { value: "100%", label: "Projects with a recorded demo" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden px-6 pb-20 pt-24 sm:pt-32"
    >
      <div aria-hidden className="grid-bg pointer-events-none absolute inset-0" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-10%] top-1/3 h-[360px] w-[360px] rounded-full bg-accent-2/10 blur-[110px]"
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-8 sm:gap-14 md:grid-cols-[1.25fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center text-center md:block md:text-left"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-muted">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for new projects
          </span>

          <h1 className="mt-5 text-[2.1rem] font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            AI agents that answer, book &amp; follow up{" "}
            <span className="gradient-text">while you run the business.</span>
          </h1>

          <p className="order-last mx-auto mt-6 max-w-xl text-base text-muted sm:text-lg md:mx-0">
            I&apos;m <span className="font-medium text-foreground">Tolulope Fatoyinbo</span>, an
            AI &amp; automation developer. I build WhatsApp and voice agents, lead
            qualification pipelines, and n8n workflows for small businesses — with
            monitoring built in, so nothing breaks quietly.
          </p>

          <div className="mt-7 flex w-full flex-col items-center gap-3 sm:mt-9 sm:w-auto sm:flex-row sm:justify-center md:justify-start">
            <BookCallButton size="lg" label="Book a free 30-min call" />
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-white/[0.03] px-6 py-4 text-sm font-medium transition-colors hover:border-accent/60 hover:text-foreground"
            >
              See the work
              <ArrowDown size={16} />
            </a>
          </div>
          <p className="mt-3 text-xs text-muted">
            No prep needed — bring the task you&apos;re tired of doing by hand.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative order-first mx-auto md:order-none md:ml-auto"
        >
          <div className="glow-border relative h-24 w-24 rounded-[1.5rem] bg-surface p-1 sm:h-72 sm:w-72 sm:p-2 lg:h-80 lg:w-80">
            <Image
              src="/headshot.jpg"
              alt="Tolulope Fatoyinbo"
              width={320}
              height={320}
              priority
              className="h-full w-full rounded-[1.2rem] object-cover sm:rounded-[1.6rem]"
            />
          </div>

          <div className="animate-float absolute -left-10 top-8 hidden items-center gap-2.5 rounded-xl border border-border bg-surface/90 px-3.5 py-2.5 text-xs shadow-xl shadow-black/40 backdrop-blur sm:flex">
            <MessageCircle size={16} className="text-emerald-400" />
            <div>
              <p className="font-medium">WhatsApp lead booked</p>
              <p className="text-muted">Implant consult · Tue 10:30</p>
            </div>
          </div>
          <div
            className="animate-float absolute -right-6 bottom-10 hidden items-center gap-2.5 rounded-xl border border-border bg-surface/90 px-3.5 py-2.5 text-xs shadow-xl shadow-black/40 backdrop-blur sm:flex"
            style={{ animationDelay: "1.5s" }}
          >
            <PhoneCall size={16} className="text-accent-2" />
            <div>
              <p className="font-medium">Voice order logged</p>
              <p className="text-muted">Answered during lunch rush</p>
            </div>
          </div>
          <div
            className="animate-float absolute -bottom-5 left-4 hidden items-center gap-2 rounded-full border border-border bg-surface/90 px-3 py-1.5 text-xs shadow-xl shadow-black/40 backdrop-blur sm:flex"
            style={{ animationDelay: "3s" }}
          >
            <CheckCircle2 size={14} className="text-accent" />
            Error alerts on every workflow
          </div>
        </motion.div>
      </div>

      <motion.dl
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.35 }}
        className="relative mx-auto mt-16 grid w-full max-w-6xl grid-cols-3 gap-3 sm:gap-6"
      >
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-border bg-white/[0.02] px-3 py-4 text-center sm:px-6 sm:py-5 md:text-left"
          >
            <dt className="sr-only">{stat.label}</dt>
            <dd className="gradient-text text-2xl font-semibold sm:text-3xl">{stat.value}</dd>
            <dd className="mt-1 text-[11px] leading-snug text-muted sm:text-sm">{stat.label}</dd>
          </div>
        ))}
      </motion.dl>
    </section>
  );
}
