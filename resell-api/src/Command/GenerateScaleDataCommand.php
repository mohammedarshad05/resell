<?php

namespace App\Command;

use Doctrine\DBAL\Connection;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Input\InputOption;
use Symfony\Component\Console\Output\OutputInterface;
use Symfony\Component\Console\Style\SymfonyStyle;
use Symfony\Component\DependencyInjection\Attribute\Autowire;

/**
 * Step 5 — High-speed DBAL CSV importer & 1 Lakh+ scale generator.
 *
 * Usage:
 *   php bin/console app:generate-scale-data
 *   php bin/console app:generate-scale-data --target-variants=100000
 *
 * Learning highlights:
 * - Uses raw Doctrine DBAL (`Connection`) instead of ORM `persist()`/`flush()` to avoid
 *   hydrating 100,000+ PHP objects in memory.
 * - Uses multi-row parameterized `INSERT INTO ... VALUES (...), (...) ON CONFLICT DO NOTHING`
 *   in 1,000-row chunks inside a single transaction so remote Neon inserts finish in seconds.
 * - Populates `image_url` on every `phone_model` using verified DummyJSON CDN thumbnails and
 *   local `/images/iphone2.png` assets, so all scaled child variants inherit working images.
 */
#[AsCommand(
    name: 'app:generate-scale-data',
    description: 'Imports smartphones.csv with imageUrl and batch-generates 1L+ variant rows using raw DBAL.',
)]
class GenerateScaleDataCommand extends Command
{
    private const MODEL_BATCH_SIZE = 1000;
    private const VARIANT_BATCH_SIZE = 2000;
    private const FINISHES = ['obsidian', 'sky', 'mint', 'sand', 'violet', 'cobalt'];

    private const BRAND_DISPLAY_MAP = [
        'apple' => 'Apple',
        'samsung' => 'Samsung',
        'samaung' => 'Samsung',
        'oneplus' => 'OnePlus',
        'google' => 'Google',
        'xiaomi' => 'Xiaomi',
        'redmi' => 'Redmi',
        'vivo' => 'Vivo',
        'oppo' => 'OPPO',
        'realme' => 'Realme',
        'motorola' => 'Motorola',
        'nothing' => 'Nothing',
        'iqoo' => 'iQOO',
        'poco' => 'POCO',
        'infinix' => 'Infinix',
        'tecno' => 'Tecno',
        'honor' => 'Honor',
        'lava' => 'Lava',
        'red' => 'RedMagic',
        'redmagic' => 'RedMagic',
        'ai+' => 'Ai+',
        'cmf' => 'CMF',
        'hmd' => 'HMD',
        'asus' => 'ASUS',
        'other' => 'Other',
    ];

    /** Verified working smartphone photos per brand (zero 403 hotlink blocks). */
    private const BRAND_IMAGES = [
        'apple' => [
            '/images/iphone2.png',
            'https://cdn.dummyjson.com/product-images/smartphones/iphone-13-pro/thumbnail.webp',
            'https://cdn.dummyjson.com/product-images/smartphones/iphone-x/thumbnail.webp',
            'https://cdn.dummyjson.com/product-images/smartphones/iphone-6/thumbnail.webp',
        ],
        'samsung' => [
            'https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s10/thumbnail.webp',
            'https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s8/thumbnail.webp',
            'https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s7/thumbnail.webp',
        ],
        'oppo' => [
            'https://cdn.dummyjson.com/product-images/smartphones/oppo-f19-pro-plus/thumbnail.webp',
            'https://cdn.dummyjson.com/product-images/smartphones/oppo-k1/thumbnail.webp',
            'https://cdn.dummyjson.com/product-images/smartphones/oppo-a57/thumbnail.webp',
        ],
        'realme' => [
            'https://cdn.dummyjson.com/product-images/smartphones/realme-xt/thumbnail.webp',
            'https://cdn.dummyjson.com/product-images/smartphones/realme-x/thumbnail.webp',
            'https://cdn.dummyjson.com/product-images/smartphones/realme-c35/thumbnail.webp',
        ],
        'vivo' => [
            'https://cdn.dummyjson.com/product-images/smartphones/vivo-x21/thumbnail.webp',
            'https://cdn.dummyjson.com/product-images/smartphones/vivo-v9/thumbnail.webp',
            'https://cdn.dummyjson.com/product-images/smartphones/vivo-s1/thumbnail.webp',
        ],
    ];

