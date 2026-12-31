# Local development runbook

## Start CraftLab

From the repository root:

```bash
cp .env.example .env
pnpm install
pnpm db:up
pnpm db:migrate
pnpm dev
```

Open `http://localhost:5173`. The API is at `http://localhost:3000/api/v1`.

## Verify the current slice

```bash
curl http://localhost:3000/api/v1/health
curl http://localhost:3000/api/v1/health/ready
curl http://localhost:3000/api/v1/learning-paths
curl http://localhost:3000/api/v1/learning-paths/caseflow
curl http://localhost:3000/api/v1/learning-paths/caseflow/challenges/challenge-001-domain-model
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H 'Content-Type: application/json' \
  -d '{"email":"learner@example.test","password":"correct horse battery staple"}'
DATABASE_URL='postgresql://craftlab:craftlab_dev_password@localhost:5433/craftlab' pnpm test:integration
pnpm typecheck
pnpm build
```

If host port `5432` is occupied, CraftLab uses host port `5433` and `.env.example` reflects that mapping. Migrations are explicit and use `synchronize: false`.

## Use Railway PostgreSQL locally

Keep `.env` in the repository root. Replace its `DATABASE_URL` with the Railway connection string from the PostgreSQL service's Connect panel. Do not run `pnpm db:up` when using Railway.

```bash
pnpm db:migrate
pnpm dev
```

The API and migration CLI both load the repository-root `.env`, even though pnpm runs the API package from `apps/api`.

