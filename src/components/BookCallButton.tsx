import { CalendarDays } from "lucide-react";
import { CALENDLY_URL } from "@/lib/links";

type Props = {
  label?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
};

const sizes = {
  sm: "px-4 py-2 text-sm gap-2",
  md: "px-5 py-3 text-sm gap-2",
  lg: "px-6 py-3.5 text-base gap-2.5",
};

export default function BookCallButton({
  label = "Book a call",
  size = "md",
  className = "",
}: Props) {
  return (
    <a
      href={CALENDLY_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center rounded-md bg-accent font-medium text-white transition-colors hover:bg-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${sizes[size]} ${className}`}
    >
      <CalendarDays size={size === "lg" ? 18 : 16} />
      {label}
    </a>
  );
}
