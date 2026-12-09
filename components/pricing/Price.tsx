"use client";

import { Fragment } from "react";
import {
  currencySymbols,
  formatAmount,
  formatPrice,
  lowestBuildPrice,
  plans,
  projectBuilds,
  type Money,
} from "@/lib/pricing";
import { useCurrency } from "@/lib/currency";

/** A price in the visitor's selected currency, e.g. "CA$1,650". */
export function Price({ price }: { price: Money }) {
  const currency = useCurrency();
  return <>{formatPrice(price, currency)}</>;
}

/**
 * Large display price: the currency prefix is set smaller than the figure so big
 * numbers stay elegant (and fit on mobile) while the currency is always visible.
 */
export function DisplayPrice({ price, className = "" }: { price: Money; className?: string }) {
  const currency = useCurrency();
  return (
    <span className={className}>
      <span className="mr-1 align-[0.55em] text-[0.42em] tracking-wide">{currencySymbols[currency]}</span>
      {formatAmount(price, currency)}
    </span>
  );
}

/** The selected currency's code, e.g. "CAD". */
export function CurrencyCode() {
  return <>{useCurrency()}</>;
}

/**
 * Renders copy from lib/content.ts that contains price tokens, so text kept in
 * plain .ts files still follows the switcher:
 *   {plan:<id>}  → that care plan's monthly price
 *   {build:<id>} → that build's starting price
 *   {lowestPlan} / {lowestBuild}
 */
export function PriceText({ text }: { text: string }) {
  const currency = useCurrency();
  const parts = text.split(/(\{[a-zA-Z]+(?::[a-z-]+)?\})/);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\{([a-zA-Z]+)(?::([a-z-]+))?\}$/);
        let money: Money | undefined;
        if (m?.[1] === "plan") money = plans.find((p) => p.id === m[2])?.price;
        else if (m?.[1] === "build") money = projectBuilds.find((b) => b.id === m[2])?.startingAt;
        else if (m?.[1] === "lowestPlan") money = plans[0].price;
        else if (m?.[1] === "lowestBuild") money = lowestBuildPrice;
        return <Fragment key={i}>{money ? formatPrice(money, currency) : part}</Fragment>;
      })}
    </>
  );
}
