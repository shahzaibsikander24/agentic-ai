# Quickstart: Food Ordering and Delivery Website

**Feature**: `001-food-ordering-delivery`
**Source**: [plan.md](./plan.md), [research.md](./research.md),
[data-model.md](./data-model.md), [contracts/api.openapi.yaml](./contracts/api.openapi.yaml)

## Prerequisites

- Node.js 22.x (see `.nvmrc`) and pnpm.
- A Neon Postgres database URL and a GitHub repository connected to Vercel.
- Access to Vercel environment settings for the project.

## 1. Install and configure

```bash
pnpm install
cp .env.example .env.local
```

Required environment values (never commit real values):

| Variable | Purpose |
|----------|---------|
| `DATABASE_URL` | Neon Postgres connection string |
| `BETTER_AUTH_SECRET` | Session signing secret |
| `BETTER_AUTH_URL` | Local or deployed base URL |
| `DEFAULT_DELIVERY_COUNTRY` | ISO country code for address validation |

## 2. Database and seed data

```bash
pnpm db:generate     # generate migration from Drizzle schema
pnpm db:migrate      # apply migrations
pnpm db:seed         # one active restaurant, categories, dishes, one admin
```

The seeded admin is for local development only; production admin accounts are
created through a controlled process, never via the seed script.

## 3. Run locally

```bash
pnpm dev
```

Open `http://localhost:3000`. Verify without signing in: restaurants appear,
a dish search returns results, and a cart can be built. Sign in as a seeded
customer to place an order; sign in as the seeded admin to change a price and
advance an order status.

## 4. Quality gates

```bash
pnpm lint            # ESLint, zero errors
pnpm typecheck       # TypeScript strict mode, zero errors
pnpm test:unit       # Vitest: pricing, status transitions, authorization
pnpm test:e2e        # Playwright: all ten user stories, four viewports
pnpm build           # production build, must succeed
```

All gates must pass before merge. A failing gate blocks the pull request.

## 5. Deploy through GitHub and Vercel

1. Push a branch to GitHub: Vercel creates a preview deployment.
2. Run `pnpm lint`, `pnpm typecheck`, `pnpm test:unit`, and `pnpm test:e2e`
   against the preview URL through CI.
3. Merge into the designated deployment branch: Vercel builds production with
   the same pinned Node version and environment variables.
4. Run `pnpm test:smoke --url https://<production-url>` and confirm the
   browse-to-checkout journey passes on mobile, tablet, laptop, and desktop
   with no console errors.
5. If the build or smoke check fails, use Vercel instant rollback and do not
   promote the deployment.

## 6. Definition of done for a change

- Acceptance scenarios from the spec pass.
- Unit and E2E tests added or updated and passing.
- OpenAPI contract updated when an endpoint changes.
- Data model updated when an entity or rule changes.
- Documentation updated; no unresolved TODOs remain in shipped code.
- Deployed URL verified after release.
