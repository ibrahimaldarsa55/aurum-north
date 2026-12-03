import { CalendarDays } from "lucide-react";
import { site } from "@/lib/site";

/** Small secondary link to the booking page, shown under the free preview buttons. */
export function BookCallLink({ className = "" }: { className?: string }) {
  return (
    <a
      href={site.bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-2 text-base text-white/70 ${className}`}
    >
      <CalendarDays aria-hidden className="size-4 text-gold" />
      <span>
        Prefer to talk?{" "}
        <span className="font-medium text-gold underline-offset-4 transition-colors group-hover:text-gold-light group-hover:underline">
          Book a 10-min call
        </span>
      </span>
    </a>
  );
}
