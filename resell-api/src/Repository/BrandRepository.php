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
     * Returns all brands under a category slug together with their base model count
     * in a single SQL GROUP BY query (avoids 36+ lazy-load queries in PhoneController).
     *
     * @return array<int, array{id: int, slug: string, name: string, modelCount: int}>
     */
    public function findSummariesByCategorySlug(string $categorySlug): array
    {
        $rows = $this->getEntityManager()->getConnection()->fetchAllAssociative(
            "SELECT b.id, b.slug, b.name,
                    COUNT(CASE WHEN m.slug NOT LIKE '%--%' THEN 1 END) AS \"modelCount\"
             FROM brand b
             INNER JOIN category c ON c.id = b.category_id
             LEFT JOIN phone_model m ON m.brand_id = b.id
             WHERE c.slug = :categorySlug
             GROUP BY b.id, b.slug, b.name
             ORDER BY b.id ASC",
            ['categorySlug' => $categorySlug],
        );

        return array_map(fn($row) => [
            'id' => (int) $row['id'],
            'slug' => (string) $row['slug'],
            'name' => (string) $row['name'],
            'modelCount' => (int) $row['modelCount'],
        ], $rows);
    }

    /**
     * Returns all brands under a category slug.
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
