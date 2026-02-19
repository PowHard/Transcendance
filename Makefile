NAME            := ft_transcendence
PROJECT         := $(NAME)
COMPOSE_FILE    := docker-compose.yml
DOCKER_COMPOSE  := docker compose

GREEN   := \033[1;32m
BLUE    := \033[1;34m
RED     := \033[1;31m
YELLOW  := \033[1;33m
RESET   := \033[0m

all: up

up:
	@echo "$(BLUE)🚀 Starting $(NAME)...$(RESET)"
	@$(DOCKER_COMPOSE) -p $(PROJECT) -f $(COMPOSE_FILE) up -d --build
	@echo "$(GREEN)✅ $(NAME) is running!$(RESET)"
	@echo "$(BLUE)🆘 Use 'make help' to display help menu.$(RESET)"

down:
	@echo "$(BLUE)🛑 Stopping $(NAME)...$(RESET)"
	@$(DOCKER_COMPOSE) -p $(PROJECT) -f $(COMPOSE_FILE) down --remove-orphans
	@echo "$(GREEN)✅ Containers stopped.$(RESET)"

re: down up

monitoring:
	@echo "$(BLUE)📊 Starting monitoring stack (Prometheus / Grafana)...$(RESET)"
	@$(DOCKER_COMPOSE) -p $(PROJECT) --profile monitoring up -d
	@echo "$(GREEN)✅ Monitoring is running.$(RESET)"

monitoring-down:
	@echo "$(BLUE)🛑 Stopping monitoring stack...$(RESET)"
	@$(DOCKER_COMPOSE) -p $(PROJECT) --profile monitoring down
	@echo "$(GREEN)✅ Monitoring stopped.$(RESET)"

logs:
	@echo "$(BLUE)📜 Showing logs for $(NAME)...$(RESET)"
	@$(DOCKER_COMPOSE) -p $(PROJECT) -f $(COMPOSE_FILE) logs -f --tail=100

ps:
	@$(DOCKER_COMPOSE) -p $(PROJECT) -f $(COMPOSE_FILE) ps

# SAFE cleqning : only project volumes
clean: down
	@echo "$(YELLOW)🧹 Removing $(NAME) volumes...$(RESET)"
	@$(DOCKER_COMPOSE) -p $(PROJECT) -f $(COMPOSE_FILE) down -v --remove-orphans
	@echo "$(GREEN)✅ Project volumes removed.$(RESET)"

# SAFE cleaning + local images + rm volume and container
fclean: clean
	@echo "$(RED)🧼 Removing $(NAME) local images...$(RESET)"
	@$(DOCKER_COMPOSE) -p $(PROJECT) -f $(COMPOSE_FILE) down --rmi local --remove-orphans || true
	@echo "$(GREEN)✅ Local images removed.$(RESET)"
	@docker compose down -v && docker rm -f $$(docker ps -aq) 2>/dev/null; docker volume rm $$(docker volume ls -q) 2>/dev/null; docker network prune -f
	@echo "$(GREEN)✅ All container are removed successfully.$(RESET)"



# Only rebuild
build:
	@echo "$(BLUE)🔨 Building images...$(RESET)"
	@$(DOCKER_COMPOSE) -p $(PROJECT) -f $(COMPOSE_FILE) build

# Fast restart
restart:
	@$(DOCKER_COMPOSE) -p $(PROJECT) -f $(COMPOSE_FILE) restart

# -------------------------
# Prisma automation (Docker)
# -------------------------

prisma-user-generate:
	@$(DOCKER_COMPOSE) -p $(PROJECT) -f $(COMPOSE_FILE) exec user-service yarn prisma:generate

prisma-game-generate:
	@$(DOCKER_COMPOSE) -p $(PROJECT) -f $(COMPOSE_FILE) exec game-service yarn prisma:generate

prisma-generate: prisma-user-generate prisma-game-generate

migrate-user:
	@$(DOCKER_COMPOSE) -p $(PROJECT) -f $(COMPOSE_FILE) exec user-service yarn prisma:migrate

migrate-game:
	@$(DOCKER_COMPOSE) -p $(PROJECT) -f $(COMPOSE_FILE) exec game-service yarn prisma:migrate

migrate: migrate-user migrate-game

db-init: up prisma-generate migrate
	@echo "$(GREEN)✅ DB init done (generate + migrate for user/game).$(RESET)"

# --------------------------------------
# Reset service (node_modules volume safe)
# --------------------------------------

reset-user:
	@echo "$(YELLOW)🔁 Resetting user-service (container + node_modules)...$(RESET)"
	@$(DOCKER_COMPOSE) -p $(PROJECT) -f $(COMPOSE_FILE) stop user-service
	@$(DOCKER_COMPOSE) -p $(PROJECT) -f $(COMPOSE_FILE) rm -f user-service
	@$(DOCKER_COMPOSE) -p $(PROJECT) -f $(COMPOSE_FILE) up -d --build user-service
	@$(DOCKER_COMPOSE) -p $(PROJECT) -f $(COMPOSE_FILE) exec user-service yarn install
	@echo "$(GREEN)✅ user-service reset done.$(RESET)"

reset-game:
	@echo "$(YELLOW)🔁 Resetting game-service...$(RESET)"
	@$(DOCKER_COMPOSE) -p $(PROJECT) -f $(COMPOSE_FILE) stop game-service
	@$(DOCKER_COMPOSE) -p $(PROJECT) -f $(COMPOSE_FILE) rm -f game-service
	@$(DOCKER_COMPOSE) -p $(PROJECT) -f $(COMPOSE_FILE) up -d --build game-service
	@$(DOCKER_COMPOSE) -p $(PROJECT) -f $(COMPOSE_FILE) exec game-service yarn install --ignore-scripts
	@$(DOCKER_COMPOSE) -p $(PROJECT) -f $(COMPOSE_FILE) exec game-service yarn prisma:generate
	@echo "$(GREEN)✅ game-service reset done.$(RESET)"

help:
	@echo "$(BLUE)Available commands for $(NAME):$(RESET)"
	@echo " $(GREEN)make up$(RESET)             - Build and start containers"
	@echo " $(GREEN)make down$(RESET)           - Stop containers"
	@echo " $(GREEN)make re$(RESET)             - Restart cleanly"
	@echo " $(GREEN)make build$(RESET)          - Build images only"
	@echo " $(GREEN)make restart$(RESET)        - Restart containers"
	@echo " $(GREEN)make logs$(RESET)           - Follow logs"
	@echo " $(GREEN)make ps$(RESET)             - Show running containers"
	@echo " $(GREEN)make clean$(RESET)          - Remove project volumes"
	@echo " $(GREEN)make fclean$(RESET)         - Remove project volumes + images"
	@echo " $(GREEN)make prisma-generate$(RESET) - Run prisma generate (user + game)"
	@echo " $(GREEN)make migrate$(RESET)        - Run prisma migrate dev (user + game)"
	@echo " $(GREEN)make db-init$(RESET)        - up + generate + migrate (dev bootstrap)"
	@echo " $(GREEN)make reset-user$(RESET)     - Reset user-service container + reinstall deps"
	@echo " $(GREEN)make reset-game$(RESET)     - Reset game-service container + reinstall deps"

.PHONY: all up down re logs ps clean fclean build restart \
	monitoring monitoring-down \
	prisma-user-generate prisma-game-generate prisma-generate \
	migrate-user migrate-game migrate db-init \
	reset-user reset-game help
