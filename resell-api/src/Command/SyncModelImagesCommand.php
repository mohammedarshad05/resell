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
 * Step 5B — Matches each PhoneModel to its exact studio product image URL.
 *
 * Probing strategy (never assigns a wrong phone's photo to an unmatched model):
 * 1. Exact DummyJSON model title matches (when brand & model name genuinely match).
 * 2. Concurrent `curl_multi` HTTP HEAD verification against GSMArena studio `bigpic`
 *    URLs (`https://fdn2.gsmarena.com/vv/bigpic/<candidate>.jpg`) using brand/model slug variations.
 * 3. Any model without a verified HTTP 200 image is set to `NULL` so `resell-ui` renders
 *    its clean `<PhoneModelPlaceholder />` instead of showing a mismatched photo.
 * 4. Propagates each base model's `image_url` to all its `--` scaled child rows and saves
 *    the verified mapping to `src/Data/verified_model_images.json`.
 */
#[AsCommand(
    name: 'app:sync-model-images',
    description: 'Verifies and assigns model-exact imageUrl values to phone_model rows (setting unmatched rows to NULL).',
)]
class SyncModelImagesCommand extends Command
{
    private const GSMARENA_CDN = 'https://fdn2.gsmarena.com/vv/bigpic/';

    /** Verified DummyJSON URLs keyed by normalized "brand|slug". */
    private const EXACT_DUMMYJSON_IMAGES = [
        'apple|iphone-13-pro' => 'https://cdn.dummyjson.com/product-images/smartphones/iphone-13-pro/thumbnail.webp',
        'apple|iphone-x' => 'https://cdn.dummyjson.com/product-images/smartphones/iphone-x/thumbnail.webp',
        'apple|iphone-6' => 'https://cdn.dummyjson.com/product-images/smartphones/iphone-6/thumbnail.webp',
        'apple|iphone-5s' => 'https://cdn.dummyjson.com/product-images/smartphones/iphone-5s/thumbnail.webp',
        'samsung|galaxy-s10' => 'https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s10/thumbnail.webp',
        'samsung|galaxy-s8' => 'https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s8/thumbnail.webp',
        'samsung|galaxy-s7' => 'https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s7/thumbnail.webp',
        'oppo|oppo-a57' => 'https://cdn.dummyjson.com/product-images/smartphones/oppo-a57/thumbnail.webp',
        'oppo|oppo-f19-pro-plus' => 'https://cdn.dummyjson.com/product-images/smartphones/oppo-f19-pro-plus/thumbnail.webp',
        'oppo|oppo-k1' => 'https://cdn.dummyjson.com/product-images/smartphones/oppo-k1/thumbnail.webp',
        'realme|realme-c35' => 'https://cdn.dummyjson.com/product-images/smartphones/realme-c35/thumbnail.webp',
        'realme|realme-x' => 'https://cdn.dummyjson.com/product-images/smartphones/realme-x/thumbnail.webp',
        'realme|realme-xt' => 'https://cdn.dummyjson.com/product-images/smartphones/realme-xt/thumbnail.webp',
        'vivo|vivo-s1' => 'https://cdn.dummyjson.com/product-images/smartphones/vivo-s1/thumbnail.webp',
        'vivo|vivo-v9' => 'https://cdn.dummyjson.com/product-images/smartphones/vivo-v9/thumbnail.webp',
        'vivo|vivo-x21' => 'https://cdn.dummyjson.com/product-images/smartphones/vivo-x21/thumbnail.webp',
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
        $this
            ->addOption(
                'offline',
                null,
                InputOption::VALUE_NONE,
                'Apply cached src/Data/verified_model_images.json without probing the network.',
            )
            ->addOption(
                'fresh',
                null,
                InputOption::VALUE_NONE,
                'Ignore cached matches in verified_model_images.json and re-probe all models.',
            );
    }

