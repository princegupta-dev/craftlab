import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateChallengeResources1710000002000 implements MigrationInterface {
  name = 'CreateChallengeResources1710000002000';

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE challenge_resources (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        challenge_id uuid NOT NULL REFERENCES challenges(id) ON DELETE RESTRICT,
        type varchar(30) NOT NULL CHECK (type IN ('requirements', 'theory', 'hint', 'acceptance_criteria')),
        title varchar(200) NOT NULL,
        content text NOT NULL,
        position integer NOT NULL CHECK (position > 0),
        UNIQUE (challenge_id, type, position)
      )
    `);
    const resources = [
      ['requirements', 'Functional requirements', 'Model investigations, investigators, subjects and evidence. Define lifecycle transitions and preserve attributable history.', 1],
      ['theory', 'Domain modelling', 'Separate current state from historical events. Give relationships their own entities when they carry attributes or history.', 1],
      ['hint', 'Start with the nouns', 'List the actors, records and relationships in the scenario, then challenge whether each noun needs to become a table.', 1],
      ['hint', 'Protect history', 'Ask what should happen when a user or investigation is no longer active. Historical meaning should remain queryable.', 2],
      ['acceptance_criteria', 'Definition of done', 'Every entity has an identifier; relationships and cardinalities are explicit; lifecycle transitions, constraints, indexes and assumptions are documented.', 1],
    ];
    for (const resource of resources) {
      await queryRunner.query(
        `INSERT INTO challenge_resources (challenge_id, type, title, content, position)
         SELECT id, $1, $2, $3, $4 FROM challenges WHERE slug = 'challenge-001-domain-model'`,
        resource,
      );
    }
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('DROP TABLE challenge_resources');
  }
}
