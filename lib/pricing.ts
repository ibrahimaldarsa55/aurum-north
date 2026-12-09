/**
 * Pricing & plans — the single source of truth.
 * Edit prices, inclusions and limits here; the Pricing page, home preview,
 * comparison table, services page, hero and contact form all read from this file.
 */

/* ------------------------------------------------------------------ */
/* Currencies                                                           */
/* ------------------------------------------------------------------ */

/**
 * Currencies offered by the switcher, in display order. Prices are fixed
 * (not live exchange rates) — set each one by hand below.
 */
export const currencies = ["CAD", "USD", "EUR"] as const;
export type Currency = (typeof currencies)[number];

/** Shown to visitors who haven't picked a currency yet. */
export const defaultCurrency: Currency = "CAD";

/** Prefix shown before every amount. Never a bare "$". */
export const currencySymbols: Record<Currency, string> = {
  CAD: "CA$",
  USD: "US$",
  EUR: "€",
};

/** A fixed price in every supported currency. */
export type Money = Record<Currency, number>;

export const pricingMeta = {
  billingNote: "Billed monthly. No long-term contract — cancel with 30 days' notice.",
};

export type Plan = {
  id: "starter" | "professional" | "premium";
  name: string;
  /** Per month, in each currency. */
  price: Money;
  tagline: string;
  idealFor: string;
  featured?: boolean;
  /** Short headline inclusions shown on the plan card. */
  includes: string[];
  /** The limits that keep each plan sustainable. Shown openly to clients. */
  limits: string[];
};

export const plans: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    price: { CAD: 139, USD: 99, EUR: 89 },
    tagline: "Essential care to keep your website secure and up to date.",
    idealFor: "Brochure websites that rarely change",
    includes: [
      "Monthly core, theme & plugin updates",
      "Weekly off-site backups",
      "Monthly uptime & broken-link check",
      "Email support",
    ],
    limits: [
      "1 website",
      "Backups kept for 30 days",
      "Content changes billed separately",
      "Replies within 3 business days",
    ],
  },
  {
    id: "professional",
    name: "Professional",
    price: { CAD: 275, USD: 199, EUR: 179 },
    tagline: "Proactive care plus hands-on content updates every month.",
    idealFor: "Growing businesses that update their site regularly",
    featured: true,
    includes: [
      "Everything in Starter",
      "Weekly updates & daily backups",
      "Security monitoring & malware scanning",
      "Up to 2 hours of content updates / month",
      "Priority support",
    ],
    limits: [
      "1 website",
      "Backups kept for 60 days",
      "Unused hours don't roll over",
      "Replies within 1 business day",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    price: { CAD: 479, USD: 349, EUR: 319 },
    tagline: "Complete peace of mind with performance monitoring and expanded support.",
    idealFor: "Revenue-critical sites and online stores",
    includes: [
      "Everything in Professional",
      "Performance monitoring & monthly speed report",
      "24/7 uptime monitoring with alerts",
      "Up to 4 hours of content updates / month",
      "Quarterly website review call",
    ],
    limits: [
      "1 website",
      "Backups kept for 90 days",
      "Unused hours don't roll over",
      "Same-business-day replies",
    ],
  },
];

/** Rows for the comparison table. `true` = included, `false` = not, string = detail. */
export const comparison: { feature: string; values: [string | boolean, string | boolean, string | boolean] }[] = [
  { feature: "Core, theme & plugin updates", values: ["Monthly", "Weekly", "Weekly"] },
  { feature: "Off-site backups", values: ["Weekly", "Daily", "Daily"] },
  { feature: "Backup retention", values: ["30 days", "60 days", "90 days"] },
  { feature: "Uptime monitoring", values: ["Monthly check", "Daily check", "24/7 with alerts"] },
  { feature: "Security monitoring & malware scans", values: [false, true, true] },
  { feature: "Content updates included", values: [false, "2 hrs / month", "4 hrs / month"] },
  { feature: "Performance monitoring & speed report", values: [false, false, true] },
  { feature: "Quarterly review call", values: [false, false, true] },
  { feature: "Support response time", values: ["3 business days", "1 business day", "Same business day"] },
];

/** Applies to every plan — keeps scope clear and plans profitable. */
export const planTerms = [
  "Each plan covers one website. Additional sites are quoted at a discounted rate.",
  "Included hours cover content edits, small layout tweaks and image swaps — not new pages, features or redesigns.",
  "Work beyond your included hours, and anything outside the plan, is quoted before it starts.",
  "Hosting, domains, premium plugin licences and third-party app fees are not included.",
  "Websites not built by us start with a one-time onboarding audit, quoted after a review.",
  "Support is provided during business hours, Monday – Friday, Eastern Time.",
];

/* ------------------------------------------------------------------ */
/* One-time project builds                                              */
/* ------------------------------------------------------------------ */

