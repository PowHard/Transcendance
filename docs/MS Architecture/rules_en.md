# Transcendence – Microservices Architecture (Mandatory Only)

This document describes the minimal microservices architecture required for the **mandatory** part of the Transcendence project.

It includes:
- `user-service` → manages players (aliases)
- `game-service` → manages Pong games + real-time WebSocket gameplay
- Front-end SPA (TypeScript)
- Optional API Gateway (Nginx or Traefik)

---

# 1. Overview

## 1.1 Microservices Included

### 1. user-service
Handles:
- Creating a player with an alias  
- Listing players  

This satisfies the "enter your alias" requirement for tournaments.

### 2. game-service
Handles:
- Creating a game  
- Game state (waiting / running / finished)  
- Score  
- Real-time gameplay through WebSocket  

Tournament sequencing (mandatory) can be done:
- on the front-end, OR
- later through a `tournament-service`.

---

# 2. Global Conventions

## 2.1 Format
All inputs/outputs use **JSON**.

## 2.2 Encoding
UTF-8.

## 2.3 Timestamps
Use ISO 8601 in UTC: 2025-12-01T09:00:00Z

## 2.4 Error Format
Errors follow this format:

```json
{ "error": "Meaningful message here" }
```

Examples:
400 → { "error": "Missing fields" }
404 → { "error": "Not found" }
409 → { "error": "Alias already exists" }

--- 

# 3. user-service

## 3.1 Purpose
The **user-service** manages players used in tournaments and game sessions.
Mandatory version includes only:
	- creating a player alias
	- listing players

## 3.2 Player Data Model

```json
{
	"id": 1,
	"alias": "Test"
}
```
id is and internal identifier, and alias is the player's chosen name.

## 3.3 API Endpoints
Internal Docker Base URL (exemple): http://user-service:3001

### 3.3.1 Create a player
POST /players

Creates a new players using a simple alias.

```json
{
	"alias": "Test"
}
```

Success Response - 201 Created

```json
{
	"id": 1,
	"alias": "Test"
}
```

Possible Errors:
	- 400 Bad Request -> missing alias
	- 409 Conflict -> alias already exists

### 3.3.2 List All Players
GET /players

Returns the list of all players, useful for assembling tournaments or matches.

Response - 200 OK

```json
[
	{ "id":1, "alias": "John" },
	{ "id":2, "alias": "Doe" }
]
```
---

# 4. game-service

## 4.1 Purpose
The game-service handles everything related to Pong game sessions:
	- creating a game between two registered players,
	- tracking game state (waiting/running/finished),
	- tracking the score,
	sending/receiving real-tine update via WebSocket.

Tournaments (ordered sequences of matches) can be handled:
	- on the front-end (simplest for mandatory) OR
	- later through a dedicated tournament-service.

## 4.2 Game Data Model (simplied for now)
```json
{
	"id": "game_1",
	"player1Id": 1,
	"player2Id": 2,
	"status": "waiting",
	"score": {
		"player1": 0,
		"player2": 0,
	},
	"config": {
		"maxScore": 10
	},
	"createdAt": "2025-12-01T09:30:00Z"
}
```
## 4.3 REST API Endpoints
Base URL (exemple): http://game-service:3002

### 4.3.1 Create a New Game
POST /games

Creates a new game between two players.

Request body:
```json
{
	"player1Id": 1,
	"player2Id": 2,
	"config": {
		"maxScore": 10
	}
}
```
Response - 201 Created
```json
{
	"id": "game_1",
	"player1Id": 1,
	"player2Id": 2,
	"status": "waiting",
	"score": {
		"player1": 0,
		"player2": 0,
	},
	"config": {
		"maxScore": 10
	},
	"createdAt": "2025-12-01T09:30:00Z"
}
```
Possible Errors:
	400 Bad Request -> missing or invalid fields
	404 Not Found -> if playerId1 or playerId is invalid...

### 4.3.2 Get a Game
GET /game/:gameId

Returns the current state of a game.

Response - 200 OK
```json
{
	"id": "game_1",
	"player1Id": 1,
	"player2Id": 2,
	"status": "running",
	"score": {
		"player1": 5,
		"player2": 2,
	},
	"config": {
		"maxScore": 10
	},
}
```

400 Not Found if no such game exists.

## 4.4 WebSocket - Real-Time Gameplay
To actually play Pong, the front-end opens a WebSocket connection to the game-service.

Example WebSocket URL through the gateway:
```
wss://<gateway>/ws/game?gameId=game_1&playerId=1
```

### 4.4.1 Client -> Server (player inputs)
```json
{
	"type": "INPUT",
	"payload": {
		"direction": "UP" // "UP" | "DOWN" | "NONE"
	}
}
```
### 4.4.2 Server -> Client (gane state update)
Sent every game tick or on significant updates:
```json
{
	"type": "STATE",
	"payload": {
		"ball": { "x": 0.5, "y": 0.5 },
		"paddle1": { "y": 0.4 },
		"paddle2": { "y": 0.6 },
		"score": {
			"player1": 5,
			"player2": 2,
		},
		"status": "running",
	}
}
```

### 4.4.3 GAME_OVER message
When the game ends:
```json
{
	"type": "GAME_OVER",
	"payload": {
		"winnerPlayerId": 1,
		"finalScore": {
			"player1": 10,
			"player2": 5,
		}
	}
}
```

# 5. Optional Gateway (RECOMMENDED)
To simplify front-end calls, a reserve proxy may expose unified routes:
	- /api/users/... -> user-service
	- /api/games/... -> game-service
	- /ws/game -> WebSocket to game-service

Front-end URLs become clean:
	- POST /api/users/players
	- GET /api/users/players
	- POST /api/games/games
	- GET /api/games/games/:id
	- wss://<gateway>/ws/game?gameId=...
This hides internal microservice complexity behind a unified API surface

# 6. Future Extensions After Mandatory
This minimal 2-service architecture can evolve into:
	- full authentification (password or OAuth),
	- friend lists, stats, profiles,
	- real matchmaking system,
	- tournament-service,
	- chat-service,
	- ai-service,
	- etc.

The goal with doing for the mandatory is to provide a clean, scalable foundation while remaining simple to implement.
