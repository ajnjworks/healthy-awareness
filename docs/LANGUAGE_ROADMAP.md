# Healthy Awareness — Multi-Language Rollout Roadmap

> **Core Rule**: **Pure Natural Language Only** — Never use machine translation or auto-translate widgets. Every published language page must be written in clean, culturally natural prose, with proper `hreflang` tags, localized SEO metadata, and matching Status Cards.

---

## Rollout Order (One by One)

| Priority | Language | Code | URL Prefix | Script / Font | Status | Rationale |
| :-: | :--- | :---: | :---: | :--- | :---: | :--- |
| 0 | **English** *(Base)* | `en` | `/` | Latin (`Geist`) | **Live** | Base encyclopedia (450+ foods, articles, recipes, tips, compare) |
| 1 | **Spanish (Español)** | `es` | `/es/` | Latin (`Geist`) | **In Progress** | High global US/ES/LatAm traffic & RPM, Latin script, strong search demand |
| 2 | **Hindi (हिन्दी)** | `hi` | `/hi/` | Devanagari (`Noto Sans Devanagari`) | `[ ]` Planned | Largest India audience + high WhatsApp Status viral sharing |
| 3 | **Tamil (தமிழ்)** | `ta` | `/ta/` | Tamil (`Noto Sans Tamil`) | `[ ]` Planned | Deep alignment with regional heritage foods (*Keeraigal*, millets, palm jaggery) & low SEO competition |
| 4 | **Portuguese (Português)** | `pt` | `/pt/` | Latin (`Geist`) | `[ ]` Planned | Strong Brazil wellness market; reuses Latin script |
| 5 | **Telugu (తెలుగు)** | `te` | `/te/` | Telugu (`Noto Sans Telugu`) | `[ ]` Planned | High regional & diaspora wellness search volume |
| 6 | **French (Français)** | `fr` | `/fr/` | Latin (`Geist`) | `[ ]` Planned | High EU/Canada AdSense & affiliate RPM |
| 7 | **German (Deutsch)** | `de` | `/de/` | Latin (`Geist`) | `[ ]` Planned | High European nutrition & supplement affiliate RPM |
| 8 | **Arabic (العربية)** | `ar` | `/ar/` | Arabic RTL (`Noto Sans Arabic`) | `[ ]` Planned | High GCC/MENA ad RPM; requires `dir="rtl"` layout mirroring |

---

## Checklist Per Language

For each new language `<code >`, complete these steps in order before indexing it:

1. **Dictionary**: Create `src/data/i18n/<code>.json` with natural native UI strings (Nav, Search, Categories, Health Score, Nutrition Labels, Status Cards, Footer).
2. **Routing & SEO**:
   - Register `<code >` in `src/i18n/config.ts`.
   - Create `src/app/<code>/page.tsx` with localized `createPageMetadata` and `alternates.languages` (`hreflang`).
   - Register published routes in `PUBLISHED_LOCALE_ROUTES` and `src/app/sitemap.ts`.
3. **Typography**: If non-Latin script, load the matching Google Font (`Noto_Sans_*`) on that locale's layout/wrapper and set `dir="rtl"` for RTL scripts.
4. **Natural Content Expansion** *(gradual, quality-first)*:
   - [ ] Phase A: Home page + UI Navigation + Status Card showcase
   - [ ] Phase B: Healthy Tips & Daily Quotes
   - [ ] Phase C: Top 50 Popular Foods + Category Pages
   - [ ] Phase D: Compare Foods + Articles & Recipes

---

## Progress Log

- **Spanish (`es`)** — Priority #1
  - [x] Register `es` locale in `src/i18n/config.ts`
  - [x] Create natural Spanish UI dictionary (`src/data/i18n/es.json`)
  - [x] Add Language Dropdown selector (`EN` / `ES`) in Navbar
  - [x] Launch localized Home page (`/es/`) with `hreflang` and sitemap support
  - [x] Expand to Spanish Healthy Tips (`/es/healthy-tips/`)
  - [x] Expand to Spanish About Us (`/es/about-us/`)
  - [x] Expand to Spanish FAQs (`/es/faqs/`) and Contact Us (`/es/contact-us/`)
  - [x] Expand to Spanish Seasonal Foods (`/es/seasonal-foods/`)
  - [x] Expand to Spanish Compare Foods (`/es/compare-foods/`)
  - [x] Expand to Spanish Healthy Foods Directory (`/es/healthy-foods/`) and Articles Hub (`/es/articles/`)
  - [x] Expand to Spanish Recipes Hub (`/es/recipes/`)
  - [x] Top 50 Spanish Food Guides — Batch 1 (12 flagship foods: almonds, apple, banana, chicken-egg, spinach, oats, walnuts, avocado, salmon, turmeric, chia-seeds, broccoli)
  - [x] Top 50 Spanish Food Guides — Batch 2 (18 more popular foods -> 30 total: garlic, ginger, blueberry, quinoa, flax-seeds, pomegranate, sweet-potato, mango, plain-greek-yogurt, olive-oil, chickpeas, green-tea, carrot, orange, strawberry, tomato, pistachios, pumpkin-seeds)
  - [ ] Expand to Remaining 20 of Top 50 Spanish Food Guides & Category Listings (`/es/healthy-foods/...`)
