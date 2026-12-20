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