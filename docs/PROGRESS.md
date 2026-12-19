# Development progress

Last verified: 2026-12-19

## Completed

- Monorepo workspace and lockfile are present.
- React/Vite landing experience is implemented.
- NestJS API health and PostgreSQL readiness endpoints are implemented.
- Local PostgreSQL Docker Compose service is defined.
- Shared contracts package exists.
- CaseFlow curriculum draft exists.
- Learning-path catalogue endpoints are implemented with PostgreSQL-backed versioned content.
- Landing page reads CaseFlow catalogue data from the API.
- TypeORM configuration and a reversible learning-content migration are implemented.
- The migration seeds ten CaseFlow phases and the first published challenge.
- Challenge detail API and first challenge workspace panel are implemented.
- Secure email/password registration and server-side sessions are implemented.
- Enrollment and server-authoritative challenge progress are implemented.
- Challenge requirements, theory, hints and acceptance criteria are persisted as resources.
- Frontend registration/login and learner dashboard are implemented.
- Initial GitHub repository association and commit-bound submission records are implemented.
- Four database-backed API integration tests are passing.
- TypeScript declaration for Vite environment variables is present.

## In progress

- Adding GitHub App authorization, webhook verification and trusted evaluation.

## Blocked

- Automated evaluation is not available; challenge 001 remains manual and must not be treated as trusted automated progress.
- GitHub App authorization, signed webhooks and trusted evaluation are not implemented.

## Planned

- GitHub integration and trusted evaluation boundary.
- Automated tests, security review and E2E coverage.

