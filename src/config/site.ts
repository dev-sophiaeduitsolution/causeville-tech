import {
  Accessibility,
  Blocks,
  BrainCircuit,
  Building2,
  Compass,
  Earth,
  Gauge,
  Globe,
  HandHeart,
  Handshake,
  HeartHandshake,
  Landmark,
  Layers,
  Megaphone,
  MessagesSquare,
  Network,
  Palette,
  Scaling,
  ShieldCheck,
  Smartphone,
  Target,
  UsersRound,
  Workflow,
} from "lucide-react";

import type {
  Audience,
  Differentiator,
  NavItem,
  ServiceCategory,
  SocialLink,
} from "@/types";

/**
 * Resolve the canonical site origin.
 *
 * Order of precedence:
 *   1. NEXT_PUBLIC_SITE_URL  — set this once the real domain is live.
 *   2. VERCEL_PROJECT_PRODUCTION_URL — injected automatically by Vercel.
 *   3. localhost — development fallback.
 *
 * No domain is hard-coded, because the production domain has not been
 * purchased yet. See README → "Environment variables".
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/$/, "");

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return `https://${vercel.replace(/\/$/, "")}`;

  return "http://localhost:3000";
}

export const siteUrl = resolveSiteUrl();

/**
 * When the site's content was last meaningfully revised.
 *
 * Hard-coded on purpose. `new Date()` would make sitemap.xml render on every
 * request (Next.js treats it as an unstable value under Cache Components), and
 * a build timestamp would claim the content changed whenever we redeploy.
 * Bump this when the copy or services actually change.
 */
export const contentLastModified = new Date("2026-11-26T00:00:00.000Z");

export const siteConfig = {
  name: "CauseVille Tech",
  legalName: "CauseVille Tech",
  tagline: "Technology for Every Cause.",
  parentCompany: "Sophia Edu & IT Solutions",
  parentCompanyUrl: "https://www.sophia.edu-it.in",
  url: siteUrl,
  title: "CauseVille Tech | Nonprofit Technology & Digital Solutions",
  description:
    "CauseVille Tech builds technology for nonprofits, NGOs, charities and foundations — websites, custom platforms, AI and automation, integration and security that help mission-driven teams do more.",
  shortDescription:
    "Technology solutions for nonprofits, NGOs, charities, foundations and social-impact organizations.",
  keywords: [
    "nonprofit technology",
    "NGO technology solutions",
    "nonprofit web development",
    "charity digital transformation",
    "nonprofit software development",
    "donor management technology",
    "nonprofit AI solutions",
    "foundation technology partner",
    "social impact technology",
    "nonprofit IT services",
  ],
  /** Markets the brand actively serves. Used in copy and in JSON-LD areaServed. */
  markets: ["United States", "United Kingdom", "Europe", "Global"],
  locale: "en_US",
  themeColor: "#2B4BFE",
} as const;

/**
 * Contact details.
 *
 * These are intentionally `null`. Nothing is invented, and no component
 * renders a dead link: each field is only displayed once it holds a real
 * value. Fill these in when the official details are confirmed.
 */
export const contactDetails: {
  email: string | null;
  phone: string | null;
  address: string | null;
} = {
  email: null, // e.g. "hello@causevilletech.com"
  phone: null, // e.g. "+1 555 010 0000"
  address: null, // e.g. "City, Country"
};

/**
 * Social profiles.
 *
 * Deliberately empty — no placeholder URLs are published. Add an entry and it
 * appears in the footer automatically:
 *   { label: "LinkedIn", href: "https://www.linkedin.com/company/…" }
 */
export const socialLinks: SocialLink[] = [];

export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Why CauseVille", href: "#why-causeville" },
  { label: "Contact", href: "#contact" },
];

/**
 * Services.
 *
 * Every entry below is a repositioning of a capability that the parent
 * company, Sophia Edu & IT Solutions, actually offers (verified against its
 * published services list). Nothing here claims a capability the group does
 * not have.
 */
