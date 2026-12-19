<?php

namespace App\Repository;

use App\Entity\Brand;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * Step 2B — Queries for brands belonging to a category (e.g. "phones").
 *
 * @extends ServiceEntityRepository<Brand>
 */
class BrandRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, Brand::class);
    }

    /**
     * Returns all brands under a category slug (used by GET /api/phones/brands).
     *
     * @return Brand[]
     */
    public function findByCategorySlug(string $categorySlug): array
    {
        return $this->createQueryBuilder('b')
            ->innerJoin('b.category', 'c')
            ->andWhere('c.slug = :categorySlug')
            ->setParameter('categorySlug', $categorySlug)
            ->orderBy('b.id', 'ASC')
            ->getQuery()
            ->getResult();
    }

    /**
     * Looks up one brand by category + brand slug (e.g. "phones" + "apple").
     */
    public function findOneByCategoryAndSlug(string $categorySlug, string $brandSlug): ?Brand
    {
        return $this->createQueryBuilder('b')
            ->innerJoin('b.category', 'c')
            ->andWhere('c.slug = :categorySlug')
            ->andWhere('b.slug = :brandSlug')
            ->setParameter('categorySlug', $categorySlug)
            ->setParameter('brandSlug', $brandSlug)
            ->getQuery()
            ->getOneOrNullResult();
    }
}
