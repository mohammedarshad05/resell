# Backend API & Database Guide (`resell-api`)

`resell-api` is a Symfony 8.1 REST API connected to **Neon PostgreSQL**, packaged with Docker and deployed on **Render** (`https://resell-api-2gmd.onrender.com`).

---

## Database Schema (`src/Entity/`)

```text
Category (1) ──▶ (N) Brand (1) ──▶ (N) PhoneModel (1) ──▶ (N) PhoneVariant
                                                                │
User (1) ──────────────────────▶ (N) QuoteRequest ◀─────────────┘
```

1. **`Category`**: `slug` (unique), `name`, `isActive` (`phones` active; `laptops`, `audio`, `gaming` coming soon).
2. **`Brand`**: Belongs to `Category`. `slug`, `name`, unique on `(category_id, slug)`.
3. **`PhoneModel`**: Belongs to `Brand`. `slug`, `name`, `series`, `specs`, `finish`, nullable `imageUrl`.
   - Indexes: `(brand_id, series)`, `(brand_id, id)` (`idx_model_brand_id`), and `pg_trgm` GIN on `name` (`idx_phone_model_name_trgm`).
4. **`PhoneVariant`**: Belongs to `PhoneModel`. `slug`, `label` (`256 GB`, `8 GB / 128 GB`), `resaleValue` (INR).
5. **`User`**: `countryCode` (`+91`), `phoneNumber`, nullable `email`/`password`, `roles`, `createdAt`. Unique on `(country_code, phone_number)`.
6. **`QuoteRequest`**: Belongs to `User` and `PhoneVariant`. Stores `screenCondition`, `batteryHealth`, `hasBoxAndCharger`, `hasBill`, `estimatedPrice`, `createdAt`.

---

## Migrations (`migrations/`)

- `Version20261219130245`: Core relational tables, foreign keys, and initial indexes.
- `Version20261219160611`: Adds nullable `image_url VARCHAR(255)` to `phone_model`.
- `Version20261219183730`: Adds `idx_model_brand_id (brand_id, id)`, enables `pg_trgm` extension, and creates `idx_phone_model_name_trgm` (`USING gin (name gin_trgm_ops)`).

---

## Data & Scale CLI Commands (`src/Command/`)

1. **`php bin/console app:seed-phones`** (`SeedPhonesCommand.php`)
   - Seeds the initial curated catalog from `src/Data/phones_catalog.json` (`4` categories, `12` brands, `123` models, `285` variants) with 1 flush per table level inside a transaction.
2. **`php bin/console app:generate-scale-data`** (`GenerateScaleDataCommand.php`)
   - Parses `src/Data/smartphones.csv` (`997` Indian smartphones), normalizes brand names, batch-inserts models/variants via raw DBAL (`1,000–2,000` rows/query), and scales to `--target-variants=100000` (`33,688` total models, `100,000` variants).
   - Uses `src/Data/verified_model_images.json` for `imageUrl` (`null` if unmatched).
3. **`php bin/console app:sync-model-images [--offline]`** (`SyncModelImagesCommand.php`)
   - Probes exact DummyJSON + GSMArena studio `bigpic` URLs via concurrent `curl_multi` `HEAD` checks, caches verified matches in `src/Data/verified_model_images.json` (`708` exact matches), sets unmatched rows to `NULL`, and cascades `image_url` down to all `--` scaled editions.

---

## REST API Endpoints (`src/Controller/`)

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Lightweight liveness check (`{"status":"ok","service":"resell-api"}`) |
| `GET` | `/api/categories` | Lists all device categories |
| `GET` | `/api/phones/brands` | Lists all `36` brands + distinct base model counts (`1` SQL `GROUP BY`) |
| `GET` | `/api/phones/brands/{brandSlug}/models?series=&q=&cursor=&limit=24` | Cursor-paginated models + `seriesTabs` + `pagination` metadata |
| `GET` | `/api/phones/search?q=&limit=20` | Global `pg_trgm` typo-tolerant search across all models |
| `GET` | `/api/phones/brands/{brandSlug}/models/{modelSlug}` | Selected model details + storage/RAM variants |
| `POST` | `/api/auth/phone-login` | Passwordless mobile login/signup (`+91`, `+1`, `+44`, `+971`) |
| `POST` | `/api/quotes` | Server-side resale price calculation + saves `QuoteRequest` |
| `GET` | `/api/quotes?phone=&countryCode=+91` | Returns saved quote history for **My Quotes** |

---

## Render Deployment Checklist

- **Root Directory:** `resell-api` | **Runtime:** `Docker` | **Region:** Virginia (US East)
- **Health Check Path:** `/api/health`
- **Env Vars:** `APP_ENV=prod`, `APP_DEBUG=0`, `APP_SECRET`, `DATABASE_URL` *(no outer quotes)*, `CORS_ALLOW_ORIGIN=^https?://(localhost|127\.0\.0\.1|.*\.workers\.dev|.*\.pages\.dev)(:[0-9]+)?$`
