# FitBegin — Premium Fitness Club & Personal Training Platform

A modern, responsive, high-end fitness brand website built with **Next.js**, **React**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Project Overview

FitBegin transforms the fitness club digital experience into a cohesive, editorial-grade platform featuring:

- **Sticky Glassmorphic Header** with active section tracking, interactive global search modal, membership CTA, and mobile slide-out drawer.
- **Hero Section** with animated counters (`500+` Happy Members, `50+` Expert Trainers), floating metric badges, interactive video tour modal, and dynamic athlete visual.
- **Top Facilities & Philosophy** showcasing 6 core amenities and an editorial mission banner.
- **Services** with pastel-accented editorial cards, image hover zoom, and detailed program modals.
- **Dark Fitness Club Promotion** with a 4-image collage, ambient purple lighting, and membership plan selector.
- **Expert Trainers** featuring 4 coaches with social links and 1-on-1 booking modal.
- **Member Testimonials Carousel** with 3-card desktop layout, active card highlight, and smooth transitions.
- **Editorial Fitness Blog** with magazine bento layout, category filtering, and full article reader modal.
- **Dark Footer** with newsletter validation, interactive FAQ/Privacy/Terms/Contact modals, and back-to-top button.

## Technology Used

- **Next.js 15** (App Router)
- **React 19**
- **Tailwind CSS v4**
- **Framer Motion 12** (with `useReducedMotion` accessibility support)
- **Lucide React** icons
- **Google Fonts** (`Outfit` & `Plus Jakarta Sans`)

## Installation Instructions

```bash
npm install
```

## Development Command

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build Command

```bash
npm run build
npm run start
```

## Deployment Instructions

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository into **Vercel** or **Netlify**.
3. Use the default Next.js build command (`npm run build`) and output directory (`.next`).
4. No environment variables are required for the static/client-interactive frontend.

## Dependencies

- `next`, `react`, `react-dom`
- `framer-motion`
- `lucide-react`
- `tailwindcss`, `@tailwindcss/postcss`

## Assumptions & Known Limitations

- **Frontend-only interactions**: Membership sign-ups, contact messages, and newsletter subscriptions currently validate inputs and show instant client-side confirmation states. Connecting a backend API (e.g. Next.js Route Handlers + Resend/Stripe/Database) is recommended for production persistence.
- **Local optimized assets**: All 25 fitness photographs are stored locally in `public/images/` to prevent external CDN failures.
