# Fitbloc Gym Daraga — Official Web Flagship & Client Proposal

Production-ready React + TypeScript + Tailwind CSS v4 + GSAP ScrollTrigger + Lenis smooth-scroll web flagship for **Fitbloc Gym Daraga** (`2/F Doña Maria Bldg., Brgy. Tagas, Daraga, 4501 Albay`).

## Highlights
- **Obsidian Editorial Flagship:** Full-bleed dark gym-floor hero, standalone geometric Fitbloc logo mark, borderless social links, and GSAP + Lenis smooth scroll choreography.
- **Inside the Floor Walkthrough:** Autoplaying 28-second chaptered facility tour with synchronized one-by-one mobile transitions, desktop radial callouts, and live verified 5.0-star Google Maps reviews (33 reviews).
- **Interactive Amenities & Pointer-Reactive Gallery:** Typographic 12-amenity breakdown above a full-width 4-column GSAP parallax & pointer-repelling equipment gallery with concentric frosted-glass lightbox.
- **Unified Location & Monochrome Map Footer:** Live Asia/Manila 12-hour operating schedule (`5:00 AM - 10:00 PM` Mon–Sat, `10:00 AM - 10:00 PM` Sun) paired with a dark grayscale Google Maps embed.
- **SEO & GEO Ready:** `ExerciseGym` JSON-LD Schema.org, `robots.txt`, `sitemap.xml`, and `/llms.txt`.
- **Formal Client Proposal Package:** Includes both the in-app Proposal view and print-ready executive proposal documents in [`docs/FITBLOC_FORMAL_PROPOSAL.html`](./docs/FITBLOC_FORMAL_PROPOSAL.html) and [`docs/FITBLOC_FORMAL_PROPOSAL.md`](./docs/FITBLOC_FORMAL_PROPOSAL.md).

## Local Development
```bash
pnpm install
pnpm dev
```

## Production Build
```bash
pnpm build
pnpm preview
```

## Deploy to Vercel (1-Click Import)
This repository ships with [`vercel.json`](./vercel.json) preconfigured for Vite SPA routing, immutable asset caching, and HTTP security headers:
1. Import **`SeanJerve/fitbloc`** in the Vercel Dashboard.
2. Confirm settings (auto-detected):
   - **Framework Preset:** `Vite`
   - **Build Command:** `pnpm build`
   - **Output Directory:** `dist`
3. Click **Deploy** — zero environment variables required for Tier 1 Flagship deployment (`₱0/month` on Vercel Hobby).

---
Architected by **Sean Jerve Rebancos (Saentax)** for **Fitbloc Gym Daraga**.
