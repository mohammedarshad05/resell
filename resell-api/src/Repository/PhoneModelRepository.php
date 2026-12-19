<?php

namespace App\Repository;

use App\Entity\Brand;
use App\Entity\PhoneModel;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * Step 2C — Queries for smartphone models, including series tabs, search, and variant eager-loading.
 *
 * @extends ServiceEntityRepository<PhoneModel>
 */
class PhoneModelRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, PhoneModel::class);
    }

    /**
     * Returns distinct series tab names for a brand via a lightweight DISTINCT query
     * (uses `idx_model_brand_series` without hydrating thousands of PhoneModel objects).
     *
     * @return string[]
     */
    public function findSeriesTabsByBrand(Brand $brand): array
    {
        $rows = $this->createQueryBuilder('m')
            ->select('DISTINCT m.series')
            ->andWhere('m.brand = :brand')
            ->setParameter('brand', $brand)
            ->orderBy('m.series', 'ASC')
            ->getQuery()
            ->getSingleColumnResult();

        return array_values(array_filter(array_map('strval', $rows), fn($s) => $s !== ''));
    }

    /**
     * Cursor-paginated brand model lookup (`WHERE m.id > :cursor ORDER BY m.id ASC LIMIT limit+1`).
     * Avoids slow SQL `OFFSET` scans at 30k+ rows and detects `hasMore` without an extra `COUNT(*)`.
     *
     * @return array{items: PhoneModel[], nextCursor: ?int, hasMore: bool}
     */
    public function findPageByBrandWithFilters(
        Brand $brand,
        ?string $series = null,
        ?string $query = null,
        ?int $cursor = null,
        int $limit = 24,
    ): array {
        $qb = $this->createQueryBuilder('m')
            ->andWhere('m.brand = :brand')
            ->setParameter('brand', $brand)
            ->orderBy('m.id', 'ASC')
            ->setMaxResults($limit + 1);

        if ($cursor !== null && $cursor > 0) {
            $qb->andWhere('m.id > :cursor')
                ->setParameter('cursor', $cursor);
        }

        if ($series !== null && $series !== '' && $series !== 'All models') {
            $qb->andWhere('m.series = :series')
                ->setParameter('series', $series);
        }

        if ($query !== null && $query !== '') {
            $qb->andWhere('LOWER(m.name) LIKE :q OR LOWER(m.specs) LIKE :q')
                ->setParameter('q', '%' . mb_strtolower($query) . '%');
        }

        /** @var PhoneModel[] $rows */
        $rows = $qb->getQuery()->getResult();
        $hasMore = count($rows) > $limit;
        $items = $hasMore ? array_slice($rows, 0, $limit) : $rows;
        $lastItem = $items !== [] ? $items[count($items) - 1] : null;

        return [
            'items' => $items,
            'nextCursor' => $hasMore && $lastItem ? $lastItem->getId() : null,
            'hasMore' => $hasMore,
        ];
    }

    /**
     * Global typo-tolerant search across all 33k+ models backed by PostgreSQL `pg_trgm` GIN index.
     *
     * @return array<int, array<string, mixed>>
     */
    public function searchGlobal(string $query, int $limit = 20): array
    {
        $clean = trim($query);
        if ($clean === '') {
            return [];
        }

        $conn = $this->getEntityManager()->getConnection();
        $sql = "
            SELECT
                m.id,
                m.slug,
                m.name,
                m.series,
                m.specs,
                m.finish,
                m.image_url AS \"imageUrl\",
                b.slug AS \"brandSlug\",
                b.name AS \"brandName\"
            FROM phone_model m
            INNER JOIN brand b ON b.id = m.brand_id
            WHERE m.name ILIKE :likePattern OR m.name % :rawQuery
            ORDER BY (m.name ILIKE :likePattern) DESC, similarity(m.name, :rawQuery) DESC, m.id ASC
            LIMIT :maxLimit
        ";

        $stmt = $conn->prepare($sql);
        $stmt->bindValue('likePattern', '%' . $clean . '%');
        $stmt->bindValue('rawQuery', $clean);
        $stmt->bindValue('maxLimit', $limit, \Doctrine\DBAL\ParameterType::INTEGER);

        return $stmt->executeQuery()->fetchAllAssociative();
    }

    /**
     * Filters models for a brand using optional series tab and search text (`?series=&q=`).
     * Parameterized queries protect against SQL injection.
     *
     * @return PhoneModel[]
     */
    public function findByBrandWithFilters(Brand $brand, ?string $series = null, ?string $query = null): array
    {
        $qb = $this->createQueryBuilder('m')
            ->andWhere('m.brand = :brand')
            ->setParameter('brand', $brand)
            ->orderBy('m.id', 'ASC');

        if ($series !== null && $series !== '' && $series !== 'All models') {
            $qb->andWhere('m.series = :series')
                ->setParameter('series', $series);
        }

        if ($query !== null && $query !== '') {
            $qb->andWhere('LOWER(m.name) LIKE :q OR LOWER(m.specs) LIKE :q')
                ->setParameter('q', '%' . mb_strtolower($query) . '%');
        }

        return $qb->getQuery()->getResult();
    }

    /**
     * Fetches one model together with all its variants in a single SQL JOIN
     * (prevents N+1 extra queries when loading Step 3).
     */
    public function findOneWithVariants(Brand $brand, string $modelSlug): ?PhoneModel
    {
        return $this->createQueryBuilder('m')
            ->leftJoin('m.variants', 'v')
            ->addSelect('v')
            ->andWhere('m.brand = :brand')
            ->andWhere('m.slug = :slug')
            ->setParameter('brand', $brand)
            ->setParameter('slug', $modelSlug)
            ->orderBy('v.id', 'ASC')
            ->getQuery()
            ->getOneOrNullResult();
    }
}
