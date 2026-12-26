# Resell — Electronics Resale Valuation Platform

Full-stack smartphone resale valuation platform built with **Next.js 16 (Cloudflare Workers)**, **Symfony 8 (Docker on Render)**, and **Neon PostgreSQL**, engineered for scale with batch ETL pipelines, cursor pagination, and PostgreSQL `pg_trgm` search.

---

## Live Architecture

- **Frontend:** `resell-ui/` — Next.js 16, TypeScript, Tailwind CSS, Motion (`@opennextjs/cloudflare` — live at `https://app.tryresell.workers.dev`)
- **Backend API:** `resell-api/` — PHP 8.5, Symfony 8.1, Doctrine ORM/DBAL, Nelmio CORS (`https://resell-api-2gmd.onrender.com`)
- **Database:** Neon Serverless PostgreSQL (`36` brands, `33,688` models, `100,000` variants)

---

## Documentation (`docs/`)

1. **[Full-Stack Overview & System Design](docs/fullstack-overview.md)** — End-to-end architecture, user flow, database scale design, and local dev setup.
2. **[Backend API & Database (`resell-api`)](docs/resell-api.md)** — Entities, migrations, bulk ETL & image sync commands, REST endpoints, and Render deployment.
3. **[Frontend & Cloudflare Deployment (`resell-ui`)](docs/resell-ui-deploy.md)** — UI routes, API integration, `.env` split, OpenNext + Wrangler config, and Cloudflare Workers deploy steps.
4. **[Docker Setup (`resell-api`)](docs/docker.md)** — `.dockerignore`, multi-stage `Dockerfile`, `/api/health`, local container build/run, and `--env-file` quote gotcha.
