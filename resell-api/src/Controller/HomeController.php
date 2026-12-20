<?php

namespace App\Controller;

use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

/**
 * Root status and lightweight container health-check endpoints.
 */
class HomeController
{
    #[Route('/', name: 'app_home', methods: ['GET'])]
    public function index(): Response
    {
        return new Response('Resell API is running');
    }

    /**
     * GET /api/health — Lightweight liveness endpoint for Render/Koyeb/Docker probes.
     * Deliberately avoids hitting PostgreSQL so periodic health checks do not wake idle Neon compute.
     */
    #[Route('/api/health', name: 'api_health', methods: ['GET'])]
    public function health(): JsonResponse
    {
        return new JsonResponse([
            'status' => 'ok',
            'service' => 'resell-api',
        ]);
    }
}
