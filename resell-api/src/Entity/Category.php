<?php

namespace App\Entity;

use App\Repository\CategoryRepository;
use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Doctrine\ORM\Mapping as ORM;

/**
 * Step 1A — Top-level device category (e.g. Phones, Laptops, Audio, Gaming).
 * Powers `/categories` in resell-ui and groups brands underneath it.
 */
#[ORM\Entity(repositoryClass: CategoryRepository::class)]
#[ORM\UniqueConstraint(name: 'uniq_category_slug', columns: ['slug'])]
class Category
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    /** URL-friendly identifier used in routes and queries (e.g. "phones"). */
    #[ORM\Column(length: 60)]
    private ?string $slug = null;

    /** Display title shown on the category card (e.g. "Phones"). */
    #[ORM\Column(length: 100)]
    private ?string $name = null;

    /** Controls whether the category is clickable or marked "Coming Soon". */
    #[ORM\Column]
    private bool $isActive = false;

    /**
     * One category owns many brands (1 -> N relationship).
     *
     * @var Collection<int, Brand>
     */
    #[ORM\OneToMany(targetEntity: Brand::class, mappedBy: 'category', orphanRemoval: true)]
    private Collection $brands;

    public function __construct()
    {
        $this->brands = new ArrayCollection();
    }

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getSlug(): ?string
    {
        return $this->slug;
    }

    public function setSlug(string $slug): static
    {
        $this->slug = $slug;

        return $this;
    }

    public function getName(): ?string
    {
        return $this->name;
    }

    public function setName(string $name): static
    {
        $this->name = $name;

        return $this;
    }

    public function isActive(): bool
    {
        return $this->isActive;
    }

    public function setIsActive(bool $isActive): static
    {
        $this->isActive = $isActive;

        return $this;
    }

    /**
     * @return Collection<int, Brand>
     */
    public function getBrands(): Collection
    {
        return $this->brands;
    }

    public function addBrand(Brand $brand): static
    {
        if (!$this->brands->contains($brand)) {
            $this->brands->add($brand);
            $brand->setCategory($this);
        }

        return $this;
    }

    public function removeBrand(Brand $brand): static
    {
        if ($this->brands->removeElement($brand)) {
            if ($brand->getCategory() === $this) {
                $brand->setCategory(null);
            }
        }

        return $this;
    }
}
