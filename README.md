*This project has been created as part of the 42 curriculum by tboulogn, locagnio, kgiannou, ryada and estepere.*

# 🚀 Description

Transcendence is a full web application designed to deliver a modern, secure, and real-time experience of the iconic Pong game.  
This project challenges your ability to adapt, explore new technologies, architect scalable systems, and build a fully functional SPA within strict technical constraints.

---

## 📋 Table of Contents
- [Overview](#overview)
- [Features](#features)
- [Technical Architecture](#technical-architecture)
- [Security](#security)
- [Instructions](#instructions)
- [Team Information](#team-information)
- [Project Management](#project-management)
- [Technical Stack](#technical-stack)
- [Database Schema](#database-schema)
- [Modules](#modules)
- [Individual Contributions](#individual-contributions)
- [Resources](#resources)
- [Known Limitations](#known-limitations)
- [License](#license)
- [Authors](#authors)

---

## 👀 Overview <a id="overview"></a>

The goal of this project is to build a fully Dockerized single-page web application featuring real-time Pong gameplay, matchmaking, and tournament management.  
Transcendence intentionally introduces unfamiliar technologies, encouraging exploration, experimentation, and thoughtful design choices.  
It combines game logic, networking, UI/UX considerations, web security, and modular extensibility.

---

## ✨ Features <a id="features"></a>

- 🏓 **Real-time Pong Game**  
  Play 1v1 directly in the browser, both players using the same keyboard.  
  (Remote player support is available via optional modules.)

- 🏆 **Tournament System**  
  Player alias registration, automated matchmaking, and clear match progression.

- 🧭 **Single Page Application (SPA)**  
  Smooth navigation with proper Back/Forward button support.

- 🧩 **Modular Architecture**  
  Optional modules can extend the project (Remote Players, User Management, Framework Backend, Database, Graphics, AI, and more).

- 🐳 **Docker Deployment**  
  A fully autonomous container launched with a single command.

- 🌍 **Cross-browser compatibility**  
  Must fully support the latest stable version of Mozilla Firefox.

- ☕ **Easter Egg 418**  
  Visiting `/teapot` shows the "I'm a teapot" error page.

---

## 🏗️ Technical Architecture <a id="technical-architecture"></a>

### Minimal Requirements

- The project may be built **with or without a backend**.  
  - If a backend is used, it must be written in **pure PHP**, without frameworks.  
    (This rule may be overridden by selecting the Framework module.)
  - If a database is used, it must follow the constraints of the Database module.

- The frontend must be developed in **TypeScript**, unless overridden by the FrontEnd module.

- The website must be a **Single Page Application**.

- No unhandled errors or warnings should appear in the browser.

- The entire application must run in a **single Docker container**, started with one command.

### Pong Game Requirements

- Two players must be able to play Pong live on the website.  
  Both players share the same keyboard.  
  (Remote Players module can extend this.)

- A **tournament system** must organize the matchmaking, determine next matches, and display player progression.

- A **simple alias registration** system is required.  
  (User accounts become optional when using the Standard User Management module.)

- All players must follow identical rules, including **identical paddle speed**.  
  This also applies to AI players if used.

- Visual freedom is allowed, but the game must preserve the spirit of **classic Pong (1972)**.

### Library & Tool Restrictions

- Tools or libraries that instantly provide a complete solution to a full feature are **forbidden**.  
- Small libraries solving a simple and isolated subtask are **allowed**.  
- Every use of a library must be **justified** during evaluation.

---

## 🔒 Security <a id="security"></a>

Your website must strictly follow modern security practices:

- All passwords stored in a database must be **securely hashed**.
- Protection against **SQL injection** and **XSS** is mandatory.
- All communication must use **HTTPS**, including WebSockets (`wss://`).
- All user inputs must be validated:  
  - Client-side if no backend exists  
  - Server-side if a backend is used
- APIs must be protected, whether or not JWT/2FA modules are used.
- Credentials, API keys, environment variables, etc., must be stored in a **.env** file ignored by Git.

---

## ▶️ Instructions <a id="instructions"></a>

The entire platform runs inside Docker.

```bash
docker compose up --build
```

## 🧑‍🤝‍🧑 Team Information <a id="team-information"></a>

| Member | Role(s) | Responsibilities |
|--------|---------|-----------------|
| tboulogn | Project Owner / Tech Lead | Overall project architecture, backend design, deployment |
| locagnio | Developer | Frontend SPA, real-time game logic, WebSocket integration |
| kgiannou | Developer | Tournament system, user registration, gameplay mechanics |
| ryada | Developer | Docker setup, modular system implementation, database integration |
| estepere | Developer | Frontend UI/UX, additional modules, error handling, documentation |

---

## 📅 Project Management <a id="project-management"></a>

- **Organization**: Tasks distributed among team members; weekly meetings held via Discord  
- **Tools**: GitHub Issues for task tracking, Trello board for sprint planning  
- **Communication**: Discord for real-time chat, GitHub PR comments for code review  

---

## 🏗️ Technical Stack <a id="technical-stack"></a>

- **Frontend**: TypeScript, HTML, CSS, SPA architecture  
- **Backend**: Pure PHP (without frameworks), WebSocket server  
- **Database**: Optional SQL database for user accounts and scores  
- **Other**: Docker for containerization, small libraries for isolated tasks  

**Technical choices justification**:

- Docker ensures consistent environments for deployment  
- SPA provides smooth user experience  
- Pure PHP backend allows learning core web server logic without framework abstractions  

---

## 🗄️ Database Schema <a id="database-schema"></a>

- Users table: `id (INT)`, `alias (VARCHAR)`, `password_hash (VARCHAR)`, `score (INT)`  
- Matches table: `id (INT)`, `player1_id (INT)`, `player2_id (INT)`, `winner_id (INT)`, `timestamp (DATETIME)`  
- Relationships: Users ↔ Matches (1-to-many)  

*(Visual ER diagram can be added here if available)*

---

## 🧩 Modules <a id="modules"></a>

| Module | Points | Implemented By | Description / Justification |
|--------|--------|----------------|----------------------------|
| Real-time Pong | Major (2pts) | locagnio, kgiannou | Core gameplay module |
| Tournament System | Major (2pts) | kgiannou | Required for competition mechanics |
| Docker | Major (2pts) | ryada | Ensures reproducibility and portability |
| Modular Extensions | Minor (1pt) | estepere | Enables future expandability |
| Easter Eggs & Error Pages | Minor (1pt) | estepere | Fun additions and user guidance |

---

## 🧑‍💻 Individual Contributions <a id="individual-contributions"></a>

- **tboulogn**: Backend architecture, server routing, module integration, deployment scripts  
- **locagnio**: SPA frontend, real-time game, WebSocket handling  
- **kgiannou**: Tournament logic, player registration, score tracking  
- **ryada**: Docker configuration, CI/CD pipeline, database setup  
- **estepere**: UI/UX improvements, error handling, easter eggs, documentation  

---

## 📚 Resources <a id="resources"></a>

- [Mozilla Developer Network (MDN)](https://developer.mozilla.org)  
- [Docker Documentation](https://docs.docker.com)  
- [WebSockets RFC](https://datatracker.ietf.org/doc/html/rfc6455)  
- [Pong Game History](https://en.wikipedia.org/wiki/Pong)  
- AI usage: AI assisted in **code refactoring, URL parsing, README generation, and best practices**.

---

## ⚠️ Known Limitations <a id="known-limitations"></a>

- Remote player module optional and may require additional configuration  
- Database optional; some features disabled without DB  

---

## 📄 License <a id="license"></a>

- MIT License (or specify another if applicable)

---

## 🧑‍💻 Authors <a id="authors"></a>

Created by [@tboulogn](https://github.com/tboulogn), [@Sung_Jinw00](https://github.com/Sung-Jinw00), [@kgiannou](https://github.com/k-giannou), [@Dangomushi](https://github.com/reiyada) & [@PowHard](https://github.com/PowHard).
