<?php

namespace App\Controller;

use App\Entity\User;
use App\Repository\UserRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;

/**
 * Step 4B — Passwordless mobile-number login/signup endpoint powering AuthModal.
 * Finds an existing User by countryCode + phoneNumber or creates a new one.
 */
#[Route('/api/auth')]
final class AuthController extends AbstractController
{
    private const COUNTRY_DIGIT_RULES = [
        '+91' => '/^[6-9]\d{9}$/',
        '+1' => '/^\d{10}$/',
        '+44' => '/^\d{10}$/',
        '+971' => '/^\d{9}$/',
    ];

    /** POST /api/auth/phone-login — Validates and authenticates a mobile number. */
    #[Route('/phone-login', name: 'api_auth_phone_login', methods: ['POST'])]
    public function phoneLogin(
        Request $request,
        UserRepository $userRepository,
        EntityManagerInterface $entityManager,
    ): JsonResponse {
        $payload = json_decode($request->getContent(), true);
        if (!is_array($payload)) {
            return $this->json(['error' => 'Invalid JSON payload'], 400);
        }

        $countryCode = trim((string) ($payload['countryCode'] ?? '+91'));
        $phoneNumber = preg_replace('/\D+/', '', (string) ($payload['phoneNumber'] ?? '')) ?? '';

        $pattern = self::COUNTRY_DIGIT_RULES[$countryCode] ?? null;
        if ($pattern === null) {
            return $this->json(['error' => 'Unsupported country code'], 400);
        }

        if (!preg_match($pattern, $phoneNumber)) {
            return $this->json(['error' => 'Please provide a valid mobile number'], 422);
        }

        $user = $userRepository->findOneByPhone($countryCode, $phoneNumber);
        $isNewUser = false;

        if (!$user) {
            $user = new User();
            $user->setCountryCode($countryCode);
            $user->setPhoneNumber($phoneNumber);
            $entityManager->persist($user);
            $entityManager->flush();
            $isNewUser = true;
        }

        return $this->json([
            'id' => $user->getId(),
            'countryCode' => $user->getCountryCode(),
            'phoneNumber' => $user->getPhoneNumber(),
            'fullPhone' => $user->getUserIdentifier(),
            'isNewUser' => $isNewUser,
        ], $isNewUser ? 201 : 200);
    }
}
