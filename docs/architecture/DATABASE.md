# Database architecture

PostgreSQL is the system of record. TypeORM is configured with `synchronize: false`; schema changes are applied through explicit migrations.

The first migration persists learning paths, path versions, phases and challenges. Unique constraints prevent duplicate slugs and phase numbers within a content version. Foreign keys use `RESTRICT` deletion behavior to protect historical content. Learner progress, submissions and evaluations must reference immutable content versions. Critical uniqueness and progression invariants belong in database constraints and transactional application logic.

The current migration seeds the ten CaseFlow phases and the first published challenge. Full challenge resources—requirements, theory, hints and acceptance criteria—are the next content-model expansion.

