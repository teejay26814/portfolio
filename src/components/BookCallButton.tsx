import { CalendarDays } from "lucide-react";
import { CALENDLY_URL } from "@/lib/links";

type Props = {
  label?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
};

const sizes = {
  sm: "px-4 py-2 text-sm gap-2",
  md: "px-6 py-3 text-sm gap-2",
  lg: "px-7 py-4 text-base gap-2.5",
};

export default function BookCallButton({
  label = "Book a free call",
  size = "md",
  className = "",
}: Props) {
  return (
    <a
      href={CALENDLY_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`gradient-bg inline-flex items-center justify-center rounded-full font-semibold text-white shadow-lg shadow-accent/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-accent/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-2 ${sizes[size]} ${className}`}
    >
      <CalendarDays size={size === "lg" ? 20 : 16} />
      {label}
    </a>
  );
}
