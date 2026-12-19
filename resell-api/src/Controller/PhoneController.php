<?php

namespace App\Controller;

use App\Repository\BrandRepository;
use App\Repository\CategoryRepository;
use App\Repository\PhoneModelRepository;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;

/**
 * Step 4A — Read-only catalog endpoints powering Categories, Step 1 (Brands),
 * Step 2 (Models + Series/Search), and Step 3 (Model Variants).
 */
#[Route('/api')]
final class PhoneController extends AbstractController
{
    /** GET /api/categories — Lists all device categories (active and coming soon). */
    #[Route('/categories', name: 'api_categories_list', methods: ['GET'])]
    public function categories(CategoryRepository $categoryRepository): JsonResponse
    {
        $categories = $categoryRepository->findBy([], ['id' => 'ASC']);

        return $this->json(array_map(fn($category) => [
            'id' => $category->getId(),
            'slug' => $category->getSlug(),
            'name' => $category->getName(),
            'isActive' => $category->isActive(),
        ], $categories));
    }

    /** GET /api/phones/brands — Lists all smartphone brands and their model counts. */
    #[Route('/phones/brands', name: 'api_phones_brands', methods: ['GET'])]
    public function brands(BrandRepository $brandRepository): JsonResponse
    {
        $brands = $brandRepository->findByCategorySlug('phones');

        return $this->json(array_map(fn($brand) => [
            'id' => $brand->getId(),
            'slug' => $brand->getSlug(),
            'name' => $brand->getName(),
            'modelCount' => $brand->getPhoneModels()->count(),
        ], $brands));
    }

    /**
     * GET /api/phones/brands/{brandSlug}/models?series=&q=&cursor=&limit=24
     * Powers Step 2: returns brand metadata, series tabs, cursor-paginated models, and pagination state.
     */
    #[Route('/phones/brands/{brandSlug}/models', name: 'api_phones_brand_models', methods: ['GET'])]
    public function modelsByBrand(
        string $brandSlug,
        Request $request,
        BrandRepository $brandRepository,
        PhoneModelRepository $modelRepository,
    ): JsonResponse {
        $brand = $brandRepository->findOneByCategoryAndSlug('phones', strtolower($brandSlug));
        if (!$brand) {
            return $this->json(['error' => 'Brand not found'], 404);
        }

        $series = $request->query->get('series');
        $query = $request->query->get('q');
        $cursorRaw = $request->query->get('cursor');
        $cursor = is_numeric($cursorRaw) ? (int) $cursorRaw : null;
        $limit = min(100, max(1, (int) $request->query->get('limit', 24)));

        $seriesTabs = $modelRepository->findSeriesTabsByBrand($brand);
        $page = $modelRepository->findPageByBrandWithFilters($brand, $series, $query, $cursor, $limit);

        return $this->json([
            'brand' => [
                'id' => $brand->getId(),
                'slug' => $brand->getSlug(),
                'name' => $brand->getName(),
            ],
            'seriesTabs' => $seriesTabs,
            'models' => array_map(fn($model) => [
                'id' => $model->getId(),
                'slug' => $model->getSlug(),
                'name' => $model->getName(),
                'series' => $model->getSeries(),
                'specs' => $model->getSpecs(),
                'finish' => $model->getFinish(),
                'imageUrl' => $model->getImageUrl(),
            ], $page['items']),
            'pagination' => [
                'limit' => $limit,
                'nextCursor' => $page['nextCursor'],
                'hasMore' => $page['hasMore'],
            ],
        ]);
    }

    /**
     * GET /api/phones/search?q=&limit=20
     * Global typo-tolerant model search across all brands powered by PostgreSQL pg_trgm.
     */
    #[Route('/phones/search', name: 'api_phones_search', methods: ['GET'])]
    public function search(Request $request, PhoneModelRepository $modelRepository): JsonResponse
    {
        $query = trim((string) $request->query->get('q', ''));
        $limit = min(50, max(1, (int) $request->query->get('limit', 20)));

        if (mb_strlen($query) < 2) {
            return $this->json([
                'query' => $query,
                'models' => [],
            ]);
        }

        return $this->json([
            'query' => $query,
            'models' => $modelRepository->searchGlobal($query, $limit),
        ]);
    }

    /**
     * GET /api/phones/brands/{brandSlug}/models/{modelSlug}
     * Powers Step 3: returns the selected model with its storage / RAM-ROM variants.
     */
    #[Route('/phones/brands/{brandSlug}/models/{modelSlug}', name: 'api_phones_model_detail', methods: ['GET'])]
    public function modelDetail(
        string $brandSlug,
        string $modelSlug,
        BrandRepository $brandRepository,
        PhoneModelRepository $modelRepository,
    ): JsonResponse {
        $brand = $brandRepository->findOneByCategoryAndSlug('phones', strtolower($brandSlug));
        if (!$brand) {
            return $this->json(['error' => 'Brand not found'], 404);
        }

        $model = $modelRepository->findOneWithVariants($brand, strtolower($modelSlug));
        if (!$model) {
            return $this->json(['error' => 'Phone model not found'], 404);
        }

        return $this->json([
            'brand' => [
                'id' => $brand->getId(),
                'slug' => $brand->getSlug(),
                'name' => $brand->getName(),
            ],
            'model' => [
                'id' => $model->getId(),
                'slug' => $model->getSlug(),
                'name' => $model->getName(),
                'series' => $model->getSeries(),
                'specs' => $model->getSpecs(),
                'finish' => $model->getFinish(),
                'imageUrl' => $model->getImageUrl(),
            ],
            'variants' => array_map(fn($variant) => [
                'id' => $variant->getId(),
                'slug' => $variant->getSlug(),
                'label' => $variant->getLabel(),
                'resaleValue' => $variant->getResaleValue(),
            ], $model->getVariants()->toArray()),
        ]);
    }

    /** GET /api/phones — Flat summary list (capped to 50) for legacy QuoteEstimator compatibility. */
    #[Route('/phones', name: 'api_phones_list', methods: ['GET'])]
    public function index(PhoneModelRepository $phoneRepository): JsonResponse
    {
        $phones = $phoneRepository->findBy([], ['id' => 'ASC'], 50);

        return $this->json(array_map(function ($phone) {
            $firstVariant = $phone->getVariants()->first();

            return [
                'id' => $phone->getId(),
                'slug' => $phone->getSlug(),
                'brand' => $phone->getBrand()?->getName(),
                'brandSlug' => $phone->getBrand()?->getSlug(),
                'modelName' => $phone->getName(),
                'imageUrl' => $phone->getImageUrl(),
                'basePrice' => $firstVariant ? $firstVariant->getResaleValue() : 0,
            ];
        }, $phones));
    }
}
