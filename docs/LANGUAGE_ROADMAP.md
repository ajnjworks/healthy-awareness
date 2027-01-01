# Healthy Awareness — Multi-Language Rollout Roadmap

> **Core Rule**: **Pure Natural Language Only** — Never use machine translation or auto-translate widgets. Every published language page must be written in clean, culturally natural prose, with proper `hreflang` tags, localized SEO metadata, and matching Status Cards.
>
> **Scaling Note (50–100 Languages):** See [MULTILINGUAL_SCALE_ARCHITECTURE.md](./MULTILINGUAL_SCALE_ARCHITECTURE.md) for the planned migration from static export (`output: 'export'`) to `[locale]` routing, database-backed translations, On-Demand ISR, and VPS + Cloudflare hosting before scaling past ~6–8 languages.

---

## Rollout Order (One by One)

| Priority | Language | Code | URL Prefix | Script / Font | Status | Rationale |
| :-: | :--- | :---: | :---: | :--- | :---: | :--- |
| 0 | **English** *(Base)* | `en` | `/` | Latin (`Geist`) | **Live** | Base encyclopedia (450+ foods, articles, recipes, tips, compare) |
| 1 | **Spanish (Español)** | `es` | `/es/` | Latin (`Geist`) | **Live · 100% Complete Parity** | High global US/ES/LatAm traffic & RPM; 1,043/1,043 foods, 826/826 recipes, 25/25 articles, legal, search & sitemap |
| 2 | **Hindi (हिन्दी)** | `hi` | `/hi/` | Devanagari (`Noto Sans Devanagari`) | **Live · 100% Complete Parity** | Largest India audience + high WhatsApp Status viral sharing; 1,045/1,045 foods, 828/828 recipes, 25/25 articles, legal, search & sitemap |
| 3 | **Tamil (தமிழ்)** | `ta` | `/ta/` | Tamil (`Noto Sans Tamil`) | **Live · 100% Complete Parity** | Deep alignment with regional heritage foods (*Keeraigal*, millets, palm jaggery) & low SEO competition; 1,045/1,045 foods, 827/827 recipes, 25/25 articles, compare-foods, legal, search & sitemap |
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
  - [x] Top 50 Spanish Food Guides — Batch 3 (20 more foods -> 50/50 complete: lemon, watermelon, papaya, kiwi, pineapple, coconut, date, cucumber, beetroot, cauliflower, bell-pepper-red, onion-red, kale, brown-rice, cashews, sunflower-seeds, sesame-seeds, cinnamon, black-pepper, honey)
  - [x] Localized Category Listings (`/es/healthy-foods/[category]/` covering all 18 categories)
  - [x] Populate Remaining Categories (Millets, Groceries, Meats, Sprouts -> 60 Spanish Food Guides across all 18/18 categories)
  - [x] Spanish Recipes & Articles Detail Pages (9 flagship `/es/recipes/[id]/` + 13 flagship `/es/articles/[id]/` guides with `hreflang` and sitemap entries)
  - [x] Spanish Catalog Parity — Batch 4 (20 popular Fruits -> 80/1,043 canonical Spanish Food Guides: grape, guava, pear, peach, plum, cherry, fig, grapefruit, apricot, blackberry, raspberry, cranberry, dragon-fruit, passion-fruit, lychee, jackfruit, lime, sweet-lime, nectarine, persimmon)
  - [x] Spanish Catalog Parity — Batch 5 (100 remaining Fruits -> 180/1,043 total; **Fruits 135/135 = 100% complete**)
  - [x] Spanish Catalog Parity — Batch 6 (100 Vegetables -> 280/1,043 total; Vegetables 109/117)
  - [x] Spanish Catalog Parity — Batch 7 (Remaining 8 Vegetables + 40 Greens + 47 Nuts & Seeds + 5 Seeds -> 380/1,043 total; **Vegetables 117/117, Greens 42/42, Nuts & Seeds 51/51 = 100% complete**)
  - [x] Spanish Catalog Parity — Batch 8 (Remaining 17 Seeds + 35 Pulses + 35 Grains & Cereals + 13 Millets -> 480/1,043 total; **Seeds, Pulses, and Grains & Cereals = 100% complete**)
  - [x] Spanish Catalog Parity — Batch 9 (Remaining 8 Millets + 22 Sprouts + 33 Cooking Oils + 28 Sweeteners + 9 Eggs -> 580/1,043 total; **Millets, Sprouts, Cooking Oils, and Sweeteners = 100% complete**)
  - [x] Spanish Catalog Parity — Batch 10 (Remaining 20 Eggs + 39 Dairy + 36 Spices + 5 Groceries -> 680/1,043 total; **Eggs, Dairy, and Spices = 100% complete**)
  - [x] Spanish Catalog Parity — Batch 11 (Remaining 55 Groceries + 45 Meats -> 780/1,043 total; **Groceries & Pantry = 100% complete**)
  - [x] Spanish Catalog Parity — Batch 12 (Remaining 40 Meats + 60 Beverages -> 880/1,043 total; **Meats & Poultry = 100% complete**)
  - [x] Spanish Catalog Parity — Batch 13 (Remaining 51 Beverages + 49 Fishes -> 980/1,043 total; **Beverages = 100% complete**)
  - [x] Spanish Catalog Parity — Batch 14 (Final 63 Fishes -> **1,043/1,043 = 100% complete** across all 18 categories; **Fishes & Seafood = 100% complete**)
  - [x] Spanish Guide Articles & Legal Pages Parity (Added `vegetable-cooking-guide` + `healthy-eggs-guide` -> 15 Spanish articles total, plus `/es/privacy-policy/`, `/es/terms-and-conditions/`, and `/es/disclaimer/` with symmetric `hreflang` & localized Footer links)
  - [x] Spanish Full Site Parity — 826/826 Recipes, 25/25 Guide Articles, `/es/search/` & `/es/sitemap/` (All 826 recipes in `src/data/locales/es/allRecipesIndexEs.json` + dynamic detail builder, remaining 10 category guides in `articleGuidesEs.json`, localized `/es/search/` & `/es/sitemap/`, symmetric `hreflang` across recipes/articles/utilities)
  - [x] Spanish Interactive UI Parity — Modals (`NutritionFactsModal`, `FoodSelectModal`, `ShareFoodModal`, `ShareComparisonModal`), Live Spanish Autocomplete (`SearchAutocomplete` + `searchSuggestions`), `DidYouKnowCard`, and `/es/thank-you/` contact redirect flow