    protected function execute(InputInterface $input, OutputInterface $output): int
    {
        $io = new SymfonyStyle($input, $output);
        $startTime = microtime(true);
        $cachePath = $this->projectDir . '/src/Data/verified_model_images.json';
        $offline = (bool) $input->getOption('offline');
        $fresh = (bool) $input->getOption('fresh');

        $baseModels = $this->connection->fetchAllAssociative(
            "SELECT m.id, m.brand_id, b.slug AS brand_slug, m.slug, m.name
             FROM phone_model m
             INNER JOIN brand b ON b.id = m.brand_id
             WHERE m.slug NOT LIKE '%--%'
             ORDER BY m.id ASC",
        );

        if ($baseModels === []) {
            $io->warning('No base phone_model rows found.');
            return Command::SUCCESS;
        }

        /** @var array<string, string|null> $cached */
        $cached = is_file($cachePath) && !$fresh
            ? (json_decode((string) file_get_contents($cachePath), true) ?: [])
            : [];

        $resolvedByKey = [];
        $toProbe = [];

        foreach ($baseModels as $row) {
            $key = $row['brand_slug'] . '|' . $row['slug'];
            if (isset(self::EXACT_DUMMYJSON_IMAGES[$key])) {
                $resolvedByKey[$key] = self::EXACT_DUMMYJSON_IMAGES[$key];
                continue;
            }
            if (!$fresh && !empty($cached[$key])) {
                $resolvedByKey[$key] = $cached[$key];
                continue;
            }
            if ($offline && array_key_exists($key, $cached)) {
                $resolvedByKey[$key] = $cached[$key];
                continue;
            }

            $candidates = $this->buildCandidateUrls((string) $row['brand_slug'], (string) $row['name']);
            if ($candidates === []) {
                $resolvedByKey[$key] = null;
            } else {
                $toProbe[$key] = $candidates;
            }
        }

        if (!$offline && $toProbe !== []) {
            // Release idle Neon SSL socket during multi-minute HTTP probing; DBAL reconnects for writes below
            $this->connection->close();
            $io->section(sprintf('Verifying exact model image URLs for %d base models...', count($toProbe)));
            $probed = $this->probeFirstValidPerModel($toProbe, $io);
            foreach ($probed as $key => $url) {
                $resolvedByKey[$key] = $url;
            }

            // Persist verified map so GenerateScaleDataCommand can reuse it offline
            ksort($resolvedByKey);
            file_put_contents(
                $cachePath,
                json_encode($resolvedByKey, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES) . PHP_EOL,
            );
        }

        $matchedCount = count(array_filter($resolvedByKey, fn($v) => $v !== null));
        $unmatchedCount = count($resolvedByKey) - $matchedCount;

        // Batch update all base models + propagate to scaled `--` children in Neon
        $this->connection->transactional(function () use ($baseModels, $resolvedByKey): void {
            $valueClauses = [];
            $params = [];

            foreach ($baseModels as $row) {
                $key = $row['brand_slug'] . '|' . $row['slug'];
                $url = $resolvedByKey[$key] ?? null;
                $valueClauses[] = '(?::int, ?::int, ?::text, ?::text)';
                $params[] = (int) $row['id'];
                $params[] = (int) $row['brand_id'];
                $params[] = (string) $row['slug'];
                $params[] = $url;
            }

            // 1) Update every base model in chunks of 500
            foreach (array_chunk($valueClauses, 500) as $idx => $chunk) {
                $chunkParams = array_slice($params, $idx * 500 * 4, count($chunk) * 4);
                $sql = sprintf(
                    'UPDATE phone_model AS m SET image_url = v.url FROM (VALUES %s) AS v(id, brand_id, base_slug, url) WHERE m.id = v.id',
                    implode(', ', $chunk),
                );
                $this->connection->executeStatement($sql, $chunkParams);
            }

            // 2) Propagate base model image_url (including NULL) to all scaled `--` editions
            $this->connection->executeStatement(
                "UPDATE phone_model AS child
                 SET image_url = parent.image_url
                 FROM phone_model AS parent
                 WHERE child.brand_id = parent.brand_id
                   AND child.slug LIKE '%--%'
                   AND parent.slug = split_part(child.slug, '--', 1)",
            );
        });

        $elapsed = round(microtime(true) - $startTime, 2);
        $io->success(sprintf(
            'Synced in %ss! Exact image matches: %d | Set to NULL (SVG placeholder): %d | Total base models: %d.',
            $elapsed,
            $matchedCount,
            $unmatchedCount,
            count($baseModels),
        ));

        return Command::SUCCESS;
    }

