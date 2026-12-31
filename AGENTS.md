# CraftLab development instructions

## Product context

CraftLab helps developers learn engineering by building complete software products. CaseFlow is a synthetic investigation-management learning path and is not affiliated with a government agency or real investigation data.

## Engineering rules

- Treat the repository as the source of truth; do not claim undocumented behavior is implemented.
- Keep the backend as a modular NestJS monolith with explicit domain modules.
- Keep progress, enrollment, submissions and evaluation results server-authoritative.
- Use strict TypeScript, DTO validation, migrations and database constraints for persisted domains.
- Never execute learner code in the API process or expose privileged secrets to learner code.
- Bind evaluations to an immutable commit SHA and challenge version.
- Prefer small vertical slices with tests and documentation over broad scaffolding.
- Do not add Redis, queues, Kafka or microservices until a concrete requirement justifies them.

## Verification

From the repository root, run `pnpm typecheck` and `pnpm build`. Add focused tests with each domain capability. Use `pnpm db:up` for local PostgreSQL, or set the root `.env` `DATABASE_URL` to a Railway PostgreSQL connection string.

## Documentation

Keep `docs/PROGRESS.md`, `docs/BACKLOG.md` and relevant architecture/product documents aligned with verified implementation. Distinguish completed, in-progress, blocked and planned work.