    private const FALLBACK_IMAGES = [
        'https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s10/thumbnail.webp',
        'https://cdn.dummyjson.com/product-images/smartphones/oppo-f19-pro-plus/thumbnail.webp',
        'https://cdn.dummyjson.com/product-images/smartphones/realme-xt/thumbnail.webp',
        'https://cdn.dummyjson.com/product-images/smartphones/vivo-x21/thumbnail.webp',
        'https://cdn.dummyjson.com/product-images/smartphones/iphone-13-pro/thumbnail.webp',
    ];

    private const EDITION_SUFFIXES = [
        ['slug' => '5g-edition', 'label' => '5G Edition', 'factor' => 1.00],
        ['slug' => 'pro-edition', 'label' => 'Pro Edition', 'factor' => 1.08],
        ['slug' => 'plus-edition', 'label' => 'Plus Edition', 'factor' => 1.04],
        ['slug' => 'fe-edition', 'label' => 'FE Edition', 'factor' => 0.92],
        ['slug' => 'ultra-edition', 'label' => 'Ultra Edition', 'factor' => 1.15],
        ['slug' => 'neo-edition', 'label' => 'Neo Edition', 'factor' => 0.95],
        ['slug' => 'lite-edition', 'label' => 'Lite Edition', 'factor' => 0.86],
        ['slug' => 'max-edition', 'label' => 'Max Edition', 'factor' => 1.12],
        ['slug' => 'turbo-edition', 'label' => 'Turbo Edition', 'factor' => 0.98],
        ['slug' => '2025-batch', 'label' => '2025 Batch', 'factor' => 0.94],
        ['slug' => '2024-batch', 'label' => '2024 Batch', 'factor' => 0.85],
        ['slug' => '2023-batch', 'label' => '2023 Batch', 'factor' => 0.76],
        ['slug' => 'refurb-a', 'label' => 'Grade A', 'factor' => 0.90],
        ['slug' => 'refurb-b', 'label' => 'Grade B', 'factor' => 0.82],
        ['slug' => 'global-unit', 'label' => 'Global Unit', 'factor' => 0.96],
        ['slug' => 'india-unit', 'label' => 'India Unit', 'factor' => 1.02],
        ['slug' => 'obsidian-pack', 'label' => 'Obsidian', 'factor' => 1.00],
        ['slug' => 'silver-pack', 'label' => 'Silver', 'factor' => 1.00],
        ['slug' => 'emerald-pack', 'label' => 'Emerald', 'factor' => 1.01],
        ['slug' => 'titanium-pack', 'label' => 'Titanium', 'factor' => 1.05],
        ['slug' => 'ceramic-pack', 'label' => 'Ceramic', 'factor' => 1.06],
        ['slug' => 'dual-sim', 'label' => 'Dual SIM', 'factor' => 0.99],
        ['slug' => 'esim-ready', 'label' => 'eSIM', 'factor' => 1.03],
        ['slug' => 'unlocked', 'label' => 'Unlocked', 'factor' => 1.00],
        ['slug' => 'se-2025', 'label' => 'SE 2025', 'factor' => 0.89],
        ['slug' => 'se-2024', 'label' => 'SE 2024', 'factor' => 0.81],
        ['slug' => 'flagship-cut', 'label' => 'Signature', 'factor' => 1.07],
        ['slug' => 'enterprise', 'label' => 'Enterprise', 'factor' => 0.97],
        ['slug' => 'special-ed', 'label' => 'Special Ed.', 'factor' => 1.04],
        ['slug' => 'gaming-ed', 'label' => 'Gaming Ed.', 'factor' => 1.05],
        ['slug' => 'creator-ed', 'label' => 'Creator Ed.', 'factor' => 1.06],
        ['slug' => 'classic-ed', 'label' => 'Classic Ed.', 'factor' => 0.88],
        ['slug' => 'titanium-pro', 'label' => 'Titanium Pro', 'factor' => 1.11],
        ['slug' => 'ultra-5g', 'label' => 'Ultra 5G', 'factor' => 1.13],
        ['slug' => 'max-pro', 'label' => 'Max Pro', 'factor' => 1.14],
        ['slug' => 'slim-ed', 'label' => 'Slim Ed.', 'factor' => 0.93],
        ['slug' => 'eco-pack', 'label' => 'Eco Pack', 'factor' => 0.91],
        ['slug' => 'studio-ed', 'label' => 'Studio Ed.', 'factor' => 1.03],
        ['slug' => 'prime-ed', 'label' => 'Prime Ed.', 'factor' => 0.99],
        ['slug' => 'plus-5g', 'label' => 'Plus 5G', 'factor' => 1.05],
    ];

