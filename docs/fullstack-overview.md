# Full-Stack Overview & System Design

`Resell` is an end-to-end smartphone valuation platform (inspired by Cashify's diagnostic flow, focused strictly on transparent device estimation rather than checkout/selling).

---

## Architecture Diagram

```text
User Browser
   │
   ▼  HTTPS (Next.js 16 + @opennextjs/cloudflare)
Cloudflare Workers (resell-ui)
   │  NEXT_PUBLIC_API_URL + CORS
   ▼  HTTPS REST/JSON (PHP 8.5 + Symfony 8 in Docker)
Render Web Service (resell-api)
   │  Doctrine ORM / raw DBAL over SSL
   ▼
Neon Serverless PostgreSQL (36 brands · 33,688 models · 100,000 variants)
```

---

## End-to-End User Flow

1. **Landing Page (`/`):** Sticky glassmorphic `Navbar`, `Hero` with animated underline and floating `Instant Estimate (₹32,000)` callout, **CHOOSE A CATEGORY** CTA, `HowItWorks`, `Faq`, and `Footer`.
2. **Categories (`/categories`):** Fetches `GET /api/categories` from Neon (`Phones` active → `/phones`; `Laptops`, `Audio`, `Gaming` marked *Coming Soon*).
3. **Step 1 — Brand Selection (`/phones`):** Fetches all **36 brands** with live model counts via `GET /api/phones/brands`, searchable grid with SVG brand logos + monogram fallbacks and **Show all 36 brands** toggle.
4. **Step 2 — Model Selection (`/phones/[brand]`):** Cursor-paginated model list (`GET /api/phones/brands/{brand}/models?limit=24&cursor=...`), series filter tabs, debounced server search, **Load More Models**, and `<PhoneModelVisual />` rendering verified `imageUrl`s with SVG placeholder fallback.
5. **Step 3 — Variant Selection (`/phones/[brand]/[model]`):** Fetches model + storage/RAM-ROM variants from `GET /api/phones/brands/{brand}/models/{model}`, showing live **Get Upto ₹XX,XXX** pricing.
6. **Step 4 — Condition Details & Login Gate (`/phones/[brand]/[model]/details`):**
   - 4 diagnostic questions (`Screen`, `Battery`, `Box & Charger`, `Bill/Invoice`) with a right-side `motion/react` validation toast if incomplete.
   - Prompts `AuthModal` (mobile login via `POST /api/auth/phone-login`) if not signed in.
   - Submits answers to `POST /api/quotes`, which calculates the final resale price strictly on the server and saves the quote in Neon.
7. **Saved History (`/quotes`):** Fetches `GET /api/quotes?phone=...&countryCode=...` for the signed-in mobile number.

---

## System Design & Scale Highlights

- **Normalized 6-Entity Schema:** `Category → Brand → PhoneModel → PhoneVariant` separates shared metadata (`imageUrl`, `series`, `specs`) on `PhoneModel` (`33,688` rows) from `100,000` `PhoneVariant` rows.
- **High-Speed Batch ETL (`app:generate-scale-data`):** Uses raw Doctrine DBAL multi-row `INSERT ... ON CONFLICT DO NOTHING` (`1,000–2,000` rows/query inside a single transaction) instead of slow ORM `persist()`/`flush()`.
- **Model-Exact Image Pipeline (`app:sync-model-images`):** Concurrent `curl_multi` `HEAD` verification matches **708 base models** (`21,633` total rows) to verified studio URLs and explicitly sets unmatched models to `NULL` (`12,055` rows) for clean `<PhoneModelPlaceholder />` fallback—never showing mismatched photos.
- **Query Optimization (`EXPLAIN ANALYZE` Verified):**
  - Replaced 36+ lazy-load brand count queries with 1 SQL `GROUP BY` query (`37 → 1`).
  - Replaced slow `OFFSET` pagination with composite-indexed `(brand_id, id)` **cursor pagination** (`WHERE id > :cursor LIMIT limit+1`).
  - Enabled PostgreSQL **`pg_trgm` + GIN index** (`idx_phone_model_name_trgm`) for ~7 ms typo-tolerant global search across `33,688` models (`GET /api/phones/search`).
- **Server-Side Pricing Authority:** `QuoteController` never accepts client-computed prices; all condition multipliers are recalculated on the backend.

---

## Local Development Quick Start

### 1. Start Backend (`resell-api`)
```bash
cd resell-api
symfony server:start   # or: php -S 127.0.0.1:8000 -t public
```

### 2. Start Frontend (`resell-ui`)
```bash
cd resell-ui
npm run dev            # reads .env.development -> http://127.0.0.1:8000
```
Open `http://localhost:3000`.
