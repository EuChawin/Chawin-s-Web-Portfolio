import type { EngagementType } from "@/lib/types/database";

export const STUDIO_CONFIG = {
  name: "Studio Chawin",
  shortName: "Studio Chawin",
  founderName: "Chawin Phaikeaw",
  founderRole: "Founder & Computer Engineering Student, KMITL",
  tagline: "Web software and practical AI systems, built directly with the engineer.",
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
  slug: "web-development" | "ai-automation" | "software-mvp";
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
    slug: "web-development",
    number: "01",
    title: "Websites & Digital Presence",
    shortTitle: "Websites",
    availability: "Available Now",
    tagline:
      "Fast, editorial Next.js websites built to turn visitors into real inquiries—complete with CMS editing and SEO foundations.",
    problem:
      "Many small businesses and founders rely on sluggish template sites that look generic, break on mobile, and fail to communicate why someone should reach out.",
    approach:
      "Every site is designed and engineered from scratch around clear messaging, fast load times, clean mobile layouts, and full source-code ownership—no bloated page builders or hidden lock-in.",
    startingThb: "฿9,500",
    startingUsd: "$450",
    rangeThb: "฿9,500 – ฿45,000",
    rangeUsd: "$450 – $2,500",
    timeline: "1 – 4 weeks",
    deliverables: [
      "Custom responsive design (desktop, tablet, mobile)",
      "Next.js, TypeScript & Tailwind CSS build",
      "Optional Supabase CMS so you can edit content anytime",
      "Lead capture form connected to email / database",
      "SEO metadata, OpenGraph cards, sitemap & analytics",
      "Clean deployment & full GitHub repository handover",
    ],
    packages: [
      {
        name: "Starter Landing Page / Portfolio",
        priceThb: "฿9,500 – ฿18,000",
        priceUsd: "$450 – $900",
        timeline: "1 – 2 weeks",
        summary:
          "Ideal for independent professionals, founders, and focused product launches needing a credible 1–3 page presence.",
        highlights: [
          "1–3 custom-designed responsive pages",
          "Inquiry form & social/contact links",
          "On-page SEO & fast static hosting setup",
          "2 revision rounds included",
        ],
      },
      {
        name: "Business Website + CMS",
        priceThb: "฿22,000 – ฿45,000",
        priceUsd: "$1,200 – $2,500",
        timeline: "2 – 4 weeks",
        summary:
          "Built for growing SMEs, studios, and clinics that want self-managed pages, case studies, blog posts, and structured lead tracking.",
        highlights: [
          "5–8 custom pages with editorial hierarchy",
          "Admin CMS powered by Supabase (hardened RLS)",
          "Structured quote/inquiry intake & analytics",
          "Handover walkthrough & documentation",
        ],
      },
    ],
    goodFit: [
      "Founders, professionals, and SMEs needing a sharper, faster website",
      "Teams tired of maintaining slow WordPress plugins",
      "Projects with clear copy goals and realistic 1–4 week timelines",
    ],
    notAFit: [
      "High-volume multi-vendor e-commerce marketplaces",
      "Projects requiring full print/brand-identity systems or custom illustration packs",
      "Urgent 48-hour rush rebuilds with undefined scope",
    ],
    relatedProjectSlugs: ["zebra", "glyco"],
  },
  {
    slug: "ai-automation",
    number: "02",
    title: "AI & Workflow Automation",
    shortTitle: "AI & Automation",
    availability: "Available Now",
    tagline:
      "Turn repetitive customer questions, manual lead tracking, and spreadsheet bottlenecks into practical AI-assisted workflows.",
    problem:
      "Small teams lose hours every week answering the same questions, copying form submissions across tools, and cleaning messy data—without needing an enterprise AI department.",
    approach:
      "I focus on narrow, verifiable automation: grounded assistants that abstain instead of guessing, clean API integrations, and reproducible Python workflows where the client owns their own API keys.",
    startingThb: "฿15,000",
    startingUsd: "$800",
    rangeThb: "฿15,000 – ฿38,000",
    rangeUsd: "$800 – $2,000",
    timeline: "1 – 3 weeks",
    deliverables: [
      "Workflow discovery & realistic automation scoping",
      "Grounded AI assistant (Web chat or LINE OA integration)",
      "API & lead-routing pipelines (Forms → DB / Notion / Sheets / Email)",
      "Python data-cleaning, scoring, or reporting scripts",
      "Guardrails, fallback rules & error handling",
      "Setup guide so your team controls API keys and runtime costs",
    ],
    packages: [
      {
        name: "Focused Workflow Automation",
        priceThb: "฿15,000 – ฿24,000",
        priceUsd: "$800 – $1,300",
        timeline: "1 – 2 weeks",
        summary:
          "Automate a single high-friction workflow—such as lead intake routing, document summarization, or scheduled reporting.",
        highlights: [
          "End-to-end API / webhook integration",
          "Error logging & fallback notifications",
          "Testing with real sample inputs",
          "Direct client API-key ownership",
        ],
      },
      {
        name: "Grounded AI Assistant & Data Pipeline",
        priceThb: "฿25,000 – ฿38,000",
        priceUsd: "$1,350 – $2,000",
        timeline: "2 – 3 weeks",
        summary:
          "A scoped knowledge-backed Q&A assistant or predictive analytics pipeline tailored to your existing documents or tabular data.",
        highlights: [
          "Source-grounded responses with manual-review fallback",
          "Evaluation test set to verify accuracy before launch",
          "Optional web widget or LINE OA connection",
          "Handover docs + optional monthly tuning retainer",
        ],
      },
    ],
    goodFit: [
      "Small businesses spending hours on repetitive inquiries or manual data entry",
      "Teams wanting pragmatic, transparent AI—not hype or black-box demos",
      "Founders who want clean documentation and full account ownership",
    ],
    notAFit: [
      "Autonomous AI decisions in high-stakes clinical, legal, or financial compliance without human review",
      "Training custom foundation models from scratch",
      "Scraping websites in violation of terms of service",
    ],
    relatedProjectSlugs: [
      "telecom-predictive-retention",
      "home-credit-default-risk",
      "weathera",
    ],
  },
  {
    slug: "software-mvp",
    number: "03",
    title: "Custom Web Apps & MVPs",
    shortTitle: "Web Apps & MVPs",
    availability: "Custom Proposal",
    tagline:
      "Database-backed internal tools, client portals, and early-stage product prototypes scoped cleanly around fixed milestones.",
    problem:
      "Early-stage ideas and internal operations often outgrow spreadsheets before a business can justify hiring a full-time engineering team or a large agency.",
    approach:
      "Accepted selectively (typically one active build at a time during university terms) so every project receives direct engineering focus, clean relational architecture, and weekly live staging links.",
    startingThb: "฿55,000",
    startingUsd: "$3,000",
    rangeThb: "From ฿55,000+",
    rangeUsd: "From $3,000+",
    timeline: "4 – 8 weeks",
    deliverables: [
      "Technical specification & database schema design",
      "Next.js / TypeScript frontend + Supabase or FastAPI backend",
      "Authentication, role-based access control & hardened RLS",
      "Interactive dashboards, CRUD workflows & reporting views",
      "Automated validation, staging previews & deployment setup",
      "Full source repository & handover walkthrough",
    ],
    packages: [
      {
        name: "Milestone-Based MVP / Internal Tool",
        priceThb: "From ฿55,000+",
        priceUsd: "From $3,000+",
        timeline: "4 – 8 weeks",
        summary:
          "Quoted strictly after a free scoping call and written technical spec. Structured as 50% deposit, 30% staging preview, 20% launch handover.",
        highlights: [
          "Dedicated weekly staging progress updates",
          "PostgreSQL schema with row-level security",
          "Admin & user-facing flows built cleanly",
          "Clear post-launch support options",
        ],
      },
    ],
    goodFit: [
      "Founders validating a first product version with real users",
      "Small teams replacing fragile spreadsheet workflows with an internal tool",
      "Clients comfortable working iteratively against a crisp written scope",
    ],
    notAFit: [
      "Enterprise ERP, banking core, or live hospital HIS integrations",
      "Native iOS/Android App Store builds (currently outside solo scope)",
      "Open-ended equity-only development without cash budget",
    ],
    relatedProjectSlugs: ["clearloop", "roadsense-ai", "iattend"],
  },
];

