# Slack Clone

A Slack-style team chat app built in 7 days: real-time channels, DMs, threads, reactions, file uploads, and presence.

See [PLANNING.md](./PLANNING.md) for the architecture overview and day-by-day build plan.

## Stack

- **Frontend**: TypeScript, React, Vite — `frontend/`
- **API**: Java, Spring Boot, Maven — `services/api/`
- **Realtime**: Go (WebSocket gateway) — `services/realtime/`
- **Data**: PostgreSQL, Redis

## Local Development

Requires Docker and Docker Compose.

```bash
docker compose up --build
```

| Service | URL |
|---|---|
| Frontend | http://localhost:5173 |
| API | http://localhost:8080 |
| Realtime (WebSocket) | ws://localhost:8081 |
| Postgres | localhost:5432 |
| Redis | localhost:6379 |

### Running services individually

**API** (`services/api`):
```bash
./mvnw spring-boot:run
```

**Realtime** (`services/realtime`):
```bash
go run ./cmd/server
```

**Frontend** (`frontend`):
```bash
npm install
npm run dev
```

## Testing

- API: `./mvnw test`
- Realtime: `go test ./...`
- Frontend: `npm test`
