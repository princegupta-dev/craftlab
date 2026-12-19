# CraftLab

**Build real software. Understand every decision.**

CraftLab is a project-based engineering learning platform. Learners design, implement, test and deploy complete software products through progressive challenges, with GitHub-backed evidence of their work.

## Repository structure

```text
apps/
  api/                 NestJS API
  web/                 React + Vite learner experience
packages/
  contracts/           Shared TypeScript contracts
infrastructure/
  docker/              Local infrastructure assets
docs/
  product/             Product requirements
  architecture/        Architecture overview
  adr/                 Architecture decision records
.github/workflows/     CI workflows
```

## Prerequisites
- Node.js 22+
- pnpm 10+
- Docker Desktop / Docker Engine

## Run locally

```bash
cp .env.example .env
pnpm install
pnpm db:up
pnpm db:migrate
pnpm dev
```

- Web: http://localhost:5173
- API health: http://localhost:3000/api/v1/health
- API readiness: http://localhost:3000/api/v1/health/ready
- PostgreSQL: localhost:5433 (database/user: `craftlab`)

The health endpoint is process-level; readiness checks PostgreSQL. Learning-path and challenge content are backed by PostgreSQL through TypeORM migrations.

## Current implementation status
- [x] Monorepo and workspace skeleton
- [x] React/Vite landing experience
- [x] NestJS API health endpoint
- [x] Local PostgreSQL Docker service definition
- [x] Shared contracts package
- [x] Initial product and architecture documentation
- [x] GitHub Actions CI workflow
- [x] Learning-path catalogue API and landing-page integration
- [x] Database module and first migration
- [x] Database-backed learning path and challenge APIs
- [x] First challenge workspace panel
- [x] Authentication, enrollment and challenge progress
- [x] Challenge requirements, theory, hints and acceptance criteria
- [x] Initial GitHub repository connection and commit-bound submissions
- [x] Database-backed API integration test suite
- [ ] GitHub App and trusted evaluation integration

## Engineering principles
- Keep the API modular; do not start with microservices.
- Keep progress server-authoritative.
- Bind every evaluation to an immutable commit SHA and challenge version.
- Never run learner-controlled code inside the API process or with production secrets.
- Add automated tests with each domain capability.

## License
To be decided before public launch.

## First learning content
The first CaseFlow challenge is in `content/caseflow/phase-01/challenge-001-domain-model.md`. It asks learners to produce a domain model and ERD before implementation. It is intentionally marked as a draft and manually reviewed until the evaluator pipeline is built.

See `docs/PROGRESS.md`, `docs/BACKLOG.md` and `docs/RUNBOOK.md` for verified status, priorities and local verification commands.