export const STUDIO_ADDONS = [
  {
    name: "Studio Care & Support Retainer",
    priceThb: "฿2,500 – ฿6,000 / mo",
    priceUsd: "$120 – $300 / mo",
    summary:
      "Optional monthly care after launch: uptime & dependency checks, security patches, minor UI/content edits, and ongoing prompt or workflow tuning.",
  },
  {
    name: "Technical Scoping Session",
    priceThb: "Free (20 min) · ฿1,500 (60 min)",
    priceUsd: "Free (20 min) · $60 (60 min)",
    summary:
      "A quick 20-minute fit call is always free. Deep-dive 60-minute architecture or stack-recommendation sessions are credited in full if we build together.",
  },
] as const;

export const STUDIO_PROCESS = [
  {
    step: "01",
    title: "Discovery (20 min)",
    description:
      "Share your goal, timeline, and rough budget via the inquiry form. If it looks like a fit, we jump on a short call—or handle it async over email/LINE.",
  },
  {
    step: "02",
    title: "Fixed-Scope Proposal",
    description:
      "You receive a clear written scope: deliverables, what is out of scope, milestone dates, total price, and estimated third-party hosting/API costs (billed directly to your accounts).",
  },
  {
    step: "03",
    title: "Weekly Staging Builds",
    description:
      "No disappearing for a month. You work directly with me and review live preview links every week so feedback happens early and surprises stay at zero.",
  },
  {
    step: "04",
    title: "Handover & Optional Care",
    description:
      "Once approved, you receive the full GitHub repository, deployment access, and plain-language docs—plus the option to stay on a monthly care plan if you'd like ongoing support.",
  },
] as const;

