# ContriHub — Cloud IDE & Open Source Contributor Engine

ContriHub is a Next.js-based platform prototype designed to simplify the open-source contribution journey. It brings organization discovery, issue exploration, contributor dashboards, and GitHub account integration together in one interface.

## Overview

Contributing to open-source projects can be challenging for beginners. Finding suitable organizations, understanding issues, navigating repositories, and managing contributions often requires switching between multiple tools.

ContriHub aims to make this process more organized and accessible through a unified platform.

## Features

### Platform Interface
- Contributor dashboard
- Open-source organization discovery
- Organization detail pages
- Issue listing and issue detail pages
- Workspace interface
- Contribution tracking interface
- Learning resources
- Community interface
- Leaderboard
- User settings

### GitHub Integration
- GitHub OAuth authorization
- OAuth callback and authorization-code exchange
- Session management using iron-session
- Authenticated GitHub repository retrieval using Octokit
- API error handling and authentication checks

### Application Architecture
- Next.js App Router
- Reusable React components
- TypeScript-based application structure
- Environment-based configuration

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 15 | Application framework |
| React 19 | User interface |
| TypeScript | Type safety |
| Octokit | GitHub API integration |
| iron-session | Session management |
| Lucide React | Icons |

## Project Structure

```text
contrihub/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   └── github/
│   │   ├── dashboard/
│   │   ├── organizations/
│   │   ├── issues/
│   │   ├── workspace/
│   │   ├── contributions/
│   │   ├── challenges/
│   │   ├── learning/
│   │   ├── community/
│   │   ├── leaderboard/
│   │   └── settings/
│   ├── components/
│   └── lib/
├── .env.example
├── package.json
└── README.md
```

## Getting Started

### Prerequisites
- Node.js
- npm
- Git
- GitHub account

### 1. Clone the repository

```bash
git clone https://github.com/Taaahu/CONTRIHUB.git
```

### 2. Navigate to the application

```bash
cd CONTRIHUB/contrihub
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file inside the `contrihub` directory.

```env
GITHUB_APP_ID=your_github_app_id
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
GITHUB_PRIVATE_KEY_PATH=./your-private-key.pem
SESSION_SECRET=your_long_random_session_secret
```

Configure a GitHub App and set its callback URL to:

```text
http://localhost:3000/api/auth/callback/github
```

Keep credentials and private keys secure. Never commit `.env.local` or private key files.

### 5. Run the development server

```bash
npm run dev
```

Open http://localhost:3000

## Application Routes

| Route | Description |
|---|---|
| `/dashboard` | Contributor dashboard |
| `/organizations` | Organization discovery |
| `/organizations/oppia` | Organization details |
| `/issues` | Issue exploration |
| `/issues/1234` | Issue details |
| `/workspace` | Workspace interface |
| `/contributions` | Contribution tracking |
| `/challenges` | Coding challenges |
| `/learning` | Learning resources |
| `/community` | Community interface |
| `/leaderboard` | Contributor leaderboard |
| `/settings` | User settings |

## API Endpoints

| Endpoint | Method | Description |
|---|---|---|
| `/api/auth/github` | GET | Starts GitHub OAuth authorization |
| `/api/auth/callback/github` | GET | Exchanges authorization code and saves the session token |
| `/api/github/repos` | GET | Retrieves authenticated user's GitHub repositories |

## Current Implementation Status

### Implemented
- Multi-page Next.js application
- Reusable UI components
- GitHub OAuth authorization and callback routes
- Session-based token storage
- Authenticated GitHub repository-fetching API

### Future Development
- Real-time open-source issue ingestion
- Cloud-based development workspaces
- Container orchestration
- WebSocket-based terminal interaction
- Automated testing and pull-request workflows
- Persistent contributor analytics
- AI-powered issue analysis and contribution assistance

**Note:** Workspace and contribution interfaces are currently part of the platform prototype. Complete cloud execution and automated contribution workflows are planned for future development.

## Future Vision

ContriHub aims to evolve into an integrated open-source contribution platform where developers can discover issues, understand codebases, work in isolated cloud environments, test changes, and manage contributions through a unified experience.

## Author

**Tanishaa Chiraniya**

GitHub: [@Taaahu](https://github.com/Taaahu)

---

*ContriHub — Making open-source contributions easier to discover and manage.*