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