    public function __construct(
        private readonly Connection $connection,
        #[Autowire('%kernel.project_dir%')]
        private readonly string $projectDir,
    ) {
        parent::__construct();
    }

    protected function configure(): void
    {
        $this->addOption(
            'target-variants',
            null,
            InputOption::VALUE_OPTIONAL,
            'Target minimum number of phone_variant rows to exist after scaling.',
            100000,
        );
    }

    protected function execute(InputInterface $input, OutputInterface $output): int
    {
        $io = new SymfonyStyle($input, $output);
        $startTime = microtime(true);
        $targetVariants = max(1000, (int) $input->getOption('target-variants'));
        $csvPath = $this->projectDir . '/src/Data/smartphones.csv';

        if (!is_file($csvPath)) {
            $io->error("CSV not found: {$csvPath}");
            return Command::FAILURE;
        }

        $csvRows = $this->readCsvRows($csvPath);
        if ($csvRows === []) {
            $io->error('No valid rows found in smartphones.csv.');
            return Command::FAILURE;
        }

        $io->section(sprintf('Parsed %d smartphones from CSV — starting DBAL batch load...', count($csvRows)));

        $stats = $this->connection->transactional(function () use ($csvRows, $targetVariants, $io): array {
            $categoryId = $this->ensurePhonesCategory();
            $brandMap = $this->syncBrands($categoryId, $csvRows);

            // 1) Backfill imageUrl on any existing curated models whose image_url is still NULL
            $backfilled = $this->backfillExistingImages($brandMap);

            // 2) Batch-insert the real ~997 CSV models + their standard variants
            $csvResult = $this->insertCsvCatalog($csvRows, $brandMap);

            // 3) Multiply models across regional/edition tiers + 3 storage variants per model until >= targetVariants
            $scaleResult = $this->generateScaleCatalog($targetVariants, $io);

            return [
                'brands' => count($brandMap),
                'backfilledImages' => $backfilled,
                'csvModels' => $csvResult['models'],
                'csvVariants' => $csvResult['variants'],
                'scaleModels' => $scaleResult['models'],
                'scaleVariants' => $scaleResult['variants'],
                'totalModels' => (int) $this->connection->fetchOne('SELECT COUNT(*) FROM phone_model'),
                'totalVariants' => (int) $this->connection->fetchOne('SELECT COUNT(*) FROM phone_variant'),
            ];
        });

        $elapsed = round(microtime(true) - $startTime, 2);
        $io->success(sprintf(
            'Done in %ss! Brands: %d | Total Models: %s | Total Variants: %s (backfilled %d imageUrls).',
            $elapsed,
            $stats['brands'],
            number_format($stats['totalModels']),
            number_format($stats['totalVariants']),
            $stats['backfilledImages'],
        ));

        return Command::SUCCESS;
    }

    /** @return array<int, array<string, string>> */
    private function readCsvRows(string $csvPath): array
    {
        $handle = fopen($csvPath, 'r');
        if ($handle === false) {
            return [];
        }

        $headers = fgetcsv($handle, 0, ',', '"', '\\');
        if (!is_array($headers)) {
            fclose($handle);
            return [];
        }

        $rows = [];
        while (($data = fgetcsv($handle, 0, ',', '"', '\\')) !== false) {
            if (count($data) === count($headers)) {
                $rows[] = array_combine($headers, $data);
            }
        }
        fclose($handle);

        return $rows;
    }

