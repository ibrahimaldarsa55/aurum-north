"use client";

import { currencies } from "@/lib/pricing";
import { setCurrency, useCurrency } from "@/lib/currency";

const labels = { CAD: "Canadian dollars", USD: "US dollars", EUR: "Euros" } as const;

/**
 * CAD | USD | EUR toggle. Every price on the site follows the selection,
 * and the choice is remembered across pages and visits (see lib/currency.ts).
 */
export function CurrencySwitcher({ className = "", size = "md" }: { className?: string; size?: "sm" | "md" }) {
  const currency = useCurrency();
  const pad = size === "sm" ? "px-3 py-1 text-[0.65rem]" : "px-4 py-1.5 text-xs";

  return (
    <div
      role="group"
      aria-label="Show prices in"
      className={`inline-flex items-center gap-1 rounded-full border border-line bg-ink-2/70 p-1 ${className}`}
    >
      {currencies.map((c) => {
        const active = c === currency;
        return (
          <button
            key={c}
            type="button"
            onClick={() => setCurrency(c)}
            aria-pressed={active}
            title={labels[c]}
            className={`min-w-12 rounded-full font-semibold tracking-[0.15em] transition-all duration-300 ease-luxe ${pad} ${
              active
                ? "bg-gradient-to-r from-gold to-gold-light text-ink shadow-[0_6px_20px_-8px_rgba(198,161,91,0.7)]"
                : "text-white/60 hover:text-gold-light"
            }`}
          >
            <span className="sr-only">{labels[c]} </span>
            <span aria-hidden={true}>{c}</span>
          </button>
        );
      })}
    </div>
  );
}
