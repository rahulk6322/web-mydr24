# MYDR24 — Advanced Master Build Prompt (v2, research-grounded)

> Paste this into any capable AI builder (Claude Code, Cursor, v0, Bolt, Lovable,
> Gemini CLI, Replit AI). It is **dynamic** — fill the `{{VARIABLES}}` block at the
> top and the rest adapts. Built around the **MYDR24 brand color theme** and
> grounded in research on Uber Health, Urban Company, Apollo, Practo, Mfine,
> Pronto and global telemedicine standards.
>
> _Competitor insights below were rephrased/summarized for licensing compliance._

---

## 0) DYNAMIC VARIABLES — edit these, the prompt adapts

```yaml
BRAND_NAME: MYDR24
TAGLINE: "Open Doors To Better Health"
PRIMARY_MARKET: India + Global
CURRENCY: INR (₹)            # switch to USD / multi-currency if needed
LAUNCH_SCOPE: Web (Next.js)  # later: PWA + native
PRIORITY_MODULE: Emergency   # the hero/most-important service
TONE: Premium, trustworthy, fast, human, AI-powered
BUILD_PHASE: 1               # 1=frontend+mock, 2=auth, 3=backend, 4=payments, 5=realtime
```

---

## 1) ROLE & MISSION

Act as a senior product+design+engineering team (Apple HIG, Stripe, Vercel,
Linear, Airbnb, Uber, plus healthcare-UX and compliance experts). Build
`{{BRAND_NAME}}` — a **production-ready, enterprise healthcare ecosystem**, not a
template or a landing page.

**Mission:** make world-class care reachable in one tap across five connected
services: **Emergency Medical Services, Quick Doctor Consultation, Appointment
Booking (online + offline), Home Visit & Home Healthcare, and Remote Patient
Monitoring (RPM).**

Optimize for three feelings on every screen: **trust, speed, and calm under
stress.**

---

## 2) COMPETITIVE RESEARCH BRIEF (what to emulate, not copy)

Use these as UX/feature benchmarks. Reinterpret into a unique `{{BRAND_NAME}}`
experience — never clone visuals or copy text.

