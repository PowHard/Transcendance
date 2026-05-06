![transcendence](transcendence.png)


*This project has been created as part of the 42 curriculum by estepere, kgiannou, locagnio, ryada, and tboulogn.*

# ft_transcendence

## 📋 Table of Contents
- [Description](#description)
- [Overview](#overview)
- [Instructions](#instructions)
- [Team Information](#team-information)
- [Project Management](#project-management)
- [Technical Stack](#technical-stack)
- [Database Schema](#database-schema)
- [Features](#features)
- [Modules](#modules)
- [Individual Contributions](#individual-contributions)
- [Resources](#resources)
- [Authors](#authors)

---

# 🚀 Description <a id="description"></a>

**ft_transcendence** is a full-stack web application developed as part of the 42 curriculum.
The project consists of building a modern and secure web platform centered around a
real-time multiplayer Pong game.

The application includes a responsive and accessible frontend, a backend API, and a
relational database with a well-defined schema. Core features include secure user
authentication, user profiles, real-time gameplay, and input validation
across both frontend and backend. The project follows real-world web standards, with
a strong focus on security, maintain_attachability, and clean architecture.

---

## 👀 Overview <a id="overview"></a>

The goal of this project is to build a complete web application as a team, focusing on
architecture, collaboration, and modern web technologies.

**ft_transcendence** is a group project involving 4–5 members and is composed of a
mandatory core and a set of optional modules chosen by the team. Each decision, from
features to technical choices, is made collectively, emphasizing organization,
communication, and adaptability throughout the development process.

---

# 🛠️ Instructions <a id="instructions"></a>

## Compilation

This project does not require manual compilation.
All components of the application (frontend, backend, database, and reverse proxy) are
built automatically inside Docker containers using Docker and Docker Compose.

---

## Installation

### Prerequisites

Ensure the following tools are installed on your system:

- Docker (latest stable version)
- Google Chrome, Mozilla Firefox, Safari

Clone the repository:

```bash
git clone https://github.com/tboulogn/ft_transcendence.git
cd ft_transcendence
```

### Environment Configuration

The project uses environment variables for configuration.
Create a `.env` file at the root of the repository using the provided example:

```bash
cp .env.example .env
```

## ▶️ Execution

Once your environment is set up and `.env` is configured, you can run the entire
application using the provided `Makefile`.

### 🚀 Start the Application

```bash
make
```

This command will:  
🔹 Build all Docker images for frontend, backend, database, and reverse proxy  
🔹 Start all services automatically  
🔹 Make the application accessible securely at:

```bash
https://localhost:8443/
```

You can now open your browser and access the web app.
All frontend and backend services are running over HTTPS, and the browser console.

### 🛑 Stop & Clean Up

When you are done testing or developing, stop all services and remove containers
with:

```bash
make fclean
```
This command will:  
✖ Stop all running Docker containers  
✖ Remove containers and networks created by Docker Compose  
✖ Clean up temporary build artifacts

---

# 🧑‍🤝‍🧑 Team Information <a id="team-information"></a>

| Member | Role(s) | Responsibilities |
|--------|---------|-----------------|
| estepere | Product Owner / Developer |  Wrote Terms of Service and Privacy Policy content, handled authentication and security features. |
| kgiannou | Developer | Designed landing page and profile interfaces, and implemented user-service code for an improved client experience. |
| locagnio | Developer |  Worked on AI-related features and 3D graphics integration. |
| ryada | Project Manager / Developer | Implemented Pong game on frontend and backend, added statistics, and managed deadlines and task coordination. |
| tboulogn | Architect | Responsible for designing the entire Docker architecture, setting up all required packages, and reviewing/fixing general code issues. |

---

# 📋 Project Management <a id="project-management"></a>

- **Task Distribution:**  
  The team organized work by roles and responsibilities. Each member had clear ownership of features or modules, e.g., DevOps setup, game logic, frontend design, AI/graphics, security & documentation.

- **Meetings & Coordination:**  
  Regular team meetings were held to discuss progress, set deadlines, and resolve blockers.  
  Deadlines and priorities were monitored collectively.

- **Tools Used:**  
  - GitHub Issues for task tracking and progress management    
  - Git for version control with meaningful commit messages

- **Communication Channels:**  
  - Discord for daily communication, quick questions, and pair programming  
  - GitHub discussions for code review comments and feature proposals

# 🛠️ Technical Stack <a id="technical-stack"></a>

- **Frontend:**  
  - **React** (with modern SPA architecture) for a responsive and interactive user interface.  
  - CSS framework: Tailwind CSS for rapid styling and consistency across the app.  
  - Justification: React allows component-based design, easy state management, and real-time updates for the Pong game.

- **Backend:**  
  - **NestJS** for building a modular and scalable API.  
  - WebSocket support for real-time communication between users.  
  - Justification: NestJS provides a structured framework with decorators, dependency injection, and seamless integration with TypeScript, making it ideal for complex applications like this.

- **Database:**  
  - **PostgreSQL** as a relational database system.  
  - Chosen for its reliability, ACID compliance, and ability to handle complex queries for user profiles and game stats.  
  - Prisma ORM is used for type-safe database interactions.

- **Other Technologies / Libraries:**  
  - Docker for containerization and simplified deployment.  
  - Grafana for monitoring services and metrics. 
  - Prometheus to collect metrics.
  - JWT for secure authentication and session management.
  - Otplib for TOTP-based 2FA (RFC 6238 compliant).
  - QrCode for generating authenticator app setup QR codes.

- **Major Technical Choices Justification:**  
  - Containerization ensures reproducibility across environments.  
  - WebSockets provide low-latency, real-time multiplayer gameplay.  
  - PostgreSQL was chosen for robust relational data handling, crucial for user and game data integrity.  
  - React + NestJS offers a modern, maintainable, and scalable full-stack architecture.

# 🗄️ Database Schema <a id="database-schema"></a>

This diagram shows the tables, relationships, and key fields for the Transcendence project.

![Database Schema](dbdiagram.png)

# ✨ Features <a id="features"></a>

| Feature                           | Team Member |
|----------------------------------|-------------|
| Docker / DevOps Setup / ORM             | tboulogn    |
| Pong Game Implementation / Game Stats             | ryada   |
| AI / 3D Graphics                  | locagnio    |
| Authentication / Security / Legal Pages | estepere |
| User Services / UI             | kgiannou    |

# 🧩 Modules <a id="modules"></a>

| Module | Points | Description / Justification | Team Member(s) |
|--------|--------|-----------------------------|----------------|
| 1. Use a framework for both the frontend and backend | Major (2) | Both frameworks provide native WebSocket support, which is essential for implementing real-time features and ensures smooth communication between the frontend and backend. They also integrate well together and support a clean separation of concerns. We use PostgreSQL as our database, which works seamlessly with NestJS and is well-suited for managing relational data such as users, games, and match history. This stack was selected for its reliability, real-time capabilities, and strong architectural patterns. More detailed explanations of each framework are provided in the corresponding minor modules. | All
| 2. Use a frontend framework (React, Vue, Angular, Svelte, etc.) | Minor (1) | React was chosen as the frontend framework for Transcendence due to its component-based architecture, reusability, and strong ecosystem. It enables rapid development of interactive Single Page Applications (SPA) and seamless state management, which is essential for a real-time multiplayer game like Pong. React also integrates easily with WebSockets for live updates, works smoothly with Tailwind CSS for a responsive and modern UI, and benefits from extensive documentation and a large community, ensuring maintainability and scalability for the project. | All
| 3. Use a backend framework (Express, Fastify, NestJS, Django, etc.) | Minor (1) | We use NestJS as the backend framework for our project. NestJS provides a structured and maintainable backend architecture, with built-in support for routing, dependency injection, and WebSocket gateways. While WebSocket capabilities are available and used for certain interactive features, the backend framework is primarily used to ensure clean organization, scalability, and reliable communication between services. NestJS allows us to follow best practices and maintain a clear separation of concerns throughout the backend. | All
| 4. Use an ORM for the database | Minor (1) | An Object-Relation Mapping (ORM) layer is used to connect the object-orieted backend logic with the relational PostegreSQL database. It maps database tables and relationships to application models, allowing safe and structured data manipulation without relying on raw SQL queries. This improves code readability, enforces a consistent data model, and reduces security risks such as SQL injection. Combined with PostgreSQL, the ORM takes advantage of strong relational features like constraints, relations, and trasctions, which are essential for managing structured data such as users and match history. It also handles schema definitions and database migrations, ensuring safe and reproductible database evolution across all environments. | tboulogn
| 5. Support for additional browsers | Minor (1) | Support for additional browesers is ensured by the use of Reacot on the frontend and NestJS on the backend. Both of which rely on standardized and widely supported web technologies. React produces browser-agnostic JavaScript and follows modern web standards, while NestJS exposes backend APIs and WebSocket endpoints independently of the client's brower. As a result, no browsers-specific logic was required. The application was manually tested on Chrome, Mozilla and Safari to verify consistent rendering, real-time behavior, and overall user experience. | All
| 6. Standard user management and authentication | Major (2) | The standard user management and authentication module was implemented to provide a secure and interactive experience for all users. It allows users to register, log in, and update their profile information, including uploading a custom avatar with a default provided if none is set. Users can add friends, monitor their online status, and access a dedicated profile page displaying their personal information. This module was chosen because robust user management is fundamental for any real-time multiplayer application, enabling social interactions, personalized experiences, and secure access to game features. | kgiannou
| 7.  Game statistics and match history | Minor (1) | We implemented a persistent game statistics system linked to authenticated users. User statistics track the total number of games played, as well as wins and losses, for matches played against either an AI opponent or a local guest player. Each completed match is recorded with its scores, game type, winner, and creation date, allowing users to view a history of completed 1v1 games. In addition to basic statistics, a simple progression system is implemented. Players gain 20 XP for a win and 5 XP for a loss, and automatically level up each time they reach 100 XP. This provides clear feedback on player progression without impacting gameplay balance.| ryada
| 8.  Implement a complete 2FA (Two-Factor Authentication) system for the users | Minor (1) | A complete Time-based One-Time Password (TOTP) two-factor authentication system was implemented to enhance account security. The backend uses the otplib library for TOTP secret generation and verification, following the RFC 6238 standard, ensuring compatibility with popular authenticator apps such as Google Authenticator and Authy. QR codes are dynamically generated using the qrcode library, allowing users to easily configure their authenticator app. The system provides secure API endpoints protected by JWT guards for enabling, verifying, and disabling 2FA, with proper input validation using DTOs and class-validator. On the frontend, a dedicated UI section in the user profile allows users to manage their 2FA settings: scanning the QR code, entering the 6-digit verification code, and toggling 2FA status. This module was chosen because 2FA significantly reduces the risk of unauthorized account access, even if credentials are compromised, which is essential for a multiplayer platform where user accounts hold personal data and game history. | estepere
| 9. Introduce an AI Opponent for games | Major (2) | I've first implemented a perfectly optimal playing behavior. I've then used recordings of my own matches against the AI to analyze my personal play patterns and progressively integrate them into its behavior. The two main patterns I've focused on are how I move toward the ball and how I react when reaching it. These additions have helped make the AI feel more human in its decision-making. On top of that, I've introduced a system where the AI gradually loses precision during long rallies, simulating in-game fatigue. This has allowed the gameplay to feel imperfect and realistic, while still remaining challenging and balanced throughout the match. | locagnio
| 10. Pong 3D graphics | Major (2) | I've used Three.js to create the 3D models, set up the lighting, and define the color palette of the game elements. I've also adjusted the sprites to accurately match the hitboxes of the existing 2D Pong game. Finally, I've added an option that lets players choose which dimension they want to play in (2D or 3D), along with a visual preview so they know what to expect before starting the game. | locagnio
| 11. Implement a complete web-based game where users can play against each other | Major (2) | We implemented a complete web-based Pong game playable directly in the browser. From the /game/menu page, users can select their opponent (AI or local guest) as well as the game mode (2D or 3D), with a clear description of each option displayed in the interface. Before starting a match, users are presented with the game rules on the /game/play page and must explicitly confirm that they understand the rules before gameplay can begin. This ensures clarity and consistency in how the game is played. The game features real-time 1v1 matches with clearly defined rules, scoring logic, and win/loss conditions. Gameplay rendering is handled on the frontend, while all game logic, validation, and state updates are managed by a dedicated backend game-service. This separation ensures a clean architecture and prevents client-side manipulation of game outcomes. User inputs are sent from the frontend to the backend using Socket.IO, and once a match is completed, the final game result is stored persistently in the database.| ryada
| 12. Monitoring system with Prometheus and Grafana | Major (2) | A complete monitoring system was implemented using Prometheus and Grafana to observe the  health, performance and behavior of the application services. Prometheus is used to collec and store metrics exposed by the backend services such as application performance, resource usage and service availability. Grafana is used to visualize these metrics through custom dashboards, allowing clear insights into system activity and performance. Dashboard were cofirugred to monitor key indicators such as CPU usage, RAM usage, service status,... An altering rule is set if a service goes off and send a message to a specific channel (Alerts) on our Discords, using webhook. | tboulogn
| 13. Backend as microservices | Major (2) | The backend was designed using a microservices architecture, where each service has a single and well-defined responsability. Core features such as user-service, game-service, frontend are handled by indeendent services that communicate through well-defines APIs and Websocket connections. This sepration allows services to evolve independently, improve code maintainability, and reduces coupling between different parts of the system. Using NestJS, each microservice follows a consisten architectural pattern while remaining isolated in terms of business logic and deployment. This design improves scalability, as individual services can be scaled or monitored independently. It also prevent a failure in one service from impacting the whole system. Combined with containerization and monitoring, this microservice-based bakcend provides a robust foundation for the application. | tboulogn
| 14.  Modules of choice | 	Minor (1) |We implemented a JWT (JSON Web Token)–based authentication system to secure communication across backend services, including the user-service and the game-service. JWTs are issued after successful user authentication and are sent with each request as a bearer token. Backend routes and services are protected using JWT guards, ensuring that only authenticated users can access sensitive operations such as game state handling, match result submission, and user-specific data retrieval.By using JWTs, the backend remains stateless and consistent across services, allowing authentication to be shared reliably between the user-related logic and the game-related logic. This approach improves security, scalability, and separation of concerns within the backend architecture.| ryada

# 👤 Individual Contributions <a id="individual-contributions"></a>

- **tboulogn – DevOps / Architect**  
  - Designed the full Docker architecture and set up all required packages.   
  - Set up of Prometheus to collect metrics, creation custom Grafana dashboards
  - Configure exporters and integrations
  - Reviews critical code changes

- **ryada – Developer / Project Manager**  
  - Implemented the Pong game (frontend & backend).  
  - Added statistics tracking and ensured proper game logic.  
  - Managed deadlines and task coordination.  
  - Challenge: Synchronizing game state across clients; solved using WebSocket events and state reconciliation.

- **locagnio – AI / graphics Developer**  
  - Developed AI features for analytics and game logic.   
  - Contributed to 3D graphics integration for improved visual experience. 

- **estepere – Developer / Security**  
  - Implemented authentication system (2FA).
  - Wrote Terms of Service and Privacy Policy pages.  
  - Challenge: Handling secure data storage and privacy compliance; solved by following best practices for hashing / TOTP.

- **kgiannou – Developer / UX Designer**  
  - Designed landing page, profile page, and overall UI/UX layout.  
  - Implemented user-service code to improve client experience.
  - Challenge: Ensuring responsive design across devices; solved using Tailwind CSS and media queries.

# 📚 Resources <a id="resources"></a>

### Documentation
- [React Documentation](https://reactjs.org/docs/getting-started.html)
- [NestJS Documentation](https://docs.nestjs.com/)
- [Prisma Documentation](https://www.prisma.io/docs/)
- [WebSockets (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API)
- [Docker Documentation](https://docs.docker.com/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [OTPLIB 2FA](https://otplib.yeojz.dev/guide/getting-started.html)
- [RGPD (CNIL)](https://www.cnil.fr/fr/reglement-europeen-protection-donnees)

### Tutorials & Articles
- Real-time multiplayer web apps: tutorials and blogs
- Authentication best practices: JWT, OAuth, password hashing
- Security guidelines: HTTPS, 2FA implementation

### AI Usage
AI tools were used for:
- Generating boilerplate code for frontend and backend
- Clarifying architecture decisions and workflow
- Improving documentation clarity

All AI-generated content was **reviewed, adapted, and integrated manually**.

# 🧑‍💻 Authors <a id="authors"></a>

Created by [@tboulogn](https://github.com/tboulogn), [@Sung_Jinw00](https://github.com/Sung-Jinw00), [@kgiannou](https://github.com/k-giannou), [@Dangomushi](https://github.com/reiyada) & [@PowHard](https://github.com/PowHard).
