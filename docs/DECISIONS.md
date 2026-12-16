# ReUse Japan — TECHNICAL & ARCHITECTURAL DECISIONS

This log preserves all major decisions, their rationale, alternatives considered, and trade-offs.

---

### Decision 001: Target Audience & Base Currency
- **Date:** 2026-11-23  
- **Decision:** Target anyone living in Japan (Japanese citizens, expats, students) with English-accessible UI and base currency as Japanese Yen (¥ / JPY).  
- **Reason:** Japan is the primary market context for Japanese IT recruiters, while English accessibility ensures recruiters or interviewers can easily navigate the app without language barriers.  
- **Alternatives Considered:** 
  - Pure Japanese-only (Too restrictive for international recruiters to demo easily).
  - Pure Expat-only (Narrows the marketplace concept).  
- **Trade-offs:** Needs clear currency formatting in JPY (no decimal places for standard Yen).

---

### Decision 002: Delivery Model — Hybrid (Simulated Shipping + Local Pickup)
- **Date:** 2026-11-23  
- **Decision:** Implement both Simulated Shipping (courier delivery workflow with tracking) and Local Pickup (meetup at public spot/station).  
- **Reason:** Demonstrates two distinct fulfillment lifecycles in the portfolio (parcel tracking status transitions vs. meetup confirmation status transitions).  
- **Alternatives Considered:**
  - Shipping only (misses out on realistic local community marketplace use cases like bulky furniture).
  - Pickup only (too limited for a modern e-commerce portfolio).  
- **Trade-offs:** Order fulfillment logic must account for two possible fulfillment paths.

---

### Decision 003: User Account Model — Unified Single Account
- **Date:** 2026-11-23  
- **Decision:** Use a Unified Single Account model where any authenticated user can both buy items and list items for sale.  
- **Reason:** Matches real-world C2C platforms (Mercari, Yahoo Flea Market, eBay, OLX). Eliminates cumbersome double-registration.  
- **Alternatives Considered:**
  - Separate buyer vs. seller account types (Unnatural for C2C marketplaces).  
- **Trade-offs:** Must enforce server-side business rules to prevent self-purchasing (`buyer_id != seller_id`).

---

### Decision 004: Technology Stack & Zero-Cost Tools
- **Date:** 2026-11-23  
- **Decision:** Next.js (App Router), React 19, TypeScript, Tailwind CSS v4, PostgreSQL, Drizzle ORM, Zod, and local uploads / free-tier storage.  
- **Reason:** Modern, type-safe, industry-standard stack with zero recurring costs.  
- **Alternatives Considered:**
  - Prisma (Heavier binary footprint compared to lightweight SQL-like Drizzle ORM).
  - MongoDB (Relational integrity and transactions are critical for order/inventory safety in e-commerce).  
- **Trade-offs:** Relational schema requires careful migration management via Drizzle.

---

### Decision 005: Industry-Standard Git Branching (GitHub Flow)
- **Date:** 2026-11-24  
- **Decision:** Adopt a strict Feature Branch Workflow (GitHub Flow). The `main` branch remains protected/production-ready. Every feature or version iteration must be developed on a dedicated `feature/<name>` branch, built & verified with `npm run build`, and only then merged back into `main`.
- **Reason:** Simulates real-world software engineering discipline, protects production code from half-finished or broken states, and ensures clean commit history for portfolio inspection by tech recruiters.
- **Alternatives Considered:**
  - Direct commits to `main` (Amateur practice; risks broken builds and unvetted code).
  - Complex GitFlow (`develop`, `release`, `hotfix` branches) (Over-engineering for a single-developer learning portfolio).
- **Trade-offs:** Requires discipline of branching, testing, and merging for each discrete feature.

---

