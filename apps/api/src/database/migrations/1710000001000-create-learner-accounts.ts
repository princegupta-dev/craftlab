import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateLearnerAccounts1710000001000 implements MigrationInterface {
  name = 'CreateLearnerAccounts1710000001000';

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE users (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        email varchar(320) NOT NULL UNIQUE,
        password_hash varchar(200) NOT NULL,
        created_at timestamptz NOT NULL DEFAULT now()
      )
    `);
    await queryRunner.query(`
      CREATE TABLE sessions (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        token_hash varchar(64) NOT NULL UNIQUE,
        expires_at timestamptz NOT NULL,
        revoked_at timestamptz
      )
    `);
    await queryRunner.query(`
      CREATE TABLE enrollments (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        learning_path_id uuid NOT NULL REFERENCES learning_paths(id) ON DELETE RESTRICT,
        created_at timestamptz NOT NULL DEFAULT now(),
        UNIQUE (user_id, learning_path_id)
      )
    `);
    await queryRunner.query(`
      CREATE TABLE challenge_progress (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        enrollment_id uuid NOT NULL REFERENCES enrollments(id) ON DELETE CASCADE,
        challenge_id uuid NOT NULL REFERENCES challenges(id) ON DELETE RESTRICT,
        status varchar(20) NOT NULL DEFAULT 'locked' CHECK (status IN ('locked', 'available', 'in_progress', 'completed')),
        started_at timestamptz,
        completed_at timestamptz,
        UNIQUE (enrollment_id, challenge_id)
      )
    `);
    await queryRunner.query('CREATE INDEX idx_sessions_expiry ON sessions (expires_at)');
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('DROP TABLE challenge_progress');
    await queryRunner.query('DROP TABLE enrollments');
    await queryRunner.query('DROP TABLE sessions');
    await queryRunner.query('DROP TABLE users');
  }
}
