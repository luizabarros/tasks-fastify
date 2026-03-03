# SuperSign

Document management system built with Node.js, Fastify, Next.js, and PostgreSQL.

## Stack

**Backend**
- Node.js 20 + Fastify 5
- Prisma 6 + PostgreSQL 16
- Zod (schema validation + DTOs)
- Vitest (unit tests)
- TypeScript (strict mode)

**Frontend**
- Next.js 16 (App Router + Turbopack)
- TanStack Query v5
- Axios
- Zustand
- shadcn/ui + Tailwind CSS v4
- react-hook-form + Zod

**Infrastructure**
- Docker + Docker Compose
- pnpm workspaces (monorepo)

---

## Getting Started

### Prerequisites

- Docker Desktop
- Node.js 20+
- pnpm 10+

### Running the project

1. Clone the repository

```bash
git clone https://github.com/luizabarros/supersign.git
cd supersign
```

2. Copy the environment file

```bash
cp .env.example .env
```

3. Start all services

```bash
docker compose up --build
```

4. Access the application

- Web: http://localhost:3000
- API: http://localhost:3333

> **Note:** The first run takes ~2 minutes because `pnpm install` runs inside the API container on startup. This is intentional — the `dev` stage uses a bind mount (`./apps/api/src`) for hot reload, which means dependencies are installed at runtime rather than build time. Subsequent runs reuse the existing `node_modules` from the image and start in seconds.

### Running tests

```bash
cd apps/api
pnpm test
```

---

## Project Structure

```
supersign/
├── apps/
│   ├── api/                          # Fastify API
│   │   ├── src/
│   │   │   ├── domain/
│   │   │   │   ├── entities/         # Pure domain entities
│   │   │   │   └── repositories/     # Repository interfaces (ports)
│   │   │   ├── application/
│   │   │   │   └── use-cases/        # Business logic
│   │   │   ├── infra/
│   │   │   │   ├── database/
│   │   │   │   │   ├── prisma/       # Prisma client
│   │   │   │   │   └── repositories/ # Concrete implementations (adapters)
│   │   │   │   └── http/
│   │   │   │       ├── controllers/  # Request handlers
│   │   │   │       ├── routes/       # Route definitions + schemas
│   │   │   │       └── plugins/      # Fastify plugins
│   │   │   ├── shared/
│   │   │   │   ├── errors/           # AppError + error handler
│   │   │   │   └── dtos/             # Zod schemas + inferred types
│   │   │   └── server.ts
│   │   ├── tests/
│   │   │   └── unit/use-cases/       # Unit tests
│   │   └── prisma/
│   │       └── schema.prisma
│   │
│   └── web/                          # Next.js 16
│       └── src/
│           ├── app/                  # App Router pages
│           ├── components/
│           │   ├── ui/               # shadcn/ui components
│           │   └── documents/        # Domain-specific components
│           ├── hooks/                # TanStack Query hooks
│           ├── services/             # Axios API calls
│           ├── store/                # Zustand UI state
│           ├── lib/                  # Axios instance + QueryClient
│           └── shared/errors/        # AppError + ErrorBoundary
│
├── docker-compose.yml
├── .env.example
├── pnpm-workspace.yaml
└── package.json
```

---

## Architecture

### Hexagonal Architecture (Ports & Adapters)

The API follows Hexagonal Architecture as defined by Alistair Cockburn. The domain layer has zero dependencies on external frameworks or libraries — it is pure TypeScript.

```
domain/repositories/IDocumentRepository  ← PORT (interface/contract)
                     ↑
application/use-cases/*                   ← orchestrates domain via port
                     ↑
infra/database/PrismaDocumentRepository   ← ADAPTER (concrete implementation)
```

This means use cases are completely decoupled from Prisma. In unit tests, the repository is replaced with a mock (no database, no Docker, no network required).

### Dependency Rule (Clean Architecture)

Dependencies only point inward:

```
infra → application → domain
```

The `domain` layer never imports from `application` or `infra`. The `application` layer never imports from `infra`. This is enforced by TypeScript path aliases configured in `tsconfig.json`.

### Request lifecycle

```
HTTP Request
    ↓
Fastify Route      (Zod schema validation)
    ↓
Controller         (orchestrates, delegates)
    ↓
Use Case           (business rules)
    ↓
IDocumentRepository (port — abstract contract)
    ↓
PrismaDocumentRepository (adapter — concrete)
    ↓
PostgreSQL
```

---

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/api/documents` | Create document |
| `GET` | `/api/documents` | List all documents |
| `PATCH` | `/api/documents/:id/status` | Update document status |
| `DELETE` | `/api/documents/:id` | Delete document |

### Create document

```bash
curl -X POST http://localhost:3333/api/documents \
  -H "Content-Type: application/json" \
  -d '{"title": "Contract", "description": "Service agreement"}'
```

### Update status

```bash
curl -X PATCH http://localhost:3333/api/documents/:id/status \
  -H "Content-Type: application/json" \
  -d '{"status": "signed"}'
```

---

## Technical Decisions & Trade-offs

### Monorepo with pnpm workspaces

The API and Web are part of the same product, developed and deployed together. A monorepo allows a single `git clone`, a single `docker compose up`, and a clear path to extract shared packages (e.g. `@supersign/shared`) without publishing to npm or using git submodules.

Trade-off: slightly more complex root configuration compared to isolated repositories.

### Fastify over Express

Fastify provides native TypeScript support, a schema-first approach with JSON Schema / Zod, and a plugin system with proper encapsulation. The `fastify-type-provider-zod` integration means request validation and response serialization are handled by the same Zod schemas used for DTOs — no duplication.

Trade-off: smaller ecosystem than Express, fewer community plugins available.

### Zod for DTOs

Zod schemas serve dual purpose: runtime validation of incoming requests and TypeScript type inference via `z.infer<>`. This eliminates the need for separate interface definitions and keeps the DTO as the single source of truth.

Trade-off: Zod v4 introduced breaking changes in the `@hookform/resolvers` integration — solved by importing from `zod/v3` subpath on the frontend.

### TanStack Query for server state

TanStack Query manages all server state (loading, error, cache, refetch) declaratively. Zustand is used exclusively for UI state (dialog open/close, selected document). This separation avoids mixing server and client state, which is a common source of bugs.

Trade-off: adds ~13kb to the bundle, but eliminates significant boilerplate for cache invalidation and loading states.

### Docker bind mount strategy

The `dev` stage mounts only `src/` and `prisma/` into the container, keeping `node_modules` inside the image. This avoids the common Windows/WSL2 issue where bind mounting the entire project directory causes permission errors on `node_modules` (EACCES on rename operations in pnpm's linking step).

Trade-off: adding new dependencies requires rebuilding the image (`docker compose build --no-cache`).

### Prisma generate in entrypoint

`prisma generate` runs on every container startup via `entrypoint.sh`. This ensures the Prisma Client is always in sync with the schema, even after schema changes that don't require a new migration. Without this, the client can get out of sync when the `prisma/` directory is mounted as a volume.

Trade-off: adds ~1-2 seconds to startup time.

---

## Future Improvements

- **Authentication** — JWT-based auth with refresh tokens. Each document would be scoped to a user.
- **Pagination** — the `GET /api/documents` endpoint currently returns all records. Cursor-based pagination would be needed at scale.
- **E2E tests** — Playwright for critical user flows (create, sign, delete).
- **CI/CD** — GitHub Actions pipeline running lint, type-check, and unit tests on every pull request.