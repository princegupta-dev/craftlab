import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateLearningContent1710000000000 implements MigrationInterface {
  name = 'CreateLearningContent1710000000000';

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('CREATE EXTENSION IF NOT EXISTS "pgcrypto"');
    await queryRunner.query(`
      CREATE TABLE learning_paths (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        slug varchar(100) NOT NULL UNIQUE,
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now()
      )
    `);
    await queryRunner.query(`
      CREATE TABLE learning_path_versions (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        learning_path_id uuid NOT NULL REFERENCES learning_paths(id) ON DELETE RESTRICT,
        version integer NOT NULL,
        title varchar(200) NOT NULL,
        description text NOT NULL,
        estimated_days integer,
        status varchar(20) NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
        created_at timestamptz NOT NULL DEFAULT now(),
        UNIQUE (learning_path_id, version)
      )
    `);
    await queryRunner.query(`
      CREATE TABLE phases (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        learning_path_version_id uuid NOT NULL REFERENCES learning_path_versions(id) ON DELETE RESTRICT,
        number integer NOT NULL CHECK (number > 0),
        title varchar(200) NOT NULL,
        description text NOT NULL,
        UNIQUE (learning_path_version_id, number)
      )
    `);
    await queryRunner.query(`
      CREATE TABLE challenges (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        phase_id uuid NOT NULL REFERENCES phases(id) ON DELETE RESTRICT,
        slug varchar(100) NOT NULL,
        title varchar(200) NOT NULL,
        description text NOT NULL,
        status varchar(20) NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
        UNIQUE (phase_id, slug)
      )
    `);
    await queryRunner.query('CREATE INDEX idx_learning_path_versions_status ON learning_path_versions (status)');

    await queryRunner.query(`INSERT INTO learning_paths (slug) VALUES ('caseflow')`);
    await queryRunner.query(`
      INSERT INTO learning_path_versions (learning_path_id, version, title, description, estimated_days, status)
      SELECT id, 1, 'CaseFlow', 'Design and build a synthetic investigation management platform from requirements to operational readiness.', 60, 'published'
      FROM learning_paths WHERE slug = 'caseflow'
    `);

    const phases = [
      ['Requirements & architecture', 'Turn a real problem into a domain model, schema and technical plan.'],
      ['Backend engineering', 'Build investigation APIs with NestJS, validation and transactional persistence.'],
      ['Frontend engineering', 'Create a responsive investigation workspace with reliable server state.'],
      ['Security & authorization', 'Implement identity, RBAC, auditability and secure application boundaries.'],
      ['Caching & background work', 'Introduce Redis, jobs, idempotency, retries and distributed locking when justified.'],
      ['Event-driven architecture', 'Use Kafka concepts, consumer groups, offsets, outbox patterns and replay safely.'],
      ['External integrations', 'Build resilient provider integrations with contracts, timeouts and rate limiting.'],
      ['Stream processing', 'Explore Kotlin, Flink, event time, watermarks and checkpoints.'],
      ['Testing & operations', 'Add automated testing, performance checks, observability, Docker and CI/CD.'],
      ['Reliability & portfolio', 'Address scalability, disaster recovery, ADRs and portfolio preparation.'],
    ];
    for (let index = 0; index < phases.length; index += 1) {
      await queryRunner.query(
        `INSERT INTO phases (learning_path_version_id, number, title, description)
         SELECT id, $1, $2, $3 FROM learning_path_versions WHERE version = 1`,
        [index + 1, phases[index][0], phases[index][1]],
      );
    }
    await queryRunner.query(`
      INSERT INTO challenges (phase_id, slug, title, description, status)
      SELECT id, 'challenge-001-domain-model', 'Model the Investigation Domain', 'Produce the domain model, ERD and decision notes for the synthetic CaseFlow investigation platform.', 'published'
      FROM phases WHERE number = 1
    `);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('DROP TABLE challenges');
    await queryRunner.query('DROP TABLE phases');
    await queryRunner.query('DROP TABLE learning_path_versions');
    await queryRunner.query('DROP TABLE learning_paths');
  }
}
