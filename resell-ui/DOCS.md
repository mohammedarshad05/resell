# Resell UI — Implementation Overview

This document summarizes the frontend flow, layout conventions, animations, and file structure implemented in `resell-ui`.

---

## End-to-End User Flow

1. **Landing Page (`/`)**: Displays the sticky navigation bar, hero section with animated underline and floating valuation callout over `/images/hero-image.webp`, a **CHOOSE A CATEGORY** CTA button, **How It Works**, **FAQ**, and **Footer**.
2. **Category Selection (`/categories`)**: Displays the 4 category cards (`Phones` active, `Laptops`, `Audio`, and `Gaming` marked *Coming Soon*). Clicking **Phones** navigates to `/phones`.
3. **Step 1 — Brand Selection (`/phones`)**: Interactive brand search and 12-brand grid (`Apple`, `Samsung`, `OnePlus`, `Google`, `Xiaomi`, `Redmi`, `Vivo`, `OPPO`, `Realme`, `Motorola`, `Nothing`, `Other`) paired with `/images/man.webp`, 3 animated green signal lines, and a floating *"A smarter way to know your device's worth"* card. Clicking a brand navigates to `/phones/[brand]`.
4. **Step 2 — Model Selection (`/phones/[brand]`)**: Displays market-accurate smartphone models with live search, brand-specific series filter pills, and dual-view smartphone placeholder illustrations. Clicking a model navigates to `/phones/[brand]/[model]`.
5. **Step 3 — Variant & Base Valuation (`/phones/[brand]/[model]`)**: Shows real market storage options (storage-only for Apple; `RAM / ROM` pairs for Android). Selecting a variant reveals its **Get Upto `₹XX,XXX`** market estimate and enables the **Get Exact Value →** button to open `/phones/[brand]/[model]/details?variant=...`.
6. **Step 4 — Condition Details & Login Gate (`/phones/[brand]/[model]/details`)**: Four unselected condition questions (`Screen`, `Battery`, `Box & Charger`, `Bill/invoice`) paired with a live summary card showing a green `✓` for positive answers, a red `✕` for `No` answers, and a dashed pending state before selection. Clicking **Continue →** before answering all 4 questions slides in an animated `motion/react` validation notification from the right; once all 4 are answered, **Continue →** prompts `AuthModal` (if not signed in) and reveals the **Estimated Exact Value** after mobile login.

---

## Layout & Styling Conventions

- **Consistent Section Grid**: Every `<section>` uses `py-12 lg:py-20` with an inner `<div className="lg:container mx-auto px-4">`.
- **Sticky Navigation**: `<main>` uses `overflow-x-clip` so the floating pill `Navbar` stays sticky across all sections (`sticky top-0 z-50 -mb-[78px] pt-5`), while `html` uses `scroll-behavior: smooth` and `scroll-padding-top: 5.5rem`.
- **Next.js 16 Compatibility**: Dynamic route pages wrap `params` / `searchParams` access in `<Suspense>` boundaries to work cleanly with `cacheComponents: true`.

---

## Files & Responsibilities

### Global Styles & Auth State
- `app/globals.css`: Keyframe animations for the hero/heading underline draw (`.animate-draw`), callout dot and connector line (`.animate-dot-in`, `.animate-dot-pulse`, `.animate-callout-line`, `.animate-estimate-card`), notification timer bar (`.animate-toast-timer`), `prefers-reduced-motion` fallbacks, and smooth anchor scroll padding.
- `lib/auth.ts`: Shared `useAuthPhone()` hook (`useSyncExternalStore`) plus `saveAuthPhone` and `clearAuthPhone` helpers synced via `localStorage` (`resell_user_phone`) and a custom window event (`resell-auth-change`).

### Shared Components (`components/`)
- `components/Navbar.tsx`: Sticky glassmorphic navbar pill with **Sign In** trigger (opens `AuthModal`) and logged-in phone badge + **Sign Out** button.
- `components/AuthModal.tsx`: Split-panel login/sign-up modal (`motion/react` + `AnimatePresence`) with country code selector (`+91` default), numeric mobile validation, Hero-style animated underline on **`few clicks`**, `/images/hero-image.webp` preview, and social placeholder buttons.
- `components/Hero.tsx`: Hero copy with animated underline under **`seconds.`**, **CHOOSE A CATEGORY** CTA linking to `/categories`, and `/images/hero-image.webp` with a 20px green dot, animated SVG connector path, and floating **Instant Estimate** (`₹32,000`) card.
- `components/HowItWorks.tsx`, `components/Faq.tsx`, `components/Footer.tsx`: Standardized to `lg:container mx-auto px-4` and `py-12 lg:py-20` (on sections).

### Pages & Route Modules (`app/`)
- `app/page.tsx`: Homepage assembling `Navbar`, `Hero`, `HowItWorks`, `Faq`, and `Footer`.
- `app/categories/page.tsx`, `app/categories/CategoriesSection.tsx`, `app/categories/CategoryCards.tsx`: Dedicated `/categories` page with hover-bordered active `Phones` card linking to `/phones`.
- `app/phones/page.tsx`, `app/phones/PhoneBrandSection.tsx`, `app/phones/brands.tsx`, `app/phones/script.js`: Step 1 brand selection page, brand logos, and Web Animations API signal-line controller (`initPhoneSignalAnimation`).
- `app/phones/models.ts`: Typed catalog (`PHONE_MODELS_BY_BRAND`) containing 123 models across all 12 brands with series tabs, finishes, real variants, and INR market resale values.
- `app/phones/[brand]/page.tsx`, `app/phones/[brand]/PhoneModelSection.tsx`, `app/phones/[brand]/PhoneModelPlaceholder.tsx`: Step 2 model selection page, series filter tabs, search, and dual-view SVG phone placeholder.
- `app/phones/[brand]/[model]/page.tsx`, `app/phones/[brand]/[model]/PhoneVariantSection.tsx`: Step 3 variant selector with live **Get Upto** valuation and **Get Exact Value →** CTA.
- `app/phones/[brand]/[model]/details/page.tsx`, `app/phones/[brand]/[model]/details/PhoneDetailsSection.tsx`: Step 4 condition questionnaire, `motion/react` right-side validation toast, live checklist summary card, login gate, and final calculated resale estimate.