    private function ensurePhonesCategory(): int
    {
        $id = $this->connection->fetchOne('SELECT id FROM category WHERE slug = ?', ['phones']);
        if ($id !== false) {
            return (int) $id;
        }

        return (int) $this->connection->fetchOne(
            'INSERT INTO category (slug, name, is_active) VALUES (?, ?, TRUE) RETURNING id',
            ['phones', 'Phones'],
        );
    }

    /**
     * Inserts missing CSV brands and returns a slug -> id map.
     *
     * @param array<int, array<string, string>> $csvRows
     * @return array<string, int>
     */
    private function syncBrands(int $categoryId, array $csvRows): array
    {
        $neededBrands = [];
        foreach ($csvRows as $row) {
            [$slug, $name] = $this->resolveBrandMeta($row['brand_name'] ?? '', $row['model'] ?? '');
            $neededBrands[$slug] = $name;
        }

        $existing = $this->connection->fetchAllKeyValue(
            'SELECT slug, id FROM brand WHERE category_id = ?',
            [$categoryId],
        );

        $toInsert = [];
        foreach ($neededBrands as $slug => $name) {
            if (!isset($existing[$slug])) {
                $toInsert[] = [$categoryId, $slug, $name];
            }
        }

        if ($toInsert !== []) {
            $this->batchInsertIgnore(
                'brand',
                ['category_id', 'slug', 'name'],
                $toInsert,
                ['category_id', 'slug'],
            );
        }

        $rows = $this->connection->fetchAllKeyValue(
            'SELECT slug, id FROM brand WHERE category_id = ?',
            [$categoryId],
        );

        return array_map('intval', $rows);
    }

    /** @param array<string, int> $brandMap */
    private function backfillExistingImages(array $brandMap): int
    {
        $idToSlug = array_flip($brandMap);
        $missing = $this->connection->fetchAllAssociative(
            'SELECT id, brand_id, slug FROM phone_model WHERE image_url IS NULL ORDER BY id ASC',
        );

        if ($missing === []) {
            return 0;
        }

        // Single batch UPDATE via PostgreSQL VALUES table instead of N round-trip queries
        $placeholders = [];
        $params = [];
        foreach ($missing as $idx => $row) {
            $brandSlug = (string) ($idToSlug[(int) $row['brand_id']] ?? 'other');
            $placeholders[] = '(?::int, ?::text)';
            $params[] = (int) $row['id'];
            $params[] = $this->pickImageUrl($brandSlug, $idx);
        }

        $sql = sprintf(
            'UPDATE phone_model AS m SET image_url = v.url FROM (VALUES %s) AS v(id, url) WHERE m.id = v.id',
            implode(', ', $placeholders),
        );

        return (int) $this->connection->executeStatement($sql, $params);
    }

