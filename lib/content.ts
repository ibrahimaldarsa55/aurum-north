import {
  Blocks,
  CodeXml,
  Compass,
  ClipboardList,
  Gauge,
  LifeBuoy,
  MessageSquare,
  MonitorSmartphone,
  Palette,
  PencilRuler,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Wrench,
  LayoutTemplate,
  Car,
  Scissors,
  Store,
  UtensilsCrossed,
  House,
  Briefcase,
  ShoppingCart,
  Landmark,
  MonitorPlay,
  MousePointerClick,
  type LucideIcon,
} from "lucide-react";
import {
  budgetRangeLabel,
  budgetRanges,
  buildOptionLabel,
  planOptionLabel,
  plans,
  projectBuilds,
  type Currency,
} from "./pricing";

/* ------------------------------------------------------------------ */
/* Industries                                                          */
/* ------------------------------------------------------------------ */

export const industries: { icon: LucideIcon; name: string; body: string }[] = [
  { icon: Car, name: "Automotive", body: "Detailing, dealerships and auto services that need bookings and visual proof." },
  { icon: Scissors, name: "Beauty & Wellness", body: "Salons, spas and clinics where online booking and ambience matter." },
  { icon: Store, name: "Retail", body: "Boutiques and showrooms connecting in-store experience with online discovery." },
  { icon: UtensilsCrossed, name: "Restaurants & Hospitality", body: "Menus, reservations and atmosphere that bring guests through the door." },
  { icon: House, name: "Real Estate", body: "Agents and brokerages showcasing listings and building personal brands." },
  { icon: Briefcase, name: "Professional Services", body: "Law, accounting and consulting firms that win on credibility and clarity." },
  { icon: ShoppingCart, name: "E-commerce", body: "Shopify and online stores engineered for discovery and conversion." },
  { icon: Landmark, name: "Corporate", body: "Established companies needing structured, scalable, on-brand websites." },
];

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export type Service = {
  id: string;
  icon: LucideIcon;
  title: string;
  short: string;
  intro: string;
  benefits: string[];
  deliverables: string[];
};

export const services: Service[] = [
  {
    id: "web-development",
    icon: CodeXml,
    title: "Website Development",
    short:
      "Custom, high-performance websites built on modern frameworks and engineered to grow with your business.",
    intro:
      "Your website is often the first serious conversation a client has with your business. We build custom sites with clean, modern code that load fast, rank well and present you with the polish your clients expect.",
    benefits: [
      "Bespoke design — no recycled templates",
      "Fast load times and strong Core Web Vitals",
      "Search-friendly structure and metadata",
      "Content you can update without a developer",
    ],
    deliverables: ["Custom design & build", "CMS integration", "Analytics setup", "SEO foundations"],
  },
  {
    id: "wordpress",
    icon: LayoutTemplate,
    title: "WordPress Development",
    short:
      "Tailored WordPress sites with custom themes and an editing experience your team will actually enjoy.",
    intro:
      "WordPress remains one of the most flexible platforms for businesses that publish often. We build lean, custom themes rather than bloated page-builder stacks, so your site stays fast, secure and easy to manage.",
    benefits: [
      "Custom, lightweight themes",
      "Intuitive editing with structured content blocks",
      "Security hardening and sensible plugin choices",
      "Migration from existing sites with care for SEO",
    ],
    deliverables: ["Custom theme", "Block editor setup", "Plugin audit", "Training session"],
  },
  {
    id: "shopify",
    icon: ShoppingBag,
    title: "Shopify & E-commerce",
    short:
      "Elegant online stores designed to convert — from product discovery through to a frictionless checkout.",
    intro:
      "Great e-commerce is equal parts storytelling and conversion engineering. We design and develop Shopify stores that showcase your products beautifully and make buying effortless on every device.",
    benefits: [
      "Conversion-focused product and collection pages",
      "Theme customization or fully custom builds",
      "Payments, shipping and tax configured for the markets you sell to",
      "App integrations chosen for real value, not clutter",
    ],
    deliverables: ["Store design", "Theme development", "Product setup", "Launch checklist"],
  },
  {
    id: "ui-ux",
    icon: PencilRuler,
    title: "UI/UX Design",
    short:
      "Interfaces grounded in research and refined in detail, so every interaction feels considered.",
    intro:
      "Good design is how something works, not just how it looks. We map user journeys, wireframe key flows and craft high-fidelity interfaces that make your product or website clear, intuitive and enjoyable.",
    benefits: [
      "User journey mapping and information architecture",
      "Wireframes and interactive prototypes",
      "Accessible, consistent design systems",
      "Developer-ready design files",
    ],
    deliverables: ["UX audit", "Wireframes", "UI design", "Clickable prototype"],
  },
  {
    id: "branding",
    icon: Palette,
    title: "Branding & Digital Design",
    short:
      "Distinctive visual identities that position your business with confidence across every touchpoint.",
    intro:
      "A coherent brand earns trust before a word is read. We develop logos, typography, colour systems and digital assets that give your business a recognisable, premium presence online and offline.",
    benefits: [
      "Logo and visual identity design",
      "Typography and colour systems",
      "Social media and marketing templates",
      "Concise brand guidelines",
    ],
    deliverables: ["Logo suite", "Brand guidelines", "Social templates", "Digital assets"],
  },
  {
    id: "maintenance",
    icon: Wrench,
    title: "Maintenance & Optimization",
    short:
      "Ongoing care that keeps your site secure, fast and current — so you can focus on running your business.",
    intro:
      `Launch is the beginning, not the end. Our monthly care plans cover updates, backups, security, monitoring, performance and content changes, keeping your website healthy as your business evolves. Plans start at {lowestPlan}/month — see Pricing for full details.`,
    benefits: [
      "Regular updates and security patches",
      "Backups and uptime monitoring",
      "Performance and speed optimization",
      "Priority help with content and small changes",
    ],
    deliverables: [...plans.map((p) => `${p.name} · {plan:${p.id}}/mo`), "Month-to-month"],
  },
];

