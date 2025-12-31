# ft_transcendence (user-service/auth)

## Architecture

```text
.
├── frontend/ # React (Vite)
├── api-gateway/ # NestJS API Gateway (proxy only)
├── services/
│ ├── user-service/ # NestJS + Prisma (schema: user, auth)
│ └── game-service/ # NestJS + Prisma (schema: game)
├── docker-compose.yml
├── Makefile
└── .env # committed for dev convenience (⚠️ should not be in prod)
```
---

## Architecture principles (important)

- Frontend **never talks directly** to services
- API Gateway is the **single entry point**
- API Gateway **contains no business logic**
- Each service owns **one domain**
- Database access exists **only inside services**
- Authentication is handled **only by user-service**

---

## Authentication refactor (important change)

### Old approach (removed)

Authentication logic was previously implemented under:
/api/users

This mixed:
- authentication (login / signup)
- user domain logic

This made the architecture harder to scale and reason about.

---

### Current approach (recommended)

Authentication is now isolated under:
/auth/login
/auth/signup

Clear separation of concerns:

- `/auth` → authentication & identity
- `/game` → game-related logic
- `/users` (future) → profile, settings, stats

This pattern is reusable for future services.

---

## API Gateway

### Responsibilities

- Single entry point for frontend
- Route forwarding (proxy)
- Health checks
- Retry logic
- No database access
- No authentication logic

### Routes

/auth/* → user-service
/game/* → game-service


The gateway forwards requests transparently to services.

---

## User Service (auth)

### Responsibilities

- Signup
- Login
- JWT creation & validation
- Database access via Prisma

### File flow (request lifecycle)
```text
main.ts
↓
app.module.ts
↓
auth.module.ts
↓
auth.controller.ts
↓
auth.dto.ts
↓
auth.service.ts
↓
Prisma → PostgreSQL
```


Each file has **one responsibility only**.

---

## Frontend authentication flow

Frontend auth logic is split into layers:

AuthModal.tsx → UI orchestration
AuthForm.tsx → Inputs only
useAuth.ts → Auth logic
auth.api.ts → HTTP requests


### Login / Signup flow
```text

User submits form
↓
AuthModal
↓
useAuth.submit()
↓
auth.api.login/signup()
↓
API Gateway
↓
user-service
↓
JWT returned
↓
token + email stored in localStorage
↓
redirect to /profile
```

---

## Database strategy (important)

We use **one PostgreSQL database** (`transcendence`) with **multiple schemas**:

- `user` schema owned by user-service
- `game` schema owned by game-service

This avoids Prisma migration conflicts between microservices.

---


