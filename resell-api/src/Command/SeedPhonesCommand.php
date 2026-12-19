<?php

namespace App\Command;

use App\Entity\Brand;
use App\Entity\Category;
use App\Entity\PhoneModel;
use App\Entity\PhoneVariant;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Output\OutputInterface;
use Symfony\Component\Console\Style\SymfonyStyle;
use Symfony\Component\DependencyInjection\Attribute\Autowire;

/**
 * Step 3 — Idempotent CLI seeder (`php bin/console app:seed-phones`).
 *
 * Preloads existing records in memory and flushes once per level (categories,
 * brands, models, variants) inside a single transaction so remote Neon inserts
 * finish in seconds instead of doing hundreds of round-trip queries.
 */
#[AsCommand(
    name: 'app:seed-phones',
    description: 'Seeds categories, phone brands, models, and variants from src/Data/phones_catalog.json into PostgreSQL.',
)]
class SeedPhonesCommand extends Command
{
    public function __construct(
        private readonly EntityManagerInterface $entityManager,
        #[Autowire('%kernel.project_dir%')]
        private readonly string $projectDir,
    ) {
        parent::__construct();
    }

    protected function execute(InputInterface $input, OutputInterface $output): int
    {
        $io = new SymfonyStyle($input, $output);
        $catalogPath = $this->projectDir . '/src/Data/phones_catalog.json';

        if (!is_file($catalogPath)) {
            $io->error("Catalog file not found at {$catalogPath}");
            return Command::FAILURE;
        }

        $payload = json_decode((string) file_get_contents($catalogPath), true);
        if (!is_array($payload) || empty($payload['categories']) || empty($payload['brands'])) {
            $io->error('Invalid JSON catalog payload.');
            return Command::FAILURE;
        }

        $counts = ['categories' => 0, 'brands' => 0, 'models' => 0, 'variants' => 0];

        $this->entityManager->wrapInTransaction(function () use ($payload, &$counts): void {
            // 1) Upsert Categories (1 preload query + 1 flush)
            $existingCategories = [];
            foreach ($this->entityManager->getRepository(Category::class)->findAll() as $cat) {
                $existingCategories[$cat->getSlug()] = $cat;
            }

            $phonesCategory = null;
            foreach ($payload['categories'] as $catData) {
                $category = $existingCategories[$catData['slug']] ?? new Category();
                $category->setSlug($catData['slug']);
                $category->setName($catData['name']);
                $category->setIsActive((bool) $catData['isActive']);
                $this->entityManager->persist($category);
                $counts['categories']++;

                if ($catData['slug'] === 'phones') {
                    $phonesCategory = $category;
                }
            }

            if (!$phonesCategory) {
                throw new \RuntimeException('Missing "phones" category in catalog.');
            }
            $this->entityManager->flush();

            // 2) Upsert Brands (1 preload query + 1 flush)
            $existingBrands = [];
            foreach ($this->entityManager->getRepository(Brand::class)->findBy(['category' => $phonesCategory]) as $b) {
                $existingBrands[$b->getSlug()] = $b;
            }

            $brandEntities = [];
            foreach ($payload['brands'] as $brandData) {
                $brand = $existingBrands[$brandData['slug']] ?? new Brand();
                $brand->setCategory($phonesCategory);
                $brand->setSlug($brandData['slug']);
                $brand->setName($brandData['name']);
                $this->entityManager->persist($brand);
                $brandEntities[$brandData['slug']] = $brand;
                $counts['brands']++;
            }
            $this->entityManager->flush();

            // 3) Upsert PhoneModels (1 preload query + 1 flush)
            $existingModels = [];
            foreach ($this->entityManager->getRepository(PhoneModel::class)->findAll() as $m) {
                $key = $m->getBrand()?->getSlug() . '|' . $m->getSlug();
                $existingModels[$key] = $m;
            }

            $modelEntities = [];
            foreach ($payload['brands'] as $brandData) {
                $brand = $brandEntities[$brandData['slug']];
                foreach ($brandData['models'] ?? [] as $modelData) {
                    $key = $brandData['slug'] . '|' . $modelData['id'];
                    $model = $existingModels[$key] ?? new PhoneModel();
                    $model->setBrand($brand);
                    $model->setSlug($modelData['id']);
                    $model->setName($modelData['name']);
                    $model->setSeries($modelData['series']);
                    $model->setSpecs($modelData['specs']);
                    $model->setFinish($modelData['variant']);
                    $model->setImageUrl($modelData['imageUrl'] ?? null);
                    $this->entityManager->persist($model);
                    $modelEntities[$key] = $model;
                    $counts['models']++;
                }
            }
            $this->entityManager->flush();

            // 4) Upsert PhoneVariants (1 preload query + 1 flush)
            $existingVariants = [];
            foreach ($this->entityManager->getRepository(PhoneVariant::class)->findAll() as $v) {
                $m = $v->getPhoneModel();
                $key = $m?->getBrand()?->getSlug() . '|' . $m?->getSlug() . '|' . $v->getSlug();
                $existingVariants[$key] = $v;
            }

            foreach ($payload['brands'] as $brandData) {
                foreach ($brandData['models'] ?? [] as $modelData) {
                    $modelKey = $brandData['slug'] . '|' . $modelData['id'];
                    $model = $modelEntities[$modelKey];
                    foreach ($modelData['variants'] ?? [] as $variantData) {
                        $variantKey = $modelKey . '|' . $variantData['id'];
                        $variant = $existingVariants[$variantKey] ?? new PhoneVariant();
                        $variant->setPhoneModel($model);
                        $variant->setSlug($variantData['id']);
                        $variant->setLabel($variantData['label']);
                        $variant->setResaleValue((int) $variantData['resaleValue']);
                        $this->entityManager->persist($variant);
                        $counts['variants']++;
                    }
                }
            }
            $this->entityManager->flush();
        });

        $io->success(sprintf(
            'Seeded %d categories, %d brands, %d phone models, and %d variants.',
            $counts['categories'],
            $counts['brands'],
            $counts['models'],
            $counts['variants'],
        ));

        return Command::SUCCESS;
    }
}
