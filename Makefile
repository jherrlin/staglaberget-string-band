# Everything runs inside Docker (see Dockerfile / docker-compose.yml).
# Run `make` or `make help` to list the targets.

COMPOSE := docker compose
# One-off command in a fresh container (works whether or not `make dev` is running).
RUN     := $(COMPOSE) run --rm --no-deps dev

.DEFAULT_GOAL := help
.PHONY: help dev up down logs shell image install build preview check format lint typecheck deploy deploy-dry clean clean-all

help: ## Show this help
	@grep -hE '^[a-zA-Z_-]+:.*?## ' $(MAKEFILE_LIST) \
	  | awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-12s\033[0m %s\n", $$1, $$2}'

## --- Development ------------------------------------------------------------

dev: ## Start the dev server in the foreground (http://localhost:3000)
	$(COMPOSE) up --build

up: ## Start the dev server in the background
	$(COMPOSE) up --build -d
	@echo "Dev server: http://localhost:3000  (make logs / make down)"

down: ## Stop the dev server
	$(COMPOSE) down

logs: ## Follow the dev server logs
	$(COMPOSE) logs -f

shell: ## Open a shell in a dev container
	$(RUN) bash

image: ## Build the Docker image
	$(COMPOSE) build

install: ## Reinstall npm deps (after changing package.json / package-lock.json)
	$(COMPOSE) down -v
	$(COMPOSE) build

## --- Build & quality --------------------------------------------------------

build: image ## Build the static site into dist/client/
	$(RUN) npm run build

preview: build ## Serve the built site on http://localhost:4173
	$(COMPOSE) run --rm --no-deps -p 4173:4173 dev npm run preview -- --port 4173

check: ## Biome lint + format check
	$(RUN) npm run check

format: ## Auto-format and fix with Biome
	$(RUN) npx biome check --write src

lint: ## Biome lint
	$(RUN) npm run lint

typecheck: ## TypeScript type check
	$(RUN) npx tsc --noEmit

## --- Deploy -----------------------------------------------------------------

deploy: build ## Build and publish to origin/master (GitHub Pages)
	scripts/deploy.sh

deploy-dry: build ## Build and show what a deploy would change (no commit/push)
	DRY_RUN=1 scripts/deploy.sh

## --- Cleanup ----------------------------------------------------------------

clean: ## Remove build output
	rm -rf dist .output .tanstack

clean-all: clean ## Also remove the Docker image and node_modules volume
	$(COMPOSE) down -v --rmi local
