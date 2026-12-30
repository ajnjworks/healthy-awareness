# Healthy Food Awareness (`healthyfoodawareness.com`) — Jan 1 Go-Live Plan & Checklist

- **Target Domain:** `https://healthyfoodawareness.com` *(chosen because `healthyawareness.com` is unavailable)*
- **Target Go-Live Date:** **January 1, 2027**
- **Current Languages Ready (4):** English (`/`), Spanish (`/es/`), Hindi (`/hi/`), Tamil (`/ta/`)
- **Build Output Today:** Next.js `output: 'export'` → `./out` (`2,134.16 MB` / `~2.08 GB` across `14,486` routes)

> [!WARNING]
> **Hosting Capacity Note:** Free GitHub Pages has a **1 GB** site limit (and Cloudflare Pages Free has a **20,000-file** limit), so the current `2.08 GB` static export requires either **Nginx VPS + Cloudflare Free CDN**, **Firebase Hosting (10 GB storage)**, or **Vercel** (ideally switching off `output: 'export'` for dynamic/ISR rendering).

---

## Timeline Overview

| Day | Window | Primary Focus |
| :--- | :--- | :--- |
| **Dec 30 (Today)** | Prep & Code Updates | Domain registration, choose host, brand-name alignment, `basePath` / `SITE_URL` / GA4 config |
| **Dec 31 (Tomorrow)** | DNS, Build & Staging QA | DNS propagation, SSL certificate, full production build with `NEXT_PUBLIC_GA_ID` & mobile/locale QA |
| **Jan 1 (Launch Day)** | Go-Live & Indexing | Final production verify, Contact Form activation, GA4 Realtime check, Search Console & sitemap submission |

---

## Phase 1 — Domain Registration, Hosting & DNS Setup (Dec 30)

- [ ] Register **`healthyfoodawareness.com`** (enable WHOIS privacy and auto-renew).
- [ ] Choose and provision production hosting that supports `2.08 GB` / 14k+ routes cleanly (VPS + Cloudflare Free CDN, Firebase Hosting, or Vercel).
- [ ] Optional: Set up domain email forwarding / mailbox (e.g., `contact@healthyfoodawareness.com` or `info@healthyfoodawareness.com` forwarding to your main inbox).
- [ ] Point DNS (`A` / `AAAA` / `CNAME`) from your registrar or Cloudflare to your chosen host and verify **HTTPS / SSL** is active.

---

## Phase 2 — Critical Codebase Fixes Before Pushing Live (Dec 30)

> [!IMPORTANT]
> Right now the repo builds for `https://ajnjworks.github.io/healthy-awareness/` under GitHub Actions. Publishing to a root custom domain (`https://healthyfoodawareness.com/`) requires removing the `/healthy-awareness` subpath and setting the canonical site URL.

- [ ] **Fix root `basePath` for custom domain in [`next.config.ts`](../next.config.ts):**
  - Currently `basePath` becomes `'/healthy-awareness'` whenever `GITHUB_ACTIONS === 'true'`.
  - Update so custom domain production builds use `basePath = ''` (empty string) instead of `'/healthy-awareness'`, otherwise CSS, JS chunks, and images will 404 on `healthyfoodawareness.com`.
- [ ] **Update `SITE_URL` / `SERVER_SITE_URL` in [`src/utils/seoBase.ts`](../src/utils/seoBase.ts) & [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml):**
  - Set `NEXT_PUBLIC_SITE_URL=https://healthyfoodawareness.com` and `NEXT_PUBLIC_BASE_PATH=` (empty) in the GitHub Actions build step (and update the fallback in [`src/utils/seoBase.ts`](../src/utils/seoBase.ts)).
  - Ensures [`src/app/sitemap.ts`](../src/app/sitemap.ts), [`src/app/robots.ts`](../src/app/robots.ts), canonical tags, `hreflang` alternates, Open Graph URLs, and JSON-LD all point to `https://healthyfoodawareness.com/...`.
