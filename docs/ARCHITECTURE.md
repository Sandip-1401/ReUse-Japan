# ReUse Japan — CURRENT APPLICATION ARCHITECTURE

> **Rule:** This document only reflects the *current actual* architecture, not speculative future code.

---

## 1. High-Level Overview
- **Application Name:** ReUse Japan (`reuse-japan`)
- **Framework:** Next.js 16 (App Router with Turbopack)
- **UI Library:** React 19 + `shadcn/ui` (`base-nova` / `@base-ui/react`) + `lucide-react`
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS v4 (Sumi Dark `墨` & Washi Light `和紙` monochrome-first system + Akane/Vermilion focal accent)
- **Theme & Visuals:** `src/components/theme-toggle.tsx` (`localStorage`-backed Dark/Light switcher) & `src/components/asanoha-backdrop.tsx` (Japanese *Asanoha* SVG lattice)
- **Forms & Validation:** `react-hook-form` + `zod` + `@hookform/resolvers`
- **Database:** PostgreSQL (Neon Serverless, Asia Tokyo `ap-northeast-1`)
- **ORM:** Drizzle ORM
- **Auth Engine:** Better Auth (Server: `src/lib/auth.ts`, Route: `src/app/api/auth/[...all]/route.ts`, Client: `src/lib/auth-client.ts`)
- **Email Delivery:** Nodemailer (`src/lib/email.ts` — Gmail SMTP with terminal console fallback)
- **Image Storage & Uploads:** Cloudinary (`next-cloudinary` client components + `cloudinary` server SDK, signed direct uploads via `POST /api/uploads/signature`)
- **Git Workflow:** Feature Branch Workflow (`main` synced through `cb63c85`; active branch `sidebar` with incremental walkthrough in progress — `2/9` understood & committed [`sidebar.ts` in `0fe2e5c`, `workspace-nav.ts` in `2dd2deb`], remaining files & browser verification pending)

---