### Decision 006: Serverless PostgreSQL Database (Neon Tokyo Region)
- **Date:** 2026-11-25  
- **Decision:** Use Neon Serverless PostgreSQL hosted in Asia (Tokyo - `ap-northeast-1`) region with `@neondatabase/serverless` driver.
- **Reason:** 100% free tier (strictly complies with ¥0 budget constraint), zero local PostgreSQL service overhead, native connectionless HTTP querying (prevents pool exhaustion in Next.js Serverless runtime), and Tokyo region minimizes network latency for Japanese market workflows.
- **Alternatives Considered:**
  - Local PostgreSQL only (Works on local machine but cannot easily be demoed on live portfolio deployments).
  - Supabase (Heavier setup, Neon is lighter and dedicated directly to Postgres).
- **Trade-offs:** Requires internet connection during development to run Drizzle migrations/push.

---

### Decision 007: Authentication via Better Auth & Progressive Profiling (Approach B)
- **Date:** 2026-11-25  
- **Decision:** Use Better Auth as the core authentication engine with Drizzle adapter. Adopt Approach B (Progressive Profiling, Mercari standard): minimal registration friction (Name, Email, Password) while keeping Japan-specific delivery/pickup fields (`phone`, `postalCode`, `prefecture`, `city`, `addressLine`) nullable in `user` schema to be collected progressively at listing/checkout.
- **Reason:** High signup conversion, matches modern Japanese C2C marketplaces (Mercari, Rakuma), and Better Auth provides full type safety, built-in password hashing (scrypt/argon2), and seamless support for Google OAuth.
- **Alternatives Considered:**
  - Heavy Upfront Signup (Approach A) (High drop-off rate; asking for full postal address before user even browses).
  - NextAuth / Auth.js (More complex configuration and breaking changes across versions).
- **Trade-offs:** Checkout and listing creation workflows must validate that required shipping/pickup profile fields are completed before finalizing transactions.

---

### Decision 008: `shadcn/ui` (`base-nova`), `react-hook-form` + `zod`, and `(auth)` Route Group
- **Date:** 2026-11-27  
- **Decision:** Adopt `shadcn/ui` v4 (`style: "base-nova"` backed by `@base-ui/react`) with `lucide-react` icons for accessible UI primitives, `react-hook-form` + `@hookform/resolvers` + `zod` for schema-driven form validation, and Next.js `(auth)` Route Group with Server Component page wrappers + Client Component forms.  
- **Reason:** Industry-standard, zero-cost (¥0), accessible component primitives owned inside `src/components/ui/`, clean separation between Server Component session guards/metadata (`page.tsx`) and interactive form state (`components/auth/*`), and single-source-of-truth validation schemas in `src/lib/validations/auth.ts`.  
- **Alternatives Considered:**
  - Raw hand-styled Tailwind form elements (Inconsistent styling and higher maintenance overhead).
  - Heavy paid or monolithic component libraries (Unnecessary bundle bloat and reduced customization).  
- **Trade-offs:** `shadcn/ui` v4 `base-nova` uses `@base-ui/react` and the newer `Field` primitives instead of the legacy `form` primitive, requiring components to be installed incrementally as features need them.

---

### Decision 009: Zero-Cost Email Delivery (`Nodemailer` + Gmail SMTP with Console Fallback)
- **Date:** 2026-12-01  
- **Decision:** Implement server-side email sending in `src/lib/email.ts` using `nodemailer` configured for Gmail SMTP (`SMTP_USER`, `SMTP_PASS`), with an automatic terminal console fallback when SMTP credentials are not configured.  
- **Reason:** Strictly adheres to the ¥0 budget without requiring paid transactional email services or custom domain DNS verification, while keeping local development and testing friction-free even without SMTP credentials.  
- **Alternatives Considered:**  
  - Resend / SendGrid (Free tiers have daily/monthly limits or require custom domains for full delivery to arbitrary recipients).  
  - Console-only logging (Cannot demonstrate real email delivery in live portfolio demos).  
