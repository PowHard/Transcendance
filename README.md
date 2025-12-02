# 🚀 Transcendence

Transcendence is a full web application designed to deliver a modern, secure, and real-time experience of the iconic Pong game.  
This project challenges your ability to adapt, explore new technologies, architect scalable systems, and build a fully functional SPA within strict technical constraints.

---

## 📋 Table of Contents
- [Overview](#overview)
- [Features](#features)
- [Technical Architecture](#technical-architecture)
- [Security](#security)
- [Usage](#usage)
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

## ▶️ Usage <a id="usage"></a>

The entire platform runs inside Docker.

```bash
docker compose up --build
```

## 🧑‍💻 Authors <a id="authors"></a>

Created by [@tboulogn](https://github.com/tboulogn), [@Sung_Jinw00](https://github.com/Sung-Jinw00), [@kgiannou](https://github.com/k-giannou), [@Dangomushi](https://github.com/reiyada) & [@PowHard](https://github.com/PowHard).