export const serviceCategories: ServiceCategory[] = [
  {
    id: "digital-presence",
    title: "Digital Presence & Experience",
    summary:
      "The public face of your mission — built to be fast, accessible and persuasive.",
    services: [
      {
        slug: "nonprofit-websites",
        title: "Nonprofit Website Development",
        description:
          "Modern, fast websites and web apps engineered with performance, accessibility and SEO in mind.",
        icon: Globe,
      },
      {
        slug: "mobile-apps",
        title: "Mission-Driven App Development",
        description:
          "Native and cross-platform mobile apps for field teams, volunteers and programme delivery.",
        icon: Smartphone,
      },
      {
        slug: "ux-accessibility",
        title: "UI/UX & Accessibility Design",
        description:
          "Conversion-focused design systems and UX research, designed so every supporter can take part.",
        icon: Accessibility,
      },
      {
        slug: "fundraising-platforms",
        title: "Donation & Fundraising Platforms",
        description:
          "Secure giving journeys, payment integration and checkout optimisation tuned for recurring support.",
        icon: HeartHandshake,
      },
    ],
  },
  {
    id: "intelligent-systems",
    title: "Intelligent Systems & Automation",
    summary:
      "Practical AI and automation that give small teams the capacity of much larger ones.",
    services: [
      {
        slug: "ai-data",
        title: "AI & Data Solutions",
        description:
          "Custom AI models, automation and data pipelines that turn programme data into decisions.",
        icon: BrainCircuit,
      },
      {
        slug: "operations-automation",
        title: "Programme & Operations Automation",
        description:
          "Workflow and process automation that removes manual admin and accelerates operations.",
        icon: Workflow,
      },
      {
        slug: "ai-assistants",
        title: "AI Assistants & Chatbots",
        description:
          "Conversational AI and assistants for beneficiary support, FAQs and helpdesk automation.",
        icon: MessagesSquare,
      },
      {
        slug: "custom-platforms",
        title: "Custom Platforms & SaaS",
        description:
          "Purpose-built platforms for case management, grants and impact tracking, engineered to scale.",
        icon: Blocks,
      },
    ],
  },
  {
    id: "integration-security",
    title: "Integration, Security & Growth",
    summary:
      "Connecting the systems you already run, protecting the data you hold, growing the reach you need.",
    services: [
      {
        slug: "api-integration",
        title: "Systems & API Integration",
        description:
          "Connect CRM, finance and donor tools with reliable APIs and dependable integration patterns.",
        icon: Network,
      },
      {
        slug: "cybersecurity",
        title: "Cybersecurity & Data Protection",
        description:
          "Security assessments, hardening and compliance guidance for the sensitive data you hold.",
        icon: ShieldCheck,
      },
      {
        slug: "digital-outreach",
        title: "Digital Outreach & Campaigns",
        description:
          "Analytics-driven campaigns and growth strategy that widen reach and lift sign-ups.",
        icon: Megaphone,
      },
      {
        slug: "brand-communications",
        title: "Brand & Communications",
        description:
          "Brand identity, messaging and positioning that make your mission unmistakable.",
        icon: Palette,
      },
    ],
  },
];

/** Flat list — used by the contact form's service picker and by JSON-LD. */
export const allServices = serviceCategories.flatMap((c) => c.services);

export const differentiators: Differentiator[] = [
  {
    title: "Built around your mission",
    description:
      "We start from your programmes and the outcomes you report on — not from a template we happen to resell.",
    icon: Target,
  },
  {
    title: "Scales with your organization",
    description:
      "Systems that fit a five-person charity today and still hold up when you are operating across regions.",
    icon: Scaling,
  },
  {
    title: "Practical, modern technology",
    description:
      "Current, well-supported tooling chosen for longevity and low running cost — never technology for its own sake.",
    icon: Compass,
  },
  {
    title: "Focused on efficiency",
    description:
      "We target the manual work that quietly consumes your team's week, and automate it away.",
    icon: Gauge,
  },
  {
    title: "A long-term partner",
    description:
      "Support that continues after launch, so your platform keeps earning its place year after year.",
    icon: Handshake,
  },
  {
    title: "Global collaboration",
    description:
      "We work with organizations across the US, UK and Europe, in the time zones and languages they operate in.",
    icon: Earth,
  },
];

export const audiences: Audience[] = [
  { title: "NGOs", icon: Earth },
  { title: "Nonprofit Organizations", icon: HandHeart },
  { title: "Charities", icon: HeartHandshake },
  { title: "Foundations", icon: Landmark },
  { title: "Social Enterprises", icon: Building2 },
  { title: "Community Organizations", icon: UsersRound },
  { title: "International Development", icon: Layers },
];

/** Links shown in the footer's "Legal" column. */
export const legalLinks: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
];