    /**
     * Builds ordered GSMArena `bigpic` URL candidates from brand + cleaned model name.
     *
     * @return string[]
     */
    private function buildCandidateUrls(string $brandSlug, string $modelName): array
    {
        if ($brandSlug === 'other') {
            return $this->buildOtherBrandCandidates($modelName);
        }

        // Strip trailing storage/RAM parentheses e.g. "(8GB RAM + 256GB)" or "(256GB)"
        $cleanName = preg_replace('/\s*\([^)]*\)\s*/', ' ', $modelName) ?? $modelName;
        $cleanName = trim(preg_replace('/\s+/', ' ', $cleanName) ?? '');

        // Normalize special tokens before slugifying
        $cleanName = str_ireplace(['+', 'SE (3rd Gen)'], [' plus ', 'se 2022'], $cleanName);
        if (stripos($modelName, '3rd Gen') !== false) {
            $cleanName = 'iPhone SE 2022';
        }

        $modelSlug = $this->slugify($cleanName);
        $noEditionSlug = preg_replace('/-(special-edition|global|india)$/', '', $modelSlug) ?? $modelSlug;

        $prefixes = match ($brandSlug) {
            'apple' => ['apple-'],
            'samsung' => ['samsung-'],
            'oneplus' => ['oneplus-'],
            'google' => ['google-'],
            'xiaomi' => ['xiaomi-'],
            'redmi' => ['xiaomi-', ''],
            'poco' => ['xiaomi-', ''],
            'iqoo' => ['vivo-', ''],
            'cmf' => ['nothing-', ''],
            'redmagic' => ['zte-nubia-red-magic-', 'zte-', ''],
            'nubia' => ['zte-nubia-', ''],
            'asus' => ['asus-'],
            default => [$brandSlug . '-'],
        };

        $candidates = [];
        foreach ($prefixes as $prefix) {
            $base = str_starts_with($modelSlug, $prefix) || $prefix === ''
                ? $modelSlug
                : $prefix . $modelSlug;

            $variants = [$base];
            if ($noEditionSlug !== $modelSlug) {
                $noEd = str_starts_with($noEditionSlug, $prefix) || $prefix === ''
                    ? $noEditionSlug
                    : $prefix . $noEditionSlug;
                $variants[] = $noEd;
            }
            if (str_ends_with($base, '-5g')) {
                $variants[] = substr($base, 0, -3);
            } else {
                $variants[] = $base . '-5g';
            }
            if ($brandSlug === 'motorola' && !str_contains($base, 'motorola-moto-') && str_contains($base, 'motorola-g')) {
                $variants[] = str_replace('motorola-g', 'motorola-moto-g', $base);
            }

            foreach (array_unique($variants) as $slug) {
                $candidates[] = self::GSMARENA_CDN . $slug . '.jpg';
            }
        }

        return array_values(array_unique($candidates));
    }

