# Architecture Overview

## Initial architecture
CraftLab starts as a modular monolith: React/Vite web application, NestJS API and PostgreSQL. GitHub Actions provides an external, isolated evaluation execution environment. Redis and a dedicated queue are deferred until asynchronous workload justifies them.

## Trust boundaries
- Browser: untrusted client; never authoritative for access or progress.
- API: authenticates users, enforces authorization and stores canonical submissions/evaluations.
- GitHub App: least-privilege repository integration; tokens are encrypted at rest.
- Evaluator: trusted workflow definition, but executes learner-controlled source in an ephemeral isolated runner. No production secrets are available to learner code.
- Webhooks: signature-verified, deduplicated and replay-safe.

## Evaluation flow
1. Learner pushes code to an associated repository.
2. GitHub sends a signed webhook.
3. API verifies signature, repository association, installation and commit; records an idempotent submission.
4. A trusted workflow is dispatched for the exact repository, commit SHA and challenge version.
5. The workflow checks out the exact commit and runs pinned evaluator tests in an ephemeral environment.
6. The evaluator sends a verifiable result to the API.
7. API validates the evaluation identity, persists immutable results and updates progress transactionally.

## Initial modules
- identity/users
- learning-paths/content
- phases/challenges
- enrollments/progress
- github-integration
- submissions/evaluations
- admin/content-authoring

## Initial database principles
UUID identifiers; unique enrollment and progress constraints; immutable submission/evaluation history; versioned learning content; transactions for progress transitions; timestamps stored in UTC.
