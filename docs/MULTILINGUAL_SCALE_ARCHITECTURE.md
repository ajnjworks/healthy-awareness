# Scaling Architecture for 50–100 Languages (`HealthyFoodAwareness.com`)

> **Why this matters:** With static export (`output: 'export'`), 4 languages (`en`, `es`, `hi`, `ta`) already produce **14,510 static routes** (~**145,938 output files**). Scaling static export to **50–100 languages** would generate **180,000–360,000+ routes** (**1.8M–3.6M+ files**), causing multi-hour builds, massive uploads, and shared-hosting inode limits.

---

## Target Production Architecture (50–100 Languages)

### 1. Routing & Rendering — Single `[locale]` Tree + On-Demand ISR
- **Move off `output: 'export'`:** Switch Next.js to server/ISR mode once expanding beyond ~6–8 languages.
- **Unified dynamic routing:** Consolidate duplicated locale route folders (`/es/`, `/hi/`, `/ta/`) into one `src/app/[locale]/...` tree with `middleware.ts` mapping `/` cleanly to `en`. Adding language #10 through #100 should require **zero new `.tsx` page files**.
- **On-Demand ISR (`revalidate`):** Pre-build only the app shell / top locale homepages at deploy time. Render individual food, recipe, and article pages on first visit and cache them automatically.
  - **Result:** Deploy build time stays **~1–3 minutes** regardless of language count.

### 2. Data Layer — Database-Backed Translations (Not Bundled JSON)
- Store shared factual/structured nutrition data once and localize text per `(entity_id, locale)` in **PostgreSQL** (or **SQLite** on a single VPS):
  - **Shared tables (single source of truth):** food slugs, images, calories, macronutrients, ratings, categories, veg/non-veg flags, recipe prep times.
  - **Translation tables `(entity_id, locale)`:** localized names, subtitles, descriptions, FAQs, preparation steps, search aliases, and SEO metadata.
- **Strict publishing rule:** Only expose routes, search hits, `hreflang` links, and XML sitemap URLs for items actually completed in that language (never serve half-English fallback pages under localized URLs).

### 3. Search & Media — Offload Heavy Payloads
- **Server-side multilingual search:** Replace browser-downloaded search indexes with **Meilisearch**, **Typesense**, or **PostgreSQL Full-Text (`pg_trgm`)** via `/api/search?locale=...` to handle typos and non-Latin tokenization (Latin, Indic, Arabic, CJK) in `< 20 ms`.
- **Single shared media store:** Serve `.webp` product and recipe images from one central bucket/CDN path (e.g., **Cloudflare R2** or shared `/images/`) reused across all 50–100 languages with zero file duplication.

### 4. Typography & RTL Support
- **Load fonts per script group, not globally:** Map each locale to a script family (`latin`, `devanagari`, `tamil`, `telugu`, `arabic`, `cjk`, `cyrillic`, etc.) and load only the active visitor's script font.
- **RTL layout support:** Drive `<html dir={isRtl ? 'rtl' : 'ltr'}>` and use CSS/Tailwind logical properties (`ms-`, `me-`, `ps-`, `pe-`, `text-start`, `text-end`) so Arabic, Urdu, Hebrew, and Persian mirror cleanly.

### 5. Hosting Stack (Predictable Cost at 360k+ Pages)
- **Recommended stack:** **Cloud VPS** (e.g., Hetzner / DigitalOcean running Next.js + PostgreSQL + Meilisearch + Nginx/PM2) fronted by **Cloudflare CDN** (with **Cloudflare R2** for media).
- **Why VPS + Cloudflare beats pay-per-use serverless at 100 languages:** Crawler traffic across 180k–360k URLs stays at a flat monthly cost with global edge caching and no shared-hosting inode caps.

### 6. SEO & Phased Rollout
- **Sitemap Index:** Replace single-file `sitemap.xml` with a `/sitemap.xml` **Sitemap Index** linking to per-language sitemaps (`/sitemaps/[locale].xml`, split below Google's 50,000-URL limit per file).
- **Tiered expansion:** Launch each new language in phases (Home + Categories + Tools + Top 50–100 flagship foods first), monitor impressions in Google Search Console, and expand full catalog parity for high-performing regions.

---

## Migration Path from Current Setup
1. **Phase 1 (Current — 4 to ~6 languages):** Stay on the live cPanel static setup (`public_html`), monitor GA4 & Search Console, and prioritize languages with proven search demand.
2. **Phase 2 (Pre-Scale Refactor):** Refactor routes to `src/app/[locale]/...`, migrate food/recipe JSON datasets into PostgreSQL/SQLite, and switch `next.config.ts` from `output: 'export'` to server/ISR mode.
3. **Phase 3 (Scale to 50–100 Languages):** Deploy on VPS + Cloudflare CDN + Meilisearch + Sitemap Index; add new languages purely as database records and i18n dictionaries.
