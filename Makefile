# Shortcuts for the pnpm scripts. Recipes use tabs, required by make; the rest of the repository uses 4 spaces.
SHELL := /bin/bash
.DEFAULT_GOAL := help

.PHONY: help setup dev start build lint typecheck test verify db-up db-down db-generate db-studio migration migrate ingest

help: ## Lists the commands
	@awk -F ':.*## ' '/^[a-z-]+:.*## / { printf "  make %-12s %s\n", $$1, $$2 }' $(firstword $(MAKEFILE_LIST))

setup: .env ## First run: dependencies, .env, database, prisma client and migrations
	pnpm install
	$(MAKE) --no-print-directory db-generate migrate

# created only when it is missing, never overwritten
.env:
	cp .env.example .env

dev: db-up ## Starts the database and the site at http://localhost:3000
	pnpm dev

build: db-up ## Production build (the pages are generated from the database)
	pnpm build

start: db-up ## Serves the last production build
	pnpm start

lint: ## Lint of every package
	pnpm lint

typecheck: ## Type check of every package
	pnpm typecheck

test: ## Automated tests (none in the project yet)
	@echo "polar has no automated tests yet. Use: make verify"

verify: ## Lint and type check at the same time, then the production build
	$(MAKE) --no-print-directory -j2 --output-sync=target lint typecheck
	$(MAKE) --no-print-directory build

db-up: ## Starts the local database
	pnpm db:up

db-down: ## Stops the local database, the data is kept
	pnpm db:down

db-generate: ## Generates the prisma client
	pnpm db:generate

db-studio: db-up ## Opens Prisma Studio
	pnpm db:studio

# only creates the file: prisma always adds a DROP INDEX for the search index, which has to be removed before applying
migration: db-up ## Creates a migration without applying it: make migration name=add_something
	@test -n "$(name)" || { echo "usage: make migration name=add_something"; exit 1; }
	pnpm db:migrate --name "$(name)" --create-only
	@echo "Remove the DROP INDEX of deputies_search_name_trgm_idx from the new file, then run: make migrate"

migrate: db-up ## Applies the pending migrations
	pnpm --filter @polar/db migrate:deploy

ingest: db-up ## Loads official data: make ingest adapter=camara-votes year=2026
	pnpm ingest $(adapter) $(year)