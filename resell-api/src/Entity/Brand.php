<?php

namespace App\Entity;

use App\Repository\BrandRepository;
use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Doctrine\ORM\Mapping as ORM;

/**
 * Step 1B — Device manufacturer under a Category (e.g. Apple, Samsung, Redmi).
 * Powers Step 1 of the phone flow (`/phones`).
 */
#[ORM\Entity(repositoryClass: BrandRepository::class)]
#[ORM\UniqueConstraint(name: 'uniq_category_brand_slug', columns: ['category_id', 'slug'])]
class Brand
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    /** Parent category foreign key (`category_id`). */
    #[ORM\ManyToOne(inversedBy: 'brands')]
    #[ORM\JoinColumn(nullable: false, onDelete: 'CASCADE')]
    private ?Category $category = null;

    /** Route slug (e.g. "apple", "redmi"). Unique per category. */
    #[ORM\Column(length: 60)]
    private ?string $slug = null;

    /** Display name (e.g. "Apple", "Redmi"). */
    #[ORM\Column(length: 100)]
    private ?string $name = null;

    /**
     * One brand owns many phone models (1 -> N relationship).
     *
     * @var Collection<int, PhoneModel>
     */
    #[ORM\OneToMany(targetEntity: PhoneModel::class, mappedBy: 'brand', orphanRemoval: true)]
    private Collection $phoneModels;

    public function __construct()
    {
        $this->phoneModels = new ArrayCollection();
    }

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getCategory(): ?Category
    {
        return $this->category;
    }

    public function setCategory(?Category $category): static
    {
        $this->category = $category;

        return $this;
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

    /**
     * @return Collection<int, PhoneModel>
     */
    public function getPhoneModels(): Collection
    {
        return $this->phoneModels;
    }

    public function addPhoneModel(PhoneModel $phoneModel): static
    {
        if (!$this->phoneModels->contains($phoneModel)) {
            $this->phoneModels->add($phoneModel);
            $phoneModel->setBrand($this);
        }

        return $this;
    }

    public function removePhoneModel(PhoneModel $phoneModel): static
    {
        if ($this->phoneModels->removeElement($phoneModel)) {
            if ($phoneModel->getBrand() === $this) {
                $phoneModel->setBrand(null);
            }
        }

        return $this;
    }
}
