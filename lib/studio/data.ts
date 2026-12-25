import type { EngagementType } from "@/lib/types/database";

export const STUDIO_CONFIG = {
  name: "Studio Chawin",
  shortName: "Studio Chawin",
  founderName: "Chawin Phaikeaw",
  founderRole: "Founder & Computer Engineering Student, KMITL",
  tagline: "Clean, fast websites, landing pages, and portfolios—built simply and honestly.",
  location: "Bangkok, Thailand · Working Worldwide",
  email: "europhaikeaw@gmail.com",
  /** Set once your Fastwork Thailand seller profile/gig URL is published. */
  fastworkUrl: null as string | null,
  responseTime: "24–48 hours",
  socials: {
    linkedin: "https://www.linkedin.com/in/chawin-phaikeaw-510482319/",
    github: "https://github.com/EuChawin",
    instagram: "https://www.instagram.com/eu.chxw_/",
  },
} as const;

export interface ServicePackage {
  name: string;
  priceThb: string;
  priceUsd: string;
  timeline: string;
  summary: string;
  highlights: string[];
}

export interface StudioService {
  slug: "landing-pages" | "business-websites" | "website-refresh";
  number: string;
  title: string;
  shortTitle: string;
  availability: "Available Now" | "Custom Proposal";
  tagline: string;
  problem: string;
  approach: string;
  startingThb: string;
  startingUsd: string;
  rangeThb: string;
  rangeUsd: string;
  timeline: string;
  deliverables: string[];
  packages: ServicePackage[];
  goodFit: string[];
  notAFit: string[];
  relatedProjectSlugs: string[];
}

