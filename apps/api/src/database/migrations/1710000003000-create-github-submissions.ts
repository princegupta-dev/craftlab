import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateGithubSubmissions1710000003000 implements MigrationInterface {
  name = 'CreateGithubSubmissions1710000003000';
  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE github_repositories (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        full_name varchar(200) NOT NULL,
        default_branch varchar(100) NOT NULL DEFAULT 'main',
        installation_id varchar(100),
        connected_at timestamptz NOT NULL DEFAULT now(),
        UNIQUE (user_id, full_name)
      )
    `);
    await queryRunner.query(`
      CREATE TABLE submissions (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        repository_id uuid NOT NULL REFERENCES github_repositories(id) ON DELETE RESTRICT,
        challenge_id uuid NOT NULL REFERENCES challenges(id) ON DELETE RESTRICT,
        commit_sha varchar(64) NOT NULL,
        status varchar(20) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'evaluating', 'passed', 'failed')),
        created_at timestamptz NOT NULL DEFAULT now(),
        UNIQUE (challenge_id, repository_id, commit_sha)
      )
    `);
  }
  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('DROP TABLE submissions');
    await queryRunner.query('DROP TABLE github_repositories');
  }
}
