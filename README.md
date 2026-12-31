# CraftLab

**Learn engineering by engineering.**

CraftLab is a project-based engineering learning platform where developers build complete software products through structured, progressive challenges.

Learners move from requirements and domain modelling to backend engineering, frontend development, security, testing, deployment and operational readiness.

## First learning path: CaseFlow

CaseFlow is a synthetic investigation management platform used to teach real-world software engineering.

It is not affiliated with any government agency and does not use real investigation data.

The curriculum covers:

- Requirements and domain modelling
- Relational database design
- NestJS and REST APIs
- React frontend architecture
- Authentication and authorization
- Redis and background jobs
- Event-driven architecture
- External API integrations
- Stream processing
- Testing, observability and deployment
- Reliability and system design

## Current status

The repository currently includes:

- React and Vite frontend
- NestJS modular monolith API
- PostgreSQL and TypeORM integration
- Versioned learning-path content
- Database migrations
- CaseFlow seeded curriculum
- Learning-path catalogue API
- Challenge-detail API
- PostgreSQL readiness checks
- Initial challenge workspace UI
- Docker Compose local development setup
- GitHub Actions build and typecheck workflow

Authentication, enrollment and the GitHub App evidence boundary are implemented. Trusted automated evaluation is still planned; submissions remain `pending` until an evaluator is added.

## Technology stack

- React
- TypeScript
- Vite
- NestJS
- TypeORM
- PostgreSQL
- Docker Compose
- pnpm
- GitHub Actions

## Run locally

Requirements:

- Node.js 22+
- pnpm 10+
- Docker

```bash
cp .env.example .env
pnpm install
pnpm db:up
pnpm db:migrate
pnpm dev