- **Hindi (`hi`)** — Priority #2 *(100% Full Site Parity Complete)*
  - [x] Register `hi` locale in `src/i18n/config.ts` & load `Noto Sans Devanagari`
  - [x] Create natural Hindi UI dictionary (`src/data/i18n/hi.json`)
  - [x] Launch `/hi/` Home, Healthy Tips, About/FAQ/Contact, and Core Directory Hubs
  - [x] Hindi Category Listings (`/hi/healthy-foods/[category]/` covering all 18/18 categories)
  - [x] Hindi Food Guides — Batch 1 (First 100 flagship foods across all 18/18 categories -> `100/1,043` complete in `src/data/locales/hi/foodGuidesHi.json`)
  - [x] Hindi Catalog Parity — Batch 2 (80 Fruits + 20 Vegetables -> `200/1,043` complete in `src/data/locales/hi/foodGuidesHi.json`)
  - [x] Hindi Catalog Parity — Batch 3 (2 remaining Fruits + all 87 remaining Vegetables + 11 Greens -> `300/1,045` complete; **Fruits 137/137 & Vegetables 117/117 = 100% complete**)
  - [x] Hindi Catalog Parity — Batch 4 (Remaining 30 Greens + 52 Nuts & Seeds + 18 Spices -> `400/1,045` complete; **Greens 42/42 & Nuts & Seeds 51/51 = 100% complete**)
  - [x] Hindi Catalog Parity — Batch 5 (Remaining 18 Spices + 17 Seeds + 21 Millets + 22 Sprouts + 22 Pulses -> `500/1,045` complete; **Spices 41/41, Seeds 27/27, Millets 24/24 & Sprouts 25/25 = 100% complete**)
  - [x] Hindi Catalog Parity — Batch 6 (Remaining 13 Pulses + 35 Grains & Cereals + 33 Cooking Oils + 19 Sweeteners -> `600/1,045` complete; **Pulses 36/36, Grains & Cereals 38/38 & Cooking Oils 34/34 = 100% complete**)
  - [x] Hindi Catalog Parity — Batch 7 (Remaining 9 Sweeteners + 29 Eggs + 39 Dairy + 23 Groceries -> `700/1,045` complete; **Sweeteners 29/29, Eggs 30/30 & Dairy 40/40 = 100% complete**)
  - [x] Hindi Catalog Parity — Batch 8 (Remaining 37 Groceries + 63 Meats -> `800/1,045` complete; **Groceries 62/62 = 100% complete**)
  - [x] Hindi Catalog Parity — Batch 9 (Remaining 22 Meats + first 78 Beverages -> `900/1,045` complete; **Meats 87/87 = 100% complete**)
  - [x] Hindi Catalog Parity — Batch 10 (Remaining 33 Beverages + first 67 Fishes -> `1,000/1,045` complete; **Beverages 112/112 = 100% complete**)
  - [x] Hindi Catalog Parity — Final Batch 11 (Remaining 45 Fishes -> `1,045/1,045` complete; **Fishes 113/113 & 18/18 Food Categories = 100% complete**)
  - [x] Hindi Extended Site Parity — All 828/828 Recipes (`/hi/recipes/[id]/` via `allRecipesIndexHi.json` + `recipeDetailsHi.json`), all 25/25 Guide Articles (`/hi/articles/[id]/` via `articleGuidesHi.json`), Legal Pages (`/hi/privacy-policy/`, `/hi/terms-and-conditions/`, `/hi/disclaimer/`, `/hi/thank-you/`), `/hi/search/`, `/hi/sitemap/`, `DidYouKnow` Hindi facts, & Interactive Modals (`NutritionFactsModal`, `FoodSelectModal`, `ShareFoodModal`, `ShareComparisonModal`, `SearchAutocomplete`) with symmetric `hreflang` and XML sitemap entries

