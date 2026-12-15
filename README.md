# Ojas Tech Studio

Full-stack digital studio website and administrator dashboard powered by **Next.js 15**, **NestJS 11 (strict TypeScript)**, **Supabase PostgreSQL (TypeORM + migrations)**, and **Upstash Redis** (with local **Docker Compose** Postgres & Redis services).

## Architecture

| Layer | Local (Docker) | Production |
|---|---|---|
| **Frontend** | Next.js 15, React 19, TypeScript, Framer Motion (letter & scroll animations) | Next.js (Vercel / Node host) |
| **Backend** | NestJS 11, strict TypeScript, Zod validation, JWT auth | NestJS API (Render / Fly / Railway) |
| **Database** | PostgreSQL 16 (Docker container) + TypeORM migrations | Supabase PostgreSQL (SSL auto-enabled) |
| **Cache** | Redis 7 (`ioredis` TCP) | Upstash Redis (REST API) |
| **Media & Email** | Optional Cloudinary & Resend | Cloudinary & Resend |
| **CI/CD** | — | GitHub Actions (`ci.yml` + `supabase-keepalive.yml`) |

## Quick Start with Docker (Recommended)

Run the entire stack (PostgreSQL, Redis, NestJS backend with auto-migrations & seed, and Next.js frontend) with one command:

```bash
docker compose up --build
```

Services:
- Website: http://localhost:3000
- Admin Dashboard: http://localhost:3000/admin
- API Health Check: http://localhost:5000/api/health
- Lightweight Ping: http://localhost:5000/api/health/ping

## Local Development (without Docker apps)

```bash
npm install
# Copy backend/.env.example -> backend/.env and frontend/.env.example -> frontend/.env.local
# Start Postgres & Redis:
docker compose up -d postgres redis

# Build & run migrations + seed
npm run build:backend
npm run db:migrate
npm run db:seed

# Start dev servers
npm run dev
```

## Redis Caching Strategy

`RedisService` automatically selects the right client:
1. **Upstash REST** when `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` are set (production).
2. **Local TCP (`ioredis`)** when `REDIS_URL` is set (Docker Compose / local dev).
3. **Graceful fallback** to direct Postgres queries if Redis is unconfigured or temporarily unavailable.

Every public read (`settings`, `team`, `home`, `services`, `projects`, `insights`, `insight/:slug`) and admin read (`dashboard`, `list`) uses cache-aside (`getOrSet`) with TTLs. Every mutation (`create`, `update`, `delete`, `status`, `reply`, public inquiry submission) immediately invalidates the affected cache keys.

## Testing & Verification

```bash
# Typecheck backend & frontend
npm run lint

# Run all backend (Jest) & frontend (Vitest) tests
npm test

# Build both apps
npm run build
```

## GitHub Actions

- **`.github/workflows/ci.yml`** — Runs Postgres & Redis service containers, typechecks, builds, runs migrations, runs backend & frontend tests, and validates `docker-compose.yml`.
- **`.github/workflows/supabase-keepalive.yml`** — Runs every 3 days (and manually via `workflow_dispatch`) to ping Supabase using either `SUPABASE_DB_URL` or `API_HEALTH_PING_URL` repository secrets so free-tier projects stay awake.

## Environment Variables

See `.env.example`, `backend/.env.example`, and `frontend/.env.example` for full configuration options.
