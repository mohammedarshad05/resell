# Frontend & Cloudflare Workers Deployment Guide (`resell-ui`)

`resell-ui` is built with **Next.js 16.5.3**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Motion**, adapted for **Cloudflare Workers** via `@opennextjs/cloudflare` (`^1.21.2`) and `wrangler` (`^4.176.0`).

---

## Key Frontend Modules & Routes

- **`lib/api.ts`**: Typed REST client reading `NEXT_PUBLIC_API_URL` (default `http://127.0.0.1:8000`) for categories, brands, cursor-paginated models, model details, phone login, and quotes.
- **`lib/auth.ts`**: Reactive mobile auth hook (`useAuthPhone` via `useSyncExternalStore`), `saveAuthPhone`, `clearAuthPhone`, and `parseAuthPhone` synced with `localStorage`.
- **`components/MintPageShell.tsx`, `BrandMark.tsx`, `Breadcrumb.tsx`, & `StepProgress.tsx`**: Shared page layout shell, brand mark, home-anchored breadcrumbs, and 4-step progress indicator reused across all interior routes.
- **`components/Navbar.tsx` & `AuthModal.tsx`**: Sticky floating navbar with **My Quotes** link, mobile sign-in modal wired to `POST /api/auth/phone-login`, WebP hero preview, and sign-out controls.
- **`app/categories/`**: Wired to `GET /api/categories` inside `<Suspense>`.
- **`app/phones/`**: Wired to `GET /api/phones/brands` inside `<Suspense>`, displaying all 36 DB brands, live search, model counts, and **Show all 36 brands** toggle.
- **`app/phones/[brand]/`**:
  - `PhoneModelSection.tsx`: Debounced server search, series tabs, and **Load More Models** cursor pagination (`?cursor=...`).
  - `PhoneModelVisual.tsx`: Renders `imageUrl` (`referrerPolicy="no-referrer"`, `mix-blend-multiply`) and automatically falls back to `<PhoneModelPlaceholder />` if `imageUrl` is `null` or fails.
- **`app/phones/[brand]/[model]/` & `details/`**: Variant valuation + 4-question condition diagnostic (`conditionConfig.ts`, `ConditionWidgets.tsx`) + `POST /api/quotes` persistence.
- **`app/quotes/`**: **My Quotes** page loading saved valuations via `GET /api/quotes`.

---

## Environment Split (Important!)

Next.js gives `.env.local` higher priority than `.env.production`. To prevent `http://127.0.0.1:8000` from leaking into Cloudflare builds:
- **`.env.development`** (gitignored): `NEXT_PUBLIC_API_URL=http://127.0.0.1:8000` — used by `npm run dev`.
- **`.env.production`** (gitignored): `NEXT_PUBLIC_API_URL=https://resell-api-2gmd.onrender.com` — used by `npm run build:cf` and `npm run deploy`.

---

## Cloudflare Workers Configuration

- **`open-next.config.ts`**: Minimal `defineCloudflareConfig({})` configuration.
- **`wrangler.jsonc`**:
  - Sets `name` (e.g. `"app"`), `main: ".open-next/worker.js"`, `compatibility_date: "2026-12-01"`, `compatibility_flags: ["nodejs_compat"]`, static `ASSETS` binding, and runtime `vars.NEXT_PUBLIC_API_URL`.
- **`next.config.ts`**:
  - Keep `cacheComponents` / `partialPrefetching` disabled for Cloudflare Workers because OpenNext's `workerd` runtime currently hangs on them (`opennextjs-cloudflare#1318`).
- **`eslint.config.mjs` & `.gitignore`**: Ignore `.open-next/**` and `.wrangler/**` build outputs.

---

## Local Preview & Deploy Commands

Run inside `resell-ui/`:

```bash
# 1. Build Cloudflare Worker bundle (.open-next/worker.js)
npm run build:cf

# 2. Preview locally in Cloudflare's workerd runtime
npm run preview

# 3. Authorize Wrangler once and deploy live
npx wrangler login
npm run deploy
```

> **Live Production URL & `.workers.dev` Note:** Deployed at `https://app.tryresell.workers.dev`. Cloudflare Workers always uses `<worker-name>.<account-subdomain>.workers.dev` (configured via `name` in `wrangler.jsonc` and your account's Subdomain under **Workers & Pages → Account details**). Static brand/hero artwork in `public/images/` is WebP-compressed (`hero-image.webp`, `man.webp`) for fast edge delivery.
