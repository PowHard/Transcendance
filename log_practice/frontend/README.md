# ft_transcendence – Architecture & Flow (Log Practice)

This document describes the **architecture**, **data flow**, and **file-level execution flow** of our project during the **log practice phase**.
The goal of this practice was to understand how the frontend, API Gateway, and microservices communicate **before adding real database logic**.

---

## 1. Architecture Overview

Our architecture follows a **Gateway + Microservices** pattern.

```
Browser
  ↓
Frontend container (React)
  ↓
API Gateway container (NestJS)
  ↓
User-service container (NestJS)
  ↓
API Gateway
  ↓
Frontend
```

### Key principles

* The **frontend never communicates directly with microservices**.
* The **API Gateway is the single entry point** to the backend.
* Each microservice is **isolated** and unaware of other services.
* In the real project, **each microservice owns its own database schema**.

---

## 2. Data Flow (Log Practice)

The log practice focuses on understanding request/response flow and logging at each step.

1. React sends an HTTP request to the API Gateway
2. API Gateway logs the incoming request
3. API Gateway calls a microservice
4. The microservice logs the request
5. In this practice, the microservice creates a mock response
   (in the real project, it will query PostgreSQL here)
6. The microservice sends the response back to the API Gateway
7. The API Gateway sends the response to the frontend
8. React receives the response and updates the UI

This confirms that **communication works end-to-end** before adding database logic.

---

## 3. Container Startup Flow

We use Docker Compose to run the entire application.

```bash
make build   # builds and starts all containers
```

Then, open http://localhost:5173/ and click the "Call API" button.

Containers involved:

* frontend
* api-gateway
* user-service
* game-service (present but not used in this practice. You can try to switch to using game-service not user-service by modifying proxy.modules.ts and test.controller.ts on api-gateway)
* postgres

---

## 4. File Flow (Runtime Execution)

This section explains **how the code executes, file by file**, when a user clicks the button in the browser.

---

### 4.1 Frontend Flow

1. The browser loads `index.html`
2. Global styles are loaded from `index.css`
3. `main.tsx` mounts the React application into the DOM element with id `root`
4. `App.tsx` renders the UI (button)

When the user clicks the button:

* An HTTP request is sent to:

  ```
  http://localhost:3000/test
  ```
* The browser waits for the response

---

### 4.2 API Gateway Flow

1. `app.module.ts` registers controllers and providers

   * This builds the NestJS dependency injection graph
2. `test.controller.ts` receives the `/test` request
3. The controller calls the proxy (`user.proxy.ts`)
4. The proxy builds the internal service URL:

   ```
   http://user-service:3000/health
   ```
5. The request is sent **inside the Docker network** to the microservice

---

### 4.3 User-service Flow

1. NestJS routes `/health` to `health.controller.ts`
2. The controller logs the request
3. In this practice, a mock response is created

   * In the real project, this step will query PostgreSQL
4. The response is sent back to the API Gateway

---

### 4.4 Response Back to Frontend

1. API Gateway receives the response from user-service
2. API Gateway forwards the response to the frontend
3. In `App.tsx`, `setResult(data)` updates React state
4. React re-renders the UI
5. The result is displayed to the user

---

## 5. Purpose of This Practice

This log practice was designed to:

* Validate Docker networking
* Understand service discovery using container names
* Practice API Gateway orchestration
* Visualize request flow with logs
* Prepare the architecture before adding real database logic

---

## 6. Next Steps (Real Project)

In the real implementation:

* `user-service` will connect to PostgreSQL using Prisma
* Controllers will return real data instead of mock responses
* Authentication (JWT) will be handled at the API Gateway
* Each microservice will own its own database schema

---

## 7. Summary

* Frontend → API Gateway → Microservice → API Gateway → Frontend
* Clean separation of concerns
* Gateway-based orchestration
* Microservices remain isolated

This architecture follows best practices and aligns with the **ft_transcendence** project requirements.
