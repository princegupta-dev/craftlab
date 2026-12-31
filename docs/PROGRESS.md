# Development progress

Last verified: 2026-12-31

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
- GitHub App installation URLs use a signed, expiring learner state token.
- GitHub installation callbacks persist the installation-to-learner association.
- Signed push webhooks have replay protection and persist repository metadata and the latest verified commit SHA.
- Submissions are immutable by API design, are bound to the exact verified commit SHA, and expose pending/evaluating/passed/failed status.
- TypeScript declaration for Vite environment variables is present.

## In progress

- Connecting the deployed API to a real GitHub App and adding trusted evaluation execution.

## Blocked

- Automated evaluation is not available; challenge 001 remains manual and must not be treated as trusted automated progress.
- GitHub App creation/configuration in GitHub is a deployment task; the application cannot create the external App on your behalf.
- The evaluator has not been implemented; no learner code is executed and `pending` is the only automatic status today.

## Planned

- GitHub integration and trusted evaluation boundary.
- Automated tests, security review and E2E coverage.

