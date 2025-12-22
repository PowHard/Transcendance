# Architecture Overview

## Draw.io Integration

### VSCode Extension

**Extension name:** `hediet.vscode-drawio`

**Installation:**
1. Open VSCode
2. Go to Extensions (`Ctrl+Shift+X`)
3. Search for `Draw.io Integration`
4. Click **Install**

Or via command line:
```bash
code --install-extension hediet.vscode-drawio
```

### What is Draw.io?

[Draw.io](https://www.drawio.com/) is a free, open-source diagramming tool that allows you to create:
- Architecture diagrams
- Flowcharts
- UML diagrams
- Network diagrams
- Entity-relationship diagrams
- And more...

**Key features:**
| Feature | Description |
|---------|-------------|
| **Free & Open Source** | No license required, community-driven |
| **Cross-platform** | Works on web, desktop, and VSCode |
| **Multiple formats** | Supports `.drawio`, `.drawio.svg`, `.drawio.png` |
| **Version control friendly** | XML-based format works well with Git |
| **Real-time collaboration** | Available via web version |
| **Extensive shape libraries** | AWS, Azure, GCP, Kubernetes, and more |

### Making the Diagram Interactive

To allow all team members to view and edit the diagram:

#### Option 1: VSCode Extension (Recommended)
1. Install the `hediet.vscode-drawio` extension
2. Open `overview.drawio` directly in VSCode
3. Full editing capabilities with live preview

#### Option 2: Draw.io Desktop App
1. Download from [drawio.com](https://www.drawio.com/)
2. Open the `.drawio` file directly

#### Option 3: Web Browser
1. Go to [app.diagrams.net](https://app.diagrams.net/)
2. Select **Open Existing Diagram**
3. Choose the `overview.drawio` file from your local repository

### Export for GitHub Preview

To generate a zoomable SVG preview for GitHub:

#### Using Draw.io Desktop/Web:
1. Open `overview.drawio`
2. Go to **File > Export as > SVG**
3. Enable **Include a copy of my diagram**
4. Save as `overview.svg` in the same directory

#### Using Draw.io CLI (if installed):
```bash
drawio -x -f svg -o overview.svg overview.drawio
```

---

## Architecture Diagram

> **Note:** For the best experience, open `overview.drawio` directly in VSCode with the Draw.io extension installed.

### Quick Preview

If you have exported the SVG, you can view it below:

![Architecture Overview](../overview.svg)

*Click on the image to zoom, or open the SVG file directly in your browser for full vector quality.*

### Interactive Version

To interact with the diagram:
1. Clone the repository
2. Open `overview.drawio` in VSCode (with extension) or Draw.io

### Diagram Components

| Component | Technology | Port | Status |
|-----------|------------|------|--------|
| **Frontend** | React 19 + TypeScript + Vite | 5173 | Active |
| **API Gateway** | NestJS 11 + TypeScript | 3000 | Active |
| **User Service** | NestJS 11 + Prisma | 3001 | Active |
| **Game Service** | NestJS 11 + Prisma | 3002 | Standby |
| **PostgreSQL** | PostgreSQL 16 | 5432 | Active |

### Communication Flow

```
User Browser
     │
     ▼ (clicks button)
┌─────────────┐
│  FRONTEND   │ ◄─────────────────────────┐
│  Port 5173  │                           │
└──────┬──────┘                           │
       │ ① GET /test (HTTP)               │ ④ JSON Response
       ▼                                  │
┌─────────────────────┐                   │
│    API GATEWAY      │───────────────────┘
│      Port 3000      │
└───┬─────────────┬───┘
    │             │
    │ ②           │ ⑦
    ▼             ▼
┌────────┐   ┌────────┐
│  USER  │   │  GAME  │
│SERVICE │   │SERVICE │
│  3001  │   │  3002  │
└───┬────┘   └───┬────┘
    │ ⑤          │ ⑥
    ▼            ▼
┌─────────────────────┐
│    POSTGRESQL 16    │
│      Port 5432      │
│  ┌──────┬──────┐    │
│  │ user │ game │    │
│  │schema│schema│    │
│  └──────┴──────┘    │
└─────────────────────┘
```

---

## File Structure

```
transcendance/
├── overview.drawio          # Source diagram (editable)
├── overview.svg             # Exported SVG (for GitHub preview)
├── docs/
│   └── ARCHITECTURE.md      # This file
├── frontend/                # React frontend
├── services/
│   ├── api-gateway/         # NestJS API Gateway
│   ├── user-service/        # User microservice
│   └── game-service/        # Game microservice
└── docker-compose.yml       # Docker orchestration
```
