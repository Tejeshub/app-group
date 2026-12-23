# Phase 4 — Cloudflare Pages Preview Deployment

**Project:** APP – BEST SERVICES ASSURED  
**Target Hosting:** Cloudflare Pages  
**Production Domain (Deferred to Phase 5):** `app-group.in`  
**Date:** 2026-12-23

---

## 1. Project Configuration Inspected

- **Git Branch:** `main`
- **Uncommitted Local Changes:**
  - `M index.html` (removed unused Google Fonts links in Phase 2)
  - `?? public/_headers` (Cloudflare Pages security & caching headers from Phase 2)
  - `?? reports/phase1_production_readiness_audit.md`
  - `?? reports/phase3_responsive_qa.md`
  - `?? reports/phase3_1_visual_qa.md`
- **Build & Output:** `npm run build` (`tsc -b && vite build`) → `dist` (contains `dist/_headers`).
- **Wrangler CLI:** Not installed (`NO_WRANGLER`).

---

## 2. Cloudflare Pages Build Settings

| Setting | Value |
|---|---|
| **Framework preset** | Vite (or None) |
| **Production branch** | `main` |
| **Build command** | `npm run build` |
| **Build output directory** | `dist` |
| **Root directory** | `/` (repository root) |
| **Node.js version** | `20` or `22` (LTS) |
| **Environment variables** | None required |

---

## 3. GitHub Integration & Deployment Status

- **Status:** **Blocked (Manual Action Required)** — No Cloudflare account access or `wrangler` CLI is available in this environment, and local Phase 2 changes (`index.html`, `public/_headers`) have not yet been committed/pushed to GitHub.
- **Preview URL:** Not yet generated.

### Steps to Deploy Preview on Cloudflare Pages
1. Commit and push `index.html` and `public/_headers` to the `main` branch on GitHub.
2. Log in to the **Cloudflare Dashboard** → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select the `app_group` GitHub repository.
4. Enter the build settings from Section 2 (`npm run build`, output `dist`, `NODE_VERSION=20`).
5. Click **Save and Deploy** to generate the `*.pages.dev` preview URL.
6. Do **not** attach `app-group.in` as a custom domain yet.

---

## 4. Verification Status

- **Verified (Local Build):**
  - `npx oxlint .` (0 errors, 1 pre-existing warning in `src/App.tsx:37`)
  - `npm run build` (`dist/index.html`, `dist/assets/*`, `dist/_headers` generated cleanly)
- **Not Verified / Blocked (Requires Live `*.pages.dev` Preview URL):**
  - Live HTTP response headers (`Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, `Cache-Control`).
  - Direct navigation and browser refresh on `/`, `/about`, `/contact`, `/products`, `/products/:slug`.
  - Live product images, PDFs, and responsive visual QA on the deployed preview URL.