    /** @return string[] */
    private function buildOtherBrandCandidates(string $modelName): array
    {
        $slug = $this->slugify(str_replace('+', ' plus ', $modelName));
        $candidates = [];
        if (str_starts_with($slug, 'iqoo-')) {
            $candidates[] = self::GSMARENA_CDN . 'vivo-' . $slug . '.jpg';
            $candidates[] = self::GSMARENA_CDN . 'vivo-' . $slug . '-5g.jpg';
        } elseif (str_starts_with($slug, 'poco-')) {
            $candidates[] = self::GSMARENA_CDN . 'xiaomi-' . $slug . '.jpg';
            $candidates[] = self::GSMARENA_CDN . 'xiaomi-' . $slug . '-5g.jpg';
        } elseif (str_starts_with($slug, 'rog-')) {
            $candidates[] = self::GSMARENA_CDN . 'asus-' . $slug . '.jpg';
        } elseif (str_starts_with($slug, 'sony-')) {
            $candidates[] = self::GSMARENA_CDN . $slug . '.jpg';
            $candidates[] = self::GSMARENA_CDN . $slug . '-5g.jpg';
        }
        return $candidates;
    }

    /**
     * Probes candidate URLs in tiers using deduplicated URL checks and polite concurrency
     * so CDN rate-limiting does not drop valid 200 matches.
     *
     * @param array<string, string[]> $toProbe
     * @return array<string, string|null>
     */
    private function probeFirstValidPerModel(array $toProbe, SymfonyStyle $io): array
    {
        $resolved = array_fill_keys(array_keys($toProbe), null);
        $urlCache = [];
        $maxDepth = max(array_map('count', $toProbe));

        for ($round = 0; $round < $maxDepth; $round++) {
            $urlToKeys = [];
            foreach ($toProbe as $key => $urls) {
                if ($resolved[$key] !== null || !isset($urls[$round])) {
                    continue;
                }
                $url = $urls[$round];
                if (isset($urlCache[$url])) {
                    if ($urlCache[$url] === true) {
                        $resolved[$key] = $url;
                    }
                    continue;
                }
                $urlToKeys[$url][] = $key;
            }
            if ($urlToKeys === []) {
                continue;
            }

            $uniqueUrls = array_keys($urlToKeys);
            $io->text(sprintf(
                'Round %d/%d: probing %d unique URLs...',
                $round + 1,
                $maxDepth,
                count($uniqueUrls),
            ));

            $results = $this->headCheckUrls($uniqueUrls);
            foreach ($results as $url => $isOk) {
                $urlCache[$url] = $isOk;
                if ($isOk) {
                    foreach ($urlToKeys[$url] as $key) {
                        $resolved[$key] = $url;
                    }
                }
            }
        }

        return $resolved;
    }

    /**
     * @param string[] $urls
     * @return array<string, bool>
     */
    private function headCheckUrls(array $urls): array
    {
        $results = [];
        foreach (array_chunk($urls, 8) as $chunk) {
            $mh = curl_multi_init();
            $handles = [];

            foreach ($chunk as $url) {
                $ch = curl_init($url);
                curl_setopt_array($ch, [
                    CURLOPT_NOBODY => true,
                    CURLOPT_RETURNTRANSFER => true,
                    CURLOPT_FOLLOWLOCATION => true,
                    CURLOPT_TIMEOUT => 8,
                    CURLOPT_CONNECTTIMEOUT => 5,
                    CURLOPT_USERAGENT => 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
                ]);
                curl_multi_add_handle($mh, $ch);
                $handles[$url] = $ch;
            }

            do {
                $status = curl_multi_exec($mh, $active);
                if ($active) {
                    curl_multi_select($mh, 0.25);
                }
            } while ($active && $status === CURLM_OK);

            foreach ($handles as $url => $ch) {
                $code = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
                $contentType = (string) curl_getinfo($ch, CURLINFO_CONTENT_TYPE);
                $results[$url] = ($code === 200 && str_starts_with(strtolower($contentType), 'image/'));
                curl_multi_remove_handle($mh, $ch);
            }

            curl_multi_close($mh);
            usleep(80_000);
        }

        return $results;
    }

    private function slugify(string $text): string
    {
        $slug = strtolower(trim($text));
        $slug = preg_replace('/[^a-z0-9]+/', '-', $slug) ?? '';

        return trim($slug, '-');
    }
}