export const STUDIO_SERVICES: StudioService[] = [
  {
    slug: "landing-pages",
    number: "01",
    title: "Portfolios & Landing Pages",
    shortTitle: "Landing Pages",
    availability: "Available Now",
    tagline:
      "Clean, mobile-ready personal portfolios, CVs, and focused landing pages—shipped fast without clunky website builders.",
    problem:
      "Many students, creators, and founders either have no website at all or rely on generic link-in-bio pages that don't reflect the quality of their work.",
    approach:
      "I use modern web frameworks (Next.js and Tailwind CSS) paired with AI-assisted workflows to move quickly, then review typography, mobile responsiveness, and every link myself before handover.",
    startingThb: "฿4,500",
    startingUsd: "$250",
    rangeThb: "฿4,500 – ฿9,500",
    rangeUsd: "$250 – $500",
    timeline: "5 – 10 days",
    deliverables: [
      "Clean responsive design (desktop, tablet, mobile)",
      "Modern Next.js & Tailwind CSS build",
      "Email contact form (e.g. Formspree)",
      "Basic SEO metadata & social link preview",
      "Optional light & dark mode toggle",
      "Deployment to Vercel/Netlify & full GitHub repo handover",
    ],
    packages: [
      {
        name: "Starter One-Page Site",
        priceThb: "฿4,500 – ฿6,500",
        priceUsd: "$250 – $350",
        timeline: "5 – 7 days",
        summary:
          "Best for a focused product launch, personal profile, or clean link hub that looks sharp on every screen.",
        highlights: [
          "1 custom-structured scrolling page",
          "Contact form & social/action links",
          "Basic SEO & fast static hosting setup",
          "2 rounds of revisions included",
        ],
      },
      {
        name: "Personal Portfolio (2–4 Pages)",
        priceThb: "฿7,000 – ฿9,500",
        priceUsd: "$350 – $500",
        timeline: "1 – 2 weeks",
        summary:
          "Ideal for students, designers, and freelancers who want dedicated pages for projects, background, and contact.",
        highlights: [
          "2–4 clean, consistent pages",
          "Organized project/work showcase",
          "Optional light/dark theme",
          "Full GitHub handover & walkthrough",
        ],
      },
    ],
    goodFit: [
      "Students, freelancers, creators, and founders needing a clean personal site",
      "Simple one-page product or service launches",
      "People who already have basic text/photos ready (or can share notes)",
    ],
    notAFit: [
      "Full online stores with shopping carts and payment gateways",
      "Custom web apps with complex user accounts or heavy backend logic",
      "Urgent 24-hour rush builds with undecided content",
    ],
    relatedProjectSlugs: ["zebra", "glyco"],
  },
  {
    slug: "business-websites",
    number: "02",
    title: "Small Business Websites",
    shortTitle: "Business Sites",
    availability: "Available Now",
    tagline:
      "Clear, trustworthy multi-page websites for small businesses, cafés, clinics, and local studios—easy to read and priced sensibly.",
    problem:
      "Small businesses often only have a Facebook page or an outdated, slow template site that feels awkward on phones and makes it hard for customers to find key info.",
    approach:
      "We keep things simple: clear pages that explain what you do, look trustworthy on mobile, make it easy to message or inquire, and live on hosting you own directly.",
    startingThb: "฿12,000",
    startingUsd: "$600",
    rangeThb: "฿12,000 – ฿25,000",
    rangeUsd: "$600 – $1,200",
    timeline: "2 – 3 weeks",
    deliverables: [
      "4–7 custom responsive pages",
      "Thai / English-ready structure (client provides copy)",
      "Inquiry or booking-request form routed to email or spreadsheet",
      "On-page SEO, sitemap & basic analytics",
      "Optional simple content-update setup",
      "Domain connection, deployment & full code handover",
    ],
    packages: [
      {
        name: "Standard Business Site (4–5 Pages)",
        priceThb: "฿12,000 – ฿18,000",
        priceUsd: "$600 – $850",
        timeline: "2 weeks",
        summary:
          "Home, About, Services, Work/Gallery, and Contact—everything a small business needs to look credible online.",
        highlights: [
          "4–5 responsive, fast-loading pages",
          "Inquiry form & LINE / phone / map links",
          "SEO basics & sitemap setup",
          "2 revision rounds included",
        ],
      },
      {
        name: "Business Site + Simple Content Setup (5–7 Pages)",
        priceThb: "฿19,000 – ฿25,000",
        priceUsd: "$900 – $1,200",
        timeline: "2 – 3 weeks",
        summary:
          "For businesses that want a slightly larger site plus an easy way to update text, services, or posts without editing code.",
        highlights: [
          "5–7 pages with consistent layout",
          "Simple editable content setup",
          "Inquiry routing to email / sheet",
          "Short walkthrough on how to update content",
        ],
      },
    ],
    goodFit: [
      "Small businesses, cafés, clinics, tutors, and independent studios",
      "Teams replacing slow, outdated templates with a clean modern site",
      "Clients comfortable sharing their business details, photos, and feedback",
    ],
    notAFit: [
      "Multi-vendor marketplaces, booking engines with live payment splits, or ERPs",
      "Projects needing full brand identity, logo design, or paid ads management",
      "Heavy custom backend systems requiring dedicated 24/7 support",
    ],
    relatedProjectSlugs: ["clearloop", "zebra"],
  },
  {
    slug: "website-refresh",
    number: "03",
    title: "Website Refresh & Fixes",
    shortTitle: "Refresh & Fixes",
    availability: "Available Now",
    tagline:
      "Polish an existing site that feels dated, breaks on mobile, or just needs clean spacing, faster images, and updated content.",
    problem:
      "Sometimes you don't need a full rebuild—just sharper typography, working mobile layouts, updated copy, and a faster, cleaner first impression.",
    approach:
      "You share your current site link or repository, I list the practical fixes in plain language, and you review a live preview before anything goes public.",
    startingThb: "฿3,500",
    startingUsd: "$180",
    rangeThb: "฿3,500 – ฿10,000",
    rangeUsd: "$180 – $500",
    timeline: "3 – 7 days",
    deliverables: [
      "Layout & typography cleanup for outdated pages",
      "Mobile & tablet responsiveness fixes",
      "Image compression & basic loading-speed cleanup",
      "Updating copy, links, buttons & contact forms",
      "Live preview link before publishing changes",
    ],
    packages: [
      {
        name: "Quick Page & Mobile Cleanup",
        priceThb: "฿3,500 – ฿5,500",
        priceUsd: "$180 – $300",
        timeline: "3 – 5 days",
        summary:
          "Fix awkward mobile spacing, broken links/forms, messy sections, and slow oversized images on 1–2 key pages.",
        highlights: [
          "1–2 key pages cleaned up",
          "Mobile overflow & alignment fixes",
          "Updated links, forms & image sizes",
          "Live preview before launch",
        ],
      },
      {
        name: "Full Visual Refresh (Up to 5 Pages)",
        priceThb: "฿6,000 – ฿10,000",
        priceUsd: "$320 – $500",
        timeline: "5 – 7 days",
        summary:
          "A cohesive visual polish across up to 5 existing pages—better typography, spacing, hierarchy, and updated copy.",
        highlights: [
          "Up to 5 pages refreshed visually",
          "Consistent fonts, colors & button styles",
          "Basic SEO & metadata cleanup",
          "2 revision rounds included",
        ],
      },
    ],
    goodFit: [
      "Sites that look fine on desktop but break or feel cramped on phones",
      "Modern HTML/React/Next.js sites needing a cleaner look without starting over",
      "Founders wanting quick, low-pressure improvements on a tight budget",
    ],
    notAFit: [
      "Legacy enterprise platforms or deeply broken custom PHP/WordPress plugins",
      "Security incident response or payment-system debugging",
      "Sites requiring full backend migrations",
    ],
    relatedProjectSlugs: ["glyco", "spire"],
  },
];

export const STUDIO_ADDONS = [
  {
    name: "Simple Monthly Care",
    priceThb: "฿1,200 – ฿2,500 / mo",
    priceUsd: "$50 – $120 / mo",
    summary:
      "Optional low-key maintenance after launch: small text/photo updates, adding new items or pages, keeping deployments healthy, and quick fixes.",
  },
  {
    name: "Free 15-Min Project Chat",
    priceThb: "Free (15 min)",
    priceUsd: "Free (15 min)",
    summary:
      "A quick, no-pressure chat over email, LINE, or a short call to talk through what you need and share a plain written quote.",
  },
] as const;

