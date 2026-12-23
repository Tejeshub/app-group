# Phase 1 — Complete Production Readiness Audit (Read-Only)

**Project:** APP – BEST SERVICES ASSURED (`app_group`)  
**Target Production Domain:** `app-group.in`  
**Target Hosting:** Cloudflare Pages  
**Audit Date:** 2026-12-23  
**Audit Mode:** Strictly Read-Only (no source, dependency, or DNS changes made)

---

## 1. Overall Project Architecture

- **Frontend Framework:** React `^19.3.1` with `react-dom` `^19.3.1`
- **Build Tool:** Vite `^8.4.0` with `@vitejs/plugin-react` `^6.3.0`
- **Language:** TypeScript `~7.0.2`
- **Styling:** Tailwind CSS `^4.3.5` (`@tailwindcss/vite`)
- **Icons:** `lucide-react` `^1.84.0`
- **Routing:** Client-side SPA routing (`src/router/useRouter.ts` + `src/App.tsx`) handling `/`, `/about`, `/services` (redirects to `/about`), `/contact`, `/products`, and `/products/:slug`.
- **Backend / Database:** None. Purely static client-side application. All product data (`src/data/products.ts`, `src/data/ecomProducts.ts`) and company data (`src/data/company.ts`) are bundled at build time.
- **Static Assets & PDFs:** Hosted locally under `public/` (`public/products/`, `public/documents/`, `public/customers/`, `public/fevicon.webp`, `public/app-logo-transparent.webp`).
- **Cloudflare Pages Compatibility:** **Fully compatible** as a static SPA. No server-side functions, Node.js runtime APIs, or database connections are required.

---

## 2. Confirmed Security Vulnerabilities

- **None confirmed** in static code analysis:
  - No `dangerouslySetInnerHTML`, `innerHTML`, or `eval(` usage found in `src/` or `index.html`.
  - No hardcoded API keys, tokens, passwords, or `.env` secrets found in tracked source files.

---

## 3. Potential Security Risks

| Severity | Area / File | Finding | Recommendation | Blocks Production? |
|---|---|---|---|---|
| **Medium** | HTTP Security Headers (Hosting) | No `_headers` file exists in `public/` for Cloudflare Pages (`X-Content-Type-Options`, `X-Frame-Options` / `frame-ancestors`, `Referrer-Policy`, `Permissions-Policy`). | Add `public/_headers` with standard static-site security headers in Phase 2. | No (Recommended before launch) |
| **Low** | External Font CDN (`index.html`) | Google Fonts `<link>` loads external CSS/fonts from `fonts.googleapis.com` / `fonts.gstatic.com` even though the app enforces `Century Gothic` globally. | Remove unused Google Fonts links in Phase 2 if not needed, or keep with strict CSP. | No |

---

## 4. Dependency Audit Findings

- **Direct Dependencies (`package.json`):** Only `react` and `react-dom` in `dependencies`; `lucide-react`, `tailwindcss`, `@tailwindcss/vite`, `vite`, `typescript`, `oxlint` in `devDependencies`. Lean dependency tree.
- **`npm audit --omit=dev`:** Could **not** complete in the offline sandbox (`getaddrinfo ENOTFOUND registry.npmjs.org`).
- **Manual Verification Required:** Run `npm audit` in an online environment before production cutover.

---

## 5. Build and Deployment Compatibility

- **Build Command:** `npm run build` (`tsc -b && vite build`)
- **Output Directory:** `dist`
- **Oxlint (`npx oxlint .`):** Passed with **0 errors** and **1 pre-existing warning** (`react-hooks/exhaustive-deps` in `src/App.tsx:37`).
- **Production Build (`npm run build`):** Verified in prior build step (`dist/index.html` 2.24 kB, CSS ~62.60 kB, JS ~445.06 kB).
- **SPA Routing / 404 Handling:** No `public/_redirects` file currently exists. On Cloudflare Pages, refreshing `/products` or `/products/:slug` directly will work only if Cloudflare Pages' default SPA fallback is active or `public/_redirects` (`/* /index.html 200`) is present.

---

## 6. Cloudflare Pages Requirements

