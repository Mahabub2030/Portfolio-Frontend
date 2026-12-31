# Mahabub ALam — AI-Powered Portfolio & Content Studio

A modern full-stack developer portfolio and private content management dashboard built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **shadcn/ui**, **Framer Motion**, and **Google Gemini AI**.

---

## Live Link

- [https://mahabubalam.vercel.app/](https://mahabubalam.vercel.app/)

---

## Architecture Overview

This repository is the **Next.js 16 Frontend & AI BFF (Backend-for-Frontend)**:

- **Public Portfolio (`app/(commonLayout)`)**: Home, Projects (`/project`, `/project/[projectSlug]`), Blogs (`/blog`, `/blog/[blogSlug]`), Education (`/education`), Contact (`/contact`), and a floating **Portfolio AI Assistant**.
- **Owner Dashboard (`app/(dashboardLayout)/dashboard`)**: JWT-protected workspace with verified KPI metrics, **AI Portfolio Insights**, and Blog/Project CRUD with **AI Content Copilots**.
- **AI Integration Layer (`lib/ai/` + `app/api/ai/`)**: Server-side Next.js Route Handlers calling the Google Gemini API with `GEMINI_API_KEY` kept strictly on the server, Zod structured output validation, timeouts, retries, rate limiting, and token usage logging.
- **External Backend API**: Connects to the portfolio REST API via `NEXT_PUBLIC_BASE_API` (`/auth/login`, `/auth/logout`, `/users/me`, `/blog`, `/project`).

---

## Technology Stack

- **Framework**: Next.js 16 (App Router, Turbopack), React 19, TypeScript 5
- **Styling & Theme**: Tailwind CSS v4, `next-themes` (Dark & Light mode), shadcn/ui (Radix UI), Lucide Icons
- **Animations & Effects**: Framer Motion (`prefers-reduced-motion` aware), MagicUI components, `LightRays`
- **Forms & Validation**: React Hook Form, Zod
- **Authentication**: `httpOnly` cookie JWT verified with `jose` in `middleware.ts` and `helpers/getAdminData.ts`
- **AI Provider**: Google Gemini API (`gemini-2.5-flash` default)

---

## New AI Features

1. **Public Portfolio AI Assistant (`Ask AI`)**: Answers visitor questions grounded strictly in verified projects and published blogs fetched from the backend, with clickable portfolio links and explicit AI-generated labeling.
2. **Dashboard Blog AI Copilot**: Generates title suggestions, concise excerpts, and relevant tags from draft blog content with human-in-the-loop review before applying.
3. **Dashboard Project AI Copilot**: Polishes project descriptions and extracts structured features and technologies from draft notes.
4. **Dashboard AI Portfolio Insights**: On-demand strategic recommendations paired separately with verified database KPIs.

---

## Folder Structure

```text
Portfolio-Frontend/
├── actions/                  # Next.js Server Actions (auth, blog, project CRUD)
├── app/
│   ├── (commonLayout)/       # Public portfolio pages
│   ├── (dashboardLayout)/    # Protected owner dashboard
│   ├── api/ai/               # Server-side Gemini AI route handlers
│   ├── login/                # Admin login page
│   ├── globals.css           # Tailwind v4 design tokens (light & dark)
│   └── layout.tsx            # Root layout with ThemeProvider & Toaster
├── components/
│   ├── modules/              # Feature modules (Home, Blogs, Project, Dashboard, auth, contact)
│   ├── shared/               # Navbar, DashboardHeader, Sidebar, AmbientBackground, PortfolioAssistant
│   └── ui/                   # shadcn/ui & MagicUI primitives
├── helpers/                  # Server-side JWT verification (getAdminData.ts)
├── lib/
│   ├── ai/                   # Gemini provider, prompts, Zod schemas, rate limiter, HTTP helpers
│   └── utils.ts              # Tailwind class merge helper
├── services/                 # Resilient fetch wrappers for external backend API
├── types/                    # Shared TypeScript interfaces
├── .env.example              # Environment variable template
└── middleware.ts             # JWT-verified route protection for /dashboard/*
```

---

## Environment Variables

Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

Required variables:

- `NEXT_PUBLIC_BASE_API`: Base URL of your backend REST API (e.g. `https://portfolio-backend-two-azure-74.vercel.app/api/v1`)
- `JWT_SECRET`: Secret used to verify admin JWT cookies in Next.js middleware
- `NEXT_PUBLIC_WEB3FORMS_KEY`: Web3Forms public access key for the `/contact` form
- `GEMINI_API_KEY`: Server-side Google Gemini API key (never expose with `NEXT_PUBLIC_`)
- `GEMINI_MODEL`: Optional model override (defaults to `gemini-2.5-flash`)

---

## Installation & Development

```bash
# Install dependencies (npm or bun)
npm install

# Run development server
npm run dev
```

---

## Testing & Verification

```bash
# TypeScript type check
npx tsc --noEmit

# ESLint
npm run lint

# AI unit tests (using Node test runner or Bun)
node --experimental-strip-types --test lib/ai/ai.test.ts

# Production build
npm run build
```

---

## Deployment

1. Configure all environment variables from `.env.example` in your hosting provider (e.g. Vercel).
2. Ensure `GEMINI_API_KEY` and `JWT_SECRET` are set as server-only environment variables.
3. Deploy using `npm run build` and `npm run start`.

---

## Author

- **Mahabub ALam** — Full Stack Developer