/* ------------------------------------------------------------------ */
/* Why choose us                                                       */
/* ------------------------------------------------------------------ */

export const reasons = [
  {
    icon: Sparkles,
    title: "Professional design",
    body: "Considered typography, spacing and detail that position your business as the premium choice.",
  },
  {
    icon: Blocks,
    title: "Customized solutions",
    body: "Every project is shaped around your goals, audience and workflow — never a one-size template.",
  },
  {
    icon: MonitorSmartphone,
    title: "Responsive by default",
    body: "Layouts designed and tested for phones, tablets and large screens from the very first sketch.",
  },
  {
    icon: Gauge,
    title: "Performance & optimization",
    body: "Lean code, optimized media and SEO foundations so your site is fast and easy to find.",
  },
  {
    icon: MessageSquare,
    title: "Clear communication",
    body: "Work directly with the founder. Plain-language updates, clear timelines and no hand-offs.",
  },
  {
    icon: LifeBuoy,
    title: "Ongoing support",
    body: "Flexible care plans after launch, so your website keeps performing as your business grows.",
  },
];

/* ------------------------------------------------------------------ */
/* Process                                                             */
/* ------------------------------------------------------------------ */

export const process = [
  {
    icon: MessageSquare,
    title: "Discovery & consultation",
    body: "We start with a conversation about your business, audience, goals and constraints. You leave with clarity on what is needed and why.",
    outputs: ["Discovery call", "Goals & requirements", "Initial recommendations"],
  },
  {
    icon: ClipboardList,
    title: "Strategy & planning",
    body: "We define scope, sitemap, content needs and a realistic timeline, then agree on a clear proposal before any design begins.",
    outputs: ["Project proposal", "Sitemap & content plan", "Timeline & milestones"],
  },
  {
    icon: Compass,
    title: "Design",
    body: "Wireframes establish structure; high-fidelity designs bring your brand to life. You review and refine at each stage.",
    outputs: ["Wireframes", "Visual design", "Interactive prototype"],
  },
  {
    icon: CodeXml,
    title: "Development",
    body: "Designs are built into a fast, accessible, responsive website using modern, maintainable code and the right platform for you.",
    outputs: ["Front-end build", "CMS / Shopify setup", "Content population"],
  },
  {
    icon: ShieldCheck,
    title: "Testing & launch",
    body: "We test across browsers and devices, check performance and accessibility, then manage a smooth, carefully staged launch.",
    outputs: ["QA across devices", "Performance checks", "Go-live & handover"],
  },
  {
    icon: Rocket,
    title: "Ongoing support",
    body: "After launch we remain available for updates, improvements and maintenance through flexible care plans.",
    outputs: ["Training", "Care plans", "Continuous improvement"],
  },
];

/* ------------------------------------------------------------------ */
/* Concept projects                                                    */
/* ------------------------------------------------------------------ */

export type ProjectVariant = "automotive" | "luxury" | "corporate" | "horology";

