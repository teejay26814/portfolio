"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays } from "lucide-react";
import { CALENDLY_URL } from "@/lib/links";

// Sticky "Book a call" pill: visible from first paint so booking never requires
// scrolling. It only steps aside while the booking section itself is on screen.
export default function FloatingBookButton() {
  const [bookingVisible, setBookingVisible] = useState(false);

  useEffect(() => {
    const book = document.getElementById("book");
    const observer = new IntersectionObserver(
      ([entry]) => setBookingVisible(entry.isIntersecting),
      { threshold: 0.15 }
    );
    if (book) observer.observe(book);

    return () => observer.disconnect();
  }, []);

  const show = !bookingVisible;

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={CALENDLY_URL}
          target="_blank"
          rel="noopener noreferrer"
          // Short delay so it arrives just after the hero, drawing the eye.
          initial={{ opacity: 0, y: 24, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.9 }}
          transition={{ duration: 0.3, delay: 0.6 }}
          className="gradient-bg fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold text-white shadow-2xl shadow-accent/40 ring-1 ring-white/20 transition-transform hover:-translate-y-0.5 sm:bottom-8 sm:right-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
          </span>
          <CalendarDays size={16} />
          Book a free call
        </motion.a>
      )}
    </AnimatePresence>
  );
}