export const STUDIO_FAQS = [
  {
    q: "Are you an agency or a solo founder?",
    a: "Right now, Studio Chawin is led and engineered directly by me—Chawin Phaikeaw, a Computer Engineering student at KMITL. You talk straight to the person writing the code. For specialized work outside my solo scope (like custom branding or native mobile apps), I either say so upfront or collaborate with vetted specialists with your approval.",
  },
  {
    q: "Why are your case studies labeled as Competition, Program, or Hackathon projects?",
    a: "Transparency matters more than looking bigger than I am. As a young studio building its commercial track record, I never present personal, academic, or competition projects as paid client engagements. Every project clearly states its real origin so you can evaluate my actual engineering quality honestly.",
  },
  {
    q: "How do hosting, domains, and AI API bills work?",
    a: "You own and pay your own third-party accounts (domain, Vercel/Cloudflare, Supabase, OpenAI/Gemini APIs) directly—never locked under my personal account. Before launch, I help you set everything up and give you realistic monthly cost estimates (often $0–$25/mo for early-stage sites).",
  },
  {
    q: "What are your payment terms and revision limits?",
    a: "Direct projects typically follow milestone billing: 50% deposit to start (or 50% / 30% / 20% for MVPs), with final code handover upon completion. Standard web packages include 2 rounds of revisions per milestone. Thai clients can also book through Fastwork Thailand escrow once the studio listing is published.",
  },
  {
    q: "Do you work with both Thai and international clients?",
    a: "Yes. I am fluent in Thai and English (IELTS 7.0), based in Bangkok (UTC+7), and comfortable collaborating asynchronously across time zones with clear written updates.",
  },
  {
    q: "How do you balance studio work with university?",
    a: "I deliberately cap capacity—typically taking 1–2 small web/automation engagements or 1 larger MVP at a time—so I can meet deadlines reliably without cutting corners.",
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
    "Under ฿15,000",
    "฿15,000 – ฿30,000",
    "฿30,000 – ฿55,000",
    "฿55,000 – ฿100,000",
    "฿100,000+",
    "Not sure yet",
  ],
  USD: [
    "Under $500",
    "$500 – $1,200",
    "$1,200 – $2,500",
    "$2,500 – $5,000",
    "$5,000+",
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
