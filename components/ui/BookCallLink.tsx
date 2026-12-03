import { CalendarDays } from "lucide-react";
import { site } from "@/lib/site";

/** Small secondary link to the booking page, shown under the free preview buttons. */
export function BookCallLink({ className = "" }: { className?: string }) {
  return (
    <a
      href={site.bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-gold-light ${className}`}
    >
      <CalendarDays aria-hidden className="size-4 text-gold" />
      Prefer to talk? Book a 10-min call
    </a>
  );
}