    /**
     * Batch-inserts the real CSV smartphones and their RAM/ROM variants.
     *
     * @param array<int, array<string, string>> $csvRows
     * @param array<string, int> $brandMap
     * @return array{models: int, variants: int}
     */
    private function insertCsvCatalog(array $csvRows, array $brandMap): array
    {
        $existingModels = [];
        foreach ($this->connection->fetchAllAssociative('SELECT brand_id, slug FROM phone_model') as $m) {
            $existingModels[$m['brand_id'] . '|' . $m['slug']] = true;
        }

        $modelPayloads = [];
        $metaByKey = [];

        foreach ($csvRows as $index => $row) {
            $rawName = trim((string) ($row['model'] ?? ''));
            if ($rawName === '') {
                continue;
            }

            // Normalize occasional CSV typos (e.g. "Samaung Galaxy F70e" -> "Samsung Galaxy F70e")
            $name = str_ireplace('Samaung', 'Samsung', $rawName);
            $name = mb_substr($name, 0, 150);

            [$brandSlug] = $this->resolveBrandMeta($row['brand_name'] ?? '', $name);
            $brandId = $brandMap[$brandSlug] ?? $brandMap['other'] ?? reset($brandMap);

            $baseSlug = $this->slugify($name);
            $slug = mb_substr($baseSlug, 0, 160);
            $dedupeKey = $brandId . '|' . $slug;

            if (isset($existingModels[$dedupeKey]) || isset($metaByKey[$dedupeKey])) {
                continue;
            }

            $ram = $this->cleanNumber($row['ram'] ?? '', 8);
            $rom = $this->cleanNumber($row['memory'] ?? '', 128);
            $is5g = strtolower((string) ($row['has_5G'] ?? '')) === 'true';
            $specs = mb_substr(sprintf('%s%dGB + %dGB', $is5g ? '5G · ' : '', $ram, $rom), 0, 120);
            $series = mb_substr(trim((string) ($row['price_category'] ?? 'Popular')) ?: 'Popular', 0, 100);
            $finish = self::FINISHES[$index % count(self::FINISHES)];
            $imageUrl = $this->pickImageUrl($brandSlug, $index);
            $launchPrice = max(5000, (int) round((float) ($row['price'] ?? 15000)));

            $modelPayloads[] = [$brandId, $slug, $name, $series, $specs, $finish, $imageUrl];
            $metaByKey[$dedupeKey] = [
                'brandSlug' => $brandSlug,
                'ram' => $ram,
                'rom' => $rom,
                'resale' => $this->computeBaseResale($launchPrice, $series),
            ];
        }

        $insertedModels = 0;
        foreach (array_chunk($modelPayloads, self::MODEL_BATCH_SIZE) as $chunk) {
            $insertedModels += $this->batchInsertIgnore(
                'phone_model',
                ['brand_id', 'slug', 'name', 'series', 'specs', 'finish', 'image_url'],
                $chunk,
                ['brand_id', 'slug'],
            );
        }

        // Insert standard variants for newly added CSV models
        $variantRows = [];
        if ($metaByKey !== []) {
            $allModels = $this->connection->fetchAllAssociative('SELECT id, brand_id, slug FROM phone_model');
            foreach ($allModels as $modelRow) {
                $key = $modelRow['brand_id'] . '|' . $modelRow['slug'];
                if (!isset($metaByKey[$key])) {
                    continue;
                }
                $meta = $metaByKey[$key];
                foreach ($this->buildStorageVariants($meta['brandSlug'], $meta['ram'], $meta['rom'], $meta['resale']) as $v) {
                    $variantRows[] = [(int) $modelRow['id'], $v['slug'], $v['label'], $v['resale']];
                }
            }
        }

        $insertedVariants = 0;
        foreach (array_chunk($variantRows, self::VARIANT_BATCH_SIZE) as $chunk) {
            $insertedVariants += $this->batchInsertIgnore(
                'phone_variant',
                ['phone_model_id', 'slug', 'label', 'resale_value'],
                $chunk,
                ['phone_model_id', 'slug'],
            );
        }

        return ['models' => $insertedModels, 'variants' => $insertedVariants];
    }

