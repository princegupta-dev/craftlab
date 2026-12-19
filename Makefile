.PHONY: install dev db-up db-down db-migrate build typecheck
install:
	pnpm install
dev:
	pnpm dev
db-up:
	pnpm db:up
db-down:
	pnpm db:down
db-migrate:
	pnpm db:migrate
build:
	pnpm build
typecheck:
	pnpm typecheck