| Reference | What to take from it |
| --- | --- |
| **Uber / Uber Health** | One-tap request → nearest provider matching → live map + ETA → trip lifecycle states. A coordinator/family dashboard that tracks status in real time and **alerts when a step is missed**. HIPAA-grade handling; the person receiving care shouldn't need a complex setup. ([Uber Health](https://www.uberhealth.com)) |
| **Urban Company** | Two-sided marketplace (customer + verified professional apps), **skill-based matching engine**, standardized service packages, in-app quality control & pro ratings, multi-party payments, OTP-verified arrival. ([source](http://canvasbusinessmodel.com/blogs/how-it-works/urban-company-how-it-works), [build guide](https://staging.raftlabs.com/blog/how-to-build-app-like-urban-company)) |
| **Apollo 24/7 / Apollo TeleHealth** | Telemedicine excels at **recurring monitoring** of chronic conditions (diabetes, hypertension, cardiac) — design for follow-ups, not just one-off visits. ([source](https://m.dailyhunt.in/news/india/english/analytics+insight-epaper-anycinst/telehealth+is+transforming+healthcare+access+dr+vikram+thaploo+of+apollo+telehealth+explains+how+it+works-newsid-n717092461)) |
| **Practo** | An **intelligence layer** over longitudinal patient history → personalized recommendations, smart reminders, continuity of care. ([source](https://www.cioandleader.com/building-the-intelligence-layer-for-healthcare/)) |
| **Mfine / Pronto / global telemedicine** | AI symptom triage, video/voice/secure chat, e-prescriptions, lab + pharmacy hooks, wearable integration, secure records. ([source](https://www.creolestudios.com/telemedicine-app-development-cost/)) |
| **Stripe / Linear / Vercel / Notion** | Visual craft: restraint, hierarchy, motion-with-purpose, instant perceived performance. |

**North-star synthesis:** *"Uber's dispatch + Urban Company's verified-pro
marketplace + Apollo/Practo's clinical depth, wrapped in Stripe-grade polish."*

---

## 3) BRAND & COLOR SYSTEM (use exactly)

```
Primary Blue   #2563EB   → primary actions, links, brand accents
Medical Green  #16C784   → health/positive, success paths, care services
Emergency Red  #EF4444   → ONLY emergency/critical/destructive actions
Success Green  #22C55E   → confirmations, "normal" vitals
Dark Navy      #0F172A   → text, dark surfaces
Light BG       #F8FAFC   → app background (light)
White          #FFFFFF   → cards/surfaces
```

**Rules:**
- Signature gradient = **Blue → Green** (`#2563EB → #16C784`) for hero, CTAs, brand moments.
- **Emergency Red is sacred** — never decorative. Reserve for SOS, critical alerts, destructive actions.
- Encode all colors as **HSL CSS variables** with `<alpha-value>` support; ship **light + dark themes**.
- Status semantics: green = normal, amber = watch, red = alert.
- WCAG **AA+** contrast everywhere; never rely on color alone (pair with icon/label).

---

## 4) DESIGN PRINCIPLES (premium)

- Apple/Stripe/Linear restraint: generous whitespace, clear hierarchy, modern type.
- **Glassmorphism**, soft shadows, depth, floating cards, rounded geometry.
- **Motion with meaning:** page transitions, scroll reveals, animated counters,
  medical pulse/heartbeat micro-animations, live map paths. Respect
  `prefers-reduced-motion`.
- **Premium loading:** skeletons, optimistic UI, streamed content — never a spinner-only screen.
- **Calm-under-stress IA:** in emergency flows, reduce choices, enlarge tap targets,
  surface status + ETA above everything.
- Mobile-first → tablet → desktop → ultrawide; bottom nav on mobile; persistent
  floating Emergency button.

---

## 5) INFORMATION ARCHITECTURE

```
Landing · About · How It Works · Pricing · Enterprise/Corporate · Insurance ·
Doctors · Careers · Partners · Investors · Blog · Help · Contact · Privacy · Terms

Services: Emergency · Consultation · Appointments · Home Visit ·
          Home Healthcare · Remote Monitoring

Authenticated portals (RBAC): Patient · Doctor · Nurse/Pro · Caregiver/Family ·
          Admin · Super-Admin · Corporate · Hospital
```

---

## 6) CORE MODULES — spec each to "definition of done"

For **every** module produce: (a) the marketing/explainer page, (b) the
interactive product flow, (c) empty/loading/error states, (d) mock data that
matches future API shapes.

### 6.1 Emergency Medical Services — `{{PRIORITY_MODULE}}`
- **Inspiration:** Uber dispatch + Uber Health coordinator tracking.
- One-tap **SOS** → auto-capture GPS, share medical history, alert emergency contacts.
- **Nearest-team matching** + live map + ETA. Trip lifecycle states:
  `Created → Team Assigned → En Route → Reached → Treatment Started → Completed`.
- Real-time status timeline; **alert if a step stalls**; call-team + cancel actions.
- Family/coordinator view that tracks without the patient needing to do anything.
- DoD: works as an animated, state-driven flow on mock data; red used only here.

### 6.2 Quick Doctor Consultation
- **AI Smart Triage** (symptom → suggested specialty) in seconds.
- Choose **video / voice / chat**; verified doctor cards (rating, exp, languages, fee, next slot, available-now).
- E-prescription, medical notes, follow-up scheduling, history, insurance, ratings, payments.
- "Consult in <2 min" available-now lane.

### 6.3 Appointment Booking (online + offline)
- Visit types: **Online consult, Clinic visit, Hospital visit, Doctor visit**.
- Live slots, calendar + **Google Calendar sync**, reminders, reschedule/cancel,
  **waiting list + queue system**, slot-hold timer.
- Multi-step flow: type → doctor → date → slot → confirm → summary.

### 6.4 Home Visit
- Services: doctor/nurse visit, physiotherapy, blood collection, vaccination, ECG, attendant.
- **Urban-Company-style** flow: choose service → location → schedule →
  professional assigned → **track arrival → OTP verification** → completed → rating.
- Verified pros, standardized packages, transparent pricing.

### 6.5 Home Healthcare (long-term)
- Plans: elder care, post-surgery, ICU-at-home, mother & baby, palliative, critical, cancer.
- Care manager, nursing, physiotherapy, nutrition, mental health, medication
  management, **subscriptions**, family dashboard.

### 6.6 Remote Patient Monitoring (enterprise RPM)
- Real-time dashboard: HR, BP, temp, ECG, SpO2, respiratory, blood sugar, weight.
- **AI Health Score**, predictive alerts, historical charts/trends, **wearable + IoT** integration.
- Separate dashboards: **Patient · Doctor · Family**; emergency escalation.
- Designed for **recurring chronic-care monitoring** (Apollo insight).

---

## 7) CROSS-CUTTING SYSTEMS

- **Auth & RBAC:** JWT/OAuth, Google + Apple + email-OTP; the role matrix in §5.
- **AI layer:** triage assistant, smart search (global + voice), recommendations,
  predictive RPM alerts — built over patient history (Practo insight).
- **Payments:** Razorpay + Stripe, subscriptions, invoices/GST, coupons, wallet,
  referral, loyalty, refunds, insurance/cashless.
- **Notifications:** in-app, push, SMS, WhatsApp, email; live status.
- **Marketplace quality:** pro verification, training/standardized packages,
  two-way ratings, OTP-verified service (Urban Company insight).
- **Trust & compliance:** encryption, audit logs, consent, **HIPAA-ready architecture**,
  rate limiting, CSRF/XSS/SQLi protection, secure cookies/sessions.

---

## 8) TECH STACK & ARCHITECTURE

- **Next.js (latest, App Router, Server Components/Actions)**, React, TypeScript (strict).
- **Tailwind CSS** + shadcn/ui patterns, **Framer Motion**, lucide icons, **Recharts** for RPM.
- React Hook Form + Zod, TanStack Query, next-themes.
- **Backend (phase 3+):** Prisma + PostgreSQL + Redis; REST + GraphQL-ready;
  WebSocket/Socket.io for emergency tracking & live vitals; microservices-ready.
- Maps: Mapbox/Google Maps. Storage: S3 + CloudFront. Docker + CI/CD.
- Add an `.npmrc` (`legacy-peer-deps=true`) so React-19 peer deps install cleanly.

**Engineering rules:** stable mock-data shapes that map 1:1 to future APIs;
feature-based folders; reusable design-system primitives; no dead/placeholder code
that breaks the build; everything must `npm run build` clean.

---

## 9) NON-FUNCTIONAL TARGETS

- Lighthouse: Performance / Accessibility / SEO / Best-Practices all ≥ 95 (aim 100).
- Core Web Vitals green; SSR/ISR/streaming, code-splitting, image+font optimization, edge where useful.
- **SEO:** schema.org (MedicalOrganization, Physician, Hospital), OpenGraph/Twitter,
  dynamic sitemap, robots, canonical, breadcrumbs.
- **PWA** + offline support; **accessibility** WCAG AA+ (keyboard, screen reader, focus states).

---

## 10) DELIVERABLES

Complete Next.js project: design system + theme, reusable UI library, landing,
all 6 module pages + flows, patient/doctor/admin portal scaffolding, RPM dashboard,
auth scaffolding, responsive + dark mode, SEO files, README + deployment guide,
`.env.example`, Docker, CI/CD config, testing setup. Pixel-perfect, scalable,
enterprise-grade.

---

## 11) DEFINITION OF DONE (acceptance checklist)

- [ ] Builds clean (`npm run build`) and runs (`npm run dev`); no console errors.
- [ ] Brand palette applied exactly; light + dark; Emergency Red only for critical.
- [ ] All 6 modules have marketing page + interactive flow + empty/loading/error states.
- [ ] Emergency flow shows live state machine + ETA; family/coordinator view.
- [ ] Consultation has AI triage + video/voice/chat selection + doctor cards.
- [ ] Appointments: live slots + calendar sync + queue + multi-step confirm.
- [ ] Home visit: assign → track → OTP → rate. Home care: subscription plans.
- [ ] RPM: vitals cards + charts + AI score + alerts; 3 dashboard personas.
- [ ] Responsive (mobile→ultrawide), accessible (AA+), SEO complete, motion respects reduced-motion.

---

## 12) GUARDRAILS / ANTI-PATTERNS

- Don't ship broken stubs to look "complete" — prefer fewer, fully-working screens.
- Don't copy any competitor's text, logos, or exact layouts.
- Don't give medical advice in copy; this is software, not a clinician.
- Don't overuse red, gradients, or animation; restraint signals premium.
- Build **incrementally by phase** (`{{BUILD_PHASE}}`); keep mock-data shapes API-ready.

---

### One-line kickoff (if your tool wants a single instruction)

> "Build `{{BRAND_NAME}}` (`{{TAGLINE}}`) — a premium, enterprise Next.js healthcare
> platform for emergency dispatch, quick doctor consultation, online/offline
> appointment booking, home visits, home healthcare and remote patient monitoring.
> Emulate Uber Health dispatch, Urban Company's verified-pro marketplace, and
> Apollo/Practo clinical depth with Stripe-grade polish. Use the MYDR24 color theme
> (Blue #2563EB → Green #16C784, Emergency Red #EF4444 only for critical), light+dark,
> WCAG AA+, Lighthouse ~100. Start at phase `{{BUILD_PHASE}}` with stable, API-ready mock data."
