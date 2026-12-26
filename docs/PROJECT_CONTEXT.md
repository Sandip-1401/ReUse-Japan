# ReUse Japan — PROJECT CONTEXT

**Project Name:** ReUse Japan  
**Project Category:** C2C Second-Hand Marketplace (Japan-focused)  
**Budget:** Strictly ¥0 (Zero Cost)  
**Base Currency:** Japanese Yen (¥ / JPY)  
**Current Version:** Username Auth & Personal Home Routing (`add-username` branch — Steps 1–4 Complete, Understood & E2E Verified; ready to merge `add-username` → `main` and resume V3 Step 3 Product Image Upload & CRUD; `/` stays Landing Page)  

---

## 1. Project Vision & Goals
ReUse Japan is a portfolio-grade Consumer-to-Consumer (C2C) marketplace inspired by Japanese e-commerce platforms like Mercari, but designed with an independent architecture, modern code standards, and complete transparency.

The primary objective is to showcase professional full-stack software engineering abilities to Japanese IT recruiters, demonstrating:
- Next.js (App Router) and React architecture.
- Transaction-safe relational database design with PostgreSQL & Drizzle ORM.
- Server-side business logic and security.
- End-to-end e-commerce workflows (order lifecycle, inventory management, status transitions).
- Zero-cost, high-efficiency architecture.

---

## 2. Core Decisions (V0 Finalized)
1. **Target Audience:**
   - Primary: Anyone living in Japan (Japanese citizens, expats, foreign residents, and students).
   - Global Accessibility: Clear internationalization/English-friendly UI so global recruiters can test smoothly.
   - Base Currency: Japanese Yen (`¥` / JPY).

2. **Delivery Model:**
   - **Hybrid Model**: Supports both **Simulated Shipping** (tracking numbers, delivery addresses) and **Local Pickup** (station/public meetup coordination).

3. **User Account Model:**
   - **Unified / Single Account Model**: Every authenticated user can act as both a Buyer and a Seller. Internal Admin role reserved for platform moderation.

4. **Zero-Cost Policy (¥0 Budget):**
   - Strictly free & open-source tools.
   - Local development using local PostgreSQL / zero-cost free cloud DB (e.g. Neon free tier).
   - Cloudinary Free Plan for product image uploads (signed direct uploads, ¥0, no credit card required), replacing local `public/uploads` so live serverless deployments persist images reliably.
   - Zero-cost deployment and hosting.

---

## 3. Engineering & Learning Rules
- **No Speculative Code:** Never create tables, models, interfaces, or endpoints before the specific feature version requires them.
- **Functionality Before Visual Polish:** Prioritize working end-to-end functionality across core versions first using clean, simple UI. Defer major visual/design upgrades and final UI/UX polish until core features are functional (e.g., V9/V10).
- **Deep Understanding ("Kyu, Kaha, Kaise, Kya"):** Every file, function, and architecture decision must be understood step-by-step before moving to the next step.
- **Step-by-Step Collaboration:** AI writes/edits code strictly one small step at a time (never dumping multiple features at once) and explains what changed and why before proceeding to the next step.
- **Git & GitHub Discipline:** Frequent commits, clean commit messages, synchronized branches, and always update `docs/DEVELOPMENT_LOG.md` with exact commit hashes and branch/push state after committing or pushing so the next session has accurate handover context.
- **Developer-Only Git Execution:** The developer runs **all** `git` commands (`checkout`, `branch`, `add`, `commit`, `merge`, `push`, etc.) themselves. The AI must **never** execute `git` state-changing commands—only provide the exact command for the developer to run.
