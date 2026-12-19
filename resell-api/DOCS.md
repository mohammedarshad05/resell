# Resell API — Step-by-Step Learning & Architecture Guide

This guide explains **every step** we built in `resell-api`, why each layer exists, and how requests flow from `resell-ui` to Neon PostgreSQL—stopping right before the **1 Lakh+ Row Scaling** step so you can build and learn that part yourself.

---

## How a Request Flows Through Symfony

```text
Browser (resell-ui)
   │  HTTP Request (GET / POST)
   ▼
Controller (src/Controller/)      ← Validates input, calls Repository/EntityManager, returns JSON
   │
   ▼
Repository (src/Repository/)      ← Builds safe parameterized SQL/DQL queries
   │
   ▼
Entity (src/Entity/)              ← Defines tables, columns, indexes, and relationships
   │
   ▼
Neon PostgreSQL
```

---

## Step 1: Database Entities (`src/Entity/`)

We structured the database as a clean relational tree instead of one flat table:

```text
Category (1) ──▶ (N) Brand (1) ──▶ (N) PhoneModel (1) ──▶ (N) PhoneVariant
                                                                │
User (1) ──────────────────────▶ (N) QuoteRequest ◀─────────────┘
```

1. **`src/Entity/Category.php`**: Stores `slug` (unique), `name`, and `isActive` (`Phones` is active; `Laptops`, `Audio`, `Gaming` are coming soon).
2. **`src/Entity/Brand.php`**: Belongs to a `Category`. Stores `slug` and `name` with a unique constraint on `(category_id, slug)`.
3. **`src/Entity/PhoneModel.php`**: Belongs to a `Brand`. Stores `slug`, `name`, `series` (for filter tabs), `specs`, `finish` (for SVG placeholder colors), and nullable `imageUrl` (optional image path/URL). Indexed on `(brand_id, series)` and unique on `(brand_id, slug)`.
4. **`src/Entity/PhoneVariant.php`**: Belongs to a `PhoneModel`. Stores `slug`, `label` (`256 GB` or `8 GB / 128 GB`), and `resaleValue` (peak INR buyback price). Separating variants from models avoids repeating model metadata for every storage option.
5. **`src/Entity/User.php`**: Stores `countryCode` (default `+91`), `phoneNumber`, nullable `email` and `password` (supporting passwordless mobile login), `roles`, and `createdAt`. Unique on `(country_code, phone_number)`.
6. **`src/Entity/QuoteRequest.php`**: Belongs to a `User` and a `PhoneVariant`. Stores the 4 Step-4 answers (`screenCondition`, `batteryHealth`, `hasBoxAndCharger`, `hasBill`), `estimatedPrice`, and `createdAt`. Indexed on `(user_id, created_at)` for fast **My Quotes** lookup.

---

## Step 2: Repositories (`src/Repository/`)

Each entity has a matching repository for reusable database queries:
- **`BrandRepository.php`**: `findByCategorySlug()` and `findOneByCategoryAndSlug()`.
- **`PhoneModelRepository.php`**:
  - `findByBrandWithFilters($brand, $series, $query)` uses Doctrine's QueryBuilder with bound parameters (`setParameter`) to prevent SQL injection.
  - `findOneWithVariants($brand, $modelSlug)` uses `leftJoin('m.variants', 'v')->addSelect('v')` to load a model and all its variants in **one SQL query** (avoiding the N+1 query problem).
- **`UserRepository.php`**: `findOneByPhone($countryCode, $phoneNumber)`.
- **`QuoteRequestRepository.php`**: `findRecentForUser($user)` eager-joins `phoneVariant → phoneModel → brand` in one query for **My Quotes**.

---

## Step 3: Migration & Batched Seeding (`migrations/` + `src/Command/`)

1. **`migrations/Version20261219130245.php`**:
   - Safely clears early v1 prototype test rows (`TRUNCATE TABLE quote_request, phone_model RESTART IDENTITY CASCADE`), creates `category`, `brand`, and `phone_variant`, updates `phone_model`, `"user"`, and `quote_request`, and adds foreign keys + indexes.
2. **`migrations/Version20261219160611.php`**:
   - Adds nullable `image_url VARCHAR(255) DEFAULT NULL` to `phone_model`.
3. **`src/Data/phones_catalog.json`**:
   - Exported from `resell-ui/app/phones/models.ts` and `brands.tsx` (4 categories, 12 brands, 123 models, 285 variants).
4. **`src/Command/SeedPhonesCommand.php` (`php bin/console app:seed-phones`)**:
   - Idempotent upserter wrapped in `$entityManager->wrapInTransaction(...)` (also populates `imageUrl` when provided in JSON, defaulting to `null`).
   - **Performance lesson:** Calling `$entityManager->flush()` inside every loop iteration caused ~135+ network round-trips (~9 minutes over remote SSL). Preloading existing rows in memory and flushing **once per table level** (4 flushes total) drops execution time down to seconds.

---

## Step 4: REST API Controllers (`src/Controller/`)

1. **`PhoneController.php`**:
   - `GET /api/categories` — Lists categories.
   - `GET /api/phones/brands` — Lists smartphone brands + model counts.
   - `GET /api/phones/brands/{brandSlug}/models?series=&q=` — Returns `brand`, `seriesTabs`, and filtered `models` (including `imageUrl`).
   - `GET /api/phones/brands/{brandSlug}/models/{modelSlug}` — Returns `brand`, `model` (including `imageUrl`), and `variants`.
   - `GET /api/phones` — Legacy flat list (capped at 50, including `imageUrl`).
2. **`AuthController.php`**:
   - `POST /api/auth/phone-login` — Validates `countryCode` and mobile digits (`^[6-9]\d{9}$` for `+91`), finds or creates the `User`, and returns `{ id, countryCode, phoneNumber, fullPhone, isNewUser }`.
3. **`QuoteController.php`**:
   - `POST /api/quotes` — Validates `screenCondition` and `batteryHealth`, resolves the `PhoneVariant`, applies the exact pricing multipliers on the server (never trusting client-submitted prices), persists `QuoteRequest`, and returns `201 Created` (including `imageUrl`).
   - `GET /api/quotes?phone=&countryCode=+91` — Lists saved quotes for that mobile number (including `imageUrl`).

---

## Next Step (Your Turn to Learn & Build!)

We intentionally stopped **before** generating **1 Lakh+ rows** so you can build and learn that part hands-on:

1. **Test the current APIs locally** (`php -S 127.0.0.1:8000 -t public`) and connect `resell-ui` to them.
2. **Build a Bulk Data Generator (`app:generate-scale-data`)**:
   - Use raw DBAL multi-row `INSERT` batches (1,000 rows per query) instead of Doctrine `persist()`/`flush()` to insert 100,000+ rows in seconds.
3. **Measure & Optimize at Scale**:
   - Run `EXPLAIN ANALYZE` on Neon before and after adding indexes.
   - Implement **cursor pagination** (`WHERE id > :cursor ORDER BY id ASC LIMIT 20`) instead of slow `OFFSET` pagination.
   - Enable PostgreSQL `pg_trgm` (`CREATE EXTENSION pg_trgm`) + GIN index for fast typo-tolerant search across lakhs of rows.