- **Trade-offs:** Gmail SMTP relies on a Google App Password and standard Gmail daily sending limits, which is sufficient for portfolio and early testing scale but would be swapped for a dedicated transactional provider in commercial production.

---

### Decision 010: Sumi & Washi Design System (Japanese Minimalist UI + Akane Accent)
- **Date:** 2026-12-03  
- **Decision:** Adopt a restrained monochrome-first Japanese design system with two calibrated themes — **Sumi Dark (`墨`)** as the default and **Washi Light (`和紙`)** via a persistent `localStorage` toggle (`ThemeToggle`) — paired with a single muted **Akane / Vermilion (`--vermilion`)** focal accent (~5% usage) and authentic Japanese architectural/editorial motifs (*Asanoha* geometric lattice, *Hanko* seal stamps, *Noren* 3-panel form divider, *Tategaki* vertical typography rail, Kanji numerals `一・二・三`, and the *Mottainai* ethos).  
- **Reason:** Multi-color gradients and heavy decorative badges clashed visually and created UI clutter. A disciplined Sumi/Washi monochrome palette with high contrast (`#FFFFFF` cards on warm Washi `#F3F1EC` in light mode; tonal charcoal surfaces with warm ivory CTAs in dark mode) ensures product photography and `¥ JPY` pricing remain the hero across upcoming marketplace versions while giving the app a distinct, authentic Japanese identity.  
- **Alternatives Considered:**  
  - Indigo + Vermilion multi-stop gradients on buttons and borders (Rejected: visually noisy and lacked Japanese restraint).  
  - Generic dark/light shadcn greyscale (Rejected: lacked brand character and Japanese marketplace identity).  
- **Trade-offs:** Requires maintaining clear surface-contrast separation in both themes (`bg-card` containers with `bg-background/80` inputs inside) and explicit `dark:` overrides on semantic status badges (e.g., emerald active/signed-in pills).

---

### Decision 011: Live-Compatible Zero-Cost Image Storage (`Cloudinary` Free Plan via Signed Uploads)
- **Date:** 2026-12-05
- **Decision:** Use **Cloudinary Free Plan** (25 monthly credits, 10 MB max file size, no credit card required) with server-signed direct browser uploads for product images instead of local `public/uploads` filesystem storage.
- **Reason:** ReUse Japan will be deployed live for recruiters and public testers on zero-cost serverless hosting (e.g., Vercel Hobby), where the local filesystem is read-only/ephemeral and `public/uploads` would fail or lose uploaded photos. Cloudinary provides persistent CDN storage, automatic image optimization (`WebP`/`AVIF`), does not auto-bill when limits are hit, and does not auto-pause after 7 days of inactivity.
- **Alternatives Considered:**
  - Local `public/uploads` (Rejected for live deployment: breaks on serverless hosts).
  - Supabase Storage (Rejected: free tier pauses projects after 7 days of inactivity).
  - UploadThing Free Tier (Strong alternative: 2 GB storage, unlimited bandwidth, no credit card; Cloudinary preferred for URL-based image transformations and resizing).
- **Trade-offs:** Requires server environment variables (`CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`) plus client-public `next-cloudinary` variables (`NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`, `NEXT_PUBLIC_CLOUDINARY_API_KEY`), an authenticated server signature endpoint (`/api/uploads/signature`), and strict client/server size & count caps (max 5 images/listing, max 5 MB each) to protect free-tier quota.

---