## 2. Directory Structure (Current State)
```text
D:\ReUse-Japan\
├── docs\                         # Persistent project documentation & context
│   ├── PROJECT_MASTER_CONTEXT.md
│   ├── PROJECT_CONTEXT.md
│   ├── DECISIONS.md
│   ├── ARCHITECTURE.md
│   ├── DATABASE.md
│   └── DEVELOPMENT_LOG.md
├── public\                       # Static assets
├── src\
│   ├── app\                      # Next.js App Router root
│   │   ├── [username]\
│   │   │   └── page.tsx          # Authenticated personal home route wrapped in AppShell (session & handle guard)
│   │   ├── (auth)\               # Route Group for auth pages (/register, /login)
│   │   │   ├── login\
│   │   │   │   └── page.tsx      # Server Component (metadata + /[username] session redirect + LoginForm)
│   │   │   ├── register\
│   │   │   │   └── page.tsx      # Server Component (metadata + /[username] session redirect + RegisterForm)
│   │   │   └── layout.tsx        # Minimal auth route group wrapper (delegates split layout to AuthSplitShell)
│   │   ├── api\
│   │   │   ├── auth\
│   │   │   │   └── [...all]\
│   │   │   │       └── route.ts  # Better Auth Catch-All API Handler
│   │   │   └── uploads\
│   │   │       └── signature\
│   │   │           └── route.ts  # Authenticated Cloudinary signed upload endpoint (POST)
│   │   ├── auth\
│   │   │   └── redirect\
│   │   │       └── page.tsx      # Post-auth Server Component redirecting signed-in users to /[username]
│   │   ├── favicon.ico
│   │   ├── globals.css           # Tailwind CSS v4 & Sumi Dark / Washi Light + Akane Vermilion theme tokens
│   │   ├── layout.tsx            # Root layout, default dark theme class & ReUse Japan metadata
│   │   └── page.tsx              # Home landing view with Asanoha backdrop, ThemeToggle & AuthStatus
│   ├── components\
│   │   ├── auth\                 # Auth feature components (grouped by page/shared)
│   │   │   ├── login\
│   │   │   │   ├── login-form.tsx             # Login form (Email or username + UnverifiedEmailNotice)
│   │   │   │   └── unverified-email-notice.tsx # Login 403 unverified alert + resend button wrapper
│   │   │   ├── register\
│   │   │   │   ├── check-email-card.tsx       # Post-signup "Check your email" confirmation card
│   │   │   │   └── register-form.tsx          # Register form (username + live availability check + password meter)
│   │   │   ├── shared\
│   │   │   │   ├── auth-card-shell.tsx        # Minimalist form header with Noren 3-panel divider
│   │   │   │   ├── auth-split-shell.tsx       # Full-bleed 50/50 Sumi & Washi split layout + mobile Japanese banner
│   │   │   │   ├── password-input.tsx         # Reusable password input with show/hide toggle
│   │   │   │   ├── resend-verification-button.tsx # Shared resend verification email button & feedback alerts
│   │   │   │   └── sign-out-button.tsx        # Reusable Better Auth sign-out button with optional redirect
│   │   │   └── auth-status.tsx                # Home `/` session status, @username, "Go to My Home" link & SignOutButton
│   │   ├── navigation\           # Zero-hardcoding responsive collapsible sidebar & app shell
│   │   │   ├── app-shell.tsx     # Composable layout wrapper (SidebarProvider + AppSidebar + top bar + main)
│   │   │   ├── app-sidebar.tsx   # Desktop collapsible rail + mobile slide-over drawer
│   │   │   ├── index.ts          # Barrel exports for navigation primitives
│   │   │   ├── sidebar-context.tsx # SidebarProvider, useSidebar & SidebarSlotModeProvider
│   │   │   ├── sidebar-icon.tsx  # Serializable SidebarIconKey -> lucide-react mapper + custom registry
│   │   │   ├── sidebar-trigger.tsx # Context-aware desktop/mobile sidebar toggle button
│   │   │   └── sidebar-user-card.tsx # Slot-aware user footer card (expanded & collapsed modes)
│   │   ├── ui\                   # shadcn/ui primitives (base-nova)
│   │   │   ├── alert.tsx
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── field.tsx
│   │   │   ├── input.tsx
│   │   │   ├── label.tsx
│   │   │   └── separator.tsx
│   │   ├── asanoha-backdrop.tsx  # Reusable Japanese Asanoha geometric SVG pattern backdrop
│   │   ├── brand-logo.tsx        # Shared "再" hanko + ReUse Japan wordmark (supports showWordmark={false})
│   │   └── theme-toggle.tsx      # Client Sumi Dark / Washi Light theme switcher
│   ├── db\                       # Database layer
│   │   ├── schema\
│   │   │   ├── auth.ts           # Auth tables (user [+username synced on Neon], session, account, verification)
│   │   │   ├── products.ts       # V3 schema (categories, products, product_images) — synced on Neon
│   │   │   └── index.ts          # Schema barrel export (auth + products)
│   │   ├── index.ts              # Drizzle client instance (Neon HTTP driver)
│   │   ├── seed-categories.ts    # Idempotent category seeder (onConflictDoUpdate)
│   │   └── seed.ts               # Standalone CLI seed script loading .env.local
│   └── lib\                      # Shared utilities, validation & auth configs
│       ├── constants\
│       │   └── products.ts       # V3 product domain constants, types & JPY formatter
│       ├── navigation\
│       │   ├── sidebar.ts        # Generic SidebarSection/NavItem types, role filter & active route helpers
│       │   └── workspace-nav.ts  # Runtime workspace navigation config builder (createWorkspaceNavigation)
│       ├── validations\
│       │   ├── auth.ts           # Zod schemas (registerSchema, loginSchema) + username rules & reserved routes
│       │   └── product.ts        # V3 Zod schemas (productFormSchema, productImageInputSchema)
│       ├── auth-client.ts        # Better Auth React client (usernameClient + inferAdditionalFields)
│       ├── auth.ts               # Better Auth server configuration (with username plugin & signup hook)
│       ├── cloudinary.ts         # Server-only Cloudinary SDK config & product folder constant
│       ├── email.ts              # Server-side email helper (Nodemailer + console fallback)
│       └── utils.ts              # Classname helper utility
├── .env.local                    # Local environment secrets (DB, Better Auth, SMTP, Cloudinary)
├── .gitignore
├── components.json               # shadcn/ui CLI configuration (style: base-nova)
├── drizzle.config.ts             # Drizzle CLI configuration
├── eslint.config.mjs
├── next.config.ts                # Next.js config (Turbopack + Cloudinary images.remotePatterns)
├── package.json
└── tsconfig.json
```

---

