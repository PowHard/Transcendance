# ft_transcendence (base)

## Microservices base for ft_transcendence with:
- Frontend: React (Vite)
- Backend services: NestJS
- user-service (Prisma + PostgreSQL)
- game-service (Prisma + PostgreSQL)
- Database: PostgreSQL (single database, separated by schemas: user and game)

---

## Architecture
```json
.
├── frontend/                 # React (Vite)
├── services/
│   ├── user-service/         # NestJS + Prisma (schema: user)
│   └── game-service/         # NestJS + Prisma (schema: game)
├── docker-compose.yml
├── Makefile
└── .env                      # comited to help you (but SHOULD NOT BE)
```

---

## Database strategy (important)
We use one PostgreSQL database (transcendence) with two Postgres schemas:
- user schema owned by user-service
- game schema owned by game-service
This avoids Prisma migration conflicts between microservices.

---

## Requirements
- Docker + Docker Compose (Docker Desktop on macOS/Windows)
- Make
No local Node/Yarn setup is required if you run everything in Docker.

---

## Setup
1) Create .env
Create a .env file at the project root (same level as docker-compose.yml).
Example:
```env
# Postgres
POSTGRES_DB=transcendence
POSTGRES_USER=transcendence
POSTGRES_PASSWORD=transcendence

# Prisma URLs (note the schema=)
USER_DATABASE_URL=postgresql://transcendence:transcendence@postgres:5432/transcendence?schema=user
GAME_DATABASE_URL=postgresql://transcendence:transcendence@postgres:5432/transcendence?schema=game
```

2) Bootstrap everything (recommended)
This command will:
- build and start containers
- run Prisma generate (user + game)
- run Prisma migrations (user + game)
```bash
make db-init
```
---

## Run
Start containers:
```bash
make up
```
Stop containers:
```bash
make down
```

Follow logs:
```bash
make logs
```
List running containers:
```bash
make ps
```
Reset project volumes (⚠️ removes Postgres data):
```bash
make clean
```
See all commands
```bash
make help
```

---

## Services & Ports
Service	URL
Frontend	http://localhost:5173
User service	http://localhost:3001
Game service	http://localhost:3002
Postgres	localhost:5432

---

## Prisma (manual commands)
Generate Prisma client:
```bash
make prisma-generate
```
Run migrations:
```bash
make migrate
```
If a service dependencies volume gets corrupted (rare), you can reset only one service:
```bash
make reset-user
make reset-game
```
---

## Notes / Common pitfalls
- Prisma migrations must be executed inside Docker (use Makefile targets).
- Each service owns its own Postgres schema (user, game) to prevent migration drift.
- If you change a Prisma schema, run:
```bash
make prisma-generate
make migrate
```
---

## Next steps
- Add /health endpoints for quick checks
- Implement user authentication (register/login, JWT)
- Implement basic game endpoints (create match, list matches)
(Later) Add a reverse proxy (Nginx) for a single entrypoint + WebSocket support
- Implement the api-gateway (directory created but not used for now)
- Implement nginx but we be done later, not intreset for now
