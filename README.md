# MYDR24 — Enterprise AI Healthcare Platform

> **Open Doors To Better Health.**
> An AI-powered healthcare ecosystem for emergency response, instant doctor
> consultation, appointment booking, home healthcare and remote patient
> monitoring.

This repository contains **Phase 1** of MYDR24: a production-quality Next.js
front-end foundation — the design system, premium marketing experience and
fully designed UI for all six core modules (with mock data).

---

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router, Server Components) |
| Language | TypeScript (strict) |
| UI | React 19 |
| Styling | Tailwind CSS v3 + custom design tokens |
| Animation | Framer Motion |
| Charts | Recharts |
| Icons | lucide-react |
| Theming | next-themes (light/dark) |

---

## Getting started

> **Note:** this project must be installed in an environment with access to the
> npm registry. It was authored in a restricted sandbox where `npm install`
> could not run, so dependencies are declared but not vendored.

```bash
# 1. Install dependencies
npm install        # or pnpm install / yarn

# 2. Run the dev server
npm run dev

# 3. Open the app
# http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build (also type-checks)
npm run start      # serve the production build
npm run lint       # eslint
npm run typecheck  # tsc --noEmit
```

Copy `.env.example` to `.env.local` when you start wiring up later phases.

---

## Project structure

```
src/
├─ app/
│  ├─ layout.tsx              # root layout: fonts, SEO, theme, nav/footer
│  ├─ page.tsx                # landing page
│  ├─ globals.css             # design tokens + base styles
│  ├─ sitemap.ts / robots.ts  # SEO
│  ├─ emergency/              # Emergency dispatch + live timeline
│  ├─ consultation/           # AI triage + doctor finder
│  ├─ appointments/           # multi-step booking flow
│  ├─ home-healthcare/        # home visit services
│  ├─ home-care-plans/        # long-term care subscriptions
│  ├─ remote-monitoring/      # RPM dashboard (vitals, charts, alerts)
│  ├─ doctors/                # doctor directory
│  └─ (about, pricing, ...)   # placeholder pages for secondary routes
├─ components/
│  ├─ ui/                     # design system (Button, Card, Badge, ...)
│  ├─ layout/                 # Navbar, Footer, EmergencyButton, PageHero
│  └─ sections/               # landing page sections
└─ lib/
   ├─ site.ts                 # nav, services, stats config
   ├─ mock-data.ts            # doctors, vitals, plans, testimonials
   └─ utils.ts                # cn(), formatters
```

---

## Design system

- **Brand colors:** Primary Blue `#2563EB`, Medical Green `#16C784`,
  Emergency Red `#EF4444`, Success `#22C55E`, Navy `#0F172A`.
- **Tokens** are defined as HSL CSS variables in `globals.css` with full
  light/dark support and `<alpha-value>` opacity.
- **Motion:** reveal-on-scroll, animated counters, heartbeat/pulse animations.
- **Glassmorphism**, soft shadows, rounded geometry and generous whitespace.

---

## Roadmap (honest phasing)

Phase 1 is intentionally front-end only. Subsequent phases build the platform
incrementally so each layer is real and tested rather than stubbed:

- **Phase 2 — Auth & RBAC:** NextAuth (email OTP, Google, Apple), roles for
  patient / doctor / nurse / admin / corporate.
- **Phase 3 — Backend & data:** Prisma + PostgreSQL + Redis, REST/Server
  Actions, TanStack Query, replacing mock data.
- **Phase 4 — Payments:** Razorpay/Stripe, subscriptions, invoices, wallet.
- **Phase 5 — Realtime:** WebSocket/Socket.io for emergency tracking and live
  RPM vitals; Mapbox/Google Maps integration.
- **Phase 6 — Hardening:** testing, CI/CD, audit logging, HIPAA-readiness.

---

## Notes

- Avatar/illustration images use public placeholder services
  (`i.pravatar.cc`) configured in `next.config.mjs`.
- Replace the placeholder logo glyph in `src/components/logo.tsx` with the
  official MYDR24 asset (drop it in `/public`).
- All "Coming soon" pages keep navigation cohesive until their phase ships.