- **Tamil (`ta`)** — Priority #3 *(Complete Parity — 1,045/1,045 Foods, 827/827 Recipes, 25/25 Articles & All Interactive Tools Live!)*
  - [x] Register `ta` locale in `src/i18n/config.ts` & load `Noto Sans Tamil` (`[lang="ta"]`)
  - [x] Create natural Tamil UI dictionary (`src/data/i18n/ta.json`) and flagship Home recipes (`src/data/locales/ta/recipesData.json`)
  - [x] Launch `/ta/` Home page with Language Dropdown selector (`EN` / `ES` / `HI` / `TA`), symmetric `hreflang`, and `/ta/` XML sitemap entry
  - [x] Phase B: Healthy Tips (`/ta/healthy-tips/`), Seasonal Foods (`/ta/seasonal-foods/`), About/FAQs/Contact (`/ta/about-us/`, `/ta/faqs/`, `/ta/contact-us/`), Legal (`/ta/privacy-policy/`, `/ta/terms-and-conditions/`, `/ta/disclaimer/`, `/ta/thank-you/`), HTML Sitemap (`/ta/sitemap/`), and Search (`/ta/search/`) with symmetric `hreflang` and XML sitemap entries
  - [x] Phase C Batch 1: Food Directory (`/ta/healthy-foods/`), all 18/18 Category Pages (`/ta/healthy-foods/[category]/`), Top 60 Flagship Tamil Food Guides (`src/data/locales/ta/foodGuidesTa.json`), `didYouKnowTa.json`, and localized Search Autocomplete with symmetric `hreflang` and XML sitemap entries
  - [x] Phase C Batch 2: 100 Popular Fruits (`grape` through `santol` -> `160/1,045` complete in `src/data/locales/ta/foodGuidesTa.json`)
  - [x] Phase C Batch 3: 22 remaining Fruits + 78 Vegetables (`sapodilla` through `romanesco` -> `260/1,045` complete; **Fruits 137/137 = 100% complete**, Vegetables `87/117`)
  - [x] Phase C Batch 4: Remaining 30 Vegetables + 40 Greens + 30 Nuts & Seeds (`rutabaga` through `fox-nuts` -> `360/1,045` complete; **Fruits 137/137, Vegetables 117/117 & Greens 42/42 = 100% complete**, Nuts & Seeds `34/56`)
  - [x] Phase C Batch 5: Remaining 17 Nuts & Seeds + 22 Seeds + 35 Pulses + 26 Grains & Cereals (`garden-cress-seeds` through `kattuyanam-rice` -> `460/1,045` complete; **Nuts & Seeds 51/51, Seeds 27/27 & Pulses 36/36 = 100% complete**, Grains & Cereals `29/38`)
  - [x] Phase C Batch 6: Remaining 9 Grains & Cereals + 21 Millets + 22 Sprouts + 33 Cooking Oils + 15 Sweeteners (`wheat-bran` through `date-syrup` -> `560/1,045` complete; **Grains & Cereals 38/38, Millets 24/24, Sprouts 25/25 & Cooking Oils 34/34 = 100% complete**, Sweeteners `16/29`)
  - [x] Phase C Batch 7: Remaining 13 Sweeteners + 29 Eggs + 39 Dairy + 19 Spices (`maple-syrup` through `mace` -> `660/1,045` complete; **Sweeteners 29/29, Eggs 30/30 & Dairy 40/40 = 100% complete**, Spices `24/41`)
  - [x] Phase C Batch 8: Remaining 17 Spices + 60 Groceries + 23 Meats (`marjoram` through `chicken-heart` -> `760/1,045` complete; **Spices 41/41 & Groceries 62/62 = 100% complete**, Meats `25/87`)
  - [x] Phase C Batch 9: Remaining 62 Meats + 38 Beverages (`chicken-leg` through `fresh-lemon-juice` -> `860/1,045` complete; **Meats 87/87 = 100% complete**, Beverages `39/112`)
  - [x] Phase C Batch 10: Remaining 73 Beverages + 27 Fishes (`lime-juice` through `cuttlefish` -> `960/1,045` complete; **Beverages 112/112 = 100% complete [17/18 categories 100%]**, Fishes `28/113`)
  - [x] Phase C Final Batch 11: Remaining 85 Fishes (`sole` through `sea-trout` -> **1,045/1,045 complete; Fishes 113/113 & 18/18 Food Categories = 100% complete**)
  - [x] Phase C Catalog Parity: Expand remaining canonical food guides to 1,045/1,045 in Tamil
  - [x] Phase D: Full Site Parity — Compare Foods (`/ta/compare-foods/`), All 25/25 Nutrition Articles (`/ta/articles/` & `/ta/articles/[id]/` via `articleGuidesTa.json`), All 827/827 Recipes (`/ta/recipes/` & `/ta/recipes/[id]/` via `allRecipesIndexTa.json` + `recipeDetailsTa.json`), & Interactive Modals (`NutritionFactsModal`, `FoodSelectModal`, `ShareComparisonModal`, `InfiniteScrollSentinel`) with symmetric `hreflang` and XML sitemap entries
