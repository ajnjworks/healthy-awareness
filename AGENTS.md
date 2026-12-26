<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Content & Language Conventions

- **Pure Target-Language Naming:** Keep each language version strictly in natural, idiomatic wording for that language. Never place Tamil or other regional names in visible English UI or data fields (`name`, `subtitle`, `description`, `bestFor`, `howToEat`, `didYouKnow`, `selectionTips`, `faqs`, `recipes`, `comparison`, `seo`, or filter options).
- **Regional Input Handling:** If a food or product is requested using a Tamil or regional name (e.g., *Makka Cholam*, *Narthangai*, *Kadalpasi*, *Bublimas*), always use its natural English name and phrasing in the English version (e.g., *Field Corn*, *Citron*, *Agar-Agar*, *Pomelo*). Keep Tamil/regional spellings only in non-displayed search fields (`commonNames`, `keywords`, `tags`) if needed for search matching, and reserve regional display names for their own language version (e.g., Tamil for Tamil, Spanish for Spanish).

## Product Images & Listing Conventions

- **1024 × 1024 Food Product Images:** Always generate and save food product images as **`1024 × 1024`** `.webp` files in `public/<category>/images/*.webp` on a clean seamless white studio background (never downscale below `1024 × 1024`). Reserve landscape sizing for recipe dish photos in `public/recipes/images/`.
- **Unified FoodCard & Lazy Loading:** Render food product items in both category directories and search results using the shared `FoodCard` component (`src/components/foods/FoodCard.tsx`) and infinite-scroll lazy loading (`useInfiniteScroll` + `InfiniteScrollSentinel`), rather than numbered pagination on search results.

