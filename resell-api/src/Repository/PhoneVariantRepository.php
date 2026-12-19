<?php

namespace App\Repository;

use App\Entity\PhoneVariant;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * Step 2D — Queries for storage / RAM-ROM variants.
 *
 * @extends ServiceEntityRepository<PhoneVariant>
 */
class PhoneVariantRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, PhoneVariant::class);
    }
}
