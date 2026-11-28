# Formal Web Architecture & Conversion Proposal

**Prepared For:** Management, Fitbloc Gym Daraga  
**Facility Address:** 2/F Doña Maria Bldg., Brgy. Tagas, Daraga, 4501 Albay  
**Prepared By:** Sean Jerve Rebancos, Full-Stack Systems Architect (Saentax)  
**Proposal Reference:** `FITBLOC-2026-01`  
**Date Issued:** November 28, 2026  
**Validity:** 30 Calendar Days from Issue Date  

---

## 1. Executive Summary

Fitbloc Gym has already established a clear physical standard in Daraga, Albay: a fully air-conditioned commercial training floor with ceiling fans, biometric Face ID check-in, well-maintained strength and cardio equipment, twelve included member amenities, and a **5.0-star rating across 33 verified Google Maps reviews**.

Today, however, prospective members searching for a commercial gym in Daraga or Legazpi encounter social media feeds rather than an owned, search-indexed flagship website. Front-desk staff also field repetitive manual inquiries regarding hours, parking, amenities, and assessment scheduling.

This proposal outlines a structured, fixed-fee engagement to launch Fitbloc Gym’s dedicated web flagship, automate front-desk Messenger conversion, and optionally extend into digital member passes and reception operations at **₱0/month recurring hosting cost** on Vercel’s global edge network.

---

## 2. Digital Presence & Conversion Audit

| Area | Current Gap | Business Impact | Engineered Solution |
|---|---|---|---|
| **Search & AI Visibility** | No dedicated website indexed for local Daraga/Albay gym searches. | High-intent prospects searching Google or AI assistants default to competitors or incomplete directory pages. | Custom flagship website with `ExerciseGym` Schema.org JSON-LD, `sitemap.xml`, `robots.txt`, and `/llms.txt`. |
| **First-Impression Trust** | Photos, hours, and amenities are scattered across social posts. | Prospects cannot quickly verify equipment quality, AC, Face ID entry, or included perks before visiting. | 28-second chaptered floor walkthrough, full-width equipment gallery, live 5.0★ Google Maps reviews, and clear 12-amenity breakdown. |
| **Front-Desk Inquiry Friction** | Repeated manual DM replies on hours, location, and first-visit assessments. | Slow response times during peak 5:00 PM to 9:00 PM hours reduce walk-in conversion. | Live Asia/Manila open/closed schedule, monochrome interactive Google Map, and 1-tap pre-filled Messenger booking funnel. |
| **Walk-In & Member Operations** | Manual pass tracking and e-wallet verification during rush hours. | Bottlenecks at reception for transient lifters, students, and monthly renewals. | Optional Tier 2 Member Pass Portal (GCash/Maya pre-check) and Tier 3 Staff Turnstile Console with RA 10173 PII masking. |

---

## 3. Live Interactive Prototype Already Built

Rather than presenting static mockups, a complete, mobile-verified flagship prototype has already been engineered for Fitbloc Gym Daraga featuring:

- **Obsidian Editorial Architecture:** High-contrast monochrome design tailored to Fitbloc’s actual facility photography, standalone brand mark, and custom GSAP ScrollTrigger + Lenis smooth-scroll motion system.
- **Mobile-First Ergonomics:** Verified zero horizontal overflow and `>= 44×44px` Apple HIG / WCAG 2.2 AA touch targets across `360px` Android, `390px` iPhone, `768px` tablet, and `1440px` desktop viewports.
- **Verified Ground-Truth Data:** Accurate operating hours (`5:00 AM – 10:00 PM` Mon–Sat, `10:00 AM – 10:00 PM` Sun), exact Doña Maria Building coordinates, 33 verified 5.0-star reviews, transparent no-shower facility disclosure, and direct Messenger (`m.me/fitblocgym`) + phone (`0970 323 4984`) channels.

---

## 4. Scope of Work & Investment Schedule (PHP)

All packages are **one-time fixed fees** with **₱0/month edge hosting** and zero mandatory monthly agency retainers.

