import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateGithubAppMetadata1710000004000 implements MigrationInterface {
  name = 'CreateGithubAppMetadata1710000004000';
  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE github_installations (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        installation_id varchar(100) NOT NULL UNIQUE,
        account_login varchar(200) NOT NULL,
        account_type varchar(30) NOT NULL,
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now()
      )
    `);
    await queryRunner.query(`
      CREATE TABLE github_webhook_deliveries (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        delivery_id varchar(200) NOT NULL UNIQUE,
        event varchar(100) NOT NULL,
        status varchar(20) NOT NULL DEFAULT 'received' CHECK (status IN ('received', 'processed', 'ignored', 'failed')),
        received_at timestamptz NOT NULL DEFAULT now()
      )
    `);
    await queryRunner.query('ALTER TABLE github_repositories ADD COLUMN github_installation_id uuid REFERENCES github_installations(id) ON DELETE SET NULL');
    await queryRunner.query('ALTER TABLE github_repositories ADD COLUMN github_id varchar(100)');
    await queryRunner.query('ALTER TABLE github_repositories ADD COLUMN owner varchar(100)');
    await queryRunner.query('ALTER TABLE github_repositories ADD COLUMN name varchar(100)');
    await queryRunner.query('ALTER TABLE github_repositories ADD COLUMN is_private boolean');
    await queryRunner.query('ALTER TABLE github_repositories ADD COLUMN verified_at timestamptz');
    await queryRunner.query('ALTER TABLE github_repositories ADD COLUMN last_verified_commit_sha varchar(64)');
  }
  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('ALTER TABLE github_repositories DROP COLUMN last_verified_commit_sha');
    await queryRunner.query('ALTER TABLE github_repositories DROP COLUMN verified_at');
    await queryRunner.query('ALTER TABLE github_repositories DROP COLUMN is_private');
    await queryRunner.query('ALTER TABLE github_repositories DROP COLUMN name');
    await queryRunner.query('ALTER TABLE github_repositories DROP COLUMN owner');
    await queryRunner.query('ALTER TABLE github_repositories DROP COLUMN github_id');
    await queryRunner.query('ALTER TABLE github_repositories DROP COLUMN github_installation_id');
    await queryRunner.query('DROP TABLE github_webhook_deliveries');
    await queryRunner.query('DROP TABLE github_installations');
  }
}