## 3. Server / Client Boundaries
- `src/lib/auth.ts`: Server-only authentication engine (handles hashing, tokens, `requireEmailVerification`, `sendVerificationEmail` via `sendEmail`, Better Auth `username` plugin with `displayUsername: false`, `hooks.before` mandatory username check on `/sign-up/email`, DB writes, and server session lookups via `auth.api.getSession`).
- `src/lib/email.ts`: Server-only email delivery helper using `nodemailer` (Gmail SMTP when `SMTP_USER` and `SMTP_PASS` are configured, otherwise terminal console fallback).
- `src/app/api/auth/[...all]/route.ts`: Server Route Handler exposing `/api/auth/*` endpoints (including Better Auth `username` endpoints `/api/auth/is-username-available` and `/api/auth/sign-in/username`).
- `src/app/(auth)/register/page.tsx` & `src/app/(auth)/login/page.tsx`: Server Components exporting page `metadata` and redirecting already-authenticated users to `/${session.user.username}` (or `/` fallback for legacy accounts without a username).
- `src/app/auth/redirect/page.tsx`: Server Component reading `auth.api.getSession` after email verification/sign-in and redirecting unauthenticated requests to `/login` or signed-in users to `/${session.user.username}` (with `/` fallback).
- `src/app/[username]/page.tsx`: Authenticated Server Component personal home route reading `auth.api.getSession`, redirecting unauthenticated visitors to `/login`, legacy accounts without `username` to `/`, mismatched/non-canonical handles to `/${session.user.username}`, and rendering `<AppShell>` with `createWorkspaceNavigation`.
- `src/lib/navigation/sidebar.ts` & `src/lib/navigation/workspace-nav.ts`: Isomorphic navigation contracts (`SidebarIconKey`, `SidebarNavItem<TRole>`, `SidebarSection<TRole>`), role filtering (`filterSidebarSections`), active-link helpers, and runtime workspace nav builder usable from both Server and Client Components.
- `src/components/navigation/*`: Client Components (`"use client"`) providing `SidebarProvider`, `AppSidebar`, `AppShell`, `SidebarTrigger`, `SidebarIcon`, and `SidebarUserCard` with `localStorage` persistence, `matchMedia` mobile detection, and `@base-ui/react` tooltips/popovers.
- `src/lib/auth-client.ts`: Browser-side Better Auth React client (`createAuthClient` configured with `usernameClient({ displayUsername: false })` and `inferAdditionalFields<typeof auth>()`).
- `src/components/auth/*` (excluding server-compatible layout wrappers `auth-split-shell.tsx` and `auth-card-shell.tsx`): Client Components (`"use client"`) handling interactive forms (`RegisterForm`, `LoginForm`, including email verification & resend flows), reusable `SignOutButton`, and reactive session state (`AuthStatus`).
- `src/components/theme-toggle.tsx`: Client Component (`"use client"`) syncing and toggling the `dark` root class via `localStorage` (`reuse-theme`).
- `src/components/asanoha-backdrop.tsx`: Pure presentational SVG backdrop component usable in both Server and Client components.
- `src/lib/validations/auth.ts`: Isomorphic Zod validation schemas and username rules (`USERNAME_MIN_LENGTH`, `USERNAME_MAX_LENGTH`, `USERNAME_REGEX`, `RESERVED_USERNAMES`, `normalizeUsername`, `isAllowedUsername`, `usernameSchema`, `registerSchema`, `loginSchema`) shared across client forms and Better Auth server hooks.
- `src/lib/validations/product.ts`: Isomorphic V3 Zod validation schemas (`productFormSchema`, `productImageInputSchema`) validating Cloudinary URLs, integer JPY pricing, and conditional pickup locations.
- `src/lib/constants/products.ts`: Isomorphic V3 product domain constants (categories, conditions, delivery methods, statuses, 47 prefectures), union types, and `formatJpy` helper shared by client and server.
- `src/db/seed-categories.ts`: Server/CLI-only idempotent seeder inserting `DEFAULT_CATEGORIES` into PostgreSQL `categories` table via `onConflictDoUpdate`.
- `src/db/seed.ts`: Standalone CLI entry point loading `.env.local` via `dotenv`, creating an isolated Neon Drizzle client, and invoking `seedCategories(database)`.
- `src/lib/cloudinary.ts`: Server-only Cloudinary SDK configuration (`CLOUDINARY_PRODUCTS_FOLDER`, `getCloudinaryConfig()`) reading `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET`.
- `src/app/api/uploads/signature/route.ts`: Server `POST` Route Handler verifying Better Auth session, validating `paramsToSign` (`timestamp`, folder restriction, blocking `public_id`/`overwrite`/`invalidate`), and returning a signed upload token via `cloudinary.utils.api_sign_request(...)`.

---

## 4. Backend & Data Layer Status
- **PostgreSQL Database:** Live on Neon Tokyo Cloud.
- **Tables Synced (Neon Live DB):** `user`, `session`, `account`, `verification`, `categories` (seeded with 7 default marketplace categories), `products`, `product_images`.
- **Auth Routes Active:** `/api/auth/*` (Better Auth), `/register`, `/login`, `/auth/redirect`, `/[username]` (authenticated personal home).
- **Upload Routes Active:** `POST /api/uploads/signature` (authenticated Cloudinary signed upload endpoint).
