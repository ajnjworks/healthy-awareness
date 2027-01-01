# Production Issues Log (`healthyfoodawareness.com`)

Track live production bugs, UI/layout glitches, translation fixes, and content updates here so fixes can be batched cleanly before running a production build.

---

## Summary Board

| ID | Status | Severity | Area / Page URL | Language | Short Description | Rebuild Needed? |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `ISS-001` | Code Fixed | High | `/contact-us/` ([ContactUsClient.tsx](file:///e:/projects/healthy/healthylife/src/app/contact-us/ContactUsClient.tsx), [contact.php](file:///e:/projects/healthy/healthylife/public/api/contact.php)) | All (`en`, `es`, `hi`, `ta`) | Replaced dead `formsubmit.co` endpoint (`NXDOMAIN`) with self-hosted cPanel PHP `/api/contact.php` | Pending rebuild |
| `ISS-002` | Code Fixed | Medium | All pages ([Footer.tsx](file:///e:/projects/healthy/healthylife/src/components/layout/Footer.tsx#L21-L25), [maintenance.html](file:///e:/projects/healthy/healthylife/public/maintenance.html)) | All (`en`, `es`, `hi`, `ta`) | Copyright year initialized at `2027` (`Math.max(2027, new Date().getFullYear())` in `useEffect`) | Pending rebuild |
| `ISS-003` | Fixed & Deployed | High | All routes ([public/.htaccess](file:///e:/projects/healthy/healthylife/public/.htaccess)) | All (`en`, `es`, `hi`, `ta`) | Mapped Next.js 16 dotted `__next.<seg1>.<seg2>.__PAGE__.txt` prefetch URLs to slash folders (`200 OK` live) | No (fixed live) |
| `ISS-004` | Fixed Live (`.htaccess`) + Code Fixed | Medium | 6 Category Pages ([FoodSubCategoryBar.tsx](file:///e:/projects/healthy/healthylife/src/components/foods/FoodSubCategoryBar.tsx#L22-L50)) | `en` | Mapped 6 missing `guideTitle` entries (`greens-cooking-prep-guide` + 5 others); 301 redirects already live via `.htaccess` | Live via `.htaccess`; code pending rebuild |
| `ISS-005` | Code Fixed | Medium | Home Daily Pick ([TrendingAndPickSection.tsx](file:///e:/projects/healthy/healthylife/src/components/sections/TrendingAndPickSection.tsx#L202-L206), [dynamicHomeData.ts](file:///e:/projects/healthy/healthylife/src/utils/dynamicHomeData.ts)) | All (`en`, `es`, `hi`, `ta`) | **Learn More** navigates directly to the food detail page using verified `slug` + `routeCategorySlug` (`316/316` routes verified) | Pending rebuild |
| `ISS-006` | Code Fixed | High | Mobile Chrome (`/` & `/compare-foods/`, [localeSpotlightLoader.ts](file:///e:/projects/healthy/healthylife/src/utils/localeSpotlightLoader.ts), [generate-lite-bundles.mjs](file:///e:/projects/healthy/healthylife/scripts/generate-lite-bundles.mjs)) | All (`en`, `es`, `hi`, `ta`) | Lazy per-locale spotlight, `foodSearchNames.json` (`43–107 KB`), `foodGuidesLite.json`, and async `/data/foodComparisonCatalog.json` | Pending rebuild |

---

## Open Issues

*None — all logged issues (`ISS-001` through `ISS-006`) are fixed in code or already deployed live.*

---

## Code Fixed (Pending Next Production Build & Deploy)

### `ISS-001` — Contact Form Submission Fails (`formsubmit.co` NXDOMAIN)
- **Status:** Code Fixed (pending rebuild + deploy)
- **Severity:** High
- **Reported Date:** 2026-12-31
- **Page URL:** `https://healthyfoodawareness.com/contact-us/` (all locales)
- **What Happened:** `formsubmit.co` returns `DNS_ERROR_RCODE_NAME_ERROR` (`NXDOMAIN`) even on `8.8.8.8`.
- **Resolution Notes:**
  - Created [public/api/contact.php](file:///e:/projects/healthy/healthylife/public/api/contact.php) to send directly via cPanel PHP `mail()` to `contact@healthyfoodawareness.com, ajnjworks@gmail.com`.
  - Updated [ContactUsClient.tsx](file:///e:/projects/healthy/healthylife/src/app/contact-us/ContactUsClient.tsx#L232-L273) to POST to `/api/contact.php`.

### `ISS-002` — Footer Year Shows `2026` Instead of `2027` (Hydration Risk)
- **Status:** Code Fixed (pending rebuild + deploy)
- **Severity:** Medium
- **Reported Date:** 2026-12-31
- **Page URL:** All pages (`Footer.tsx`, `public/maintenance.html`)
- **Resolution Notes:**
  - Updated [Footer.tsx](file:///e:/projects/healthy/healthylife/src/components/layout/Footer.tsx#L21-L25) to initialize `copyrightYear` at `2027` and update `Math.max(2027, new Date().getFullYear())` inside `useEffect`, and moved Maintenance into standalone [public/maintenance.html](file:///e:/projects/healthy/healthylife/public/maintenance.html) (`© 2027`).

### `ISS-004` — Broken Category Guide Article Links (`greens-cooking-prep-guide` & 5 Others)
- **Status:** Fixed Live via `.htaccess` + Code Fixed (pending rebuild)
- **Severity:** Medium
- **Reported Date:** 2026-12-31
- **Page URL:** `/healthy-foods/{greens,beverages,cooking-oils,dairy,sprouts,sweeteners}/`
- **Resolution Notes:**
  - Added `301` redirects in [public/.htaccess](file:///e:/projects/healthy/healthylife/public/.htaccess#L18-L24) and deployed live (`200 OK` verified on all 6 target articles).
  - Mapped all 6 missing `guideTitle` keys permanently in [FoodSubCategoryBar.tsx](file:///e:/projects/healthy/healthylife/src/components/foods/FoodSubCategoryBar.tsx#L22-L50).

### `ISS-005` — Home Daily Pick "Learn More" Swaps Inline Spotlight Instead of Opening Food Page
- **Status:** Code Fixed (pending rebuild + deploy)
- **Severity:** Medium
- **Reported Date:** 2026-12-31
- **Page URL:** `https://healthyfoodawareness.com/` (all locales)
- **Resolution Notes:**
  - Updated [scripts/generate-home-spotlight-locales.mjs](file:///e:/projects/healthy/healthylife/scripts/generate-home-spotlight-locales.mjs#L255-L257) (`114` keys per locale including `categorySlug`), [dynamicHomeData.ts](file:///e:/projects/healthy/healthylife/src/utils/dynamicHomeData.ts#L106-L198) (`slug` + `routeCategorySlug` on both `DailyPickItem` and `DynamicTrendingItem`), [TrendingCard.tsx](file:///e:/projects/healthy/healthylife/src/components/sections/TrendingCard.tsx), and [TrendingAndPickSection.tsx](file:///e:/projects/healthy/healthylife/src/components/sections/TrendingAndPickSection.tsx) so **Learn More**, the Daily Pick photo, the `Spotlight` pill, and all 5 **Trending Today** cards navigate straight to the food detail page (`316/316` routes verified across `en`, `es`, `hi`, `ta`).

### `ISS-006` — Mobile Chrome Intermittent `"This page couldn't load"` (Heavy JS/JSON Bundle OOM)
- **Status:** Code Fixed (pending rebuild + deploy)
- **Severity:** High
- **Reported Date:** 2027-01-01
- **Page URL:** `https://healthyfoodawareness.com/` & `/compare-foods/` (all locales)
- **Resolution Notes:**
  - Added [localeSpotlightLoader.ts](file:///e:/projects/healthy/healthylife/src/utils/localeSpotlightLoader.ts) so [HomeClient.tsx](file:///e:/projects/healthy/healthylife/src/app/HomeClient.tsx) & [FoodDetailSection.tsx](file:///e:/projects/healthy/healthylife/src/components/sections/FoodDetailSection.tsx) load only the active locale's `homeSpotlightData.json` (`~916 KB` saved on `/`, `~534 KB` saved on `/ta/`), while [es](file:///e:/projects/healthy/healthylife/src/app/es/page.tsx)/[hi](file:///e:/projects/healthy/healthylife/src/app/hi/page.tsx)/[ta](file:///e:/projects/healthy/healthylife/src/app/ta/page.tsx) Server Components pre-render SSR cleanly.
  - Added [scripts/generate-lite-bundles.mjs](file:///e:/projects/healthy/healthylife/scripts/generate-lite-bundles.mjs): [searchSuggestions.ts](file:///e:/projects/healthy/healthylife/src/utils/searchSuggestions.ts#L119-L215) uses `foodSearchNames.json` (`42.6–107.3 KB`), [localeFoodGuidesLoader.ts](file:///e:/projects/healthy/healthylife/src/utils/localeFoodGuidesLoader.ts#L44-L52) uses `foodGuidesLite.json`, and [foodComparisonHelper.ts](file:///e:/projects/healthy/healthylife/src/utils/foodComparisonHelper.ts#L1-L49) + [CompareFoodsClient.tsx](file:///e:/projects/healthy/healthylife/src/app/compare-foods/CompareFoodsClient.tsx#L109-L119) start with `foodComparisonCore.json` (`25.9 KB`) and fetch `/data/foodComparisonCatalog.json` on demand.

---

## Fixed & Deployed Issues

### `ISS-003` — Next.js 16 RSC Prefetch `404 (Not Found)` on `__next.*.txt`
- **Status:** Fixed & Deployed (`2026-12-31`)
- **Severity:** High
- **Page URL:** All routes (`en`, `es`, `hi`, `ta`)
- **Resolution Notes:**
  - Added 4 non-recursive `mod_rewrite` rules in [public/.htaccess](file:///e:/projects/healthy/healthylife/public/.htaccess#L26-L37) mapping 1–4 level dotted `__next.<seg1>.<seg2>....txt` URLs to `/__next.<seg1>/<seg2>/...txt`. Verified `200 OK` live across all depth levels.

---

## New Issue Template (Copy & Paste Under Open Issues)

```markdown
### `ISS-00X` — Short Title
- **Status:** Open
- **Severity:** High / Medium / Low
- **Reported Date:** YYYY-MM-DD
- **Page URL:** `https://healthyfoodawareness.com/...`
- **Language(s):** `en` / `es` / `hi` / `ta` / All
- **Device / Browser:** Desktop / Mobile
- **What Happened (Actual):**
  - 
- **What Should Happen (Expected):**
  - 
- **Screenshot / Console Error / Notes:**
  - 
- **Resolution Notes:**
  - 
```
