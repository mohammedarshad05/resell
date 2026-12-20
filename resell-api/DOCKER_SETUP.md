# Resell API — Docker Setup Guide

This guide documents the complete Docker setup for `resell-api` (Symfony 8 + PHP 8.5 + Neon PostgreSQL) for both local container testing and cloud deployment (Render / Koyeb).

---

## 1. `resell-api/.dockerignore`

Create `.dockerignore` in the root backend folder (`resell-api/`) so Docker skips local dependencies, cache files, and `.env.local` secrets when building the image:

```dockerignore
.git
.env.local
.env.*.local
vendor/
var/cache/
var/log/
```

---

## 2. `resell-api/Dockerfile`

Create `Dockerfile` in `resell-api/`:

```dockerfile
# 1. Start from official PHP 8.5 image
FROM php:8.5-cli

# 2. Install system libraries & PHP extensions (PostgreSQL, Intl, Zip)
RUN apt-get update && apt-get install -y --no-install-recommends \
    git \
    unzip \
    libpq-dev \
    libicu-dev \
    libzip-dev \
    && docker-php-ext-install pdo_pgsql intl zip \
    && rm -rf /var/lib/apt/lists/*

# 3. Copy Composer binary from official Composer image
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

# 4. Set working directory inside container
WORKDIR /app

# 5. Copy dependency files first (so Docker caches vendor/ between code edits)
COPY composer.json composer.lock symfony.lock ./
RUN composer install --no-dev --no-scripts --prefer-dist --optimize-autoloader

# 6. Copy application code and finalize autoloader
COPY . .
RUN composer dump-autoload --optimize --no-dev

# 7. Run Symfony in production mode on the cloud platform's PORT (default 8000 locally)
ENV APP_ENV=prod
ENV APP_DEBUG=0
EXPOSE 8000

CMD ["sh", "-c", "php -S 0.0.0.0:${PORT:-8000} -t public"]
```

---

## 3. Health Check Endpoint (`src/Controller/HomeController.php`)

- `GET /api/health` returns `{"status":"ok","service":"resell-api"}` (`200 OK`) without querying PostgreSQL, letting Render/Koyeb check container health without waking idle Neon compute.

---

## 4. Build & Run Your Container Locally

Run from inside `resell-api/`:

1. **Build the Docker image:**
   ```bash
   cd resell-api
   docker build -t resell-api .
   ```

2. **Run the container** (mount `.env.local` read-only at runtime so Symfony Dotenv parses quotes cleanly without baking secrets into the image):
   ```bash
   docker run --rm -p 8001:8000 \
     -v "$(pwd)/.env.local:/app/.env.local:ro" \
     -e APP_ENV=prod \
     -e APP_DEBUG=0 \
     resell-api
   ```

   > **Important Gotcha:** Do **not** use `docker run --env-file .env.local` if your `.env.local` wraps `DATABASE_URL="..."` in double quotes—Docker passes literal `"` characters into `getenv('DATABASE_URL')`, causing `could not find driver`. Mounting `.env.local` lets Symfony strip quotes automatically, and in cloud dashboards (Render/Koyeb) paste the raw `postgresql://...` value **without quotes**.

3. **Verify in Browser or `curl`:**
   - Health check: `http://127.0.0.1:8001/api/health`
   - Neon API check: `http://127.0.0.1:8001/api/phones/brands/apple/models?limit=2`
