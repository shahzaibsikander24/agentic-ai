# Green Fork - Food Ordering and Delivery

A mobile-first food ordering website built with Next.js 16, TypeScript, Tailwind
CSS, Better Auth-compatible sessions, Drizzle ORM schema, and Neon Postgres
support. Visitors browse restaurants, search dishes, and build a cart without
signing in. Customers place orders, manage addresses, and track status. Admins
manage the catalog and advance orders.

## Quick start

```bash
corepack enable
corepack pnpm install
cp .env.example .env.local
corepack pnpm dev
```

Open `http://localhost:3000`.

### Demo accounts

| Role | Email | Password |
|------|-------|----------|
| Customer | `customer@example.com` | `Customer123!` |
| Admin | `admin@example.com` | `Admin123!` |

`DATABASE_URL` is optional locally. When it is unset, the app uses a local
file-backed store at `.data/local-store.json` with the demo data above, so the
full journey works without external services. Set `DATABASE_URL` to a Neon
connection string for persistent production data.

## Commands

```bash
corepack pnpm lint
corepack pnpm typecheck
corepack pnpm test:unit
corepack pnpm test:e2e
corepack pnpm test:smoke
corepack pnpm build
corepack pnpm db:migrate
corepack pnpm db:seed
```

## GitHub and Vercel deployment

The repository is a standard Next.js App Router project with `pnpm` and Node.js
22 (see `.nvmrc`). `vercel.json` pins the framework, install command, and build
command. `.github/workflows/ci.yml` runs lint, typecheck, unit tests, build, and
browser tests before a change is promoted.

1. Install Git, initialize the repository if it is not already one, add the
   GitHub remote, then commit and push the deployment branch.
2. Import the repository in Vercel and keep the detected Next.js settings.
3. Set these environment variables in Vercel (never commit their values):

   | Variable | Purpose |
   |----------|---------|
   | `DATABASE_URL` | Neon Postgres connection string |
   | `BETTER_AUTH_SECRET` | Long random session secret |
   | `BETTER_AUTH_URL` | Public HTTPS deployment URL |
   | `DEFAULT_DELIVERY_COUNTRY` | Two-letter delivery country code, e.g. `US` |

4. Run the live smoke check after deployment:

   ```bash
   SMOKE_BASE_URL=https://your-project.vercel.app corepack pnpm test:smoke
   ```

See `docs/deployment.md` for promotion and rollback details.

## Architecture

- `src/app/` - App Router pages and thin route handlers
- `src/components/` - accessible UI primitives and feature components
- `src/lib/services/` - business rules (pricing, cart, orders, status, admin)
- `src/lib/db/` - Drizzle schema and persistence boundary
- `src/lib/validation/` - Zod schemas shared by routes and services
- `tests/unit/` - Vitest service tests
- `tests/e2e/` - Playwright acceptance and smoke tests

Full design documents live in `specs/001-food-ordering-delivery/`.
Deployment instructions are in `docs/deployment.md`.