- **Framework Preset:** Vite (or None)
- **Build Command:** `npm run build`
- **Build Output Directory:** `dist`
- **Environment Variables:** None required (`VITE_*` variables are not used).
- **Recommended Files for Phase 2:**
  - `public/_redirects` (if explicit SPA rewrite is desired, though Cloudflare Pages serves `index.html` for 404s when no `404.html` exists)
  - `public/_headers` for security headers and cache-control on `/documents/*` and `/assets/*`

---

## 7. Website Functionality Findings

- All 27 ECOM products, 13 categories, `Others` category, search bar, and local PDF assets are bundled/hosted under `public/`.
- `src/data/company.ts` references `eng@app-group.in`.
- No `vercel.app` hardcoded URLs found in `src/` or `index.html`.

---

## 8. Responsive Design Findings & Unverified Areas

- Hero section (`src/components/hero/Hero.tsx`) uses fluid `clamp()` typography and card deck sizing, with a dedicated mobile card layout.
- **Unverified in this phase:** Live browser rendering across `1280×720`, `1366×768`, `1440×900`, `1600×900`, `1920×1080`, `768×1024`, and `390×844` was not executed because Chrome remote debugging (`DevToolsActivePort`) was unavailable in the environment.
- **Typography Note:** No local `Century Gothic` font files exist in `public/` or `src/`. Systems without `Century Gothic` installed fall back to `"Trebuchet MS", Arial, sans-serif`.

---

## 9. SEO & Discoverability Baseline

| Severity | Item | Finding | Recommendation | Blocks Production? |
|---|---|---|---|---|
| **Medium** | `public/robots.txt` | Missing `robots.txt` in `public/`. | Add `public/robots.txt` pointing to `https://app-group.in/sitemap.xml`. | No (Recommended) |
| **Medium** | `public/sitemap.xml` | Missing `sitemap.xml` in `public/`. | Generate/add `sitemap.xml` for `https://app-group.in/`. | No (Recommended) |
| **Low** | Canonical & OG URLs (`index.html`) | No `<link rel="canonical">` or `og:url` pointing to `https://app-group.in/`. `og:image` is relative (`/fevicon.webp`). | Add canonical URL and absolute `og:url` / `og:image` for `https://app-group.in/` in Phase 2. | No |

---

## 10. Performance Findings

- **JS/CSS Bundle:** Lean (~445 kB JS / ~117 kB gzip; ~62.6 kB CSS / ~11.1 kB gzip).
- **Large Static PDFs:** Multiple ECOM manuals in `public/documents/ecom/` are 1.5 MB – 7.9 MB (e.g., `5809_ecomac-v0_3-en.pdf` at 7.9 MB, `manual-ecf2096-en-06.pdf` at 6.4 MB). These are only fetched on user interaction (not on initial page load), so they do not block Core Web Vitals, but Cloudflare Pages' 25 MB per-file limit is comfortably respected.
- **Render-blocking:** Google Fonts `<link>` in `index.html` is render-blocking if not needed.

---

## 11. Domain & Email Migration Precautions (CRITICAL)

- **Mandatory Requirement:** Existing company email services (`eng@app-group.in` and any associated mailboxes) on BigRock/existing DNS **must remain uninterrupted**.
- **Repository Evidence:** Only `eng@app-group.in` is referenced in `src/data/company.ts`. **No MX, SPF, DKIM, or DMARC records are stored in this repository** and they cannot be verified from code.
- **Pre-Migration Action Required:** Before changing nameservers at BigRock to Cloudflare:
  1. Export/screenshot **all** existing DNS records from BigRock (especially `MX`, `TXT` for SPF/DKIM/DMARC, `CNAME`, and autodiscover/mail `A` records).
  2. Import and verify all mail records in Cloudflare DNS **before** switching nameservers.
  3. Keep mail-related records **DNS Only (grey cloud)** in Cloudflare, never proxied.

---

## 12. Outstanding Blockers Before Production Deployment

- **Hard Code Blockers:** **None.** The application builds cleanly and is compatible with Cloudflare Pages.
- **Operational / Pre-Cutover Blockers:**
  1. **Backup BigRock DNS & Email Records** (MX, SPF, DKIM, DMARC) before nameserver migration.
  2. **Run `npm audit`** in an online environment.
  3. **Visual QA** across laptop/desktop/mobile viewports in a live browser.