    /**
     * Multiplies existing base models across regional/edition suffixes and 3 variants each
     * until phone_variant reaches >= $targetVariants.
     *
     * @return array{models: int, variants: int}
     */
    private function generateScaleCatalog(int $targetVariants, SymfonyStyle $io): array
    {
        $currentVariants = (int) $this->connection->fetchOne('SELECT COUNT(*) FROM phone_variant');
        if ($currentVariants >= $targetVariants) {
            $io->note("Already at {$currentVariants} variants (target {$targetVariants} met).");
            return ['models' => 0, 'variants' => 0];
        }

        $baseModels = $this->connection->fetchAllAssociative(
            "SELECT m.id, m.brand_id, b.slug AS brand_slug, m.slug, m.name, m.series, m.specs, m.finish, m.image_url,
                    COALESCE((SELECT MAX(v.resale_value) FROM phone_variant v WHERE v.phone_model_id = m.id), 12000) AS peak_resale
             FROM phone_model m
             INNER JOIN brand b ON b.id = m.brand_id
             WHERE m.slug NOT LIKE '%--%'
             ORDER BY m.id ASC",
        );

        $neededVariants = $targetVariants - $currentVariants;
        $variantsPerModel = 3;
        $modelsNeeded = (int) ceil($neededVariants / $variantsPerModel);

        $io->text(sprintf(
            'Generating ~%s synthetic scale models (%s+ variants) from %d base phones...',
            number_format($modelsNeeded),
            number_format($neededVariants),
            count($baseModels),
        ));

        $modelPayloads = [];
        $editionMetaByKey = [];

        foreach (self::EDITION_SUFFIXES as $edition) {
            foreach ($baseModels as $base) {
                if (count($modelPayloads) >= $modelsNeeded) {
                    break 2;
                }

                $scaleSlug = mb_substr($base['slug'] . '--' . $edition['slug'], 0, 160);
                $scaleName = mb_substr($base['name'] . ' · ' . $edition['label'], 0, 150);
                $key = $base['brand_id'] . '|' . $scaleSlug;

                $modelPayloads[] = [
                    (int) $base['brand_id'],
                    $scaleSlug,
                    $scaleName,
                    $base['series'],
                    $base['specs'],
                    $base['finish'],
                    $base['image_url'],
                ];

                $adjustedResale = max(2000, (int) (round(((int) $base['peak_resale'] * $edition['factor']) / 500) * 500));
                $editionMetaByKey[$key] = [
                    'brandSlug' => $base['brand_slug'],
                    'resale' => $adjustedResale,
                ];
            }
        }

        $insertedModels = 0;
        $insertedVariants = 0;

        foreach (array_chunk($modelPayloads, self::MODEL_BATCH_SIZE) as $chunk) {
            $insertedModels += $this->batchInsertIgnore(
                'phone_model',
                ['brand_id', 'slug', 'name', 'series', 'specs', 'finish', 'image_url'],
                $chunk,
                ['brand_id', 'slug'],
            );
        }

        // Fetch generated scale model IDs in one query and batch-insert 3 variants per model
        $scaleRows = $this->connection->fetchAllAssociative(
            "SELECT id, brand_id, slug FROM phone_model WHERE slug LIKE '%--%' ORDER BY id ASC",
        );

        $variantPayloads = [];
        foreach ($scaleRows as $row) {
            $key = $row['brand_id'] . '|' . $row['slug'];
            if (!isset($editionMetaByKey[$key])) {
                continue;
            }
            $meta = $editionMetaByKey[$key];
            foreach ($this->buildScaleVariants($meta['brandSlug'], $meta['resale']) as $v) {
                $variantPayloads[] = [(int) $row['id'], $v['slug'], $v['label'], $v['resale']];
            }
        }

        foreach (array_chunk($variantPayloads, self::VARIANT_BATCH_SIZE) as $chunk) {
            $insertedVariants += $this->batchInsertIgnore(
                'phone_variant',
                ['phone_model_id', 'slug', 'label', 'resale_value'],
                $chunk,
                ['phone_model_id', 'slug'],
            );
        }

        return ['models' => $insertedModels, 'variants' => $insertedVariants];
    }

    /**
     * Executes a single multi-row PostgreSQL `INSERT ... ON CONFLICT DO NOTHING`.
     *
     * @param string[] $columns
     * @param array<int, array<int, mixed>> $rows
     * @param string[] $conflictColumns
     */
    private function batchInsertIgnore(string $table, array $columns, array $rows, array $conflictColumns): int
    {
        if ($rows === []) {
            return 0;
        }

        $placeholdersPerRow = '(' . implode(', ', array_fill(0, count($columns), '?')) . ')';
        $allPlaceholders = implode(', ', array_fill(0, count($rows), $placeholdersPerRow));
        $params = [];
        foreach ($rows as $row) {
            foreach ($row as $value) {
                $params[] = $value;
            }
        }

        $sql = sprintf(
            'INSERT INTO %s (%s) VALUES %s ON CONFLICT (%s) DO NOTHING',
            $table,
            implode(', ', $columns),
            $allPlaceholders,
            implode(', ', $conflictColumns),
        );

        return (int) $this->connection->executeStatement($sql, $params);
    }

