# Chawin's Web Portfolio

[![Live Site](https://img.shields.io/badge/Live-euchawin.vercel.app-3B5BDB?style=flat-square&logo=vercel&logoColor=white)](https://euchawin.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL%20%2B%20RLS-3FCF8E?style=flat-square&logo=supabase&logoColor=white)](https://supabase.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](./LICENSE)

A personal portfolio and CMS-powered storytelling site documenting my projects, engineering milestones, activities, achievements, certifications, and writing as a Computer Engineering student at KMITL.

## Features

- **Editorial Light & Dark Design System:** Warm off-white light mode and high-contrast dark mode (`Instrument Serif` + `Inter` + `JetBrains Mono`), responsive mobile navigation, and subtle Framer Motion choreography.
- **CMS-Backed Public Pages:** Projects (with search, status/technology filters, and structured case studies), Activities (featured split highlights + filterable grid), Achievements (year-grouped timeline with lightbox), Certifications (issuer filters & modal preview), Blog, Gallery, Recommendations, Skills, About, Resume, and Contact.
- **Protected Admin CMS (`/admin`):** Full CRUD for profile metrics, projects, activities, blog posts (Tiptap editor), gallery albums, certifications, achievements, timeline entries, currently status, and versioned resume PDFs.
- **Security Hardened:**
  - Strict Supabase **Row Level Security (RLS)** on all 16 `public` tables and `storage.objects` policies enforcing non-user-editable `app_metadata.role = 'admin'`.
  - Least-privilege PostgreSQL grants (`anon` restricted to `SELECT` only).
  - Centralized server-side authorization (`requireAdmin`), input/URL/UUID/upload validation, HTML sanitization for rich-text blog posts, CSRF `Origin` checks on sign-out, and sliding-window API rate limiting.
  - Hardened security headers & Content Security Policy (CSP) in `next.config.ts`.

## Featured Projects

| Project | Description | Links |
|---|---|---|
| **ClearLoop** | AI-assisted radiology follow-up coordination platform (HSIL Hackathon 2027) | [Case Study](https://euchawin.vercel.app/projects/clearloop) · [Repo](https://github.com/EuChawin/clearloop-demo) · [Demo](https://clearloop-demo.vercel.app) |
| **Weathera** | 1st Place AiCE Warp Camp 2025 — HVAC energy optimization with XGBoost & Random Forest | [Case Study](https://euchawin.vercel.app/projects/weathera) · [Repo](https://github.com/EuChawin/Weathera) · [Demo](https://weatheraenergyoptimizator.streamlit.app) |
| **ZEBRA** | 2nd Place ODOS Aalto University — Mental well-being & decision companion app | [Case Study](https://euchawin.vercel.app/projects/zebra) · [Repo](https://github.com/EuChawin/ZebraMentalHealthApp) · [Demo](https://zebra-mental-health-app.vercel.app) |
| **RoadSense AI** | KMITL SAIG Lab — Thai road accident severity prediction with LightGBM & Random Forest | [Case Study](https://euchawin.vercel.app/projects/roadsense-ai) · [Repo](https://github.com/EuChawin/RoadSenseAI) |
| **iAttend** | Hardware-software RFID student attendance system (Arduino, Python, PHP, SQLite) | [Case Study](https://euchawin.vercel.app/projects/iattend) · [Repo](https://github.com/EuChawin/iAttend) |
| **Glyco** | Mobile-first React 19 health dashboard with glucose ring & nutrition scoring | [Case Study](https://euchawin.vercel.app/projects/glyco) · [Repo](https://github.com/EuChawin/Glyco) |

## Tech Stack

- **Frontend:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Framer Motion, Lucide React
- **Backend & Data:** Supabase (PostgreSQL, Auth, Storage, RLS), Next.js Server Actions & Route Handlers
- **Hosting:** Vercel (ISR + Web Analytics)

## Local Development

```bash
npm install
cp .env.local.example .env.local
# Fill in NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY, ADMIN_EMAIL
npm run dev
```

Build and type-check:

```bash
npm run build
```

## Project Structure

```text
app/            Next.js App Router pages, API routes, and /admin CMS
components/     Layout chrome, homepage sections, and reusable UI components
lib/            Supabase clients/queries, Server Actions, auth, validation & rate limiting
public/         Static images and mentor recommendation portraits
supabase/       SQL migrations (schema, indexes, RLS, functions, storage, security hardening)
```

## Contact

- Portfolio: [https://euchawin.vercel.app](https://euchawin.vercel.app)
- LinkedIn: [linkedin.com/in/chawin-phaikeaw-510482319](https://www.linkedin.com/in/chawin-phaikeaw-510482319/)
- GitHub: [github.com/EuChawin](https://github.com/EuChawin)
- Email: [europhaikeaw@gmail.com](mailto:europhaikeaw@gmail.com)

## License

[MIT](./LICENSE) © 2026 Chawin Phaikeaw
