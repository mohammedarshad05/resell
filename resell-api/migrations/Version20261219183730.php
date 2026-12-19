<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20261219183730 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add composite (brand_id, id) cursor index and pg_trgm GIN index for fast scale queries.';
    }

    public function up(Schema $schema): void
    {
        // Composite index for cursor pagination (WHERE brand_id = ? AND id > ? ORDER BY id ASC)
        $this->addSql('CREATE INDEX idx_model_brand_id ON phone_model (brand_id, id)');

        // Enable PostgreSQL trigram extension + GIN index for fast typo-tolerant search across 33k+ models
        $this->addSql('CREATE EXTENSION IF NOT EXISTS pg_trgm');
        $this->addSql('CREATE INDEX IF NOT EXISTS idx_phone_model_name_trgm ON phone_model USING gin (name gin_trgm_ops)');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('DROP INDEX IF EXISTS idx_phone_model_name_trgm');
        $this->addSql('DROP INDEX idx_model_brand_id');
    }
}
