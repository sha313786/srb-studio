# CLAUDE.md — SRB STUDIOS

## Project Identity

**Project Name:** SRB STUDIOS Official Website  
**Website:** https://sha313786.github.io/srb-studios/  
**Type:** Premium Digital Agency Website  

**Primary Objective:**
Build and maintain a premium, modern, professional, responsive, and production-ready website for SRB STUDIOS that establishes the brand as a professional technology and software development agency.

## Development Principles

1. Audit before modifying.
2. Understand existing functionality before replacing it.
3. Prefer reusable components.
4. Maintain consistent architecture.
5. Use strict TypeScript.
6. Avoid unnecessary dependencies.
7. Never introduce breaking changes without justification.
8. Prioritize production-ready implementations.
9. Test all important functionality.
10. Never claim a feature is complete without verification.

## Technology Stack

- **Next.js 16+** (App Router, static export)
- **React 19+**
- **TypeScript**
- **Tailwind CSS v4**
- **shadcn/ui patterns**
- **Lucide React** icons
- **Motion / Framer Motion** for subtle animations

## Architecture

- **`app/`** — Next.js app router pages and API routes (route groups under `app/*`)
- **`components/`** — React UI components organized by feature area
  - `layout/` — Header, Footer, Layout wrapper
  - `navigation/` — MainNav with responsive mobile menu
  - `sections/` — Hero, About, Services, Projects, Process, Contact sections
  - `forms/` — Form components
- **`context/`** — React context providers (ThemeContext)
- **`lib/`** — Service-layer code and data constants
- **`public/`** — Static assets (images, favicons, logos)

## Key Data Flow

1. **Landing page** (`app/page.tsx`) — Interactive digital agency hub with 6 sections:
   - Hero with premium branding
   - About SRB STUDIOS mission & values
   - Services offering 6 core service lines
   - Projects portfolio with 4 verified projects
   - Development process workflow (6 steps)
   - Contact form and information

2. **Theme system** — `context/ThemeContext.tsx` manages dark/light mode with `localStorage` persistence, synced across tabs via `storage` events

3. **Navigation** — `components/navigation/MainNav.tsx` with responsive desktop/mobile support

4. **Footer** — `components/layout/Footer.tsx` with legal links and copyright

5. **Pages served:**
   - `/` — Home
   - `/about` — About SRB STUDIOS
   - `/services` — Services offered
   - `/projects` — Portfolio showcase
   - `/process` — Development workflow
   - `/contact` — Contact form and info

## Commands

| Command | Purpose |
|---------|---------|
| `npm install` | Install dependencies (from `package.json`) |
| `npm run dev` | Start development server at `http://localhost:3000` |
| `npm run build` | Build for production (`next build`) |
| `npm run start` | Run production server (`next start`) |
| `npm run lint` | Run ESLint (`eslint`) |

## Code Conventions

- **Tailwind CSS v4** — All styling via utility classes. `postcss.config.mjs` configures Tailwind.
- **Theme** — Dark mode by default, toggle via `ThemeContext`. Theme stored in `localStorage` as `denbooks_theme`.
- **Component naming** — PascalCase for components (e.g., `ThemeToggle.tsx`, `MainNav.tsx`)
- **`use client`** directive used where client-side state/interaction is needed
- **ESLint** configured via `eslint.config.mjs` with `eslint-config-next` and TypeScript config

## Project Portfolio

Preserve and professionally present existing projects:

1. **DenBooks 360** — Operating suite for citizen service centers
2. **Al Hashimi LLC** — Corporate website
3. **SRB NEXUS** — Platform connecting service providers with clients
4. **Digital Den 360** — Digital solution for DenBooks agency

Each project includes:
- Project title
- Project category
- Description
- Technologies used
- Live website link
- GitHub repository link
- Project status

Never fabricate client testimonials, customer numbers, revenue figures, project achievements, awards, or business partnerships.

## Design System

**Design direction:** Premium Digital Agency.

**Reference brands:** Apple, Linear, Vercel, Framer, Stripe

**Design standards:**
- Modern typography with strong visual hierarchy
- Consistent spacing and balanced layouts
- Professional color palette (cyan/amber accent on dark background)
- Balanced contrast for accessibility
- Clean layouts with proper typography scaling
- Subtle motion and micro-interactions
- Consistent border radius (rounded-2xl, rounded-3xl throughout)
- High-quality interactive states
- Fully responsive components (mobile-first)

Avoid generic templates and repetitive AI-generated layouts.

Every section must have a clear visual purpose.

Maintain a consistent design system across all pages.

## Brand Identity

**Brand Name:** SRB STUDIOS

**Brand Positioning:** Software Development & Digital Solutions.

Maintain the existing SRB STUDIOS brand identity.

Do not arbitrarily change:
- Brand name
- Existing logo (use `/public/logos/srb-studios-logo.svg`)
- Established brand assets
- Existing business identity

Improve presentation without destroying brand recognition.

Use the original logo and available brand assets wherever possible.

## SEO

Every public page should have:
- Unique page title
- Meta description
- Open Graph metadata
- Twitter/X cards
- Semantic HTML
- Appropriate heading hierarchy

Also maintain:
- `sitemap.xml` (generated at build)
- `robots.txt` configuration

Use the verified production domain when configuring canonical URLs.

## Performance

Prioritize:
- Optimized images (Next.js `next/image` or static assets)
- Efficient rendering with Tailwind v4
- Minimal JavaScript
- Code splitting (Next.js automatic)
- Font optimization (Geist font)
- Server-side rendering where appropriate
- Caching where appropriate

Target excellent Core Web Vitals and Lighthouse scores without sacrificing design quality.

## Strict Rules

- Never replace working functionality with placeholders.
- Never remove existing business information without justification.
- Never fabricate company information.
- Never sacrifice accessibility for visual design.
- Never sacrifice performance for animations.
- Never ignore TypeScript errors.
- Never leave unfinished UI sections.
- Never introduce unnecessary complexity.
- Never report unverified functionality as working.

## Definition of Done

A task is complete only when:
- Implementation is finished.
- Existing functionality is preserved where required.
- UI is responsive across desktop, laptop, tablet, mobile.
- Interactions work (nav, buttons, form submissions).
- TypeScript checks pass.
- Lint checks pass.
- Production build succeeds.
- No known critical errors remain.
- Relevant documentation is updated.

**Final objective:** Deliver a premium, scalable, secure, fast, and professionally engineered SRB STUDIOS website that represents a modern international software development agency.

## Deployment

The existing website is hosted through GitHub Pages at `https://sha313786.github.io/srb-studios/`.

- Build commands: `npm run build` generates static export to `.next/out/`
- Deployment: Push to GitHub repository; GitHub Actions deploys to GitHub Pages
- Environment variables: None required for static export (all URLs hardcoded)
- Rollback: Previous `.next/out/` directory can be restored

Do not assume that a Next.js application can be deployed to GitHub Pages without checking its server-side requirements. This project uses `output: "export"` for GitHub Pages compatibility.