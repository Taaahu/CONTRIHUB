# ContriHub — Cloud IDE & Open Source Contributor Engine

A premium, multi-page Next.js prototype for discovering open-source issues and launching zero-setup browser workspaces.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Pages

- /dashboard
- /organizations
- /organizations/oppia
- /issues
- /issues/1234
- /workspace
- /contributions
- /challenges
- /learning
- /community
- /leaderboard
- /settings

## Product direction

The UI is intentionally structured around the core workflow:

Find issue → understand issue → launch ephemeral workspace → code/test → commit → PR → contributor portfolio.

The current repository is a polished frontend prototype. GitHub OAuth, real GitHub issue ingestion, container orchestration, WebSockets, and persistent contributor analytics can be connected as the backend phase.
