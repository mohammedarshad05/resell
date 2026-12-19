<?php

namespace App\Entity;

use App\Repository\PhoneVariantRepository;
use Doctrine\ORM\Mapping as ORM;

/**
 * Step 1D — Storage or RAM/ROM variant of a PhoneModel (e.g. "256 GB" or "8 GB / 128 GB").
 * Powers Step 3 (`/phones/[brand]/[model]`) and holds the peak market resaleValue in INR.
 */
#[ORM\Entity(repositoryClass: PhoneVariantRepository::class)]
#[ORM\UniqueConstraint(name: 'uniq_model_variant_slug', columns: ['phone_model_id', 'slug'])]
class PhoneVariant
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    /** Foreign key to the parent PhoneModel (`phone_model_id`). */
    #[ORM\ManyToOne(inversedBy: 'variants')]
    #[ORM\JoinColumn(nullable: false, onDelete: 'CASCADE')]
    private ?PhoneModel $phoneModel = null;

    /** Query/URL slug (e.g. "128gb", "8-128"). Unique per model. */
    #[ORM\Column(length: 60)]
    private ?string $slug = null;

    /** Label shown on the variant radio button (e.g. "8 GB / 128 GB"). */
    #[ORM\Column(length: 60)]
    private ?string $label = null;

    /** Peak "Get Upto" resale price in INR for a flawless device. */
    #[ORM\Column]
    private ?int $resaleValue = null;

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getPhoneModel(): ?PhoneModel
    {
        return $this->phoneModel;
    }

    public function setPhoneModel(?PhoneModel $phoneModel): static
    {
        $this->phoneModel = $phoneModel;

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

    public function getLabel(): ?string
    {
        return $this->label;
    }

    public function setLabel(string $label): static
    {
        $this->label = $label;

        return $this;
    }

    public function getResaleValue(): ?int
    {
        return $this->resaleValue;
    }

    public function setResaleValue(int $resaleValue): static
    {
        $this->resaleValue = $resaleValue;

        return $this;
    }
}
