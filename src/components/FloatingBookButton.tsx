"use client";

import { useEffect, useState } from "react";
import { CalendarDays } from "lucide-react";
import { CALENDLY_URL } from "@/lib/links";

// Fixed "Book a call" button: visible from first paint so booking never requires
// scrolling. It only hides while the booking section itself is on screen.
export default function FloatingBookButton() {
  const [bookingVisible, setBookingVisible] = useState(false);

  useEffect(() => {
    const book = document.getElementById("book");
    if (!book) return;
    const observer = new IntersectionObserver(
      ([entry]) => setBookingVisible(entry.isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(book);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={CALENDLY_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-hidden={bookingVisible}
      tabIndex={bookingVisible ? -1 : 0}
      className={`fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-md bg-accent px-4 py-3 text-sm font-medium text-white shadow-lg shadow-black/15 transition-all duration-300 hover:bg-foreground sm:bottom-6 sm:right-6 ${
        bookingVisible ? "pointer-events-none translate-y-4 opacity-0" : "opacity-100"
      }`}
    >
      <CalendarDays size={16} />
      Book a call
    </a>
  );
}
