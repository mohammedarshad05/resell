<?php

namespace App\Controller;

use App\Entity\QuoteRequest;
use App\Entity\User;
use App\Repository\BrandRepository;
use App\Repository\PhoneModelRepository;
use App\Repository\PhoneVariantRepository;
use App\Repository\QuoteRequestRepository;
use App\Repository\UserRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;

/**
 * Step 4C — Server-side valuation calculation and quote history endpoints.
 * Mirrors the Step 4 frontend condition multipliers so pricing logic lives securely on the server.
 */
#[Route('/api/quotes')]
final class QuoteController extends AbstractController
{
    private const SCREEN_MULTIPLIERS = [
        'perfect' => 1.0,
        'minor-scratches' => 0.90,
        'cracked' => 0.68,
        'heavily-damaged' => 0.45,
    ];

    private const BATTERY_MULTIPLIERS = [
        'above-85' => 1.0,
        '70-85' => 0.93,
        '50-70' => 0.85,
        'below-50' => 0.75,
    ];

    /** GET /api/quotes?phone=&countryCode=+91 — Returns saved quotes for "My Quotes". */
    #[Route('', name: 'api_quotes_list', methods: ['GET'])]
    public function list(
        Request $request,
        UserRepository $userRepository,
        QuoteRequestRepository $quoteRepository,
    ): JsonResponse {
        $countryCode = trim((string) $request->query->get('countryCode', '+91'));
        $phoneNumber = preg_replace('/\D+/', '', (string) $request->query->get('phone', '')) ?? '';

        if ($phoneNumber === '') {
            return $this->json(['error' => 'phone query parameter is required'], 400);
        }

        $user = $userRepository->findOneByPhone($countryCode, $phoneNumber);
        if (!$user) {
            return $this->json([]);
        }

        $quotes = $quoteRepository->findRecentForUser($user);

        return $this->json(array_map(function (QuoteRequest $quote) {
            $variant = $quote->getPhoneVariant();
            $model = $variant?->getPhoneModel();
            $brand = $model?->getBrand();

            return [
                'id' => $quote->getId(),
                'brand' => $brand?->getName(),
                'brandSlug' => $brand?->getSlug(),
                'model' => $model?->getName(),
                'modelSlug' => $model?->getSlug(),
                'imageUrl' => $model?->getImageUrl(),
                'variant' => $variant?->getLabel(),
                'variantSlug' => $variant?->getSlug(),
                'baseResaleValue' => $variant?->getResaleValue(),
                'screenCondition' => $quote->getScreenCondition(),
                'batteryHealth' => $quote->getBatteryHealth(),
                'hasBoxAndCharger' => $quote->hasBoxAndCharger(),
                'hasBill' => $quote->hasBill(),
                'estimatedPrice' => $quote->getEstimatedPrice(),
                'createdAt' => $quote->getCreatedAt()->format(\DateTimeInterface::ATOM),
            ];
        }, $quotes));
    }

    /**
     * POST /api/quotes — Calculates the exact resale price from the variant's peak value
     * and the 4 Step-4 condition answers, saves the QuoteRequest, and returns the breakdown.
     */
    #[Route('', name: 'api_quotes_create', methods: ['POST'])]
    public function create(
        Request $request,
        PhoneVariantRepository $variantRepository,
        BrandRepository $brandRepository,
        PhoneModelRepository $modelRepository,
        UserRepository $userRepository,
        EntityManagerInterface $entityManager,
    ): JsonResponse {
        $payload = json_decode($request->getContent(), true);
        if (!is_array($payload)) {
            return $this->json(['error' => 'Invalid JSON payload'], 400);
        }

        $countryCode = trim((string) ($payload['countryCode'] ?? '+91'));
        $phoneNumber = preg_replace('/\D+/', '', (string) ($payload['phoneNumber'] ?? '')) ?? '';
        if ($phoneNumber === '') {
            return $this->json(['error' => 'phoneNumber is required'], 400);
        }

        $screenCondition = (string) ($payload['screenCondition'] ?? '');
        $batteryHealth = (string) ($payload['batteryHealth'] ?? '');
        if (
            !isset(self::SCREEN_MULTIPLIERS[$screenCondition]) ||
            !isset(self::BATTERY_MULTIPLIERS[$batteryHealth])
        ) {
            return $this->json(['error' => 'Invalid screenCondition or batteryHealth value'], 422);
        }

        // Accepts either phoneVariantId directly or (brandSlug + modelSlug + variantSlug)
        $variant = null;
        if (!empty($payload['phoneVariantId'])) {
            $variant = $variantRepository->find((int) $payload['phoneVariantId']);
        } elseif (!empty($payload['brandSlug']) && !empty($payload['modelSlug']) && !empty($payload['variantSlug'])) {
            $brand = $brandRepository->findOneByCategoryAndSlug('phones', strtolower((string) $payload['brandSlug']));
            $model = $brand ? $modelRepository->findOneWithVariants($brand, strtolower((string) $payload['modelSlug'])) : null;
            if ($model) {
                $targetSlug = strtolower((string) $payload['variantSlug']);
                foreach ($model->getVariants() as $candidate) {
                    if ($candidate->getSlug() === $targetSlug) {
                        $variant = $candidate;
                        break;
                    }
                }
            }
        }

        if (!$variant) {
            return $this->json(['error' => 'Phone variant not found'], 404);
        }

        $hasBoxAndCharger = (bool) ($payload['hasBoxAndCharger'] ?? false);
        $hasBill = (bool) ($payload['hasBill'] ?? false);

        $price =
            $variant->getResaleValue() *
            self::SCREEN_MULTIPLIERS[$screenCondition] *
            self::BATTERY_MULTIPLIERS[$batteryHealth];

        if (!$hasBoxAndCharger) {
            $price *= 0.94;
        }
        if (!$hasBill) {
            $price *= 0.95;
        }

        $estimatedPrice = max(1000, (int) (round($price / 50) * 50));

        $user = $userRepository->findOneByPhone($countryCode, $phoneNumber);
        if (!$user) {
            $user = new User();
            $user->setCountryCode($countryCode);
            $user->setPhoneNumber($phoneNumber);
            $entityManager->persist($user);
        }

        $quote = new QuoteRequest();
        $quote->setUser($user);
        $quote->setPhoneVariant($variant);
        $quote->setScreenCondition($screenCondition);
        $quote->setBatteryHealth($batteryHealth);
        $quote->setHasBoxAndCharger($hasBoxAndCharger);
        $quote->setHasBill($hasBill);
        $quote->setEstimatedPrice($estimatedPrice);

        $entityManager->persist($quote);
        $entityManager->flush();

        $model = $variant->getPhoneModel();
        $brand = $model?->getBrand();

        return $this->json([
            'id' => $quote->getId(),
            'brand' => $brand?->getName(),
            'model' => $model?->getName(),
            'imageUrl' => $model?->getImageUrl(),
            'variant' => $variant->getLabel(),
            'baseResaleValue' => $variant->getResaleValue(),
            'screenCondition' => $screenCondition,
            'batteryHealth' => $batteryHealth,
            'hasBoxAndCharger' => $hasBoxAndCharger,
            'hasBill' => $hasBill,
            'estimatedPrice' => $estimatedPrice,
            'createdAt' => $quote->getCreatedAt()->format(\DateTimeInterface::ATOM),
        ], 201);
    }
}