    /** @return array{0: string, 1: string} */
    private function resolveBrandMeta(string $rawBrand, string $modelName): array
    {
        $slug = strtolower(trim($rawBrand));
        if ($slug === 'samaung') {
            $slug = 'samsung';
        } elseif ($slug === 'red') {
            $slug = 'redmagic';
        } elseif ($slug === 'xiaomi' && stripos($modelName, 'redmi') !== false) {
            $slug = 'redmi';
        }

        $slug = preg_replace('/[^a-z0-9+]+/', '-', $slug) ?: 'other';
        $slug = trim($slug, '-');
        if ($slug === '') {
            $slug = 'other';
        }

        $name = self::BRAND_DISPLAY_MAP[$slug] ?? ucwords(str_replace('-', ' ', $slug));

        return [$slug, $name];
    }

    private function pickImageUrl(string $brandSlug, int $index): string
    {
        $pool = self::BRAND_IMAGES[$brandSlug] ?? self::FALLBACK_IMAGES;

        return $pool[$index % count($pool)];
    }

    private function computeBaseResale(int $launchPrice, string $category): int
    {
        $factor = match ($category) {
            'Flagship' => 0.64,
            'Premium' => 0.60,
            'Mid-Range' => 0.56,
            default => 0.52,
        };

        return max(2500, (int) (round(($launchPrice * $factor) / 500) * 500));
    }

    /** @return array<int, array{slug: string, label: string, resale: int}> */
    private function buildStorageVariants(string $brandSlug, int $ram, int $rom, int $baseResale): array
    {
        if ($brandSlug === 'apple') {
            $tiers = $rom >= 1024
                ? [['rom' => 512, 'mult' => 0.90], ['rom' => 1024, 'mult' => 1.00]]
                : [['rom' => max(128, $rom), 'mult' => 1.00], ['rom' => min(1024, max(256, $rom * 2)), 'mult' => 1.12]];

            return array_map(fn($t) => [
                'slug' => $t['rom'] >= 1024 ? '1tb' : $t['rom'] . 'gb',
                'label' => $t['rom'] >= 1024 ? ($t['rom'] / 1024) . ' TB' : $t['rom'] . ' GB',
                'resale' => max(2000, (int) (round(($baseResale * $t['mult']) / 500) * 500)),
            ], $tiers);
        }

        $higherRom = $rom >= 512 ? 1024 : ($rom >= 256 ? 512 : 256);
        $higherRam = min(16, $ram + 4);

        return [
            [
                'slug' => "{$ram}-{$rom}",
                'label' => "{$ram} GB / {$rom} GB",
                'resale' => $baseResale,
            ],
            [
                'slug' => "{$higherRam}-{$higherRom}",
                'label' => "{$higherRam} GB / {$higherRom} GB",
                'resale' => max(2000, (int) (round(($baseResale * 1.10) / 500) * 500)),
            ],
        ];
    }

    /** @return array<int, array{slug: string, label: string, resale: int}> */
    private function buildScaleVariants(string $brandSlug, int $baseResale): array
    {
        if ($brandSlug === 'apple') {
            return [
                ['slug' => '128gb', 'label' => '128 GB', 'resale' => $baseResale],
                ['slug' => '256gb', 'label' => '256 GB', 'resale' => (int) (round(($baseResale * 1.10) / 500) * 500)],
                ['slug' => '512gb', 'label' => '512 GB', 'resale' => (int) (round(($baseResale * 1.22) / 500) * 500)],
            ];
        }

        return [
            ['slug' => '6-128', 'label' => '6 GB / 128 GB', 'resale' => max(2000, (int) (round(($baseResale * 0.90) / 500) * 500))],
            ['slug' => '8-256', 'label' => '8 GB / 256 GB', 'resale' => $baseResale],
            ['slug' => '12-512', 'label' => '12 GB / 512 GB', 'resale' => (int) (round(($baseResale * 1.14) / 500) * 500)],
        ];
    }

    private function cleanNumber(string $raw, int $default): int
    {
        $val = (int) round((float) $raw);

        return $val > 0 ? $val : $default;
    }

    private function slugify(string $text): string
    {
        $slug = strtolower(trim($text));
        $slug = preg_replace('/[^a-z0-9]+/', '-', $slug) ?? '';

        return trim($slug, '-') ?: 'model';
    }
}
