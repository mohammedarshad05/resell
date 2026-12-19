<?php

namespace App\Entity;

use App\Repository\PhoneModelRepository;
use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Doctrine\ORM\Mapping as ORM;

/**
 * Step 1C — Base smartphone model under a Brand (e.g. "iPhone 16 Pro Max").
 * Powers Step 2 (`/phones/[brand]`). Storage/RAM options live in PhoneVariant
 * so one model can have multiple variants without duplicating model metadata.
 */
#[ORM\Entity(repositoryClass: PhoneModelRepository::class)]
#[ORM\UniqueConstraint(name: 'uniq_brand_model_slug', columns: ['brand_id', 'slug'])]
#[ORM\Index(name: 'idx_model_brand_series', columns: ['brand_id', 'series'])]
#[ORM\Index(name: 'idx_model_brand_id', columns: ['brand_id', 'id'])]
#[ORM\Index(name: 'idx_phone_model_name_trgm', columns: ['name'])]
class PhoneModel
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    /** Foreign key to the parent Brand (`brand_id`). */
    #[ORM\ManyToOne(inversedBy: 'phoneModels')]
    #[ORM\JoinColumn(nullable: false, onDelete: 'CASCADE')]
    private ?Brand $brand = null;

    /** Route slug (e.g. "iphone-16-pro-max"). Unique per brand. */
    #[ORM\Column(length: 160)]
    private ?string $slug = null;

    /** Model name shown on the selection card. */
    #[ORM\Column(length: 150)]
    private ?string $name = null;

    /** Series filter tab name (e.g. "iPhone 16 Series", "Redmi Note"). */
    #[ORM\Column(length: 100)]
    private ?string $series = null;

    /** Short spec badge text (e.g. "5G · 8GB + 256GB"). */
    #[ORM\Column(length: 120)]
    private ?string $specs = null;

    /** Placeholder SVG theme key (violet, sky, obsidian, mint, sand, cobalt). */
    #[ORM\Column(length: 40)]
    private ?string $finish = null;

    /** Optional device image URL or relative public path (null falls back to SVG placeholder). */
    #[ORM\Column(length: 255, nullable: true)]
    private ?string $imageUrl = null;

    /**
     * One model has multiple storage or RAM/ROM variants (1 -> N relationship).
     *
     * @var Collection<int, PhoneVariant>
     */
    #[ORM\OneToMany(targetEntity: PhoneVariant::class, mappedBy: 'phoneModel', cascade: ['persist', 'remove'], orphanRemoval: true)]
    private Collection $variants;

    public function __construct()
    {
        $this->variants = new ArrayCollection();
    }

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getBrand(): ?Brand
    {
        return $this->brand;
    }

    public function setBrand(?Brand $brand): static
    {
        $this->brand = $brand;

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

    public function getSeries(): ?string
    {
        return $this->series;
    }

    public function setSeries(string $series): static
    {
        $this->series = $series;

        return $this;
    }

    public function getSpecs(): ?string
    {
        return $this->specs;
    }

    public function setSpecs(string $specs): static
    {
        $this->specs = $specs;

        return $this;
    }

    public function getFinish(): ?string
    {
        return $this->finish;
    }

    public function setFinish(string $finish): static
    {
        $this->finish = $finish;

        return $this;
    }

    public function getImageUrl(): ?string
    {
        return $this->imageUrl;
    }

    public function setImageUrl(?string $imageUrl): static
    {
        $this->imageUrl = $imageUrl;

        return $this;
    }

    /**
     * @return Collection<int, PhoneVariant>
     */
    public function getVariants(): Collection
    {
        return $this->variants;
    }

    public function addVariant(PhoneVariant $variant): static
    {
        if (!$this->variants->contains($variant)) {
            $this->variants->add($variant);
            $variant->setPhoneModel($this);
        }

        return $this;
    }

    public function removeVariant(PhoneVariant $variant): static
    {
        if ($this->variants->removeElement($variant)) {
            if ($variant->getPhoneModel() === $this) {
                $variant->setPhoneModel(null);
            }
        }

        return $this;
    }
}
