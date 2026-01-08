# ft_transcendence - Pong Multiplayer

## Description du Projet

Application web de jeu Pong multijoueur avec authentification, profils utilisateurs et matchmaking.
Projet final du Common Core 42 (version 19.0).

**Objectif**: 14 points minimum via modules (Major = 2pts, Minor = 1pt)

---

## Stack Technique

### Frontend
- **Framework**: React 19 + TypeScript
- **Build**: Vite 7
- **Routing**: React Router 7
- **Styling**: CSS custom

### Backend (Microservices)
- **Framework**: NestJS 11
- **ORM**: Prisma 7
- **Auth**: JWT + Passport.js + bcryptjs
- **Architecture**: API Gateway + Services

### Base de Donnees
- **SGBD**: PostgreSQL 16
- **Schemas**: `user` (user-service), `game` (game-service)

### DevOps
- **Containerisation**: Docker + Docker Compose
- **Orchestration**: Makefile

---

## Architecture

```
transcendance/
├── frontend/                 # React + Vite (port 5173)
│   └── src/
│       ├── pages/           # landpage, profile, game, legal
│       ├── components/      # auth, home
│       └── css/
├── services/
│   ├── api-gateway/         # Point d'entree unique (port 3000)
│   ├── user-service/        # Auth & Users (port 3001)
│   └── game-service/        # Logique de jeu (port 3002)
└── infra/nginx/             # Reverse proxy
```

---

## Commandes Principales

```bash
# Demarrer le projet
make up

# Initialiser la base de donnees
make db-init

# Generer les clients Prisma
make prisma-generate

# Executer les migrations
make migrate

# Voir les logs
make logs

# Arreter les containers
make down

# Reset un service
make reset-user
make reset-game
```

---

## Variables d'Environnement

Fichier `.env` a la racine (NE PAS COMMIT):

```env
API_PORT=8080
FRONT_PORT=5173
NODE_ENV=development
POSTGRES_USER=transcendence
POSTGRES_PASSWORD=transcendence
POSTGRES_DB=transcendence
USER_DATABASE_URL=postgresql://...?schema=user
GAME_DATABASE_URL=postgresql://...?schema=game
JWT_SECRET=<secret>
USER_SERVICE_URL=http://user-service:3000
GAME_SERVICE_URL=http://game-service:3000
```

---

## Endpoints API

### Authentication (user-service)
- `POST /auth/signup` - Inscription (email, password)
- `POST /auth/login` - Connexion (retourne access_token)
- `GET /auth/me` - Utilisateur courant (JWT requis)

### User Management
- `PATCH /update/username` - Modifier username (JWT requis)
- `PATCH /update/email` - Modifier email (JWT requis)

### Game (game-service)
- `/game/*` - Endpoints de jeu (en developpement)

---

## Schema Base de Donnees

### User (schema: user)
```prisma
model User {
  id           String   @id @default(uuid())
  email        String   @unique
  username     String   @unique
  passwordHash String
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt
}
```

### Match (schema: game)
```prisma
model Match {
  id        String      @id @default(uuid())
  status    MatchStatus // QUEUED, RUNNING, FINISHED, CANCELED
  isRanked  Boolean     @default(false)
  roomKey   String?
  scoreA    Int         @default(0)
  scoreB    Int         @default(0)
  winnerId  String?
  players   MatchPlayer[]
  events    MatchEvent[]
}
```

---

## Contraintes du Sujet

### Obligatoire
- [x] Application web (frontend + backend + database)
- [x] Git avec commits clairs de tous les membres
- [x] Deploiement Docker (une seule commande)
- [x] Compatible Google Chrome (derniere version stable)
- [x] Pas d'erreurs/warnings dans la console navigateur
- [x] Pages Privacy Policy et Terms of Service
- [x] Support multi-utilisateurs simultanes
- [x] Frontend responsive et accessible
- [x] Framework CSS
- [x] Fichier .env (ignore par git) + .env.example
- [x] Schema DB clair avec relations
- [x] Authentification email/password securisee
- [x] Validation frontend ET backend
- [x] HTTPS obligatoire (backend)

### Modules Actuels/Planifies
| Module | Type | Points | Status |
|--------|------|--------|--------|
| Framework Frontend (React) | Minor | 1 | Fait |
| Framework Backend (NestJS) | Minor | 1 | Fait |
| ORM (Prisma) | Minor | 1 | Fait |
| Microservices | Major | 2 | Fait |
| Jeu web (Pong) | Major | 2 | En cours |
| ... | ... | ... | ... |

---

## Conventions de Code

### Nommage
- Variables/fonctions: `camelCase`
- Composants React: `PascalCase`
- Fichiers: `kebab-case` ou `PascalCase` pour composants
- Constantes: `UPPER_SNAKE_CASE`

### Git
- Branches: `feat/`, `fix/`, `refactor/`
- Commits: messages descriptifs en anglais
- PR obligatoire pour merge sur main

### TypeScript
- Typage strict
- Interfaces pour les DTOs
- Eviter `any`

---

## Securite

- Mots de passe hashes (bcrypt + salt)
- JWT pour l'authentification
- Validation des inputs (class-validator)
- Variables sensibles dans .env
- HTTPS requis en production
- Protection CSRF/XSS

---

## Tests

```bash
# Frontend
cd frontend && npm test

# Backend services
cd services/user-service && npm test
cd services/game-service && npm test
```

---

## Ressources

- [NestJS Documentation](https://docs.nestjs.com/)
- [Prisma Documentation](https://www.prisma.io/docs)
- [React Documentation](https://react.dev/)
- [Docker Documentation](https://docs.docker.com/)

---

## Notes pour Claude

- Le frontend ne communique JAMAIS directement avec les services, toujours via l'API Gateway
- Chaque service gere un seul domaine (separation des responsabilites)
- L'API Gateway est stateless (pas de logique metier)
- Respecter l'architecture microservices existante
- Toujours valider les inputs cote frontend ET backend
- Ne pas exposer les secrets dans le code