- [ ] **Google Analytics 4 (GA4) Wired:**
  - [`GoogleAnalytics.tsx`](../src/components/analytics/GoogleAnalytics.tsx) is wired into [`src/app/layout.tsx`](../src/app/layout.tsx) and tracks initial loads + SPA navigation via `NEXT_PUBLIC_GA_ID` (see [`.env.example`](../.env.example)).
  - [ ] Create a **GA4 Property & Web Data Stream** for `https://healthyfoodawareness.com` in Google Analytics (`G-XXXXXXXXXX`).
  - [ ] Set `NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX` in your production `.env.production` / hosting environment variables / CI secrets before building.
- [ ] **Replace unavailable domain email reference in [`src/app/maintenance/page.tsx`](../src/app/maintenance/page.tsx):**
  - Line 389 currently displays `info@healthyawareness.com` — update to `info@healthyfoodawareness.com` (or your active support email).
- [ ] **Review Contact Form email in [`src/app/contact-us/ContactUsClient.tsx`](../src/app/contact-us/ContactUsClient.tsx):**
  - Currently sends via `https://formsubmit.co/ajax/ajnjworks@gmail.com` with `mailto:ajnjworks@gmail.com`.
  - Decide whether to keep `ajnjworks@gmail.com` or update to `contact@healthyfoodawareness.com` / `info@healthyfoodawareness.com`.

---

## Phase 3 — Brand Display Name Alignment (`Healthy Awareness` vs `Healthy Food Awareness`) (Dec 30)

Currently visible branding across code & metadata says **"Healthy Awareness"**. Decide before launch:
- **Option A (Brand Name Matches Domain):** Update visible branding to **Healthy Food Awareness**
- **Option B (Keep Short Brand):** Keep **Healthy Awareness** visually while hosting on `healthyfoodawareness.com`

If choosing **Option A**, update:
- [ ] `SITE_NAME` in [`src/utils/seoBase.ts`](../src/utils/seoBase.ts)
- [ ] Page title template, metadata & OG tags in [`src/app/layout.tsx`](../src/app/layout.tsx)
- [ ] Web App Manifest `name` & `short_name` in [`src/app/manifest.ts`](../src/app/manifest.ts)
- [ ] Navbar / Footer wordmark & copyright if needed ([`src/components/layout/Footer.tsx`](../src/components/layout/Footer.tsx))
- [ ] Website JSON-LD `name` in [`src/app/HomeClient.tsx`](../src/app/HomeClient.tsx)
- [ ] Article author/publisher labels & locale metadata helpers in [`src/data/articleGuidesData.ts`](../src/data/articleGuidesData.ts), [`src/utils/seoMetadata.ts`](../src/utils/seoMetadata.ts), [`src/utils/spanishContentResolver.ts`](../src/utils/spanishContentResolver.ts), [`src/utils/hindiContentResolver.ts`](../src/utils/hindiContentResolver.ts), [`src/utils/tamilContentResolver.ts`](../src/utils/tamilContentResolver.ts), and share fallback text in [`src/utils/shareUtils.ts`](../src/utils/shareUtils.ts)

---

## Phase 4 — Pre-Launch Build, Verification & Git Release (Dec 31)

- [ ] Review all modified & untracked workspace files (`git status`) — exclude any temporary/local scratch artifacts before committing.
- [ ] Run TypeScript validation: `npx tsc --noEmit` (must exit `0`).
- [ ] Run lint check: `npm run lint` (fix any blocking issues).
- [ ] Run clean static export build locally (or host build) with production env vars:
  - `NEXT_PUBLIC_SITE_URL=https://healthyfoodawareness.com`
  - `NEXT_PUBLIC_BASE_PATH=`
  - `NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX`
  - Verify `out/sitemap.xml` and `out/robots.txt` contain `https://healthyfoodawareness.com` (and zero `github.io` or `/healthy-awareness/` URLs).
- [ ] Commit all verified changes and push to `main`.
- [ ] Confirm GitHub Actions workflow (`Deploy to GitHub Pages`) completes green without errors.