| Deliverable | Tier 1: Flagship Website & Local SEO | Tier 2: Dynamic Pass & Member Portal *(Recommended)* | Tier 3: Facility & Operations Suite |
|---|---:|---:|---:|
| **One-Time Investment** | **₱15,000** | **₱35,000** | **₱65,000** |
| **Delivery Timeline** | **3–5 Days** | **7–10 Days** | **12–14 Days** |
| Custom React + TypeScript + GSAP/Lenis Flagship Site | Included | Included | Included |
| Chaptered Floor Walkthrough + Equipment Gallery | Included | Included | Included |
| Live PHT 12-Hr Schedule + Monochrome Google Map | Included | Included | Included |
| 1-Tap Pre-Filled Messenger Assessment Funnel | Included | Included | Included |
| Local SEO (`ExerciseGym` JSON-LD, Sitemap, `/llms.txt`) | Included | Included | Included |
| Custom Domain Connection (`fitblocgym.ph` or `.com`)* | Included | Included | Included |
| Digital Member Pass Portal & Booking Sync | — | Included | Included |
| GCash & Maya Reference Verification Workflow | — | Included | Included |
| Official Monthly / Student / Walk-In Rate Sheet | — | Included | Included |
| Staff Reception Console & Live Pass Lookup | — | — | Included |
| Real-Time Floor Occupancy & Peak-Hour Indicator | — | — | Included |
| Supabase PostgreSQL RLS Database (RA 10173 Masked) | — | — | Included |
| Coach / Personal Training Slot Booking & Renewals | — | — | Included |
| On-Site Staff Walkthrough at Doña Maria Building | — | Optional | Included |
| Post-Launch Technical Warranty | 14 Days | 30 Days | 30 Days |

*\*Domain registrar fee (~₱700–₱2,000/year depending on `.com` or `.ph`) is billed directly to Fitbloc Gym so management retains 100% domain ownership.*

---

## 5. Delivery Roadmap (14-Day Sprint Cadence)

1. **Sprint 01 — Days 1 to 3 (Flagship Launch & Local SEO):**
   - Finalize copy, rate inquiries, and domain DNS records (`fitblocgym.ph` / `.com`).
   - Deploy production build to Vercel global edge CDN (`₱0/month`) with SSL certificate and security headers.
   - Submit sitemap to Google Search Console and verify Google Business Profile website link.
2. **Sprint 02 — Days 4 to 8 (Tier 2 — Member Pass & E-Wallet Verification):**
   - Activate Member Pass Portal synchronized to website inquiries.
   - Integrate official membership tiers, student rates, and GCash/Maya reference pre-check workflow.
   - Conduct cross-device QA across iOS Safari and Android Chrome.
3. **Sprint 03 — Days 9 to 14 (Tier 3 — Staff Operations & Handover):**
   - Configure PostgreSQL Row-Level Security policies and RA 10173 automated PII masking.
   - Launch Staff Reception Console with live check-in logs and coach scheduling.
   - Conduct an in-person staff onboarding session at 2/F Doña Maria Building, Daraga.

---

## 6. Conservative ROI & Payback Projection

Modeled conservatively at **₱150 average net value per captured digital walk-in or new inquiry conversion**:

| Scenario | Digital Visits / Month | Monthly Revenue Lift | Annualized Impact | Tier 1 Payback | Tier 2 Payback |
|---|---:|---:|---:|---:|---:|
| Conservative | 40 visits | ₱6,000 | ₱72,000 | 2.5 months | 5.8 months |
| Expected (Daraga / BU Corridor) | 90 visits | ₱13,500 | ₱162,000 | 1.1 months | 2.6 months |
| Peak Growth | 150 visits | ₱22,500 | ₱270,000 | 0.7 months | 1.6 months |

---

## 7. Commercial Terms, Ownership & Privacy Compliance

- **Payment Schedule:** 50% down payment upon written approval to initiate Sprint 1; 50% final balance upon verified live deployment and client sign-off. Accepted via Bank Transfer, GCash, Maya, or Cash.
- **100% Client Ownership:** Upon final settlement, Fitbloc Gym owns 100% of the custom source code, GitHub repository access, deployed website, and custom domain.
- **Data Privacy (RA 10173):** All guest contact fields, mobile numbers, and e-wallet reference codes follow Republic Act No. 10173 (Philippine Data Privacy Act of 2012) masking standards (`09XX-***-**XX`). No raw sensitive PII is exposed in public client storage.
- **Post-Launch Warranty:** Complimentary bug fixes, minor copy/hours adjustments, and deployment support for 14 days (Tier 1) or 30 days (Tiers 2 & 3).

---

## 8. Formal Acceptance & Sign-Off

By signing below, the parties confirm approval of the selected package scope, milestone schedule, and commercial terms outlined in Proposal Reference **`FITBLOC-2026-01`**.

**Selected Package:**  
`[ ]` Tier 1 — Flagship Website & Local SEO (₱15,000)  
`[ ]` Tier 2 — Dynamic Pass Engine & Member Portal (₱35,000)  
`[ ]` Tier 3 — Facility & Reception Operations Suite (₱65,000)  

| For Fitbloc Gym Daraga (Client) | For Saentax (Service Provider) |
|---|---|
| Signature: ____________________________ | Signature: ____________________________ |
| Printed Name & Title: _________________ | Printed Name: **Sean Jerve Rebancos** |
| Date: ________________________________ | Role: Full-Stack Systems Architect |
| Location: 2/F Doña Maria Bldg., Daraga | Contact: `seanjerverebancos@gmail.com` |
