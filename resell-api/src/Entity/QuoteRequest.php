<?php

namespace App\Entity;

use App\Repository\QuoteRequestRepository;
use Doctrine\ORM\Mapping as ORM;

/**
 * Step 1F — Saved valuation record created when a signed-in user finishes Step 4.
 * Links a User and a PhoneVariant with the 4 condition answers and server-calculated price.
 */
#[ORM\Entity(repositoryClass: QuoteRequestRepository::class)]
#[ORM\Index(name: 'idx_quote_user_created', columns: ['user_id', 'created_at'])]
class QuoteRequest
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\ManyToOne(inversedBy: 'quoteRequests')]
    #[ORM\JoinColumn(nullable: false, onDelete: 'CASCADE')]
    private ?User $user = null;

    #[ORM\ManyToOne]
    #[ORM\JoinColumn(nullable: false, onDelete: 'CASCADE')]
    private ?PhoneVariant $phoneVariant = null;

    /** One of: perfect, minor-scratches, cracked, heavily-damaged. */
    #[ORM\Column(length: 40)]
    private ?string $screenCondition = null;

    /** One of: above-85, 70-85, 50-70, below-50. */
    #[ORM\Column(length: 30)]
    private ?string $batteryHealth = null;

    #[ORM\Column]
    private bool $hasBoxAndCharger = false;

    #[ORM\Column]
    private bool $hasBill = false;

    /** Final server-calculated resale value in INR. */
    #[ORM\Column]
    private ?int $estimatedPrice = null;

    #[ORM\Column]
    private \DateTimeImmutable $createdAt;

    public function __construct()
    {
        $this->createdAt = new \DateTimeImmutable();
    }

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getUser(): ?User
    {
        return $this->user;
    }

    public function setUser(?User $user): static
    {
        $this->user = $user;

        return $this;
    }

    public function getPhoneVariant(): ?PhoneVariant
    {
        return $this->phoneVariant;
    }

    public function setPhoneVariant(?PhoneVariant $phoneVariant): static
    {
        $this->phoneVariant = $phoneVariant;

        return $this;
    }

    public function getScreenCondition(): ?string
    {
        return $this->screenCondition;
    }

    public function setScreenCondition(string $screenCondition): static
    {
        $this->screenCondition = $screenCondition;

        return $this;
    }

    public function getBatteryHealth(): ?string
    {
        return $this->batteryHealth;
    }

    public function setBatteryHealth(string $batteryHealth): static
    {
        $this->batteryHealth = $batteryHealth;

        return $this;
    }

    public function hasBoxAndCharger(): bool
    {
        return $this->hasBoxAndCharger;
    }

    public function setHasBoxAndCharger(bool $hasBoxAndCharger): static
    {
        $this->hasBoxAndCharger = $hasBoxAndCharger;

        return $this;
    }

    public function hasBill(): bool
    {
        return $this->hasBill;
    }

    public function setHasBill(bool $hasBill): static
    {
        $this->hasBill = $hasBill;

        return $this;
    }

    public function getEstimatedPrice(): ?int
    {
        return $this->estimatedPrice;
    }

    public function setEstimatedPrice(int $estimatedPrice): static
    {
        $this->estimatedPrice = $estimatedPrice;

        return $this;
    }

    public function getCreatedAt(): \DateTimeImmutable
    {
        return $this->createdAt;
    }

    public function setCreatedAt(\DateTimeImmutable $createdAt): static
    {
        $this->createdAt = $createdAt;

        return $this;
    }
}