---

## Phase 5 — Final QA & Functional Smoke Test (Dec 31 Evening / Jan 1 Morning)

Verify directly on **`https://healthyfoodawareness.com`**:
- [ ] **HTTPS & Redirects:**
  - `https://healthyfoodawareness.com/` loads with valid SSL padlock.
  - `http://healthyfoodawareness.com/` and `https://www.healthyfoodawareness.com/` redirect cleanly to `https://healthyfoodawareness.com/`.
- [ ] **All 4 Language Homepages & Navigation:**
  - `/` (English), `/es/` (Spanish), `/hi/` (Hindi), `/ta/` (Tamil)
  - Language switcher works cleanly between EN / ES / HI / TA across pages.
  - All 4 Hero Banner slides & spotlight links render in the active language and stay inside that locale.
- [ ] **Core Directories & Pages (EN + ES + HI + TA):**
  - `/healthy-foods/`, `/healthy-foods/fruits/`, `/healthy-foods/fruits/apple/` (plus localized equivalents)
  - `/compare-foods/` (mobile side-by-side layout, food modal selector, dynamic locale JSON load, PNG comparison share card)
  - `/recipes/` & recipe detail pages (verify dish images load with zero broken thumbnails)
  - `/articles/` & article detail pages
  - `/seasonal-foods/`, `/healthy-tips/`, `/search/`
  - Legal & trust pages: `/about-us/`, `/faqs/`, `/contact-us/`, `/privacy-policy/`, `/terms-and-conditions/`, `/disclaimer/`, `/sitemap/`
- [ ] **Interactive Features:**
  - Search autocomplete + infinite scroll lazy loading on food directories and search results.
  - 9:16 PNG Status Card export / download (Food Overview, Did You Know, Compare, Healthy Tip) shows the right site domain & clean fonts.
  - **Contact Form Activation:** Submit a real test message on `https://healthyfoodawareness.com/contact-us/` — FormSubmit (`formsubmit.co`) requires confirming a one-time activation email the first time a form is submitted from a new live domain!
  - Light / Dark theme toggle persists across page navigation.
- [ ] **Crawlability & Meta Check:**
  - `https://healthyfoodawareness.com/robots.txt` allows crawling and points `Sitemap:` to `https://healthyfoodawareness.com/sitemap.xml`.
  - `https://healthyfoodawareness.com/sitemap.xml` returns HTTP `200` with valid URLs across `en`, `es`, `hi`, and `ta`.
  - Inspect page source (`Ctrl+U`) on `/`, `/es/`, `/hi/`, `/ta/` to confirm `<link rel="canonical">`, `hreflang` tags, and Open Graph `og:image` point to `https://healthyfoodawareness.com/...`.

---

## Phase 6 — Jan 1 Go-Live Growth & Indexing Setup

- [ ] **Google Search Console:**
  - Add Domain property `healthyfoodawareness.com` and verify via DNS TXT record.
  - Submit `https://healthyfoodawareness.com/sitemap.xml`.
  - Use **URL Inspection** on `/`, `/es/`, `/hi/`, and `/ta/` and click **Request Indexing**.
- [ ] **Bing Webmaster Tools:**
  - Import property from Google Search Console and submit `https://healthyfoodawareness.com/sitemap.xml`.
- [ ] **Google Analytics 4 Verification:**
  - Open **GA4 → Reports → Realtime** and browse `/`, `/es/`, `/hi/`, `/ta/`, and `/ta/compare-foods/` to confirm live page views & SPA route transitions register cleanly under `healthyfoodawareness.com`.
  - Set up an uptime ping monitor (e.g., UptimeRobot) on `https://healthyfoodawareness.com/`.
- [ ] **Social Preview Verification:**
  - Test sharing `https://healthyfoodawareness.com/`, `https://healthyfoodawareness.com/ta/`, and a comparison URL in WhatsApp / Meta Sharing Debugger to verify banner thumbnails and titles render cleanly.