export type ProjectBuild = {
  id: "business-website" | "ecommerce-store" | "brand-design";
  title: string;
  /** Starting price in each currency. Edit here — cards, contact form and page copy update automatically. */
  startingAt: Money;
  description: string;
  includes: string[];
};

export const projectBuilds: ProjectBuild[] = [
  {
    id: "business-website",
    title: "Business & Service Website",
    startingAt: { CAD: 2050, USD: 1500, EUR: 1400 },
    description: "A bespoke website that presents your business with authority and turns visitors into enquiries.",
    includes: [
      "Custom design tailored to your brand",
      "Responsive Next.js or WordPress build",
      "On-page SEO foundations",
      "Lead & booking forms",
    ],
  },
  {
    id: "ecommerce-store",
    title: "E-Commerce & Shopify Store",
    startingAt: { CAD: 3850, USD: 2800, EUR: 2600 },
    description: "An elegant online store engineered to showcase your products and convert on every device.",
    includes: [
      "Custom storefront design",
      "Product & variant architecture",
      "Checkout setup",
      "Mobile conversion optimization",
    ],
  },
  {
    id: "brand-design",
    title: "Brand & UI/UX Design",
    startingAt: { CAD: 1650, USD: 1200, EUR: 1100 },
    description: "A distinctive identity and interface system that makes your business instantly recognisable.",
    includes: ["Visual identity", "Design system", "High-converting page layouts"],
  },
];

/** Contact-form option for a build, e.g. "Business & Service Website (from CA$2,050)". */
export function buildOptionLabel(b: ProjectBuild, currency: Currency) {
  return `${b.title} (from ${formatPrice(b.startingAt, currency)})`;
}

/** The cheapest build's starting price, in each currency. */
export const lowestBuildPrice = Object.fromEntries(
  currencies.map((c) => [c, Math.min(...projectBuilds.map((b) => b.startingAt[c]))]),
) as Money;

/* ------------------------------------------------------------------ */
/* Contact-form budget ranges                                           */
/* ------------------------------------------------------------------ */

export type BudgetRange = { id: string; min: Money | null; max: Money | null };

/**
 * Budget choices on the contact form. `null` = no limit on that side.
 * Each currency has its own rounded bounds; edit them freely.
 */
export const budgetRanges: BudgetRange[] = [
  { id: "under-3k", min: null, max: { CAD: 4000, USD: 3000, EUR: 2800 } },
  { id: "3k-7.5k", min: { CAD: 4000, USD: 3000, EUR: 2800 }, max: { CAD: 10000, USD: 7500, EUR: 7000 } },
  { id: "7.5k-15k", min: { CAD: 10000, USD: 7500, EUR: 7000 }, max: { CAD: 20000, USD: 15000, EUR: 14000 } },
  { id: "15k-plus", min: { CAD: 20000, USD: 15000, EUR: 14000 }, max: null },
];

/** e.g. "Under CA$4,000", "CA$4,000 – CA$10,000", "CA$20,000+". */
export function budgetRangeLabel(r: BudgetRange, currency: Currency) {
  if (r.min && r.max) return `${formatPrice(r.min, currency)} – ${formatPrice(r.max, currency)}`;
  if (r.max) return `Under ${formatPrice(r.max, currency)}`;
  return `${formatPrice(r.min!, currency)}+`;
}

export const pricingFaqs = [
  {
    q: "Do I need a subscription to work with you?",
    a: "No. One-time projects are completely independent. You own your website once the project is paid in full, and you can add a care plan later — or never.",
  },
  {
    q: "What counts as a content update?",
    a: "Text and image changes, adding a team member or product, updating opening hours, small layout adjustments and similar edits. New pages, new features or redesigns are quoted as separate projects.",
  },
  {
    q: "What happens if I need more than my included hours?",
    a: "We'll let you know before going over and provide a quote for the extra work, so there are never surprise charges.",
  },
  {
    q: "Can I change or cancel my plan?",
    a: "Yes. Plans are month-to-month. You can move up or down a plan, or cancel with 30 days' notice.",
  },
  {
    q: "Do the plans work with Shopify stores?",
    a: "Yes. Shopify handles platform updates and hosting, so for stores the plans focus on theme and app maintenance, content updates, performance and support.",
  },
];

/** Amount without the prefix, e.g. "1,650". Pair it with `currencySymbols[currency]`. */
export function formatAmount(price: Money, currency: Currency) {
  return price[currency].toLocaleString("en-US");
}

/** Amount with its currency prefix, e.g. "CA$1,650", "US$1,200", "€1,100". */
export function formatPrice(price: Money, currency: Currency) {
  return `${currencySymbols[currency]}${formatAmount(price, currency)}`;
}

/** Contact-form option for a care plan, e.g. "Care plan — Starter (CA$139/mo)". */
export function planOptionLabel(p: Plan, currency: Currency) {
  return `Care plan — ${p.name} (${formatPrice(p.price, currency)}/mo)`;
}
