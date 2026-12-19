<?php

namespace App\Repository;

use App\Entity\QuoteRequest;
use App\Entity\User;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * Step 2F — Queries for saved valuation quotes (powers "My Quotes").
 *
 * @extends ServiceEntityRepository<QuoteRequest>
 */
class QuoteRequestRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, QuoteRequest::class);
    }

    /**
     * Loads a user's recent quotes together with variant, model, and brand
     * using eager JOINs so the "My Quotes" response doesn't trigger N+1 queries.
     *
     * @return QuoteRequest[]
     */
    public function findRecentForUser(User $user, int $limit = 20): array
    {
        return $this->createQueryBuilder('q')
            ->innerJoin('q.phoneVariant', 'v')
            ->addSelect('v')
            ->innerJoin('v.phoneModel', 'm')
            ->addSelect('m')
            ->innerJoin('m.brand', 'b')
            ->addSelect('b')
            ->andWhere('q.user = :user')
            ->setParameter('user', $user)
            ->orderBy('q.createdAt', 'DESC')
            ->setMaxResults($limit)
            ->getQuery()
            ->getResult();
    }
}
