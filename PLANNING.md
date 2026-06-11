# Slack Clone — 7 Day Build Plan

## Architecture Overview

Polyglot microservice architecture, orchestrated locally with Docker Compose.

| Component | Stack | Responsibility |
|---|---|---|
| `frontend/` | TypeScript + React (Vite) | SPA — auth UI, channels, messaging, threads, reactions, file uploads, presence |
| `services/api/` | Java 21 + Spring Boot + Maven | Core REST API — auth (JWT), users, workspaces, channels, messages, threads, reactions, file metadata. Owns the Postgres schema via Flyway migrations. |
| `services/realtime/` | Go | WebSocket gateway — live message delivery, typing indicators, presence, reaction/thread events. Subscribes to Redis pub/sub for cross-instance fan-out. |
| Postgres | — | Primary datastore, owned by `api` |
| Redis | — | Pub/sub event bus between `api` and `realtime`, presence cache |

### Event flow (example: new message)
1. Client POSTs message to `api` (Java) → persisted in Postgres.
2. `api` publishes a `message.created` event to Redis.
3. `realtime` (Go) receives the event, pushes it over WebSocket to connected clients in that channel.

### Auth
JWT issued by `api`. The frontend attaches the JWT to REST calls and to the WebSocket handshake (query param or `Authorization` header during upgrade); `realtime` validates the JWT signature using a shared secret/public key.

## Day-by-Day Plan

### Day 1 — Architecture & Scaffolding (today)
- Repo structure, `.gitignore`, `docker-compose.yml`
- This planning doc
- `api`: Spring Boot skeleton, health endpoint, Postgres + Flyway wiring
- `realtime`: Go module skeleton, health endpoint, basic WebSocket echo
- `frontend`: Vite + React + TS skeleton
- CI: GitHub Actions build/test workflows per service
- Initial commit to `main`

### Day 2 — Auth & Users
- `api`: User entity + Flyway migration, registration/login, password hashing, JWT issuance/validation
- Tests: auth endpoint unit/integration tests
- `frontend`: signup/login pages, auth context, token storage
- Branch: `feature/auth` → PR to `main`

### Day 3 — Workspaces & Channels
- `api`: Workspace, Channel, ChannelMember entities + migrations, CRUD + membership endpoints
- Tests: channel service/controller tests
- `frontend`: channel sidebar, create/join channel UI
- Branch: `feature/channels` → PR to `main`

### Day 4 — Real-time Messaging
- `api`: Message entity + migration, post/list/paginate endpoints, publish `message.created` to Redis
- `realtime`: JWT-authenticated WebSocket connections, channel subscriptions, Redis subscriber → broadcast
- `frontend`: message list + composer, live updates over WebSocket
- Branch: `feature/messaging` → PR to `main`

### Day 5 — Threads & Reactions
- `api`: thread replies (`parent_message_id`), reactions table + endpoints, publish thread/reaction events
- `realtime`: relay thread reply and reaction events
- `frontend`: thread side panel, emoji reaction picker + counts
- Branch: `feature/threads-reactions` → PR to `main`

### Day 6 — File Uploads & DMs
- `api`: file upload endpoint (multipart → local volume, metadata in Postgres), message attachments; DM channels (1:1)
- `frontend`: file upload UI + previews, DM list and view
- Branch: `feature/files-dms` → PR to `main`

### Day 7 — Presence & Polish
- `realtime`: presence tracking (online/away/offline) via connect/disconnect + heartbeat, broadcast presence updates
- `frontend`: presence indicators, UI polish, error states
- End-to-end pass through `docker-compose up`, README finalization
- Branch: `feature/presence-polish` → PR to `main`

## Conventions
- Each day's work happens on a `feature/*` branch and merges to `main` via PR (Day 1 scaffolding is the exception — committed directly to `main` as the bootstrap).
- Every feature ships with tests for the affected service.
- PR descriptions include a to-do checklist that is updated as commits land.
