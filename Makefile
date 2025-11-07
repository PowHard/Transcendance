NAME            := ft_transcendence
DOCKER_COMPOSE  := docker compose
COMPOSE_FILE    := ./docker-compose.yml

GREEN   := \033[1;32m
BLUE    := \033[1;34m
RED		:= \033[1;31m
RESET   := \033[0m

all: up

up:
	@echo "$(BLUE)🚀 Starting $(NAME)...$(RESET)"
	@$(DOCKER_COMPOSE) -f $(COMPOSE_FILE) up -d --build
	@echo "$(GREEN)✅ $(NAME) is running!$(RESET)"
	@echo "$(BLUE)🆘 Use 'make help' to display help menu.$(RESET)"

down:
	@echo "$(BLUE)🛑 Stopping $(NAME)...$(RESET)"
	@$(DOCKER_COMPOSE) -f $(COMPOSE_FILE) down
	@echo "$(GREEN)✅ Containers stopped.$(RESET)"

re: down up

logs:
	@echo "$(BLUE)📜 Showing logs for $(NAME)...$(RESET)"
	@$(DOCKER_COMPOSE) -f $(COMPOSE_FILE) logs -f --tail=50

clean:
	@echo "$(RED)🧹 Removing unused Docker resources...$(RESET)"
	@docker system prune -a --volumes
	@echo "$(GREEN)✅ Docker cleaned.$(RESET)"

fclean: down
	@echo "$(BLUE)🧼 Removing Docker images for $(NAME)...$(RESET)"
	@docker rmi ft_transcendence_frontend ft_transcendence_backend ft_transcendence_nginx ft_cadvisor ft_grafana ft_node_exporter ft_kibana ft_logstash ft_elasticsearch 2>/dev/null || true
	@echo "$(GREEN)✅ Images removed.$(RESET)"

ps:
	@$(DOCKER_COMPOSE) -f $(COMPOSE_FILE) ps

help:
	@echo "$(BLUE)Available commands for $(NAME):$(RESET)"
	@echo " $(GREEN)make up$(RESET)	- Build and start containers"
	@echo " $(GREEN)make down$(RESET)	- Stop containers"
	@echo " $(GREEN)make re$(RESET)	- Restart cleanly"
	@echo " $(GREEN)make logs$(RESET)	- Show logs (tail -f)"
	@echo " $(GREEN)make ps$(RESET)	- Show running containers"
	@echo " $(GREEN)make clean$(RESET)	- Prune all unused Docker resources"
	@echo " $(GREEN)make fclean$(RESET)	- Remove all built images"
	@echo " $(GREEN)make re$(RESET)	- Restart cleanly"

.PHONY: all up down re logs clean fclean ps help