export const STUDIO_PROCESS = [
  {
    step: "01",
    title: "Discovery (15 min)",
    description:
      "Send a short note about what you want to build, your timeline, and your rough budget. We can chat briefly over email, LINE, or a quick call.",
  },
  {
    step: "02",
    title: "Simple Written Quote",
    description:
      "You get a plain-language scope: which pages are included, timeline, fixed price, and what isn't included—no surprise fees.",
  },
  {
    step: "03",
    title: "Live Preview Link",
    description:
      "Once the 50% deposit is set, I build the site and send a real clickable preview link so you can test it on both desktop and phone and request changes.",
  },
  {
    step: "04",
    title: "Launch & Full Handover",
    description:
      "After final approval, we connect your domain, deploy to your own hosting account, and hand over the full GitHub repo—plus optional monthly care if you want it.",
  },
] as const;

export const STUDIO_FAQS = [
  {
    q: "Are you an agency or a solo builder?",
    a: "Studio Chawin is just me—Chawin Phaikeaw, a Computer Engineering student at KMITL. I'm upfront about how I work: I use modern web frameworks and AI-assisted tools to build cleanly and keep starter prices accessible, while reviewing layouts, mobile responsiveness, forms, and links myself before anything goes live.",
  },
  {
    q: "Why are your case studies labeled as Competition, Program, or Hackathon projects?",
    a: "Transparency matters more than looking bigger than I am. While building Studio Chawin's client track record, I never present personal, academic, or competition projects as paid client engagements. Every project clearly states its real origin.",
  },
  {
    q: "How do hosting and domain costs work?",
    a: "You own your domain and hosting accounts directly—never locked under mine. For most static landing pages, portfolios, and small business sites, free tiers like Vercel or Netlify are often $0/mo, so your main ongoing cost is just the domain name (around $10–$15/yr).",
  },
  {
    q: "What are your payment terms and revision limits?",
    a: "Direct projects follow a simple 50/50 split: 50% deposit to start and 50% once you approve the live preview before final launch/handover. Packages include 2 rounds of revisions. Thai clients can also book via Fastwork Thailand escrow once the listing is live.",
  },
  {
    q: "Do you work with both Thai and international clients?",
    a: "Yes. I speak Thai and English (IELTS 7.0), live in Bangkok (UTC+7), and work smoothly over email, LINE, or async updates across time zones.",
  },
  {
    q: "How many projects do you take on at once?",
    a: "To balance studio work well with university, I usually take 1–2 small website projects at a time so every site gets proper attention and finishes on schedule.",
  },
] as const;

export const ENGAGEMENT_TYPE_META: Record<
  EngagementType,
  { label: string; shortLabel: string; className: string }
> = {
  client: {
    label: "Client Engagement",
    shortLabel: "Client",
    className: "badge-success",
  },
  competition: {
    label: "Competition Project",
    shortLabel: "Competition",
    className: "badge-accent",
  },
  program: {
    label: "Program Capstone · GCI 2026",
    shortLabel: "Program Capstone",
    className: "badge-accent",
  },
  hackathon: {
    label: "Hackathon Prototype",
    shortLabel: "Hackathon Prototype",
    className: "badge-warning",
  },
  academic: {
    label: "Academic / Lab Project",
    shortLabel: "Academic / Lab",
    className: "badge-default",
  },
  personal: {
    label: "Personal Project",
    shortLabel: "Personal",
    className: "badge-default",
  },
  concept: {
    label: "Concept Study",
    shortLabel: "Concept",
    className: "badge-default",
  },
};

export function getServiceBySlug(slug: string): StudioService | undefined {
  return STUDIO_SERVICES.find((s) => s.slug === slug);
}

export function getEngagementMeta(value: unknown) {
  if (typeof value === "string" && value in ENGAGEMENT_TYPE_META) {
    return ENGAGEMENT_TYPE_META[value as EngagementType];
  }
  return null;
}

export const INQUIRY_BUDGETS = {
  THB: [
    "Under ฿5,000",
    "฿5,000 – ฿10,000",
    "฿10,000 – ฿18,000",
    "฿18,000 – ฿25,000",
    "฿25,000+",
    "Not sure yet",
  ],
  USD: [
    "Under $250",
    "$250 – $500",
    "$500 – $850",
    "$850 – $1,200",
    "$1,200+",
    "Not sure yet",
  ],
} as const;

export const INQUIRY_TIMELINES = [
  "Within 2 weeks",
  "1 month",
  "1–2 months",
  "Flexible / Exploring",
] as const;

export const INQUIRY_SOURCES = [
  "Fastwork Thailand",
  "LinkedIn",
  "Instagram / TikTok",
  "GitHub",
  "Referral / Friend",
  "Google / Search",
  "Other",
] as const;