### Decision 012: Database-Backed `categories` Table + Relational `product_images` (V3 Schema)
- **Date:** 2026-12-05
- **Decision:** Store marketplace categories in a PostgreSQL `categories` table (`id`, `slug`, `name`, `jp_name`, `sort_order`) linked via `products.category_id` (`ON DELETE RESTRICT`) with an idempotent seeder (`seedCategories`), while keeping fixed marketplace enums (`condition`, `deliveryMethod`, `status`, and 47 `JAPAN_PREFECTURES`) in typed constants (`src/lib/constants/products.ts`). Store product photos in a 1-to-Many `product_images` table (`url`, `public_id`, `sort_order`, `ON DELETE CASCADE`).
- **Reason:** Keeping categories in PostgreSQL establishes proper relational integrity and prepares cleanly for future category management without reworking `products`, while keeping fixed domain rules (Japan prefectures, hybrid delivery, item condition) in code constants avoids unnecessary joins. Storing Cloudinary `public_id` in `product_images` enables cleanup when listings or photos are deleted.
- **Alternatives Considered:**
  - Hardcoded category constants only (Simpler initially, but chosen against by developer in favor of relational DB storage).
  - Postgres `pgEnum` types for every field (Harder to alter safely via migrations than `text` + Zod validation).
- **Trade-offs:** Requires running an idempotent category seed (`node src/db/seed.ts`) on fresh databases before creating listings.

---

### Decision 013: Landing Page `/` + User-Chosen Unique Username & Personal Home `/[username]`
- **Date:** 2026-12-11
- **Decision:**
  1. Keep `/` as the dedicated Landing Page (to be upgraded into an industry-grade landing experience later).
  2. Require a unique, URL-safe `username` during Sign Up (validated for format, lowercase normalization, uniqueness, and reserved route names such as `login`, `register`, `api`, `auth`, `sell`, `products`, `orders`, `cart`, `admin`).
  3. Support logging in with **Email OR Username** + Password via Better Auth's official `username` plugin (`better-auth/plugins` + `usernameClient`).
  4. Redirect both newly verified sign-ups and logged-in users directly to their authenticated personal home route `/[username]` (enforcing session + ownership so visitors cannot access another user's private home).
- **Reason:** Letting users choose their own handle avoids awkward auto-generated slugs for non-ASCII/Japanese names, enables industry-standard Email-or-Username login, and establishes clean personal user home routing without changing `/` from the landing page.
- **Alternatives Considered:**
  - Auto-generating username slugs from Full Name (Rejected: less personal, ambiguous for Japanese/non-ASCII names).
  - Email-only login (Rejected: Email OR Username login matches modern consumer platforms).
- **Trade-offs:** Requires strict reserved-route validation before creating usernames so user handles never collide with application routes, and graceful handling for any legacy pre-username test accounts.

---

### Decision 014: Zero-Hardcoding, Slot-Based `AppSidebar` & `AppShell` Architecture
- **Date:** 2026-12-14
- **Decision:** Build the application navigation shell (`src/lib/navigation/sidebar.ts`, `src/components/navigation/*`) as a generic, role-aware, zero-hardcoding engine: serializable `SidebarIconKey` strings in `SidebarSection<TRole>` / `SidebarNavItem<TRole>`, role filtering via `filterSidebarSections`, responsive state via `SidebarProvider` (`useSyncExternalStore` + `matchMedia`), collapsed tooltips/popovers via `@base-ui/react`, and ReactNode slots (`header`, `collapsedHeader`, `footer`, `collapsedFooter`, `topBarLeft`, `topBarRight`) in `AppSidebar` and `AppShell`.
- **Reason:** Keeping routes, roles, brand marks, and user cards out of the core sidebar components lets Server Components pass typed navigation configs safely across the RSC boundary and lets future buyer, seller, and admin pages plug in via config without modifying sidebar UI code.
- **Alternatives Considered:**
  - Hardcoding Marketplace/Admin links and user footer directly inside a layout component (Rejected: brittle across roles and requires rewriting UI whenever new routes or roles are added).
- **Trade-offs:** Server Components pass serializable `ReactNode` slots (`sidebarHeader`, `collapsedSidebarHeader`, `sidebarFooter`) or slot-aware client components (`SidebarUserCard` reading `useSidebarSlotCollapsed()`) instead of render-prop functions, respecting Next.js App Router RSC serialization rules.