export type Project = {
  slug: string;
  variant: ProjectVariant;
  name: string;
  category: string;
  summary: string;
  brief: string;
  approach: string[];
  features: string[];
  stack: string[];
  palette: { name: string; hex: string }[];
  /** Optional link to a live, deployed version of the concept. Opens in a new tab. */
  liveUrl?: string;
  /** Label for the live link button. Defaults to "View Live Concept". */
  liveLabel?: string;
  /** Optional headline capabilities shown as chips on the project card. */
  highlights?: string[];
};

export const projects: Project[] = [
  {
    slug: "vespera-horology",
    variant: "horology",
    name: "Vespera Horology — Caliber 01",
    liveUrl: "https://vespera-3d-flagship.vercel.app",
    liveLabel: "Launch Live 3D Experience",
    category: "3D Interactive Experience · Luxury horology flagship",
    summary:
      "A real-time 3D flagship for a fictional Swiss-inspired watch house: a fully procedural Three.js tourbillon you can orbit, take apart and configure live, right in the browser.",
    highlights: [
      "Real-time Three.js / WebGL tourbillon configurator",
      "Exploded-view engineering toggle",
      "Live material studio: 18K Gold · Grade-5 Titanium · Obsidian DLC",
      "Custom caseback engraving preview",
    ],
    brief:
      "Create a flagship launch experience for a fictional haute-horlogerie maison releasing a 150-piece flying tourbillon. Product photography alone can't convey a mechanism this intricate, so the watch itself has to become the interface: explorable, configurable and fast on any device.",
    approach: [
      "A procedurally modelled watch, from the fluted bezel and sapphire dome to the beating tourbillon, built in code with zero external 3D assets",
      "Physically based metals that blend smoothly between 18K Gold, Grade-5 Titanium and Obsidian DLC in real time",
      "An exploded-view toggle that separates crystal, bezel, dial, movement and caseback with floating technical callouts",
      "A live price configurator and caseback engraving that update the 3D model as the client types",
    ],
    features: [
      "360° orbit studio with touch & pinch controls",
      "Exploded-view engineering toggle",
      "Live material & dial studio",
      "Caseback engraving preview",
      "Live CAD price calculator",
      "Private allocation reservation drawer",
    ],
    stack: ["Next.js (App Router)", "Three.js · React Three Fiber · drei", "Tailwind CSS", "Vercel edge hosting"],
    palette: [
      { name: "Obsidian", hex: "#070709" },
      { name: "Champagne Gold", hex: "#D4AF37" },
      { name: "Titanium", hex: "#A9AEB4" },
    ],
  },
  {
    slug: "luxury-ecommerce",
    variant: "luxury",
    name: "Halden & Vale",
    liveUrl: "https://halden-vale-store.vercel.app",
    category: "Luxury e-commerce · Storefront concept",
    summary:
      "An editorial storefront concept for architectural objects and lighting — hand-made pendants, vessels and furniture for considered living, presented with gallery-like calm.",
    brief:
      "Create an online store for a fictional curator of hand-made lighting, vessels and furniture from small European workshops. It must feel as unhurried as a design gallery, convey material and craft, and still make buying a high-value piece simple.",
    approach: [
      "Gallery-style layouts with generous whitespace that let each object breathe",
      "Product pages that lead with materials, maker and proportion, not just price",
      "A curated collection grid spanning lighting, vessels and furniture",
      "Journal and newsletter touchpoints that build a slow-design story",
    ],
    features: [
      "Editorial homepage",
      "Curated product collection",
      "Material & maker storytelling",
      "Workshop newsletter sign-up",
    ],
    stack: ["Next.js storefront", "Headless commerce-ready (e.g. Shopify Storefront API)", "Vercel hosting"],
    palette: [
      { name: "Stone", hex: "#D9D3C6" },
      { name: "Bronze", hex: "#6B5236" },
      { name: "Charcoal", hex: "#2A2927" },
    ],
  },
  {
    slug: "corporate-business",
    variant: "corporate",
    name: "Harbourline Advisory",
    category: "Corporate services · Website concept",
    summary:
      "A confident, content-led website concept for a professional advisory firm, designed to build credibility and generate qualified enquiries.",
    brief:
      "Design a website for a fictional Toronto advisory firm that needs to explain complex services clearly, project authority, and guide decision-makers towards a consultation.",
    approach: [
      "Structured information architecture organized around client needs",
      "Clear service pages with outcomes-focused messaging",
      "Insights section designed to showcase expertise over time",
      "Prominent, low-friction consultation request",
    ],
    features: [
      "Service architecture",
      "Insights / articles hub",
      "Team & expertise pages",
      "Consultation request form",
    ],
    stack: ["WordPress", "Custom block theme", "Form integration"],
    palette: [
      { name: "Navy", hex: "#0F1B2D" },
      { name: "Mist", hex: "#E9EDF2" },
      { name: "Harbour Gold", hex: "#C6A15B" },
    ],
  },
  {
    slug: "automotive-detailing",
    variant: "automotive",
    name: "Nocturne Atelier",
    liveUrl: "https://nocturne-atelier-detailing.vercel.app",
    category: "Automotive detailing · Website concept",
    summary:
      "A high-impact website concept for a premium auto detailing studio, built around service packages and effortless online booking.",
    brief:
      "Design a website for a fictional high-end detailing studio in the GTA that needs to communicate craftsmanship, justify premium pricing and turn visitors into booked appointments.",
    approach: [
      "Dark, cinematic visual language that mirrors a freshly finished paint surface",
      "Tiered service packages presented side by side for easy comparison",
      "A short, three-step booking flow surfaced from every page",
      "Before/after gallery layout designed for strong visual proof",
    ],
    features: [
      "Service package comparison",
      "Booking request flow",
      "Before & after gallery",
      "Mobile-first layout",
    ],
    stack: ["Next.js", "Tailwind CSS", "Booking integration (e.g. Calendly)"],
    palette: [
      { name: "Graphite", hex: "#0E0F11" },
      { name: "Gloss", hex: "#E8E8E8" },
      { name: "Signal Gold", hex: "#C6A15B" },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* The Aurum North Difference                                          */
/* ------------------------------------------------------------------ */

export const differences: { icon: LucideIcon; kicker: string; title: string; body: string }[] = [
  {
    icon: MonitorPlay,
    kicker: "Risk-free preview",
    title: "See Your New Homepage Live Before You Pay",
    body: "Reserved for verified business owners and decision-makers. Start with a short form or a quick call — your choice. We will build a custom, clickable prototype of your new homepage and interactive quote flow before you commit a single dollar.",
  },
  {
    icon: MousePointerClick,
    kicker: "Built to convert",
    title: "Interactive Revenue Engines, Not Brochure Sites",
    body: "Custom package configurators and mobile booking flows engineered to turn visitors into booked appointments without phone tag.",
  },
  {
    icon: Gauge,
    kicker: "Speed, guaranteed",
    title: "14-Day Launch Guarantee & Sub-Second Speed",
    body: "Next.js edge engineering launched in 14 business days (or 3 months of Care Plan free).",
  },
];

/** Plain-language conditions shown beneath the launch guarantee. Edit to match your contract. */
export const launchGuaranteeTerms =
  "The 14-business-day clock starts once your content and approvals are in. Applies to standard website builds scoped in your proposal.";

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

/* ------------------------------------------------------------------ */
/* Contact form options                                                */
/* ------------------------------------------------------------------ */

/** Contact-form option that the "Request Your Free Live Preview" buttons preselect. */
export const freePreviewOption = "Free Homepage Preview";

/** Link to the contact form with the free homepage preview preselected. */
export const freePreviewHref = `/contact?service=${encodeURIComponent(freePreviewOption)}`;

/**
 * A form option. `value` is stable across currencies (links use it via ?service=);
 * `label` is what's shown and what's sent with the enquiry, in the selected currency.
 */
export type FormOption = { value: string; label: string };

const plain = (text: string): FormOption => ({ value: text, label: text });

/** Grouped "Service required" options, priced in the given currency. Links preselect via ?service=<value>. */
export function serviceOptionGroups(currency: Currency): { label: string; options: FormOption[] }[] {
  return [
    { label: "Free offers", options: [plain(freePreviewOption)] },
    {
      label: "One-time project builds",
      options: projectBuilds.map((b) => ({ value: `build-${b.id}`, label: buildOptionLabel(b, currency) })),
    },
    { label: "Services", options: services.filter((s) => s.id !== "maintenance").map((s) => plain(s.title)) },
    {
      label: "Monthly care plans",
      options: plans.map((p) => ({ value: `plan-${p.id}`, label: planOptionLabel(p, currency) })),
    },
    { label: "Other", options: [plain("Not sure yet")] },
  ];
}

/** Budget options in the given currency. Ranges are set in lib/pricing.ts. */
export function budgetOptions(currency: Currency): FormOption[] {
  return [
    ...budgetRanges.map((r) => ({ value: r.id, label: budgetRangeLabel(r, currency) })),
    plain("Not sure yet"),
  ];
}
