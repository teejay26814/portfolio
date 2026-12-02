"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import BookCallButton from "./BookCallButton";
import {
  EMAIL,
  GITHUB_URL,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  WHATSAPP_URL,
  X_URL,
} from "@/lib/links";

function LinkedInIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function XIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
    </svg>
  );
}

function WhatsAppIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.149-.149.371-.397.55-.595.18-.198.247-.297.371-.495.124-.198.025-.371-.05-.52-.074-.149-.668-1.612-.916-2.207-.242-.579-.487-.5-.668-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.05 3.131 4.967 4.26 2.917 1.129 2.917.752 3.443.703.521-.05 1.758-.718 2.005-1.413.248-.694.248-1.289.173-1.413-.074-.123-.272-.198-.57-.347z" />
      <path d="M12.004 2C6.486 2 2 6.486 2 12.004c0 1.866.51 3.624 1.397 5.146L2.05 22l4.978-1.31a9.943 9.943 0 0 0 4.976 1.31c5.518 0 10.004-4.486 10.004-10.003C21.998 6.486 17.512 2 12.004 2zm0 18.165a8.142 8.142 0 0 1-4.146-1.13l-.297-.176-3.06.804.817-2.984-.193-.307a8.13 8.13 0 0 1-1.255-4.368c0-4.495 3.658-8.152 8.153-8.152 4.495 0 8.153 3.657 8.153 8.152 0 4.495-3.658 8.161-8.153 8.161z" />
    </svg>
  );
}

function InstagramIcon({ size = 22 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function GitHubIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

const socials = [
  { icon: WhatsAppIcon, href: WHATSAPP_URL, label: "WhatsApp" },
  { icon: LinkedInIcon, href: LINKEDIN_URL, label: "LinkedIn" },
  { icon: GitHubIcon, href: GITHUB_URL, label: "GitHub" },
  { icon: XIcon, href: X_URL, label: "X" },
  { icon: InstagramIcon, href: INSTAGRAM_URL, label: "Instagram" },
];

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 pb-8 pt-20 sm:px-6 sm:pt-28">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
      >
        <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-widest text-accent">
          <span className="text-muted">06</span>
          <span className="h-px w-8 bg-border" />
          Contact
        </p>
        <h2 className="mt-4 max-w-3xl text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
          Got something you&apos;re tired of doing by hand?
        </h2>
        <p className="mt-5 max-w-xl text-lg text-muted">
          Book a call, or if you&apos;d rather write, send me an email or a WhatsApp
          message. Tell me what you do manually today and I&apos;ll tell you whether
          it can be automated.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <BookCallButton size="lg" label="Book a free 30-min call" />
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex items-center justify-center gap-2 rounded-md border border-foreground/80 px-5 py-3.5 text-sm font-medium transition-colors hover:bg-foreground hover:text-background"
          >
            <Mail size={16} />
            {EMAIL}
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md border border-foreground/80 px-5 py-3.5 text-sm font-medium transition-colors hover:bg-foreground hover:text-background"
          >
            <WhatsAppIcon size={16} />
            WhatsApp
          </a>
        </div>
      </motion.div>

      <footer className="mt-24 flex flex-col gap-6 border-t border-border pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} Tolulope Fatoyinbo</span>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
              >
                <social.icon size={14} />
                {social.label}
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </section>
  );
}
